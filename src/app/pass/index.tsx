import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CountryChip } from '@/components/country-chip';
import { Card } from '@/components/kit';
import { pass } from '@/content/de';
import { countriesByContinent } from '@/data';
import { useProgress } from '@/state/progress';
import { colors, fonts } from '@/theme';

const CONTINENTS = countriesByContinent();

export default function PassOverview() {
  const { counts } = useProgress();
  const open = (code: string) => router.push({ pathname: '/pass/[code]', params: { code } });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.h1}>{pass.title} 🛂</Text>
        <Text style={styles.sub}>{pass.subtitle}</Text>

        {/* Fortschritt */}
        <View style={styles.stats}>
          <Stat n={counts.discovered} label={pass.stats.discovered} color={colors.sky} />
          <Stat n={counts.explored} label={pass.stats.explored} color={colors.grass} />
          <Stat n={counts.completed} label={pass.stats.completed} color={colors.goldDeep} />
          <Stat n={counts.badges} label={pass.stats.badges} color={colors.grape} emoji="🏅" />
        </View>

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

function Stat({ n, label, color, emoji }: { n: number; label: string; color: string; emoji?: string }) {
  return (
    <Card style={styles.stat}>
      <Text style={[styles.statN, { color }]}>{emoji ? `${emoji} ${n}` : n}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingHorizontal: 18, paddingBottom: 24 },
  h1: { fontFamily: fonts.display, fontSize: 27, color: colors.ink, marginTop: 6 },
  sub: { fontFamily: fonts.body, fontSize: 14, color: colors.inkSoft, marginTop: 2, marginBottom: 14 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: { flexGrow: 1, flexBasis: '46%', padding: 14, alignItems: 'center' },
  statN: { fontFamily: fonts.display, fontSize: 26 },
  statLabel: { fontFamily: fonts.body, fontSize: 12, color: colors.inkSoft, marginTop: 2 },
  continent: { fontFamily: fonts.display, fontSize: 18, color: colors.ink, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
