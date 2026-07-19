import { LinearGradient } from 'expo-linear-gradient';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';

const PILLAR_ROWS = [0, 1, 2, 3, 4, 5, 6];
const FLOWER_VARIANTS = ['🌺', '🌸', '🌷', '🪷', '🌼', '🌸', '🌺'];

function GoldLeaf({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.goldLeaf, style]} />;
}

export type PillarColumnProps = {
  mirrored?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Decorative flower/gold-leaf laden temple pillar. Renders absolutely positioned
 * to the left/right edge of its nearest positioned ancestor unless overridden. */
export function PillarColumn({ mirrored, style }: PillarColumnProps) {
  return (
    <View
      pointerEvents="none"
      style={[styles.pillarColumn, mirrored ? styles.pillarRight : styles.pillarLeft, style]}>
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

const styles = StyleSheet.create({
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
    paddingVertical: 8,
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
});
