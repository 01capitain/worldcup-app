import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CountryChip } from '@/components/country-chip';
import { Button } from '@/components/kit';
import { ProgressStats } from '@/components/progress-stats';
import { mapUi } from '@/content/de';
import { allCountryCodes, continentOf, countriesByContinent, team } from '@/data';
import { COUNTRY_STATE_COLOR, useProgress } from '@/state/progress';
import { colors, fonts, radius } from '@/theme';

const CONTINENTS = countriesByContinent();

export default function KarteScreen() {
  const params = useLocalSearchParams<{ find?: string }>();
  const { markFoundOnMap, progressOf } = useProgress();

  const [findCode, setFindCode] = useState<string | null>(null);
  const [result, setResult] = useState<'none' | 'correct' | 'wrong'>('none');

  // Deep-Link aus dem Pass: ?find=CODE startet die Suche.
  useEffect(() => {
    const f = Array.isArray(params.find) ? params.find[0] : params.find;
    if (f) startFind(f);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.find]);

  function startFind(code?: string) {
    setResult('none');
    if (code) {
      setFindCode(code);
      return;
    }
    const candidates = allCountryCodes.filter((c) => !progressOf(c).foundOnMap);
    if (candidates.length === 0) {
      setFindCode('__done__');
      return;
    }
    setFindCode(candidates[Math.floor(Math.random() * candidates.length)]);
  }

  function close() {
    setFindCode(null);
    setResult('none');
  }

  function answer(code: string) {
    if (!findCode) return;
    if (code === findCode) {
      markFoundOnMap(findCode);
      setResult('correct');
    } else {
      setResult('wrong');
    }
  }

  // Mitspieler (gleicher Kontinent), zufällig gemischt – nur wenn aktiv.
  const peers = useMemo(() => {
    if (!findCode || findCode === '__done__') return [];
    const list = allCountryCodes.filter((c) => continentOf(c) === continentOf(findCode));
    return list
      .map((c) => ({ c, r: Math.random() }))
      .sort((a, b) => a.r - b.r)
      .map((x) => x.c);
  }, [findCode]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.h1}>{mapUi.title} 🗺️</Text>
        <Text style={styles.sub}>{mapUi.subtitle}</Text>

        <ProgressStats />

        {/* Legende */}
        <View style={styles.legend}>
          <LegendDot color={COUNTRY_STATE_COLOR.unknown} label={mapUi.legend.unknown} />
          <LegendDot color={COUNTRY_STATE_COLOR.discovered} label={mapUi.legend.discovered} />
          <LegendDot color={COUNTRY_STATE_COLOR.explored} label={mapUi.legend.explored} />
          <LegendDot color={COUNTRY_STATE_COLOR.completed} label={mapUi.legend.completed} />
        </View>

        {/* Finde-ein-Land */}
        <View style={{ marginTop: 6, marginBottom: 4 }}>
          <Button label={mapUi.findStart} variant="gold" onPress={() => startFind()} />
        </View>

        {/* Sammelalbum nach Kontinent */}
        {CONTINENTS.map(({ continent, codes }) => (
          <View key={continent} style={{ marginTop: 18 }}>
            <Text style={styles.continent}>{continent}</Text>
            <View style={styles.grid}>
              {codes.map((code) => (
                <CountryChip
                  key={code}
                  code={code}
                  mystery
                  onPress={() => router.push({ pathname: '/pass/[code]', params: { code } })}
                />
              ))}
            </View>
          </View>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Finde-das-Land Challenge */}
      <Modal visible={findCode !== null} animationType="slide" transparent onRequestClose={close}>
        <View style={styles.modalWrap}>
          <View style={styles.sheet}>
            {findCode === '__done__' ? (
              <>
                <Text style={styles.bigEmoji}>🏅</Text>
                <Text style={styles.sheetTitle}>{mapUi.findDoneAll}</Text>
                <Button label={mapUi.cancel} variant="grass" onPress={close} />
              </>
            ) : result === 'correct' && findCode ? (
              <>
                <Text style={styles.bigEmoji}>🎉</Text>
                <Text style={styles.sheetTitle}>{mapUi.findCorrect}</Text>
                <Text style={styles.sheetSub}>{team(findCode).flag} {team(findCode).name}</Text>
                <Button label={mapUi.cancel} variant="grass" onPress={close} />
              </>
            ) : (
              findCode && (
                <>
                  <Text style={styles.sheetTitle}>{mapUi.findTitle}</Text>
                  <Text style={styles.prompt}>{mapUi.findPrompt(team(findCode).name)}</Text>
                  {result === 'wrong' && <Text style={styles.wrong}>{mapUi.findWrong}</Text>}
                  <View style={styles.flagGrid}>
                    {peers.map((code) => (
                      <Pressable key={code} onPress={() => answer(code)} style={styles.flagBtn}>
                        <Text style={styles.flagBig}>{team(code).flag}</Text>
                      </Pressable>
                    ))}
                  </View>
                  <Pressable onPress={close} hitSlop={8}>
                    <Text style={styles.cancel}>{mapUi.cancel}</Text>
                  </Pressable>
                </>
              )
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendSwatch, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { paddingHorizontal: 18, paddingBottom: 24 },
  h1: { fontFamily: fonts.display, fontSize: 27, color: colors.ink, marginTop: 6 },
  sub: { fontFamily: fonts.body, fontSize: 14, color: colors.inkSoft, marginTop: 2, marginBottom: 14 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 14, marginBottom: 14 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendSwatch: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: '#fff' },
  legendText: { fontFamily: fonts.body, fontSize: 11.5, color: colors.inkSoft },
  continent: { fontFamily: fonts.display, fontSize: 18, color: colors.ink, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },

  modalWrap: { flex: 1, backgroundColor: 'rgba(20,30,50,0.45)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.paper,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 40,
    alignItems: 'center',
    gap: 12,
  },
  bigEmoji: { fontSize: 64 },
  sheetTitle: { fontFamily: fonts.display, fontSize: 22, color: colors.ink, textAlign: 'center' },
  sheetSub: { fontFamily: fonts.body, fontSize: 16, color: colors.inkSoft },
  prompt: { fontFamily: fonts.body, fontSize: 16, color: colors.inkSoft, textAlign: 'center' },
  wrong: { fontFamily: fonts.body, fontSize: 14, color: colors.coral },
  flagGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginVertical: 6 },
  flagBtn: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagBig: { fontSize: 34 },
  cancel: { fontFamily: fonts.body, fontSize: 14, color: colors.inkSoft, marginTop: 4 },
});
