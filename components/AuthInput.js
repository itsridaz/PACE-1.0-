import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import PressableScale from './PressableScale';
import { colors } from '../constants/colors';
import { fonts, radius } from '../constants/theme';

// Labelled input with a left icon, optional show/hide password button and an error message.
export default function AuthInput({ label, icon, error, secure, inputRef, ...rest }) {
  const [hidden, setHidden] = useState(!!secure);
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ marginTop: 16 }}>
      <AppText variant="label" color={colors.textSecondary} style={{ marginBottom: 8 }}>{label}</AppText>
      <View style={[styles.box, focused && styles.focused, !!error && styles.errorBox]}>
        <Ionicons name={icon} size={19} color={error ? colors.danger : colors.forest} />
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholderTextColor="#B2B5AE"
          secureTextEntry={hidden}
          autoCorrect={false}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...rest}
        />
        {secure ? (
          <PressableScale onPress={() => setHidden((h) => !h)} style={{ padding: 6 }}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={colors.textSecondary} />
          </PressableScale>
        ) : null}
      </View>
      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle" size={15} color={colors.danger} />
          <AppText variant="caption" color={colors.danger} style={{ marginLeft: 5, flex: 1 }}>{error}</AppText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', height: 56, paddingHorizontal: 16, backgroundColor: colors.white, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border },
  focused: { borderColor: colors.sage },
  errorBox: { borderColor: colors.danger, backgroundColor: '#FFFAF9' },
  input: { flex: 1, marginLeft: 12, fontFamily: fonts.medium, fontSize: 15, color: colors.text, height: '100%' },
  errorRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
});
