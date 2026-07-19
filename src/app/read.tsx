import { useRouter } from 'expo-router';

import { SpiritualTextReader } from '@/components/spiritual-text-reader';

// Sample stuti shown in the reader — replace with the actual chalisa/stotra text as needed.
const SAMPLE_VERSES = [
  'हे नाथ करुणा के सागर, चरणों में शीश झुकाऊँ।\nभव-बाधा हर लो प्रभुवर, तेरे ही गुण गाऊँ।',
  'श्री हरिवंश चरण सरसीरुह, हिय में सदा बसाऊँ।\nप्रेम-सहित सुमिरन करके, जीवन सफल बनाऊँ।',
  'राधावल्लभ युगल छवि, नैनन में समाई।\nजहाँ देखूँ वहीं दिखे, दोऊ की झलक सुहाई।',
  'सत्संग में मन रम जाए, कीर्तन में सुधि खोऊँ।\nसेवा ही जीवन का सार, यही वरदान मैं माँगूँ।',
  'शरणागत हूँ चरणन की, और न कछु जानूँ।\nहरिवंश चरण सरनम, यही रटूँ यही गाऊँ।',
];

export default function ReadScreen() {
  const router = useRouter();

  return (
    <SpiritualTextReader
      title="श्री हरिवंश स्तुति"
      subtitle="नित्य पाठ हेतु"
      verses={SAMPLE_VERSES}
      onClose={() => router.back()}
    />
  );
}
