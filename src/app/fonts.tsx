/**
 * TEMPORÄRER Schrift-Vergleich — zum Aussuchen des Font-Sets, danach wieder entfernen.
 * Zeigt dieselben Dummy-Texte in jeder Kandidaten-Kombi (Display + Fließtext).
 */
import {
  Baloo2_600SemiBold,
  Baloo2_700Bold,
  Baloo2_800ExtraBold,
  useFonts as useBaloo,
} from '@expo-google-fonts/baloo-2';
import { Fredoka_500Medium, Fredoka_600SemiBold, Fredoka_700Bold } from '@expo-google-fonts/fredoka';
import {
  Nunito_400Regular,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';
import {
  Quicksand_500Medium,
  Quicksand_600SemiBold,
  Quicksand_700Bold,
} from '@expo-google-fonts/quicksand';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/kit';
import { colors } from '@/theme';

type Sample = { id: string; label: string; display: string; body: string; note?: string };

const SAMPLES: Sample[] = [
  { id: 'baloo', label: '1 · Baloo 2 + Nunito', display: 'Baloo2_800ExtraBold', body: 'Nunito_700Bold', note: 'Wie in den Mockups' },
  { id: 'fredoka', label: '2 · Fredoka + Nunito', display: 'Fredoka_700Bold', body: 'Nunito_700Bold' },
  { id: 'quicksand', label: '3 · Quicksand', display: 'Quicksand_700Bold', body: 'Quicksand_600SemiBold' },
  { id: 'nunito', label: '4 · Nunito', display: 'Nunito_800ExtraBold', body: 'Nunito_700Bold' },
];

export default function FontsScreen() {
  const [loaded] = useBaloo({
    Baloo2_600SemiBold,
    Baloo2_700Bold,
    Baloo2_800ExtraBold,
    Nunito_400Regular,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Fredoka_500Medium,
    Fredoka_600SemiBold,
    Fredoka_700Bold,
    Quicksand_500Medium,
    Quicksand_600SemiBold,
    Quicksand_700Bold,
  });

  if (!loaded) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <ActivityIndicator color={colors.sky} />
          <Text style={styles.loading}>Schriften laden…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.h1}>Schrift wählen 🔤</Text>
        <Text style={styles.sub}>Dieselben Texte in jeder Variante. Achte auf ä ö ü ß und die Zahlen.</Text>

        {SAMPLES.map((s) => (
          <Card key={s.id} style={styles.card}>
            <View style={styles.cardHead}>
              <Text style={styles.cardLabel}>{s.label}</Text>
              {s.note ? <Text style={styles.cardNote}>{s.note}</Text> : null}
            </View>

            {/* Display: Begrüßung */}
            <Text style={[styles.greeting, { fontFamily: s.display }]}>Grüß dich, Emma! ⚽</Text>

            {/* Display: Countdown-Zahlen */}
            <Text style={[styles.countdown, { fontFamily: s.display }]}>02 : 14 : 30</Text>

            {/* Display: Matchup */}
            <Text style={[styles.matchup, { fontFamily: s.display }]}>Deutschland – Curaçao</Text>

            {/* Body */}
            <Text style={[styles.body, { fontFamily: s.body }]}>
              Spiele heute · Gruppe E · Anstoß 17:00. Wusstest du? Curaçao ist eine kleine
              Karibikinsel mit bunten Häusern direkt am Meer. 🏝️
            </Text>
          </Card>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  loading: { color: colors.inkSoft, fontWeight: '700' },
  scroll: { padding: 18, gap: 14 },
  h1: { fontSize: 26, fontWeight: '800', color: colors.ink },
  sub: { fontSize: 14, color: colors.inkSoft, fontWeight: '700', marginTop: -6 },
  card: { padding: 16, gap: 8 },
  cardHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
  cardLabel: { fontSize: 13, fontWeight: '800', color: colors.skyDeep, letterSpacing: 0.3 },
  cardNote: { fontSize: 11, fontWeight: '800', color: colors.grassDeep },
  greeting: { fontSize: 26, color: colors.ink },
  countdown: { fontSize: 34, color: colors.ink, letterSpacing: 1 },
  matchup: { fontSize: 20, color: colors.ink },
  body: { fontSize: 15, color: colors.inkSoft, lineHeight: 22, marginTop: 2 },
});
