import { StyleSheet, Text, View } from 'react-native';

import { Card, Flag } from '@/components/kit';
import { isNightKickoff, team, type Match } from '@/data';
import { colors, fonts } from '@/theme';

export function MatchCard({ match, onPress }: { match: Match; onPress?: () => void }) {
  const finished = match.status === 'finished';
  return (
    <Card style={StyleSheet.flatten([styles.mcard, finished && styles.mcardFinished])} onPress={onPress}>
      <View style={styles.mcardTime}>
        <Text style={styles.mcardTimeBig} numberOfLines={1}>
          {match.time}
        </Text>
        {isNightKickoff(match.time) && <Text style={styles.mcardNight}>🌙 nachts</Text>}
      </View>
      <View style={styles.mcardTeams}>
        <TeamRow code={match.home} score={finished ? match.score.home : null} />
        <TeamRow code={match.away} score={finished ? match.score.away : null} />
      </View>
      <View style={styles.mcardRight}>
        <Text style={styles.mcardGroup} numberOfLines={1}>
          Gruppe {match.group}
        </Text>
        <Text style={styles.chev}>›</Text>
      </View>
    </Card>
  );
}

function TeamRow({ code, score }: { code: string; score: number | null }) {
  const t = team(code);
  return (
    <View style={styles.teamRow}>
      <Flag emoji={t.flag} size={18} />
      <Text style={styles.teamName} numberOfLines={1}>
        {t.name}
      </Text>
      {score !== null && <Text style={styles.teamScore}>{score}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  mcard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 13 },
  mcardFinished: { backgroundColor: '#fbfcfe' },
  mcardTime: {
    width: 64,
    borderRightWidth: 1,
    borderRightColor: colors.line,
    paddingRight: 12,
    alignItems: 'center',
  },
  mcardTimeBig: { fontFamily: fonts.display, fontSize: 17, color: colors.ink },
  mcardNight: { fontFamily: fonts.body, fontSize: 9, color: colors.inkSoft, marginTop: 2 },
  mcardTeams: { flex: 1, gap: 8 },
  teamRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  teamName: { fontFamily: fonts.body, fontSize: 15, color: colors.ink, flexShrink: 1 },
  teamScore: { fontFamily: fonts.display, marginLeft: 'auto', fontSize: 18, color: colors.ink, paddingLeft: 8 },
  mcardRight: { alignItems: 'flex-end', gap: 2 },
  mcardGroup: { fontFamily: fonts.body, fontSize: 10, color: colors.inkSoft, textAlign: 'right' },
  chev: { fontSize: 26, color: colors.inkSoft, fontWeight: '400' },
});
