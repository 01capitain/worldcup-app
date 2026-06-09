import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card, Flag, Pill, SectionTitle } from '@/components/kit';
import { MatchCard } from '@/components/match-card';
import { useCountdown } from '@/hooks/use-countdown';
import { spotlight, ui } from '@/content/de';
import {
  country,
  formatGermanDate,
  germanyNextMatch,
  germanyNextOpponent,
  germanyNextOpponentCode,
  kickoffDate,
  nextMatchDay,
  team,
  todayMatches,
  venue,
  yesterdayMatches,
} from '@/data';
import { colors, fonts, radius } from '@/theme';

export default function HomeScreen() {
  const openMatch = (id: string) => router.push({ pathname: '/spiele/[id]', params: { id } });
  const gm = germanyNextMatch;
  const countdown = useCountdown(gm ? kickoffDate(gm) : undefined);

  // Heute Spiele? Sonst den nächsten Spieltag zeigen.
  const hasToday = todayMatches.length > 0;
  const dayMatches = hasToday ? todayMatches : nextMatchDay?.matches ?? [];
  const dayTitle = hasToday ? ui.home.todayMatches : ui.home.nextMatches;
  const daySubtitle = !hasToday && nextMatchDay ? formatGermanDate(nextMatchDay.date) : null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Begrüßung */}
        <View style={styles.pad}>
          <Text style={styles.h1}>{ui.home.greeting} 👋⚽</Text>
        </View>

        {/* Deutschland-Banner */}
        {gm && (
          <LinearGradient
            colors={['#5d88c2', '#7ea7da', '#93b7e4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.hero}>
            <View style={styles.heroRow}>
              <Text style={styles.heroGroup}>Gruppe {gm.group}</Text>
            </View>

            <View style={styles.vs}>
              <TeamColumn code={gm.home} />
              <Text style={styles.vsText}>VS</Text>
              <TeamColumn code={gm.away} />
            </View>

            {countdown && (
              <View style={styles.countdown}>
                <CountUnit value={countdown.days} label={ui.home.days} />
                <CountUnit value={countdown.hours} label={ui.home.hours} />
                <CountUnit value={countdown.minutes} label={ui.home.minutes} />
              </View>
            )}

            <View style={styles.heroMeta}>
              <Text style={styles.heroMetaText}>📍 {venue(gm.venue).city}</Text>
              <Text style={styles.heroMetaText}>🏟️ {venue(gm.venue).stadium}</Text>
            </View>

            <Button label={`🎯 ${ui.home.prepare}`} variant="white" onPress={() => openMatch(gm.id)} />
          </LinearGradient>
        )}

        {/* Spiele heute (oder nächster Spieltag) */}
        <View style={styles.pad}>
          <SectionTitle
            title={dayTitle}
            right={
              daySubtitle ? (
                <Pill>{daySubtitle}</Pill>
              ) : (
                <Pill>{ui.home.games(dayMatches.length)}</Pill>
              )
            }
          />
          <View style={styles.list}>
            {dayMatches.map((m) => (
              <MatchCard key={m.id} match={m} onPress={() => openMatch(m.id)} />
            ))}
          </View>
        </View>

        {/* Gestern (mit Ergebnis) */}
        {yesterdayMatches.length > 0 && (
          <View style={styles.pad}>
            <SectionTitle title={ui.home.yesterday} right={<Pill>{ui.home.results}</Pill>} />
            <View style={styles.list}>
              {yesterdayMatches.map((m) => (
                <MatchCard key={m.id} match={m} onPress={() => openMatch(m.id)} />
              ))}
            </View>
          </View>
        )}

        {/* Länder-Tipp */}
        <View style={styles.pad}>
          <SectionTitle title={ui.home.spotlight} />
        </View>
        <Card style={styles.spotlight}>
          <LinearGradient colors={['#87c9a4', '#74bd95']} style={styles.spotlightBanner}>
            <View style={styles.stamp}>
              <Text style={styles.stampText}>{ui.home.discover}</Text>
            </View>
            <Flag emoji={germanyNextOpponent?.flag ?? '🌍'} size={30} />
          </LinearGradient>
          <View style={styles.spotlightBody}>
            <Text style={styles.spotlightTitle}>{germanyNextOpponent?.name ?? 'Land entdecken'}</Text>
            <Text style={styles.spotlightFact}>
              {(germanyNextOpponentCode && country(germanyNextOpponentCode)?.funFacts[0]) ?? spotlight.fact}
            </Text>
            <Button
              label={`🧭 ${ui.home.exploreCountry}`}
              variant="grass"
              onPress={() =>
                germanyNextOpponentCode
                  ? router.push({ pathname: '/pass/[code]', params: { code: germanyNextOpponentCode } })
                  : router.push('/pass')
              }
            />
          </View>
        </Card>

        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function TeamColumn({ code }: { code: string }) {
  const t = team(code);
  return (
    <View style={styles.vsTeam}>
      <Flag emoji={t.flag} size={42} />
      <Text style={styles.vsName}>{t.name}</Text>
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

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingBottom: 8 },
  pad: { paddingHorizontal: 18 },
  h1: { fontFamily: fonts.display, fontSize: 27, color: colors.ink, marginTop: 8 },

  // Hero
  hero: { marginHorizontal: 18, marginTop: 14, borderRadius: radius.xl, padding: 20 },
  heroRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  heroGroup: { fontFamily: fonts.body, color: '#fff', fontSize: 12, opacity: 0.9 },
  vs: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14, marginVertical: 14 },
  vsTeam: { flex: 1, alignItems: 'center', gap: 6 },
  vsName: { fontFamily: fonts.display, color: '#fff', fontSize: 15, textAlign: 'center' },
  vsText: { fontFamily: fonts.display, color: '#fff', fontSize: 18, opacity: 0.85 },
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
  countValue: { fontFamily: fonts.display, color: '#fff', fontSize: 26, lineHeight: 30 },
  countLabel: { fontFamily: fonts.body, color: '#fff', fontSize: 10, opacity: 0.85, textTransform: 'uppercase', letterSpacing: 1 },
  heroMeta: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 14 },
  heroMetaText: { fontFamily: fonts.body, color: '#fff', fontSize: 12, opacity: 0.95 },

  // Match list
  list: { gap: 11 },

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
  stampText: { fontFamily: fonts.display, color: '#fff', fontSize: 11, letterSpacing: 1 },
  spotlightBody: { padding: 16 },
  spotlightTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.ink },
  spotlightFact: { fontFamily: fonts.bodyRegular, fontSize: 13.5, color: colors.inkSoft, lineHeight: 20, marginVertical: 8 },
});
