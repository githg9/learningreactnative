import { LinearGradient } from 'expo-linear-gradient';
import { useCallback } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PillarColumn } from '@/components/pillar-column';
import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';

// Elderly-friendly defaults: large base size, generous line height. Pinch (or the
// अ−/अ+ buttons) scales both together within a comfortable, still-legible range.
const MIN_SCALE = 0.85;
const MAX_SCALE = 2.6;
const STEP = 0.15;
const BASE_FONT_SIZE = 22;
const BASE_LINE_HEIGHT = 36;
const BASE_TITLE_SIZE = 26;

export type SpiritualTextReaderProps = {
  title: string;
  subtitle?: string;
  /** Each entry renders as its own verse block, separated by a small glyph divider. */
  verses: string[];
  onClose: () => void;
};

export function SpiritualTextReader({ title, subtitle, verses, onClose }: SpiritualTextReaderProps) {
  const insets = useSafeAreaInsets();
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);

  const clampScale = (value: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = clampScale(savedScale.value * event.scale);
    })
    .onEnd(() => {
      savedScale.value = scale.value;
    });

  const verseAnimatedStyle = useAnimatedStyle(() => ({
    fontSize: BASE_FONT_SIZE * scale.value,
    lineHeight: BASE_LINE_HEIGHT * scale.value,
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    fontSize: BASE_TITLE_SIZE * Math.min(scale.value, 1.5),
  }));

  const step = useCallback(
    (delta: number) => {
      const next = clampScale(scale.value + delta);
      scale.value = withTiming(next, { duration: 160 });
      savedScale.value = next;
    },
    [scale, savedScale],
  );

  const resetZoom = useCallback(() => {
    scale.value = withTiming(1, { duration: 160 });
    savedScale.value = 1;
  }, [scale, savedScale]);

  return (
    <GestureHandlerRootView style={styles.root}>
      <LinearGradient
        colors={['#04102b', '#0c2c5c', '#154a8a', '#e0a614', '#ffe27a']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <PillarColumn
        style={{ top: insets.top + Spacing.four, bottom: insets.bottom + Spacing.four }}
      />
      <PillarColumn
        mirrored
        style={{ top: insets.top + Spacing.four, bottom: insets.bottom + Spacing.four }}
      />

      <View
        style={[
          styles.panel,
          { marginTop: insets.top + Spacing.four, marginBottom: insets.bottom + Spacing.four },
        ]}>
        <View style={styles.header}>
          <Animated.Text style={[styles.title, titleAnimatedStyle]} accessibilityRole="header" maxFontSizeMultiplier={2}>
            {title}
          </Animated.Text>
          {subtitle ? (
            <ThemedText type="small" style={styles.subtitle}>
              {subtitle}
            </ThemedText>
          ) : null}

          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="पाठ बंद करें"
            hitSlop={12}
            style={styles.closeButton}>
            <ThemedText style={styles.closeGlyph}>✕</ThemedText>
          </Pressable>
        </View>

        <View style={styles.zoomBar}>
          <Pressable
            onPress={() => step(-STEP)}
            accessibilityRole="button"
            accessibilityLabel="अक्षर छोटे करें"
            hitSlop={10}
            style={styles.zoomButton}>
            <ThemedText style={styles.zoomButtonGlyphSmall}>अ−</ThemedText>
          </Pressable>
          <Pressable
            onPress={resetZoom}
            accessibilityRole="button"
            accessibilityLabel="मूल आकार"
            hitSlop={10}
            style={styles.zoomButton}>
            <ThemedText style={styles.zoomButtonGlyph}>अ</ThemedText>
          </Pressable>
          <Pressable
            onPress={() => step(STEP)}
            accessibilityRole="button"
            accessibilityLabel="अक्षर बड़े करें"
            hitSlop={10}
            style={styles.zoomButton}>
            <ThemedText style={styles.zoomButtonGlyphLarge}>अ+</ThemedText>
          </Pressable>
          <ThemedText type="small" style={styles.zoomHint}>
            👆 दो उंगलियों से चुटकी बजाकर भी आकार बदलें
          </ThemedText>
        </View>

        <GestureDetector gesture={pinchGesture}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator
            persistentScrollbar>
            {verses.map((verse, index) => (
              <View key={index} style={styles.verseBlock}>
                <Animated.Text style={[styles.verseText, verseAnimatedStyle]}>{verse}</Animated.Text>
                {index < verses.length - 1 ? (
                  <View style={styles.verseDivider}>
                    <View style={styles.dividerLine} />
                    <ThemedText style={styles.dividerGlyph}>🪷</ThemedText>
                    <View style={styles.dividerLine} />
                  </View>
                ) : null}
              </View>
            ))}
          </ScrollView>
        </GestureDetector>

        <LinearGradient
          colors={['rgba(4,16,43,0)', 'rgba(4,16,43,0.55)']}
          style={styles.scrollFade}
          pointerEvents="none"
        />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
  },
  panel: {
    width: '92%',
    maxWidth: MaxContentWidth,
    flex: 1,
    borderRadius: Spacing.five,
    borderWidth: 1,
    borderColor: 'rgba(242,199,105,0.45)',
    backgroundColor: 'rgba(12,44,92,0.55)',
    overflow: 'hidden',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
  },
  header: {
    alignItems: 'center',
    paddingBottom: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(242,199,105,0.25)',
  },
  title: {
    textAlign: 'center',
    color: '#FFE9A8',
    fontWeight: '700',
    letterSpacing: 0.4,
    paddingRight: Spacing.six,
  },
  subtitle: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.75)',
    marginTop: Spacing.half,
  },
  closeButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(242,199,105,0.4)',
  },
  closeGlyph: {
    color: '#FFE9A8',
    fontSize: 20,
  },
  zoomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.two,
    paddingVertical: Spacing.three,
  },
  zoomButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(242,199,105,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(242,199,105,0.5)',
  },
  zoomButtonGlyphSmall: {
    color: '#FFE9A8',
    fontSize: 14,
    fontWeight: '700',
  },
  zoomButtonGlyph: {
    color: '#FFE9A8',
    fontSize: 20,
    fontWeight: '700',
  },
  zoomButtonGlyphLarge: {
    color: '#FFE9A8',
    fontSize: 26,
    fontWeight: '700',
  },
  zoomHint: {
    color: 'rgba(255,255,255,0.65)',
    flexShrink: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: Spacing.four,
    paddingBottom: Spacing.six,
  },
  verseBlock: {
    gap: Spacing.three,
  },
  verseText: {
    color: '#FFFBF2',
    textAlign: 'center',
  },
  verseDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginVertical: Spacing.three,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(242,199,105,0.3)',
  },
  dividerGlyph: {
    fontSize: 16,
  },
  scrollFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 28,
  },
});
