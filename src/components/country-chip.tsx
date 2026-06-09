import { Pressable, StyleSheet, Text, View } from 'react-native';

import { team } from '@/data';
import { COUNTRY_STATE_COLOR, useProgress } from '@/state/progress';
import { colors, fonts, radius } from '@/theme';

/**
 * Länder-Chip für Pass-Übersicht und Karte.
 * `mystery`: unbekannte Länder als „???" zeigen (Entdecker-Gefühl auf der Karte).
 */
export function CountryChip({
  code,
  onPress,
  mystery = false,
}: {
  code: string;
  onPress: () => void;
  mystery?: boolean;
}) {
  const t = team(code);
  const { countryState } = useProgress();
  const state = countryState(code);
  const color = COUNTRY_STATE_COLOR[state];
  const hidden = mystery && state === 'unknown';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.chip, { borderLeftColor: color }, pressed && { opacity: 0.8 }]}>
      <Text style={styles.flag}>{hidden ? '❔' : t.flag}</Text>
      <Text style={styles.name} numberOfLines={1}>
        {hidden ? '???' : t.name}
      </Text>
      {state === 'completed' && <Text style={styles.star}>⭐</Text>}
      {state === 'explored' && <View style={[styles.dot, { backgroundColor: color }]} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexGrow: 1,
    flexBasis: '46%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: colors.card,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.line,
    borderLeftWidth: 5,
    paddingVertical: 11,
    paddingHorizontal: 12,
  },
  flag: { fontSize: 22 },
  name: { fontFamily: fonts.body, fontSize: 14, color: colors.ink, flexShrink: 1 },
  star: { marginLeft: 'auto', fontSize: 14 },
  dot: { marginLeft: 'auto', width: 9, height: 9, borderRadius: 5 },
});
