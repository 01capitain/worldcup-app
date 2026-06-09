import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { watchUi } from '@/content/de';
import { matchById, playerByNumber, team } from '@/data';
import { useProgress } from '@/state/progress';
import { fonts, radius } from '@/theme';

const DARK = '#0e1a2e';
const NUMBERS = Array.from({ length: 11 }, (_, i) => i + 1);

export default function WatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const match = id ? matchById(id) : undefined;
  const { foundNumbers, toggleNumber } = useProgress();
  const [side, setSide] = useState<'home' | 'away'>('home');

  if (!match) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.notFound}>Spiel nicht gefunden.</Text>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Text style={styles.done}>{watchUi.done}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const code = side === 'home' ? match.home : match.away;
  const t = team(code);
  const found = foundNumbers(match.id, code);
  const count = found.length;
  const allFound = count >= 11;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Text style={styles.done}>✕ {watchUi.done}</Text>
          </Pressable>
          <Text style={styles.title}>👀 {watchUi.title}</Text>
          <View style={{ width: 60 }} />
        </View>
        <Text style={styles.subtitle}>{watchUi.subtitle}</Text>

        {/* Team-Umschalter */}
        <View style={styles.toggle}>
          {(['home', 'away'] as const).map((s) => {
            const tc = team(s === 'home' ? match.home : match.away);
            const active = side === s;
            return (
              <Pressable
                key={s}
                onPress={() => setSide(s)}
                style={[styles.toggleBtn, active && styles.toggleBtnActive]}>
                <Text style={[styles.toggleText, active && styles.toggleTextActive]}>
                  {tc.flag} {tc.name}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Fortschritt */}
        <Text style={styles.count}>{watchUi.found(count, 11)}</Text>
        <View style={styles.bar}>
          <View style={[styles.barFill, { width: `${(count / 11) * 100}%` }]} />
        </View>

        {/* Nummern 1–11 */}
        <View style={styles.grid}>
          {NUMBERS.map((n) => {
            const isFound = found.includes(n);
            const player = playerByNumber(code, n);
            const surname = player?.name?.split(' ').slice(-1)[0];
            return (
              <Pressable
                key={n}
                onPress={() => toggleNumber(match.id, code, n)}
                style={[styles.tile, isFound && styles.tileFound]}>
                <Text style={[styles.tileNum, isFound && styles.tileNumFound]}>{n}</Text>
                {surname ? (
                  <Text style={[styles.tileName, isFound && styles.tileNameFound]} numberOfLines={1}>
                    {surname}
                  </Text>
                ) : null}
                {isFound && <Text style={styles.tileCheck}>✓</Text>}
              </Pressable>
            );
          })}
        </View>

        {/* Squad-Spotter */}
        {allFound ? (
          <View style={styles.badgeBanner}>
            <Text style={{ fontSize: 30 }}>🏆</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.badgeTitle}>{watchUi.squadTitle}</Text>
              <Text style={styles.badgeSub}>{watchUi.squadDone(t.name)}</Text>
            </View>
          </View>
        ) : (
          <Text style={styles.remaining}>{watchUi.remaining(11 - count)}</Text>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: DARK },
  scroll: { paddingHorizontal: 18, paddingBottom: 20 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  notFound: { color: '#fff', fontFamily: fonts.display, fontSize: 18 },

  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  done: { color: '#fff', fontFamily: fonts.body, fontSize: 15, opacity: 0.85 },
  title: { color: '#fff', fontFamily: fonts.display, fontSize: 18 },
  subtitle: { color: 'rgba(255,255,255,0.7)', fontFamily: fonts.body, fontSize: 13, textAlign: 'center', marginTop: 4 },

  toggle: { flexDirection: 'row', gap: 8, marginTop: 16 },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  toggleBtnActive: { backgroundColor: '#fff' },
  toggleText: { color: '#fff', fontFamily: fonts.display, fontSize: 14 },
  toggleTextActive: { color: DARK },

  count: { color: '#ffc83d', fontFamily: fonts.display, fontSize: 20, textAlign: 'center', marginTop: 18 },
  bar: { height: 14, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden', marginTop: 10 },
  barFill: { height: '100%', borderRadius: 999, backgroundColor: '#ffc83d' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 18, justifyContent: 'space-between' },
  tile: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.18)',
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileFound: { backgroundColor: '#2fbf6b', borderColor: '#5fe39a' },
  tileNum: { color: 'rgba(255,255,255,0.55)', fontFamily: fonts.display, fontSize: 28, lineHeight: 32 },
  tileNumFound: { color: '#fff' },
  tileName: { color: 'rgba(255,255,255,0.45)', fontFamily: fonts.body, fontSize: 9, marginTop: 2, paddingHorizontal: 3 },
  tileNameFound: { color: 'rgba(255,255,255,0.9)' },
  tileCheck: { position: 'absolute', top: 5, right: 7, color: '#fff', fontSize: 12, fontFamily: fonts.display },

  badgeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#ffc83d',
    borderRadius: radius.lg,
    padding: 16,
    marginTop: 20,
  },
  badgeTitle: { color: '#4a3500', fontFamily: fonts.display, fontSize: 17 },
  badgeSub: { color: '#7a5a10', fontFamily: fonts.body, fontSize: 13 },
  remaining: { color: 'rgba(255,255,255,0.7)', fontFamily: fonts.body, fontSize: 13, textAlign: 'center', marginTop: 18 },
});
