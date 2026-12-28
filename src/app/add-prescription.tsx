import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  gray: '#71817C',
};

const patients = ['مريض تجريبي 1', 'مريض تجريبي 2', 'مريض تجريبي 3'];
const timeOptions = ['صباحًا', 'ظهرًا', 'مساءً'];

export default function AddPrescription() {
  const router = useRouter();
  const [patient, setPatient] = useState('');
  const [medicine, setMedicine] = useState('');
  const [dose, setDose] = useState('');
  const [times, setTimes] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const toggleTime = (time: string) => {
    setTimes((current) =>
      current.includes(time)
        ? current.filter((item) => item !== time)
        : [...current, time]
    );
  };

  const savePrescription = () => {
    if (!patient || !medicine.trim() || !dose.trim() || times.length === 0) {
      Alert.alert(
        'بيانات ناقصة',
        'يرجى اختيار المريض، وكتابة اسم الدواء والجرعة، واختيار موعد واحد على الأقل.'
      );
      return;
    }

    const orderedTimes = timeOptions.filter((time) => times.includes(time));

    Alert.alert(
      'مراجعة الوصفة',
      `المريض: ${patient}\nالدواء: ${medicine.trim()}\nالجرعة: ${dose.trim()}\nالمواعيد: ${orderedTimes.join('، ')}\nملاحظات: ${notes.trim() || 'لا يوجد'}`,
      [
        { text: 'تعديل', style: 'cancel' },
        {
          text: 'تأكيد',
          onPress: () =>
            Alert.alert(
              'نسخة تجريبية',
              'تمت مراجعة الوصفة، لكنها لم تُحفظ لأن التطبيق غير مربوط بالخادم بعد.',
              [{ text: 'حسنًا', onPress: () => router.back() }]
            ),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
          accessibilityRole="button"
        >
          <Text style={styles.backText}>→ العودة</Text>
        </Pressable>

        <Text style={styles.title}>إضافة وصفة طبية</Text>
        <Text style={styles.subtitle}>بيانات تجريبية</Text>

        <Text style={styles.label}>المريض</Text>
        {patients.map((name) => {
          const selected = patient === name;

          return (
            <Pressable
              key={name}
              onPress={() => setPatient(name)}
              style={[styles.option, selected && styles.optionSelected]}
              accessibilityRole="button"
              accessibilityState={{ selected }}
            >
              <Text style={styles.optionText}>
                {selected ? `✓ ${name}` : name}
              </Text>
            </Pressable>
          );
        })}

        <Text style={styles.label}>اسم الدواء</Text>
        <TextInput
          style={styles.input}
          value={medicine}
          onChangeText={setMedicine}
          placeholder="اكتب اسم الدواء"
          placeholderTextColor={COLORS.gray}
        />

        <Text style={styles.label}>الجرعة</Text>
        <TextInput
          style={styles.input}
          value={dose}
          onChangeText={setDose}
          placeholder="اكتب الجرعة كما يحددها الطبيب"
          placeholderTextColor={COLORS.gray}
        />

        <Text style={styles.label}>المواعيد</Text>
        <View style={styles.timesRow}>
          {timeOptions.map((time) => {
            const selected = times.includes(time);

            return (
              <Pressable
                key={time}
                onPress={() => toggleTime(time)}
                style={[styles.timeOption, selected && styles.optionSelected]}
                accessibilityRole="button"
                accessibilityState={{ selected }}
              >
                <Text style={styles.optionText}>
                  {selected ? `✓ ${time}` : time}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>ملاحظات (اختياري)</Text>
        <TextInput
          style={[styles.input, styles.notesInput]}
          value={notes}
          onChangeText={setNotes}
          placeholder="تعليمات إضافية للمريض"
          placeholderTextColor={COLORS.gray}
          multiline
        />

        <Pressable
          style={styles.saveButton}
          onPress={savePrescription}
          accessibilityRole="button"
        >
          <Text style={styles.saveButtonText}>مراجعة الوصفة</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  content: {
    padding: 22,
    paddingTop: 45,
    paddingBottom: 45,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
  },
  backText: {
    color: COLORS.teal,
    fontSize: 17,
    fontWeight: '600',
  },
  title: {
    color: COLORS.teal,
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 15,
  },
  subtitle: {
    color: COLORS.gray,
    fontSize: 16,
    textAlign: 'right',
    marginTop: 7,
  },
  label: {
    color: COLORS.teal,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 22,
    marginBottom: 10,
  },
  option: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    minHeight: 58,
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  optionSelected: {
    borderColor: COLORS.teal,
    backgroundColor: '#E8F2EB',
  },
  optionText: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    minHeight: 60,
    paddingHorizontal: 16,
    fontSize: 18,
    color: COLORS.text,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  notesInput: {
    minHeight: 110,
    paddingTop: 16,
    textAlignVertical: 'top',
  },
  timesRow: {
    flexDirection: 'row-reverse',
    gap: 10,
  },
  timeOption: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    minHeight: 58,
    justifyContent: 'center',
  },
  saveButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 17,
    minHeight: 65,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
  },
});
