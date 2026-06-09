import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CountryChip } from '@/components/country-chip';
import { ProgressStats } from '@/components/progress-stats';
import { pass } from '@/content/de';
import { countriesByContinent } from '@/data';
import { colors, fonts } from '@/theme';

const CONTINENTS = countriesByContinent();

export default function PassOverview() {
  const open = (code: string) => router.push({ pathname: '/pass/[code]', params: { code } });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.h1}>{pass.title} 🛂</Text>
        <Text style={styles.sub}>{pass.subtitle}</Text>

        <ProgressStats />

        {/* Länder nach Kontinent */}
        {CONTINENTS.map(({ continent, codes }) => (
          <View key={continent} style={{ marginTop: 18 }}>
            <Text style={styles.continent}>{continent}</Text>
            <View style={styles.grid}>
              {codes.map((code) => (
                <CountryChip key={code} code={code} onPress={() => open(code)} />
              ))}
            </View>
          </View>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingHorizontal: 18, paddingBottom: 24 },
  h1: { fontFamily: fonts.display, fontSize: 27, color: colors.ink, marginTop: 6 },
  sub: { fontFamily: fonts.body, fontSize: 14, color: colors.inkSoft, marginTop: 2, marginBottom: 14 },
  continent: { fontFamily: fonts.display, fontSize: 18, color: colors.ink, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
