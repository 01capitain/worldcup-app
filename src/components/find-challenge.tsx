import { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/kit';
import { mapUi } from '@/content/de';
import { allCountryCodes, continentOf, team } from '@/data';
import { useProgress } from '@/state/progress';
import { colors, fonts, radius } from '@/theme';

/**
 * „Finde das Land" – kleines Spiel: aus den Ländern desselben Kontinents die richtige
 * Flagge antippen. Richtig → markFoundOnMap. Vom Länderpass aus geöffnet.
 */
export function FindChallenge({
  visible,
  code,
  onClose,
}: {
  visible: boolean;
  code: string;
  onClose: () => void;
}) {
  const { markFoundOnMap } = useProgress();
  const [result, setResult] = useState<'none' | 'correct' | 'wrong'>('none');

  const peers = useMemo(() => {
    const list = allCountryCodes.filter((c) => continentOf(c) === continentOf(code));
    return list
      .map((c) => ({ c, r: Math.random() }))
      .sort((a, b) => a.r - b.r)
      .map((x) => x.c);
    // neu mischen, wenn sich Ziel oder Sichtbarkeit ändert
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, visible]);

  function answer(picked: string) {
    if (picked === code) {
      markFoundOnMap(code);
      setResult('correct');
    } else {
      setResult('wrong');
    }
  }
  function close() {
    setResult('none');
    onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={close}>
      <View style={styles.wrap}>
        <View style={styles.sheet}>
          {result === 'correct' ? (
            <>
              <Text style={styles.bigEmoji}>🎉</Text>
              <Text style={styles.title}>{mapUi.findCorrect}</Text>
              <Text style={styles.sub}>
                {team(code).flag} {team(code).name}
              </Text>
              <Button label={mapUi.cancel} variant="grass" onPress={close} />
            </>
          ) : (
            <>
              <Text style={styles.title}>{mapUi.findTitle}</Text>
              <Text style={styles.prompt}>{mapUi.findPrompt(team(code).name)}</Text>
              {result === 'wrong' && <Text style={styles.wrong}>{mapUi.findWrong}</Text>}
              <View style={styles.grid}>
                {peers.map((c) => (
                  <Pressable key={c} onPress={() => answer(c)} style={styles.flagBtn}>
                    <Text style={styles.flagBig}>{team(c).flag}</Text>
                  </Pressable>
                ))}
              </View>
              <Pressable onPress={close} hitSlop={8}>
                <Text style={styles.cancel}>{mapUi.cancel}</Text>
              </Pressable>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: 'rgba(20,30,50,0.45)', justifyContent: 'flex-end' },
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
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.ink, textAlign: 'center' },
  sub: { fontFamily: fonts.body, fontSize: 16, color: colors.inkSoft },
  prompt: { fontFamily: fonts.body, fontSize: 16, color: colors.inkSoft, textAlign: 'center' },
  wrong: { fontFamily: fonts.body, fontSize: 14, color: colors.coral },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginVertical: 6 },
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
