import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Logo from '../components/Logo';
import Mascot from '../components/Mascot';
import { useAuth } from '../context/AuthContext';
import { colors } from '../constants/colors';

// Logo fades in -> PIP drops in with a bounce -> tagline fades in -> go to onboarding.
export default function SplashScreen({ navigation }) {
  const { user, loading } = useAuth();
  const [shown, setShown] = useState(false);
  const logo = useRef(new Animated.Value(0)).current;
  const pip = useRef(new Animated.Value(0)).current;
  const tagline = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(logo, { toValue: 1, duration: 500, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.spring(pip, { toValue: 1, friction: 4, tension: 55, useNativeDriver: true }),
      Animated.timing(tagline, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
    const t = setTimeout(() => setShown(true), 2900);
    return () => clearTimeout(t);
  }, [logo, pip, tagline]);

  // A saved session skips straight to the app.
  useEffect(() => {
    if (shown && !loading) navigation.replace(user ? 'Main' : 'Onboarding');
  }, [shown, loading, user, navigation]);

  return (
    <View style={styles.container}>
      <View style={[styles.blob, { backgroundColor: colors.beige, top: -90, right: -70, width: 260, height: 260 }]} />
      <View style={[styles.blob, { backgroundColor: colors.lavender, bottom: -110, left: -80, width: 280, height: 280, opacity: 0.35 }]} />
      <Animated.View style={{ opacity: pip, transform: [{ translateY: pip.interpolate({ inputRange: [0, 1], outputRange: [-90, 0] }) }] }}>
        <Mascot size={190} />
      </Animated.View>
      <Animated.View style={{ marginTop: 18, opacity: logo, transform: [{ scale: logo.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }) }] }}>
        <Logo size={54} />
      </Animated.View>
      <Animated.View style={{ opacity: tagline, marginTop: 14 }}>
        <AppText variant="h3" color={colors.textSecondary}>Make starting your superpower.</AppText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.ivory, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  blob: { position: 'absolute', borderRadius: 999 },
});
