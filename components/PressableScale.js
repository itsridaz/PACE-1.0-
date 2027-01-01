import React, { useRef } from 'react';
import { Animated, Pressable } from 'react-native';

// Gentle scale-down on press. Used by buttons, cards and nav items.
export default function PressableScale({ onPress, style, containerStyle, children, scaleTo = 0.97, disabled, ...rest }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (value) => Animated.spring(scale, { toValue: value, useNativeDriver: true, speed: 40, bounciness: 0 }).start();
  return (
    <Pressable onPress={onPress} onPressIn={() => to(scaleTo)} onPressOut={() => to(1)} disabled={disabled} style={containerStyle} {...rest}>
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}
