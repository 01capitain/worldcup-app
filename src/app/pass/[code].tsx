import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BadgeView } from '@/components/badge-view';
import { CountryQuiz } from '@/components/country-quiz';
import { FindChallenge } from '@/components/find-challenge';
import { Button, Card, Flag, Pill, SectionTitle } from '@/components/kit';
import { pass } from '@/content/de';
import { country, quiz, team } from '@/data';
import { countryBadge } from '@/data/badges';
import { useProgress } from '@/state/progress';
import { colors, fonts, radius } from '@/theme';

export default function PassportDetail() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { openPassport, markQuizPassed, countryState, progressOf } = useProgress();
  const [quizVisible, setQuizVisible] = useState(false);
  const [findVisible, setFindVisible] = useState(false);

  // Pass geöffnet → „erkundet".
  useEffect(() => {
    if (code) openPassport(code);
  }, [code, openPassport]);

  if (!code) return null;
  const t = team(code);
  const c = country(code);
  const p = progressOf(code);
  const state = countryState(code);
  const badge = countryBadge(code);
  const questions = quiz(code);

  const stamps = [p.explored, p.foundOnMap, p.quizPassed].filter(Boolean).length;
  const statePill =
    state === 'completed'
      ? { label: `🥇 ${pass.states.completed}`, bg: colors.gold, color: '#4a3500' }
      : { label: pass.states.explored, bg: 'rgba(255,255,255,0.25)', color: '#fff' };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={['#63ad84', '#87c9a4']} style={styles.header}>
          <SafeAreaView edges={['top']}>
            <View style={styles.nav}>
              <Pressable onPress={() => router.back()} hitSlop={10}>
                <Text style={styles.back}>‹ {pass.title}</Text>
              </Pressable>
              <Pill bg={statePill.bg} color={statePill.color}>
                {statePill.label}
              </Pill>
            </View>
            <View style={styles.id}>
              <Flag emoji={t.flag} size={46} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{t.name}</Text>
                <Text style={styles.sub}>
                  {c?.continent ?? '—'} · Gruppe {t.group}
                </Text>
              </View>
            </View>
            <View style={styles.stampRow}>
              <Text style={styles.stampText}>Stempel: {stamps} / 3</Text>
              <View style={styles.stampDots}>
                {[0, 1, 2].map((i) => (
                  <View key={i} style={[styles.stampDot, i < stamps && styles.stampDotOn]} />
                ))}
              </View>
            </View>
          </SafeAreaView>
        </LinearGradient>

        {c ? (
          <>
            {/* Steckbrief */}
            <View style={styles.pad}>
              <SectionTitle title="📖 Steckbrief" />
              <Card style={styles.factCard}>
                <View style={styles.factGrid}>
                  <Fact label={pass.facts.capital} value={c.capital} />
                  <Fact label={pass.facts.population} value={c.population} />
                  <Fact label={pass.facts.language} value={c.language} />
                  <Fact label={pass.facts.currency} value={c.currency} />
                </View>
              </Card>
            </View>

            {/* Geografie */}
            <View style={styles.pad}>
              <SectionTitle title={`🗺️ ${pass.geography}`} />
              <Card style={styles.sectionCard}>
                <Text style={styles.label}>{pass.neighbors}</Text>
                {c.neighbors.length ? (
                  <View style={styles.chipsRow}>
                    {c.neighbors.map((n) => (
                      <View key={n} style={styles.nb}>
                        <Text style={styles.nbText}>{n}</Text>
                      </View>
                    ))}
                  </View>
                ) : (
                  <Text style={styles.body}>{pass.noNeighbors}</Text>
                )}
              </Card>
            </View>

            {/* Fußball */}
            <View style={styles.pad}>
              <SectionTitle title={`⚽ ${pass.football}`} />
              <Card style={styles.sectionCard}>
                <FootRow label={pass.nickname} value={c.football.nickname} />
                <FootRow label={pass.famousPlayer} value={c.football.famousPlayer} />
                <FootRow label={pass.bestWorldCup} value={c.football.bestWorldCup} />
                <Text style={styles.body}>{c.football.fact}</Text>
              </Card>
            </View>

            {/* Wusstest du */}
            {c.funFacts.length > 0 && (
              <View style={styles.pad}>
                <SectionTitle title={`💡 ${pass.funFacts}`} />
                <Card style={styles.sectionCard}>
                  {c.funFacts.map((f, i) => (
                    <Text key={i} style={styles.body}>
                      • {f}
                    </Text>
                  ))}
                </Card>
              </View>
            )}
          </>
        ) : (
          <View style={styles.pad}>
            <Card style={styles.sectionCard}>
              <Text style={styles.body}>Infos folgen bald. ✨</Text>
            </Card>
          </View>
        )}

        {/* Fortschritt / Checkliste */}
        <View style={styles.pad}>
          <SectionTitle title={`✅ ${pass.checklist}`} />
          <Card style={styles.sectionCard}>
            <CheckItem done={!!p.explored} label={pass.cl.read} />
            <CheckItem done={!!p.foundOnMap} label={pass.cl.map} />
            {!p.foundOnMap && (
              <Button label={pass.findOnMap} variant="sky" onPress={() => setFindVisible(true)} />
            )}
            <CheckItem done={!!p.quizPassed} label={pass.cl.quiz} />
            {!p.quizPassed && questions.length > 0 && (
              <Button label={pass.startQuiz} variant="sky" onPress={() => setQuizVisible(true)} />
            )}
          </Card>
        </View>

        {/* Badge */}
        {badge && (
          <View style={styles.pad}>
            <Card style={styles.badgeCard}>
              <BadgeView badge={badge} state={state === 'completed' ? 'earned' : 'available'} size="large" />
              <Text style={styles.badgeHint}>
                {state === 'completed' ? '🎉 Abzeichen verdient!' : pass.badgeHint}
              </Text>
            </Card>
          </View>
        )}

        <View style={{ height: 22 }} />
      </ScrollView>

      <CountryQuiz
        visible={quizVisible}
        questions={questions}
        countryName={t.name}
        onClose={() => setQuizVisible(false)}
        onPassed={() => markQuizPassed(code)}
      />

      <FindChallenge visible={findVisible} code={code} onClose={() => setFindVisible(false)} />
    </View>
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

function FootRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.footRow}>
      <Text style={styles.footLabel}>{label}</Text>
      <Text style={styles.footValue}>{value}</Text>
    </View>
  );
}

function CheckItem({ done, label }: { done: boolean; label: string }) {
  return (
    <View style={styles.checkItem}>
      <View style={[styles.checkBox, done && styles.checkBoxOn]}>
        <Text style={styles.checkMark}>{done ? '✓' : ''}</Text>
      </View>
      <Text style={[styles.checkLabel, !done && { color: colors.inkSoft }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingBottom: 8 },
  pad: { paddingHorizontal: 18 },

  header: { paddingHorizontal: 18, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  nav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  back: { fontFamily: fonts.body, color: '#fff', fontSize: 16 },
  id: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 14 },
  name: { fontFamily: fonts.display, color: '#fff', fontSize: 26 },
  sub: { fontFamily: fonts.body, color: '#fff', fontSize: 13, opacity: 0.95, marginTop: 2 },
  stampRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 },
  stampText: { fontFamily: fonts.body, color: '#fff', fontSize: 13 },
  stampDots: { flexDirection: 'row', gap: 8 },
  stampDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.3)' },
  stampDotOn: { backgroundColor: '#fff' },

  factCard: { padding: 14 },
  factGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  fact: { flexGrow: 1, flexBasis: '46%', backgroundColor: colors.paper, borderRadius: radius.sm, padding: 11 },
  factLabel: { fontFamily: fonts.body, fontSize: 11, color: colors.inkSoft, textTransform: 'uppercase' },
  factValue: { fontFamily: fonts.body, fontSize: 15, color: colors.ink, marginTop: 2 },

  sectionCard: { padding: 16, gap: 9 },
  label: { fontFamily: fonts.body, fontSize: 12, color: colors.inkSoft, textTransform: 'uppercase' },
  body: { fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.inkSoft, lineHeight: 21 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  nb: { backgroundColor: colors.skyTint, borderRadius: 999, paddingVertical: 6, paddingHorizontal: 11 },
  nbText: { fontFamily: fonts.body, fontSize: 12, color: colors.skyDeep },
  footRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  footLabel: { fontFamily: fonts.body, fontSize: 13, color: colors.inkSoft },
  footValue: { fontFamily: fonts.body, fontSize: 14, color: colors.ink, flexShrink: 1, textAlign: 'right' },

  checkItem: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 2 },
  checkBox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: '#e7edf6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBoxOn: { backgroundColor: colors.grass },
  checkMark: { color: '#fff', fontFamily: fonts.display, fontSize: 15 },
  checkLabel: { fontFamily: fonts.body, fontSize: 15, color: colors.ink },

  badgeCard: { padding: 20, alignItems: 'center', gap: 10 },
  badgeHint: { fontFamily: fonts.body, fontSize: 13, color: colors.inkSoft, textAlign: 'center' },
});
