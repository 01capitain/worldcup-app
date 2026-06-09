import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card, Flag, Pill, SectionTitle } from '@/components/kit';
import {
  germanyNextMatch as gm,
  spotlight,
  todayMatches,
  ui,
  yesterdayMatches,
  type Match,
} from '@/content/de';
import { colors, radius } from '@/theme';

export default function HomeScreen() {
  const goMatch = () => router.push('/spiele');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Begrüßung */}
        <View style={styles.pad}>
          <Text style={styles.eyebrow}>DONNERSTAG, 11. JUNI · SPIELTAG 3</Text>
          <Text style={styles.h1}>{ui.home.greeting} 👋⚽</Text>
        </View>

        {/* Deutschland-Banner */}
        <LinearGradient
          colors={['#5d88c2', '#7ea7da', '#93b7e4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}>
          <View style={styles.heroRow}>
            <Pill bg="rgba(255,255,255,0.2)" color="#fff">
              🇩🇪 {ui.home.germanyNext}
            </Pill>
            <Text style={styles.heroGroup}>{gm.group}</Text>
          </View>

          <View style={styles.vs}>
            <View style={styles.vsTeam}>
              <Flag emoji={gm.home.flag} size={42} />
              <Text style={styles.vsName}>{gm.home.name}</Text>
            </View>
            <Text style={styles.vsText}>VS</Text>
            <View style={styles.vsTeam}>
              <Flag emoji={gm.away.flag} size={42} />
              <Text style={styles.vsName}>{gm.away.name}</Text>
            </View>
          </View>

          <View style={styles.countdown}>
            <CountUnit value={gm.countdown.days} label={ui.home.days} />
            <CountUnit value={gm.countdown.hours} label={ui.home.hours} />
            <CountUnit value={gm.countdown.minutes} label={ui.home.minutes} />
          </View>

          <View style={styles.heroMeta}>
            <Text style={styles.heroMetaText}>📍 {gm.city}</Text>
            <Text style={styles.heroMetaText}>🏟️ {gm.stadium}</Text>
          </View>

          <Button label={`🎯 ${ui.home.prepare}`} variant="white" onPress={goMatch} />
        </LinearGradient>

        {/* Spiele heute */}
        <View style={styles.pad}>
          <SectionTitle
            title={ui.home.todayMatches}
            right={<Pill>{ui.home.games(todayMatches.length)}</Pill>}
          />
          <View style={styles.list}>
            {todayMatches.map((m) => (
              <MatchCard key={m.id} match={m} onPress={goMatch} />
            ))}
          </View>
        </View>

        {/* Gestern (mit Ergebnis) */}
        <View style={styles.pad}>
          <SectionTitle title={ui.home.yesterday} right={<Pill>{ui.home.results}</Pill>} />
          <View style={styles.list}>
            {yesterdayMatches.map((m) => (
              <MatchCard key={m.id} match={m} result onPress={goMatch} />
            ))}
          </View>
        </View>

        {/* Länder-Tipp */}
        <View style={styles.pad}>
          <SectionTitle title={ui.home.spotlight} />
        </View>
        <Card style={styles.spotlight}>
          <LinearGradient colors={['#87c9a4', '#74bd95']} style={styles.spotlightBanner}>
            <View style={styles.stamp}>
              <Text style={styles.stampText}>{ui.home.discover}</Text>
            </View>
            <Flag emoji={spotlight.flag} size={30} />
          </LinearGradient>
          <View style={styles.spotlightBody}>
            <Text style={styles.spotlightTitle}>{spotlight.country}</Text>
            <Text style={styles.spotlightFact}>{spotlight.fact}</Text>
            <Button
              label={`🧭 ${ui.home.exploreCountry}`}
              variant="grass"
              onPress={() => router.push('/pass')}
            />
          </View>
        </Card>

        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function CountUnit({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.countUnit}>
      <Text style={styles.countValue}>{value}</Text>
      <Text style={styles.countLabel}>{label}</Text>
    </View>
  );
}

function MatchCard({
  match,
  result,
  onPress,
}: {
  match: Match;
  result?: boolean;
  onPress?: () => void;
}) {
  return (
    <Card style={StyleSheet.flatten([styles.mcard, result && styles.mcardResult])}>
      <View style={styles.mcardTime}>
        <Text style={styles.mcardTimeBig}>{match.time}</Text>
        <Text style={styles.mcardTimeSub}>{result ? ui.home.final : ui.home.localTime}</Text>
      </View>
      <View style={styles.mcardTeams}>
        <TeamRow team={match.home} score={match.homeScore} />
        <TeamRow team={match.away} score={match.awayScore} />
      </View>
      <Text style={styles.chev} onPress={onPress}>
        ›
      </Text>
    </Card>
  );
}

function TeamRow({ team, score }: { team: { name: string; flag: string }; score?: number }) {
  return (
    <View style={styles.teamRow}>
      <Flag emoji={team.flag} size={18} />
      <Text style={styles.teamName}>{team.name}</Text>
      {score !== undefined && <Text style={styles.teamScore}>{score}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingBottom: 8 },
  pad: { paddingHorizontal: 18 },
  eyebrow: { fontSize: 12, fontWeight: '800', letterSpacing: 1.2, color: colors.inkSoft, marginTop: 6 },
  h1: { fontSize: 26, fontWeight: '800', color: colors.ink, marginTop: 2 },

  // Hero
  hero: {
    marginHorizontal: 18,
    marginTop: 12,
    borderRadius: radius.xl,
    padding: 20,
  },
  heroRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroGroup: { color: '#fff', fontSize: 12, fontWeight: '800', opacity: 0.9 },
  vs: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14, marginVertical: 14 },
  vsTeam: { flex: 1, alignItems: 'center', gap: 6 },
  vsName: { color: '#fff', fontSize: 15, fontWeight: '800' },
  vsText: { color: '#fff', fontSize: 18, fontWeight: '800', opacity: 0.85 },
  countdown: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 14 },
  countUnit: {
    width: 64,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
  },
  countValue: { color: '#fff', fontSize: 24, fontWeight: '800', lineHeight: 26 },
  countLabel: { color: '#fff', fontSize: 10, fontWeight: '700', opacity: 0.85, textTransform: 'uppercase', letterSpacing: 1 },
  heroMeta: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 14 },
  heroMetaText: { color: '#fff', fontSize: 12, fontWeight: '700', opacity: 0.95 },

  // Match list
  list: { gap: 11 },
  mcard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 13 },
  mcardResult: { backgroundColor: '#fbfcfe' },
  mcardTime: {
    width: 54,
    borderRightWidth: 1,
    borderRightColor: colors.line,
    paddingRight: 12,
    alignItems: 'center',
  },
  mcardTimeBig: { fontSize: 19, fontWeight: '800', color: colors.ink },
  mcardTimeSub: { fontSize: 10, fontWeight: '800', color: colors.inkSoft, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2 },
  mcardTeams: { flex: 1, gap: 8 },
  teamRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  teamName: { fontSize: 15, fontWeight: '800', color: colors.ink },
  teamScore: { marginLeft: 'auto', fontSize: 17, fontWeight: '800', color: colors.ink },
  chev: { fontSize: 26, color: colors.inkSoft, fontWeight: '400' },

  // Spotlight
  spotlight: { marginHorizontal: 18, overflow: 'hidden', padding: 0 },
  spotlightBanner: { height: 120, justifyContent: 'flex-end', padding: 12 },
  stamp: {
    position: 'absolute',
    top: 12,
    right: 12,
    transform: [{ rotate: '8deg' }],
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.9)',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  stampText: { color: '#fff', fontWeight: '800', fontSize: 11, letterSpacing: 1 },
  spotlightBody: { padding: 16 },
  spotlightTitle: { fontSize: 19, fontWeight: '800', color: colors.ink },
  spotlightFact: { fontSize: 13.5, color: colors.inkSoft, lineHeight: 20, marginVertical: 8 },
});
