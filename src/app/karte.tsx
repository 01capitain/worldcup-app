import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Rect } from 'react-native-svg';

import { ProgressStats } from '@/components/progress-stats';
import { mapUi } from '@/content/de';
import { team } from '@/data';
import { MAP_H, MAP_W, PINS, WORLD_PATHS } from '@/data/geo';
import { COUNTRY_STATE_COLOR, useProgress } from '@/state/progress';
import { colors, fonts } from '@/theme';

const OCEAN = '#cfe6ff';
const LAND = '#e3e9f1';

export default function KarteScreen() {
  const { countryState } = useProgress();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.h1}>{mapUi.title} 🗺️</Text>
        <Text style={styles.sub}>{mapUi.subtitle}</Text>

        <ProgressStats />

        <View style={styles.legend}>
          <LegendDot color={COUNTRY_STATE_COLOR.discovered} label={mapUi.legend.discovered} />
          <LegendDot color={COUNTRY_STATE_COLOR.explored} label={mapUi.legend.explored} />
          <LegendDot color={COUNTRY_STATE_COLOR.completed} label={mapUi.legend.completed} />
        </View>

        {/* Echte Weltkarte – horizontal scrollbar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.mapScroll}
          contentContainerStyle={{ width: MAP_W, height: MAP_H }}>
          <View style={{ width: MAP_W, height: MAP_H }}>
            <Svg width={MAP_W} height={MAP_H}>
              <Rect x={0} y={0} width={MAP_W} height={MAP_H} fill={OCEAN} />
              {WORLD_PATHS.map((p) => {
                const state = p.code ? countryState(p.code) : 'unknown';
                const fill = p.code && state !== 'unknown' ? COUNTRY_STATE_COLOR[state] : LAND;
                return <Path key={p.id} d={p.d} fill={fill} stroke="#ffffff" strokeWidth={0.4} />;
              })}
            </Svg>

            {/* Pins */}
            {PINS.map(({ code, x, y }) => {
              const state = countryState(code);
              const known = state !== 'unknown';
              return (
                <Pressable
                  key={code}
                  onPress={() => router.push({ pathname: '/pass/[code]', params: { code } })}
                  style={[
                    styles.pin,
                    { left: x - 15, top: y - 15, borderColor: COUNTRY_STATE_COLOR[state] },
                  ]}>
                  <Text style={styles.pinText}>{known ? team(code).flag : '❓'}</Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        <Text style={styles.hint}>← Wische über die Karte und tippe eine Flagge an →</Text>
        <View style={{ height: 20 }} />
      </ScrollView>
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
  scroll: { paddingBottom: 24 },
  h1: { fontFamily: fonts.display, fontSize: 27, color: colors.ink, marginTop: 6, paddingHorizontal: 18 },
  sub: { fontFamily: fonts.body, fontSize: 14, color: colors.inkSoft, marginTop: 2, marginBottom: 14, paddingHorizontal: 18 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 12, paddingHorizontal: 18 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendSwatch: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: '#fff' },
  legendText: { fontFamily: fonts.body, fontSize: 11.5, color: colors.inkSoft },

  mapScroll: { backgroundColor: OCEAN, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line },
  pin: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#fff',
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#16233a',
    shadowOpacity: 0.25,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 3,
  },
  pinText: { fontSize: 15 },
  hint: { fontFamily: fonts.body, fontSize: 12, color: colors.inkSoft, textAlign: 'center', marginTop: 10, paddingHorizontal: 18 },
});
