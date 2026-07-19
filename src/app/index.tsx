import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpiritualTextReader } from '@/components/spiritual-text-reader';
import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';

const NAV_ITEMS = ['होम', 'आरती', 'भजन', 'गैलरी', 'सत्संग', 'संपर्क'];

// Scroll distance (px) over which the hero shrinks/rises and the nav descends.
const HERO_FADE_RANGE = 220;
const NAV_REVEAL_START = 30;
const NAV_REVEAL_END = 170;
const WEB_NAV_TOP_OFFSET = 56;

const PILLAR_ROWS = [0, 1, 2, 3, 4, 5, 6];
const FLOWER_VARIANTS = ['🌺', '🌸', '🌷', '🪷', '🌼', '🌸', '🌺'];
const GARLAND_ITEMS = ['🌺', '🍃', '🌸', '🍃', '🌼', '🍃', '🪷', '🍃', '🌷', '🍃', '🌺', '🍃', '🌸'];

const sections = [
  {
    title: '🪔 आरती का समय',
    body: 'प्रातः 5:30 बजे मंगला आरती • सायं 7:00 बजे संध्या आरती। सभी भक्तगण सादर आमंत्रित हैं।',
  },
  {
    title: '🎶 दैनिक सत्संग',
    body: 'प्रतिदिन संध्या कीर्तन एवं कथा, श्री हरिवंश जी की दिव्य लीलाओं का वर्णन।',
  },
  {
    title: '📿 दर्शन और गैलरी',
    body: 'पावन गर्भगृह, उत्सवों और पर्वों की झलकियाँ, जो वर्षभर मनाए जाते हैं।',
  },
  {
    title: '🙏 परिवार से जुड़ें',
    body: 'हमारे सत्संग परिवार का हिस्सा बनें — कार्यक्रमों और सेवा के अवसरों की जानकारी पाएं।',
  },
];

// Sample stuti shown in the reader — replace with the actual chalisa/stotra text as needed.
const SAMPLE_VERSES = [
  'हे नाथ करुणा के सागर, चरणों में शीश झुकाऊँ।\nभव-बाधा हर लो प्रभुवर, तेरे ही गुण गाऊँ।',
  'श्री हरिवंश चरण सरसीरुह, हिय में सदा बसाऊँ।\nप्रेम-सहित सुमिरन करके, जीवन सफल बनाऊँ।',
  'राधावल्लभ युगल छवि, नैनन में समाई।\nजहाँ देखूँ वहीं दिखे, दोऊ की झलक सुहाई।',
  'सत्संग में मन रम जाए, कीर्तन में सुधि खोऊँ।\nसेवा ही जीवन का सार, यही वरदान मैं माँगूँ।',
  'शरणागत हूँ चरणन की, और न कछु जानूँ।\nहरिवंश चरण सरनम, यही रटूँ यही गाऊँ।',
];

function DriftingGlow({ style, duration }: { style: StyleProp<ViewStyle>; duration: number }) {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withRepeat(withTiming(1, { duration, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [duration, t]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(t.value, [0, 1], [-24, 24]) },
      { translateY: interpolate(t.value, [0, 1], [-18, 18]) },
      { scale: interpolate(t.value, [0, 1], [1, 1.15]) },
    ],
  }));

  return <Animated.View pointerEvents="none" style={[styles.glowBlob, style, animatedStyle]} />;
}

function GlowPulse() {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withRepeat(withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [t]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(t.value, [0, 1], [0.35, 0.8]),
    transform: [{ scale: interpolate(t.value, [0, 1], [0.9, 1.1]) }],
  }));

  return (
    <Animated.View pointerEvents="none" style={[styles.glowRing, animatedStyle]}>
      <LinearGradient
        colors={['rgba(253,230,168,0.6)', 'rgba(253,230,168,0)']}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}

function FloatingLotus({ style, duration }: { style: StyleProp<TextStyle>; duration: number }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withSequence(
        withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
    );
  }, [duration, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(progress.value, [0, 1], [0, -16]) },
      { rotate: `${interpolate(progress.value, [0, 1], [-8, 8])}deg` },
    ],
    opacity: interpolate(progress.value, [0, 0.5, 1], [0.55, 0.95, 0.55]),
  }));

  return <Animated.Text style={[styles.floatingGlyph, style, animatedStyle]}>🪷</Animated.Text>;
}

function GoldLeaf({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.goldLeaf, style]} />;
}

function PillarColumn({ mirrored }: { mirrored?: boolean }) {
  return (
    <View pointerEvents="none" style={[styles.pillarColumn, mirrored ? styles.pillarRight : styles.pillarLeft]}>
      <View style={styles.pillarCap} />
      <ThemedText style={styles.pillarCapFlower}>🌺</ThemedText>
      <LinearGradient
        colors={['#154a8a', '#0c2c5c', '#04102b']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.pillarBody}>
        {PILLAR_ROWS.map((row) => (
          <View key={row} style={styles.pillarMotifRow}>
            <ThemedText style={styles.pillarLeafGlyph}>🍃</ThemedText>
            <GoldLeaf style={mirrored ? styles.leafRight : styles.leafLeft} />
            <ThemedText style={styles.pillarFlower}>{FLOWER_VARIANTS[row % FLOWER_VARIANTS.length]}</ThemedText>
            <GoldLeaf style={mirrored ? styles.leafLeft : styles.leafRight} />
            <ThemedText style={styles.pillarLeafGlyph}>🍃</ThemedText>
          </View>
        ))}
      </LinearGradient>
      <ThemedText style={styles.pillarCapFlower}>🌺</ThemedText>
      <View style={styles.pillarBase} />
    </View>
  );
}

function GateBeam() {
  return (
    <View pointerEvents="none" style={styles.gateBeamFlow}>
      <LinearGradient
        colors={['#f2c869', '#154a8a', '#f2c869']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gateBar}
      />
      <View style={styles.garlandRow}>
        {GARLAND_ITEMS.map((glyph, index) => (
          <ThemedText key={index} style={styles.garlandGlyph}>
            {glyph}
          </ThemedText>
        ))}
      </View>
    </View>
  );
}

function MurtiFrame() {
  return (
    <View style={styles.murtiWrapper}>
      <GlowPulse />
      <BlurView intensity={35} tint="light" style={styles.murtiFrameGlass}>
        <View style={styles.murtiInner}>
          <Image
            source={require('@/assets/images/radhavallabh.png')}
            style={styles.murtiImage}
            contentFit="cover"
          />
        </View>
      </BlurView>
      <View style={styles.murtiPedestal} />
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollY = useScrollViewOffset(scrollRef);
  const [readerOpen, setReaderOpen] = useState(false);

  const heroStyle = useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [0, HERO_FADE_RANGE], [0, -130], Extrapolation.CLAMP);
    const scale = interpolate(scrollY.value, [0, HERO_FADE_RANGE], [1, 0.82], Extrapolation.CLAMP);
    const opacity = interpolate(scrollY.value, [0, HERO_FADE_RANGE], [1, 0.25], Extrapolation.CLAMP);
    return { transform: [{ translateY }, { scale }], opacity };
  });

  const hintStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 60], [1, 0], Extrapolation.CLAMP),
  }));

  const navStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [NAV_REVEAL_START, NAV_REVEAL_END],
      [-120, 0],
      Extrapolation.CLAMP,
    );
    const opacity = interpolate(scrollY.value, [NAV_REVEAL_START, NAV_REVEAL_END], [0, 1], Extrapolation.CLAMP);
    return { transform: [{ translateY }], opacity };
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#04102b', '#0c2c5c', '#154a8a', '#e0a614', '#ffe27a']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <DriftingGlow style={styles.glowTop} duration={11000} />
      <DriftingGlow style={styles.glowBottom} duration={14000} />

      <Animated.View
        pointerEvents="box-none"
        style={[
          styles.navWrapper,
          { paddingTop: Platform.OS === 'web' ? WEB_NAV_TOP_OFFSET : insets.top + Spacing.two },
          navStyle,
        ]}>
        <BlurView intensity={50} tint="dark" style={styles.navGlass}>
          <ThemedText type="smallBold" style={styles.navBrand}>
            🪷 हरिवंश धाम
          </ThemedText>
          <View style={styles.navLinks}>
            {NAV_ITEMS.map((item) => (
              <ThemedText key={item} type="small" style={styles.navLink}>
                {item}
              </ThemedText>
            ))}
          </View>
        </BlurView>
      </Animated.View>

      <Animated.ScrollView
        ref={scrollRef}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + Spacing.six }]}>
        <View style={[styles.heroSafeArea, { paddingTop: insets.top + Spacing.six }]}>
          <Animated.View style={[styles.hero, heroStyle]}>
            <BlurView intensity={18} tint="light" style={styles.heroGlassStage} />
            <PillarColumn />
            <PillarColumn mirrored />

            <FloatingLotus duration={4200} style={styles.glyphTopLeft} />
            <FloatingLotus duration={5000} style={styles.glyphBottomRight} />

            <GateBeam />

            <View style={styles.heroContent}>
              <View style={styles.mantraGlass}>
                <LinearGradient
                  colors={['rgba(255,255,255,0.45)', 'rgba(255,255,255,0)']}
                  style={styles.mantraSheen}
                />
                <ThemedText type="title" style={styles.heroTitle}>
                  श्री हरिवंश{'\n'}चरण शरणम्
                </ThemedText>
              </View>

              <MurtiFrame />

              <ThemedText type="small" style={styles.heroSubtitle}>
                श्री चरणों की शरण में
              </ThemedText>
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <ThemedText style={styles.dividerGlyph}>🪷</ThemedText>
                <View style={styles.dividerLine} />
              </View>

              <Pressable
                onPress={() => setReaderOpen(true)}
                accessibilityRole="button"
                accessibilityLabel="पावन पाठ पढ़ें"
                hitSlop={8}
                style={({ pressed }) => [styles.readButton, pressed && styles.readButtonPressed]}>
                <ThemedText style={styles.readButtonGlyph}>📖</ThemedText>
                <ThemedText type="smallBold" style={styles.readButtonText}>
                  पावन पाठ पढ़ें
                </ThemedText>
              </Pressable>
            </View>
          </Animated.View>

          <Animated.View style={hintStyle}>
            <ThemedText type="small" style={styles.scrollHint}>
              ⌄ दर्शन के लिए स्क्रॉल करें
            </ThemedText>
          </Animated.View>
        </View>

        <View style={styles.sections}>
          {sections.map((section) => (
            <BlurView key={section.title} intensity={28} tint="light" style={styles.card}>
              <ThemedText type="subtitle" style={styles.cardTitle}>
                {section.title}
              </ThemedText>
              <ThemedText type="small" style={styles.cardBody}>
                {section.body}
              </ThemedText>
            </BlurView>
          ))}
        </View>
      </Animated.ScrollView>

      {readerOpen && (
        <SpiritualTextReader
          title="श्री हरिवंश स्तुति"
          subtitle="नित्य पाठ हेतु"
          verses={SAMPLE_VERSES}
          onClose={() => setReaderOpen(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#04102b',
  },
  glowBlob: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 420,
    opacity: 0.35,
  },
  glowTop: {
    top: -140,
    right: -120,
    backgroundColor: '#f6c453',
  },
  glowBottom: {
    bottom: -160,
    left: -140,
    backgroundColor: '#1e6fd9',
  },
  navWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
  },
  navGlass: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.three,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.five,
    borderWidth: 1,
    borderColor: 'rgba(242,199,105,0.4)',
    overflow: 'hidden',
  },
  navBrand: {
    color: '#FFE9A8',
  },
  navLinks: {
    flexDirection: 'row',
    gap: Spacing.three,
    flexWrap: 'wrap',
  },
  navLink: {
    color: 'rgba(255,255,255,0.85)',
  },
  scrollContent: {
    alignItems: 'center',
    flexGrow: 1,
  },
  heroSafeArea: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    gap: Spacing.four,
    minHeight: 720,
    justifyContent: 'center',
  },
  hero: {
    width: '100%',
    alignItems: 'center',
    position: 'relative',
  },
  heroGlassStage: {
    position: 'absolute',
    top: '4%',
    bottom: '4%',
    left: '4%',
    right: '4%',
    borderRadius: Spacing.six,
    overflow: 'hidden',
  },
  heroContent: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignItems: 'center',
    paddingHorizontal: Spacing.six + Spacing.three,
    gap: Spacing.four,
  },
  gateBeamFlow: {
    width: '100%',
    paddingHorizontal: 72,
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  gateBar: {
    width: '100%',
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  garlandRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '94%',
    marginTop: 3,
  },
  garlandGlyph: {
    fontSize: 14,
  },
  floatingGlyph: {
    position: 'absolute',
    fontSize: 28,
  },
  glyphTopLeft: {
    top: '8%',
    left: '18%',
  },
  glyphBottomRight: {
    bottom: '10%',
    right: '18%',
  },
  pillarColumn: {
    position: 'absolute',
    top: '2%',
    bottom: '2%',
    width: 66,
    alignItems: 'center',
    zIndex: 1,
  },
  pillarLeft: {
    left: 0,
  },
  pillarRight: {
    right: 0,
  },
  pillarCap: {
    width: 52,
    height: 16,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: '#f2c869',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  pillarCapFlower: {
    fontSize: 16,
    marginVertical: 1,
  },
  pillarBase: {
    width: 60,
    height: 18,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: '#f2c869',
    borderWidth: 1,
    borderColor: 'rgba(21,74,138,0.4)',
  },
  pillarBody: {
    flex: 1,
    width: 58,
    borderRadius: 10,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  pillarMotifRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
  },
  pillarFlower: {
    fontSize: 13,
  },
  pillarLeafGlyph: {
    fontSize: 10,
  },
  goldLeaf: {
    width: 7,
    height: 13,
    backgroundColor: '#e9c873',
    borderTopLeftRadius: 7,
    borderBottomRightRadius: 7,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  leafLeft: {
    transform: [{ rotate: '-45deg' }],
  },
  leafRight: {
    transform: [{ rotate: '45deg' }],
  },
  mantraGlass: {
    width: '100%',
    borderRadius: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(242,211,138,0.6)',
    backgroundColor: 'rgba(21,74,138,0.28)',
    paddingVertical: Spacing.four,
    paddingHorizontal: Spacing.three,
    overflow: 'hidden',
  },
  mantraSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '55%',
  },
  heroTitle: {
    textAlign: 'center',
    color: '#FFE9A8',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(4,16,43,0.55)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  heroSubtitle: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.8)',
  },
  murtiWrapper: {
    width: '62%',
    maxWidth: 240,
    alignItems: 'center',
  },
  glowRing: {
    position: 'absolute',
    top: '2%',
    width: 260,
    height: 260,
    borderRadius: 260,
    overflow: 'hidden',
  },
  murtiFrameGlass: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderTopLeftRadius: 130,
    borderTopRightRadius: 130,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    borderWidth: 3,
    borderColor: '#f2d38a',
    padding: Spacing.one,
    overflow: 'hidden',
  },
  murtiInner: {
    flex: 1,
    borderTopLeftRadius: 110,
    borderTopRightRadius: 110,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  murtiImage: {
    width: '100%',
    height: '100%',
  },
  murtiPedestal: {
    width: '70%',
    height: 12,
    marginTop: -6,
    borderRadius: 6,
    backgroundColor: '#7a5a20',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  dividerLine: {
    width: 40,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dividerGlyph: {
    fontSize: 16,
  },
  readButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginTop: Spacing.two,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.six,
    borderWidth: 1.5,
    borderColor: 'rgba(242,199,105,0.65)',
    backgroundColor: 'rgba(242,199,105,0.14)',
  },
  readButtonPressed: {
    backgroundColor: 'rgba(242,199,105,0.28)',
  },
  readButtonGlyph: {
    fontSize: 22,
  },
  readButtonText: {
    color: '#FFE9A8',
    fontSize: 18,
  },
  scrollHint: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.7)',
  },
  sections: {
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    gap: Spacing.four,
  },
  card: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(242,199,105,0.35)',
    paddingVertical: Spacing.four,
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
    overflow: 'hidden',
  },
  cardTitle: {
    color: '#FFE9A8',
  },
  cardBody: {
    color: 'rgba(255,255,255,0.82)',
  },
});
