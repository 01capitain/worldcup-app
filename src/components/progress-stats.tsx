import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/kit';
import { pass } from '@/content/de';
import { useProgress } from '@/state/progress';
import { colors, fonts } from '@/theme';

/** Globale Fortschrittsanzeige (Entdeckt/Erkundet/Geschafft/Abzeichen). */
export function ProgressStats() {
  const { counts } = useProgress();
  return (
    <View style={styles.stats}>
      <Stat n={counts.discovered} label={pass.stats.discovered} color={colors.sky} />
      <Stat n={counts.explored} label={pass.stats.explored} color={colors.grass} />
      <Stat n={counts.completed} label={pass.stats.completed} color={colors.goldDeep} />
      <Stat n={counts.badges} label={pass.stats.badges} color={colors.grape} emoji="🏅" />
    </View>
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
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: { flexGrow: 1, flexBasis: '46%', padding: 14, alignItems: 'center' },
  statN: { fontFamily: fonts.display, fontSize: 26 },
  statLabel: { fontFamily: fonts.body, fontSize: 12, color: colors.inkSoft, marginTop: 2 },
});
