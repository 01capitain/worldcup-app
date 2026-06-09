import { StyleSheet, Text, View } from 'react-native';

import { type BadgeDefinition } from '@/data/badges';
import { colors, fonts } from '@/theme';

export type BadgeState = 'locked' | 'available' | 'earned';

const SIZES = { small: 56, medium: 76, large: 104 };

/**
 * Eine wiederverwendbare Badge-Sticker-Darstellung (siehe badge-design-system.md).
 * Nur der „earned"-Zustand nutzt Gold. Bildschirme stylen Badges NICHT selbst.
 */
export function BadgeView({
  badge,
  state,
  size = 'medium',
}: {
  badge: BadgeDefinition;
  state: BadgeState;
  size?: keyof typeof SIZES;
}) {
  const d = SIZES[size];
  const earned = state === 'earned';

  const base =
    state === 'earned'
      ? { backgroundColor: colors.gold, borderColor: colors.goldDeep }
      : state === 'available'
        ? { backgroundColor: colors.skyTint, borderColor: colors.sky }
        : { backgroundColor: '#eef1f6', borderColor: colors.line };

  return (
    <View style={[styles.wrap, { width: d + 24 }]}>
      <View style={[styles.circle, base, { width: d, height: d, borderRadius: d / 2 }]}>
        <Text style={{ fontSize: d * 0.42, opacity: state === 'locked' ? 0.35 : 1 }}>
          {state === 'locked' ? '🔒' : badge.icon}
        </Text>
        {earned && (
          <View style={styles.ribbon}>
            <Text style={styles.ribbonText}>⭐</Text>
          </View>
        )}
      </View>
      <Text
        style={[styles.title, { color: earned ? colors.ink : colors.inkSoft }]}
        numberOfLines={2}>
        {badge.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 6 },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    shadowColor: '#16233a',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  ribbon: { position: 'absolute', top: -6, right: -6 },
  ribbonText: { fontSize: 18 },
  title: { fontFamily: fonts.body, fontSize: 12, textAlign: 'center' },
});
