import React from 'react';
import { Text } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/theme';

// One Text component for the whole app so typography stays consistent.
export default function AppText({ variant = 'body', color, style, children, ...rest }) {
  return (
    <Text style={[typography[variant], { color: color || colors.text }, style]} {...rest}>
      {children}
    </Text>
  );
}
