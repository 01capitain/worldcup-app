import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { colors, fonts, radius, shadow } from '@/theme';

export function Card({
  children,
  style,
  onPress,
}: {
  children: ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
}) {
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [styles.card, style, pressed && { opacity: 0.85 }]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Pill({
  children,
  bg = colors.skyTint,
  color = colors.inkSoft,
}: {
  children: ReactNode;
  bg?: string;
  color?: string;
}) {
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      <Text style={[styles.pillText, { color }]}>{children}</Text>
    </View>
  );
}

export function Flag({ emoji, size = 26 }: { emoji: string; size?: number }) {
  return (
    <View
      style={[
        styles.flag,
        { width: size + 6, height: size + 6, borderRadius: size > 40 ? 14 : 8 },
      ]}>
      <Text style={{ fontSize: size }}>{emoji}</Text>
    </View>
  );
}

export function Button({
  label,
  onPress,
  variant = 'sky',
}: {
  label: string;
  onPress?: () => void;
  variant?: 'sky' | 'grass' | 'white' | 'gold';
}) {
  const bg = {
    sky: colors.sky,
    grass: colors.grassDeep,
    white: colors.white,
    gold: colors.goldDeep,
  }[variant];
  const fg = variant === 'white' ? colors.skyDeep : variant === 'gold' ? '#4a3500' : colors.white;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btn, { backgroundColor: bg, opacity: pressed ? 0.85 : 1 }]}>
      <Text style={[styles.btnText, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

export function SectionTitle({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionTitleText}>{title}</Text>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow.card,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 11,
  },
  pillText: { fontFamily: fonts.body, fontSize: 12 },
  flag: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  btn: {
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { fontFamily: fonts.display, fontSize: 17 },
  sectionTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  sectionTitleText: { fontFamily: fonts.display, fontSize: 20, color: colors.ink },
});
