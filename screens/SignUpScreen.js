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
import ScreenHeader from '../components/ScreenHeader';
import { colors } from '../constants/colors';
import { radius, spacing } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUpScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { signUp } = useAuth();
  const emailRef = useRef(null);
  const passRef = useRef(null);
  const confirmRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});

  const clear = (setter) => (t) => {
    setter(t);
    setErrors({});
  };

  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (busy) return;
    const e = {};
    if (!name.trim()) e.name = 'Please tell us your name.';
    if (!EMAIL_RE.test(email.trim())) e.email = 'Please enter a valid email address.';
    if (password.length < 6) e.password = 'Use at least 6 characters.';
    if (confirm !== password) e.confirm = 'Passwords do not match.';
    if (Object.keys(e).length) return setErrors(e);
    setBusy(true);
    const result = await signUp({ name, email, password });
    setBusy(false);
    if (!result.ok) return setErrors({ email: result.message });
    return navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.ivory }} behavior="padding">
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 10, paddingBottom: insets.bottom + 40, paddingHorizontal: spacing.screen }}>
        <ScreenHeader title="Sign Up" onBack={() => navigation.goBack()} />
        <FadeInUp>
          <View style={styles.hero}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <AppText variant="h1" color={colors.forest}>Create your account</AppText>
              <AppText variant="body" color={colors.textSecondary} style={{ marginTop: 4 }}>Your first step starts here.</AppText>
            </View>
            <Mascot size={84} mood="celebrate" />
          </View>
        </FadeInUp>

        <FadeInUp delay={100}>
          <AuthInput label="Full Name" icon="person-outline" placeholder="Your name" value={name} onChangeText={clear(setName)} error={errors.name} autoCapitalize="words" returnKeyType="next" onSubmitEditing={() => emailRef.current?.focus()} />
          <AuthInput inputRef={emailRef} label="Email" icon="mail-outline" placeholder="you@example.com" value={email} onChangeText={clear(setEmail)} error={errors.email} keyboardType="email-address" autoCapitalize="none" returnKeyType="next" onSubmitEditing={() => passRef.current?.focus()} />
          <AuthInput inputRef={passRef} label="Password" icon="lock-closed-outline" placeholder="At least 6 characters" secure value={password} onChangeText={clear(setPassword)} error={errors.password} autoCapitalize="none" returnKeyType="next" onSubmitEditing={() => confirmRef.current?.focus()} />
          <AuthInput inputRef={confirmRef} label="Confirm Password" icon="shield-checkmark-outline" placeholder="Repeat your password" secure value={confirm} onChangeText={clear(setConfirm)} error={errors.confirm} autoCapitalize="none" returnKeyType="done" onSubmitEditing={submit} />

          <View style={{ marginTop: 26 }}>
            <CustomButton title={busy ? 'Creating…' : 'Create Account'} icon="sparkles-outline" onPress={submit} />
          </View>

          <View style={styles.footer}>
            <AppText variant="body" color={colors.textSecondary}>Already have an account? </AppText>
            <PressableScale onPress={() => navigation.goBack()} style={{ padding: 4 }}>
              <AppText variant="bodyStrong" color={colors.forest}>Sign in</AppText>
            </PressableScale>
          </View>
        </FadeInUp>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.xl, padding: 18, borderWidth: 1, borderColor: colors.border },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 22 },
});
