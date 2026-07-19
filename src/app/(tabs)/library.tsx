import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { SPIRITUAL_TEXTS } from '@/constants/spiritual-texts';
import { MaxContentWidth, Spacing } from '@/constants/theme';

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#04102b', '#0c2c5c', '#154a8a', '#e0a614', '#ffe27a']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View
        style={[
          styles.content,
          { paddingTop: insets.top + Spacing.six, paddingBottom: insets.bottom + Spacing.six },
        ]}>
        <ThemedText type="title" style={styles.heading}>
          पावन ग्रंथ
        </ThemedText>
        <ThemedText type="small" style={styles.subheading}>
          पाठ हेतु एक ग्रंथ चुनें
        </ThemedText>

        <View style={styles.list}>
          {SPIRITUAL_TEXTS.map((entry) => (
            <Pressable
              key={entry.slug}
              onPress={() => router.push(`/read/${entry.slug}`)}
              accessibilityRole="button"
              accessibilityLabel={entry.title}
              style={({ pressed }) => [styles.itemPressable, pressed && styles.itemPressed]}>
              <BlurView intensity={30} tint="light" style={styles.item}>
                <ThemedText style={styles.itemIcon}>{entry.icon}</ThemedText>
                <View style={styles.itemTextGroup}>
                  <ThemedText type="subtitle" style={styles.itemTitle}>
                    {entry.title}
                  </ThemedText>
                  <ThemedText type="small" style={styles.itemSubtitle}>
                    {entry.subtitle}
                  </ThemedText>
                </View>
                <ThemedText style={styles.itemChevron}>›</ThemedText>
              </BlurView>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#04102b',
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
  },
  heading: {
    textAlign: 'center',
    color: '#FFE9A8',
    fontSize: 30,
    lineHeight: 38,
  },
  subheading: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.75)',
    marginBottom: Spacing.four,
  },
  list: {
    gap: Spacing.three,
  },
  itemPressable: {
    borderRadius: Spacing.four,
  },
  itemPressed: {
    opacity: 0.75,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(242,199,105,0.4)',
    paddingVertical: Spacing.four,
    paddingHorizontal: Spacing.four,
    overflow: 'hidden',
  },
  itemIcon: {
    fontSize: 30,
  },
  itemTextGroup: {
    flex: 1,
    gap: Spacing.half,
  },
  itemTitle: {
    color: '#FFFBF2',
    fontSize: 20,
    lineHeight: 26,
  },
  itemSubtitle: {
    color: 'rgba(255,255,255,0.75)',
  },
  itemChevron: {
    color: '#FFE9A8',
    fontSize: 26,
  },
});
