import React, { useRef, useState } from 'react';
import { Animated, FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import Mascot from '../components/Mascot';
import PressableScale from '../components/PressableScale';
import { colors } from '../constants/colors';
import { spacing } from '../constants/theme';

const SLIDES = [
  { key: '1', title: 'Small Steps. Big Progress.', text: 'Turn your intentions into meaningful actions, one task at a time.', accessory: 'plant', mood: 'happy', blob: colors.beige },
  { key: '2', title: 'Understand Your Habits.', text: 'Discover when you start tasks and understand your procrastination patterns.', accessory: 'clock', mood: 'thinking', blob: colors.lavender },
  { key: '3', title: 'Celebrate Every Start.', text: 'Every small action counts. Build momentum and become more consistent.', accessory: 'celebrate', mood: 'celebrate', blob: colors.peach },
];

export default function OnboardingScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const listRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);
  const last = index === SLIDES.length - 1;

  const finish = () => navigation.replace('SignIn');
  const next = () => {
    if (last) return finish();
    listRef.current?.scrollToOffset({ offset: (index + 1) * width, animated: true });
    return undefined;
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 20 }]}>
      <View style={styles.top}>
        <View style={{ width: 60 }} />
        <View style={{ width: 60, alignItems: 'flex-end' }}>
          {!last ? (
            <PressableScale onPress={finish} style={{ padding: 8 }}>
              <AppText variant="bodyStrong" color={colors.textSecondary}>Skip</AppText>
            </PressableScale>
          ) : null}
        </View>
      </View>

      <Animated.FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(s) => s.key}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={{ width, paddingHorizontal: spacing.screen + 4, alignItems: 'center', justifyContent: 'center' }}>
            <View style={styles.art}>
              <View style={[styles.circle, { backgroundColor: item.blob }]} />
              <Mascot size={210} accessory={item.accessory} mood={item.mood} />
            </View>
            <AppText variant="display" color={colors.forest} style={styles.title}>{item.title}</AppText>
            <AppText variant="body" color={colors.textSecondary} style={styles.text}>{item.text}</AppText>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((s, i) => {
            const input = [(i - 1) * width, i * width, (i + 1) * width];
            return (
              <Animated.View
                key={s.key}
                style={[
                  styles.dot,
                  {
                    width: scrollX.interpolate({ inputRange: input, outputRange: [8, 26, 8], extrapolate: 'clamp' }),
                    opacity: scrollX.interpolate({ inputRange: input, outputRange: [0.35, 1, 0.35], extrapolate: 'clamp' }),
                  },
                ]}
              />
            );
          })}
        </View>
        <CustomButton title={last ? 'Get Started' : 'Next'} icon={last ? 'rocket-outline' : 'arrow-forward'} onPress={next} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.ivory },
  top: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.screen, height: 44, alignItems: 'center' },
  art: { width: 300, height: 290, alignItems: 'center', justifyContent: 'center', marginBottom: 26 },
  circle: { position: 'absolute', width: 260, height: 260, borderRadius: 130, opacity: 0.55 },
  title: { textAlign: 'center', color: colors.forest },
  text: { textAlign: 'center', marginTop: 12, maxWidth: 300, fontSize: 15, lineHeight: 23 },
  footer: { paddingHorizontal: spacing.screen, gap: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: { height: 8, borderRadius: 4, backgroundColor: colors.forest },
});
