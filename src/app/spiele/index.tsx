import { router } from 'expo-router';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MatchCard } from '@/components/match-card';
import { ui } from '@/content/de';
import { formatGermanDate, matchesByDay, type Match } from '@/data';
import { colors, fonts } from '@/theme';

const sections = matchesByDay().map((d) => ({ title: d.date, data: d.matches }));

export default function ScheduleScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <SectionList
        sections={sections}
        keyExtractor={(m: Match) => m.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.h1}>{ui.schedule.title} 📅</Text>
            <Text style={styles.sub}>{ui.schedule.subtitle}</Text>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.dayHeader}>{formatGermanDate(section.title)}</Text>
        )}
        renderItem={({ item }) => (
          <MatchCard
            match={item}
            onPress={() => router.push({ pathname: '/spiele/[id]', params: { id: item.id } })}
          />
        )}
        SectionSeparatorComponent={() => <View style={{ height: 4 }} />}
        ItemSeparatorComponent={() => <View style={{ height: 11 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  list: { paddingHorizontal: 18, paddingBottom: 24 },
  header: { marginTop: 6, marginBottom: 8 },
  h1: { fontFamily: fonts.display, fontSize: 27, color: colors.ink },
  sub: { fontFamily: fonts.body, fontSize: 14, color: colors.inkSoft, marginTop: 2 },
  dayHeader: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.inkSoft,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 18,
    marginBottom: 10,
  },
});
