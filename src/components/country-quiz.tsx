import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/kit';
import { quizUi } from '@/content/de';
import { type QuizQuestion } from '@/data';
import { colors, fonts, radius } from '@/theme';

/**
 * Länder-Quiz als Vollbild-Modal. Bestehen = alle Fragen richtig (beliebig oft versuchen).
 * Eine falsche Antwort zeigt Feedback, blockiert aber nicht — richtig tippen schaltet weiter.
 */
export function CountryQuiz({
  visible,
  questions,
  countryName,
  onClose,
  onPassed,
}: {
  visible: boolean;
  questions: QuizQuestion[];
  countryName: string;
  onClose: () => void;
  onPassed: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const q = questions[index];
  const isLast = index === questions.length - 1;

  function reset() {
    setIndex(0);
    setPicked(null);
    setDone(false);
  }
  function handleClose() {
    reset();
    onClose();
  }
  function pick(choice: string) {
    setPicked(choice);
  }
  function advance() {
    if (isLast) {
      setDone(true);
      onPassed();
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }

  const correct = picked !== null && picked === q?.correctAnswer;
  const wrong = picked !== null && picked !== q?.correctAnswer;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={handleClose}>
      <SafeAreaView style={styles.safe}>
        {done || !q ? (
          <View style={styles.center}>
            <Text style={styles.bigEmoji}>🏆</Text>
            <Text style={styles.doneTitle}>{quizUi.done}</Text>
            <Text style={styles.doneHint}>{quizUi.doneHint}</Text>
            <View style={{ height: 16 }} />
            <Button label={quizUi.close} variant="grass" onPress={handleClose} />
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.scroll}>
            <View style={styles.head}>
              <Text style={styles.country}>{countryName}</Text>
              <Pressable onPress={handleClose} hitSlop={10}>
                <Text style={styles.close}>✕</Text>
              </Pressable>
            </View>
            <Text style={styles.progress}>{quizUi.progress(index + 1, questions.length)}</Text>

            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(index / questions.length) * 100}%` }]} />
            </View>

            <Text style={styles.question}>{q.question}</Text>

            <View style={styles.choices}>
              {q.choices.map((choice) => {
                const isPicked = picked === choice;
                const showCorrect = picked !== null && choice === q.correctAnswer;
                return (
                  <Pressable
                    key={choice}
                    onPress={() => pick(choice)}
                    disabled={correct}
                    style={[
                      styles.choice,
                      showCorrect && styles.choiceCorrect,
                      isPicked && wrong && styles.choiceWrong,
                    ]}>
                    <Text
                      style={[
                        styles.choiceText,
                        (showCorrect || (isPicked && wrong)) && { color: '#fff' },
                      ]}>
                      {choice}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {correct && <Text style={styles.feedbackOk}>{quizUi.correct}</Text>}
            {wrong && <Text style={styles.feedbackNo}>{quizUi.wrong}</Text>}

            {correct && <Button label={quizUi.next} variant="grass" onPress={advance} />}
          </ScrollView>
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { padding: 22, gap: 14 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 8 },
  bigEmoji: { fontSize: 72 },
  doneTitle: { fontFamily: fonts.display, fontSize: 26, color: colors.ink },
  doneHint: { fontFamily: fonts.bodyRegular, fontSize: 15, color: colors.inkSoft, textAlign: 'center' },

  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  country: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
  close: { fontSize: 22, color: colors.inkSoft, fontFamily: fonts.body },
  progress: { fontFamily: fonts.body, fontSize: 13, color: colors.inkSoft },
  progressBar: { height: 10, borderRadius: 999, backgroundColor: '#e9eef6', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 999, backgroundColor: colors.grass },

  question: { fontFamily: fonts.display, fontSize: 21, color: colors.ink, marginTop: 6 },
  choices: { gap: 11 },
  choice: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  choiceCorrect: { backgroundColor: colors.grassDeep, borderColor: colors.grassDeep },
  choiceWrong: { backgroundColor: colors.coral, borderColor: colors.coral },
  choiceText: { fontFamily: fonts.body, fontSize: 16, color: colors.ink },
  feedbackOk: { fontFamily: fonts.display, fontSize: 16, color: colors.grassDeep, textAlign: 'center' },
  feedbackNo: { fontFamily: fonts.body, fontSize: 15, color: colors.coral, textAlign: 'center' },
});
