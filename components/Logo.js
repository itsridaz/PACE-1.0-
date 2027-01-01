import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import AppText from './AppText';
import { colors } from '../constants/colors';
import { fonts } from '../constants/theme';

// PACE logo: a forest-green tile with a double chevron ("move forward / start").
export function LogoMark({ size = 52 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 52 52">
      <Rect width="52" height="52" rx="16" fill={colors.forest} />
      <Path d="M17 14 L28 26 L17 38" stroke={colors.ivory} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M28 14 L39 26 L28 38" stroke={colors.sage} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

export default function Logo({ size = 52, showWord = true }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <LogoMark size={size} />
      {showWord ? (
        <AppText style={{ marginLeft: 12, fontFamily: fonts.extrabold, fontSize: size * 0.72, letterSpacing: 3, lineHeight: size }} color={colors.forest}>
          PACE
        </AppText>
      ) : null}
    </View>
  );
}
