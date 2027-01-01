import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import AuthInput from '../components/AuthInput';
import CustomButton from '../components/CustomButton';
import FadeInUp from '../components/FadeInUp';
import Mascot from '../components/Mascot';
import PressableScale from '../components/PressableScale';
import { colors } from '../constants/colors';
import { radius, spacing } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignInScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { signIn } = useAuth();
  const passwordRef = useRef(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (busy) return;
    const e = {};
    if (!EMAIL_RE.test(email.trim())) e.email = 'Please enter a valid email address.';
    if (!password) e.password = 'Please enter your password.';
    if (Object.keys(e).length) return setErrors(e);
    setBusy(true);
    const result = await signIn(email, password);
    setBusy(false);
    if (!result.ok) return setErrors({ form: result.message });
    return navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.ivory }} behavior="padding">
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 20, paddingBottom: insets.bottom + 40, paddingHorizontal: spacing.screen }}>
        <FadeInUp style={{ alignItems: 'center' }}>
          <View style={styles.pipWrap}>
            <View style={styles.pipCircle} />
            <Mascot size={130} />
          </View>
          <AppText variant="h1" color={colors.forest} style={{ marginTop: 14 }}>Welcome back</AppText>
          <AppText variant="body" color={colors.textSecondary} style={{ marginTop: 4, textAlign: 'center' }}>Sign in to keep building your momentum.</AppText>
        </FadeInUp>

        <FadeInUp delay={100}>
          {errors.form ? (
            <View style={styles.banner}>
              <Ionicons name="alert-circle" size={18} color={colors.danger} />
              <AppText variant="bodyStrong" color={colors.danger} style={{ marginLeft: 8, flex: 1 }}>{errors.form}</AppText>
            </View>
          ) : null}
          <AuthInput label="Email" icon="mail-outline" placeholder="you@example.com" value={email} onChangeText={(t) => { setEmail(t); setErrors({}); }} error={errors.email} keyboardType="email-address" autoCapitalize="none" returnKeyType="next" onSubmitEditing={() => passwordRef.current?.focus()} />
          <AuthInput inputRef={passwordRef} label="Password" icon="lock-closed-outline" placeholder="Your password" secure value={password} onChangeText={(t) => { setPassword(t); setErrors({}); }} error={errors.password} autoCapitalize="none" returnKeyType="done" onSubmitEditing={submit} />

          <View style={{ marginTop: 26 }}>
            <CustomButton title={busy ? 'Signing in…' : 'Sign In'} icon="log-in-outline" onPress={submit} />
          </View>

          <View style={styles.footer}>
            <AppText variant="body" color={colors.textSecondary}>New to PACE? </AppText>
            <PressableScale onPress={() => navigation.navigate('SignUp')} style={{ padding: 4 }}>
              <AppText variant="bodyStrong" color={colors.forest}>Create account</AppText>
            </PressableScale>
          </View>
        </FadeInUp>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pipWrap: { width: 190, height: 150, alignItems: 'center', justifyContent: 'center' },
  pipCircle: { position: 'absolute', width: 150, height: 150, borderRadius: 75, backgroundColor: colors.beige, opacity: 0.7 },
  banner: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.dangerSoft, borderRadius: radius.md, padding: 14, marginTop: 22 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 22 },
});
