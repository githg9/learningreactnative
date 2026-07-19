import { useLocalSearchParams, useRouter } from 'expo-router';

import { SpiritualTextReader } from '@/components/spiritual-text-reader';
import { SPIRITUAL_TEXTS } from '@/constants/spiritual-texts';

export default function ReadScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();

  const entry = SPIRITUAL_TEXTS.find((item) => item.slug === slug) ?? SPIRITUAL_TEXTS[0];

  return (
    <SpiritualTextReader
      title={entry.title}
      subtitle={entry.subtitle}
      verses={entry.verses}
      onClose={() => router.back()}
    />
  );
}
