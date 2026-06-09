import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card, Flag, Pill, SectionTitle } from '@/components/kit';
import { matchMissions, ui } from '@/content/de';
import { country, formatGermanDate, isNightKickoff, kickoffDate, matchById, team, venue } from '@/data';
import { useCountdown } from '@/hooks/use-countdown';
import { useProgress } from '@/state/progress';
import { colors, fonts, radius } from '@/theme';

export default function MatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const match = id ? matchById(id) : undefined;
  const finished = match?.status === 'finished';
  const countdown = useCountdown(match && !finished ? kickoffDate(match) : undefined);

  // Spiel geöffnet → beide Teams sind „entdeckt".
  const { markDiscovered } = useProgress();
  useEffect(() => {
    if (match) markDiscovered([match.home, match.away]);
  }, [match, markDiscovered]);

  if (!match) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>{ui.match.notFound}</Text>
          <Button label={`‹ ${ui.match.back}`} variant="sky" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  const v = venue(match.venue);

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={['#27344c', '#41587e']} style={styles.header}>
          <SafeAreaView edges={['top']}>
            <View style={styles.nav}>
              <Pressable onPress={() => router.back()} hitSlop={10}>
                <Text style={styles.back}>‹ {ui.match.back}</Text>
              </Pressable>
              <Pill bg="rgba(255,255,255,0.18)" color="#fff">
                Gruppe {match.group}
              </Pill>
            </View>

            <View style={styles.vs}>
              <TeamColumn code={match.home} />
              <View style={styles.center}>
                {finished ? (
                  <>
                    <Text style={styles.score}>
                      {match.score.home} – {match.score.away}
                    </Text>
                    <Text style={styles.centerSub}>{ui.match.result}</Text>
                  </>
                ) : (
                  <>
                    <Text style={styles.kickoff}>{match.time}</Text>
                    <Text style={styles.centerSub}>
                      {ui.match.kickoff}
                      {isNightKickoff(match.time) ? ' · 🌙' : ''}
                    </Text>
                  </>
                )}
              </View>
              <TeamColumn code={match.away} />
            </View>

            {countdown?.isFuture && (
              <View style={styles.countdown}>
                <CountUnit value={countdown.days} label={ui.match.days} />
                <CountUnit value={countdown.hours} label={ui.match.hours} />
                <CountUnit value={countdown.minutes} label={ui.match.minutes} />
              </View>
            )}

            <View style={styles.meta}>
              <Text style={styles.metaText}>📅 {formatGermanDate(match.date)}</Text>
              <Text style={styles.metaText}>📍 {v.city}</Text>
            </View>
            <Text style={styles.stadium}>🏟️ {v.stadium}</Text>
          </SafeAreaView>
        </LinearGradient>

        {/* Die Teams */}
        <View style={styles.pad}>
          <SectionTitle title={ui.match.teams} />
          <View style={{ gap: 12 }}>
            <TeamInfoCard code={match.home} />
            <TeamInfoCard code={match.away} />
          </View>
        </View>

        {/* Missionen */}
        <View style={styles.pad}>
          <SectionTitle title={ui.match.missions} right={<Pill>{`0 / ${matchMissions.length}`}</Pill>} />
          <View style={{ gap: 11 }}>
            {matchMissions.map((m) => (
              <Card key={m.title} style={styles.mission}>
                <View style={styles.missionIcon}>
                  <Text style={{ fontSize: 22 }}>{m.icon}</Text>
                </View>
                <Text style={styles.missionTitle}>{m.title}</Text>
                <Text style={styles.missionTodo}>⭕</Text>
              </Card>
            ))}
            <View style={styles.reward}>
              <Text style={{ fontSize: 28 }}>🏅</Text>
              <Text style={styles.rewardText}>{ui.match.missionsReward}</Text>
            </View>
          </View>
        </View>

        {/* Schau-Modus */}
        <View style={styles.pad}>
          <Pressable
            onPress={() => router.push({ pathname: '/spiele/[id]/watch', params: { id: match.id } })}
            style={({ pressed }) => (pressed ? { opacity: 0.9 } : null)}>
            <LinearGradient colors={['#9b8fe0', '#b0a6e6']} style={styles.watch}>
              <View style={styles.watchHead}>
                <Text style={styles.watchTitle}>👀 {ui.match.watching}</Text>
                <Text style={styles.watchOpen}>›</Text>
              </View>
              <Text style={styles.watchDesc}>{ui.match.watchingDesc}</Text>
            </LinearGradient>
          </Pressable>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

function TeamColumn({ code }: { code: string }) {
  const t = team(code);
  return (
    <View style={styles.teamCol}>
      <Flag emoji={t.flag} size={40} />
      <Text style={styles.teamColName} numberOfLines={1}>
        {t.name}
      </Text>
    </View>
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

function TeamInfoCard({ code }: { code: string }) {
  const t = team(code);
  const c = country(code);
  return (
    <Card style={styles.infoCard}>
      <View style={styles.infoHead}>
        <Flag emoji={t.flag} size={30} />
        <Text style={styles.infoName}>{t.name}</Text>
        <Pill>Gruppe {t.group}</Pill>
      </View>

      {c ? (
        <>
          <View style={styles.factRow}>
            <Fact label={ui.match.continent} value={c.continent} />
            <Fact label={ui.match.capital} value={c.capital} />
          </View>
          {c.funFacts[0] && <Text style={styles.infoFact}>{c.funFacts[0]}</Text>}
        </>
      ) : (
        <Text style={styles.infoFact}>Mehr Infos folgen bald. ✨</Text>
      )}

      <Button
        label={`🧭 ${ui.match.exploreCountry}`}
        variant="grass"
        onPress={() => router.push({ pathname: '/pass/[code]', params: { code } })}
      />
    </Card>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fact}>
      <Text style={styles.factLabel}>{label}</Text>
      <Text style={styles.factValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingBottom: 8 },
  pad: { paddingHorizontal: 18 },

  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  notFoundText: { fontFamily: fonts.display, fontSize: 17, color: colors.ink },

  // Header
  header: { paddingHorizontal: 18, paddingBottom: 22, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  nav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  back: { fontFamily: fonts.body, color: '#fff', fontSize: 16 },
  vs: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 },
  teamCol: { flex: 1, alignItems: 'center', gap: 7 },
  teamColName: { fontFamily: fonts.display, color: '#fff', fontSize: 15, textAlign: 'center' },
  center: { alignItems: 'center', paddingHorizontal: 8 },
  kickoff: { fontFamily: fonts.display, color: '#fff', fontSize: 30, lineHeight: 34 },
  score: { fontFamily: fonts.display, color: '#fff', fontSize: 34, lineHeight: 38 },
  centerSub: { fontFamily: fonts.body, color: '#fff', fontSize: 11, opacity: 0.8, marginTop: 3 },
  countdown: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 16 },
  countUnit: {
    width: 62,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.26)',
    alignItems: 'center',
  },
  countValue: { fontFamily: fonts.display, color: '#fff', fontSize: 24, lineHeight: 28 },
  countLabel: { fontFamily: fonts.body, color: '#fff', fontSize: 9, opacity: 0.85, textTransform: 'uppercase', letterSpacing: 1 },
  meta: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 16 },
  metaText: { fontFamily: fonts.body, color: '#fff', fontSize: 12, opacity: 0.95 },
  stadium: { fontFamily: fonts.body, color: '#fff', fontSize: 12, opacity: 0.95, textAlign: 'center', marginTop: 5 },

  // Team info cards
  infoCard: { padding: 16, gap: 12 },
  infoHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  infoName: { fontFamily: fonts.display, fontSize: 18, color: colors.ink, flex: 1 },
  factRow: { flexDirection: 'row', gap: 10 },
  fact: { flex: 1, backgroundColor: colors.paper, borderRadius: radius.sm, padding: 10 },
  factLabel: { fontFamily: fonts.body, fontSize: 11, color: colors.inkSoft, textTransform: 'uppercase' },
  factValue: { fontFamily: fonts.body, fontSize: 14, color: colors.ink, marginTop: 2 },
  infoFact: { fontFamily: fonts.bodyRegular, fontSize: 13.5, color: colors.inkSoft, lineHeight: 20 },

  // Missions
  mission: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 13 },
  missionIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: colors.skyTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  missionTitle: { fontFamily: fonts.body, flex: 1, fontSize: 15, color: colors.ink },
  missionTodo: { fontSize: 20 },
  reward: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.goldTint,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#ffe09a',
    padding: 14,
  },
  rewardText: { fontFamily: fonts.body, flex: 1, fontSize: 13.5, color: '#8a6a16' },

  // Watching mode
  watch: { borderRadius: radius.lg, padding: 18 },
  watchHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  watchTitle: { fontFamily: fonts.display, color: '#fff', fontSize: 18 },
  watchOpen: { color: '#fff', fontSize: 24 },
  watchDesc: { fontFamily: fonts.body, color: '#fff', fontSize: 13.5, opacity: 0.95, marginTop: 6, lineHeight: 19 },
});
