
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  addMedication,
  MEDICINE_CATALOG,
  useCareState,
  type MedicineId,
} from '../services/caregiver-alerts';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  gray: '#71817C',
};

const timeOptions = [
  {
    label: 'صباحًا',
    time: '09:00 صباحًا',
    hour: 9,
    minute: 0,
  },
  {
    label: 'ظهرًا',
    time: '03:00 ظهرًا',
    hour: 15,
    minute: 0,
  },
  {
    label: 'مساءً',
    time: '08:00 مساءً',
    hour: 20,
    minute: 0,
  },
];

export default function AddPrescription() {
  const router = useRouter();
  const { medications } = useCareState();

  const [selectedMedicineId, setSelectedMedicineId] =
    useState<MedicineId | null>(null);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dose, setDose] = useState('');
  const [times, setTimes] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const selectedMedicine = MEDICINE_CATALOG.find(
    (medicine) => medicine.id === selectedMedicineId
  );

  const toggleTime = (time: string) => {
    setTimes((current) =>
      current.includes(time)
        ? current.filter((item) => item !== time)
        : [...current, time]
    );
  };

  const selectMedicine = (medicineId: MedicineId) => {
    setSelectedMedicineId(medicineId);
    setDropdownOpen(false);
  };

  const savePrescription = () => {
    if (!selectedMedicineId) {
      Alert.alert('اختيار الدواء', 'يرجى اختيار الدواء أولًا.');
      return;
    }

    if (!dose.trim()) {
      Alert.alert('الجرعة مطلوبة', 'يرجى كتابة الجرعة.');
      return;
    }

    if (times.length === 0) {
      Alert.alert(
        'المواعيد مطلوبة',
        'يرجى اختيار موعد واحد على الأقل.'
      );
      return;
    }

    const orderedTimes = timeOptions.filter((time) =>
      times.includes(time.label)
    );

    const schedules = orderedTimes.map((item) => ({
      label: item.label,
      time: item.time,
      hour: item.hour,
      minute: item.minute,
    }));

    Alert.alert(
      'مراجعة الدواء',
      `المريضة: أم أحمد\nالدواء: ${selectedMedicine?.name}\nالجرعة: ${dose.trim()}\nالمواعيد: ${orderedTimes
        .map((item) => item.label)
        .join('، ')}\nملاحظات: ${notes.trim() || 'لا يوجد'}`,
      [
        {
          text: 'تعديل',
          style: 'cancel',
        },
        {
          text: 'تأكيد الإضافة',
          onPress: () => {
            const saved = addMedication({
              medicineId: selectedMedicineId,
              dose: dose.trim(),
              notes: notes.trim(),
              schedules,
            });

            if (!saved) {
              Alert.alert(
                'لم تتم الإضافة',
                'هذا الدواء مسجل مسبقًا، أو تعذرت إضافته. راجع قائمة الأدوية.'
              );
              return;
            }

            Alert.alert(
              'تمت إضافة الدواء بنجاح ✅',
              `تمت إضافة ${selectedMedicine?.name} إلى قائمة أدوية أم أحمد.`,
              [
                {
                  text: 'حسنًا',
                  onPress: () => router.back(),
                },
              ]
            );
          },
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
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
            accessibilityRole="button"
          >
            <Text style={styles.backText}>→ العودة</Text>
          </Pressable>

          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>
              إضافة دواء جديد 💊
            </Text>
            <Text style={styles.subtitle}>
              اختر الدواء الموصوف لأم أحمد، ثم أدخل الجرعة والمواعيد.
            </Text>
          </View>
        </View>

        {/* Patient Information */}
        <View style={styles.patientCard}>
          <Text style={styles.patientLabel}>المريضة</Text>
          <Text style={styles.patientName}>أم أحمد</Text>
          <Text style={styles.patientDescription}>
            ملف المريضة الذي تتابعه بصفتك أحد أفراد العائلة
          </Text>
        </View>

        {/* Medicine Dropdown */}
        <Text style={styles.label}>اختيار الدواء</Text>

        <Pressable
          style={styles.dropdownButton}
          onPress={() => setDropdownOpen((current) => !current)}
          accessibilityRole="button"
          accessibilityState={{ expanded: dropdownOpen }}
        >
          {selectedMedicine ? (
            <View style={styles.selectedMedicine}>
              <Image
                source={selectedMedicine.image}
                style={styles.selectedImage}
                resizeMode="contain"
              />

              <View style={styles.selectedInfo}>
                <Text style={styles.selectedName}>
                  {selectedMedicine.name}
                </Text>
                <Text style={styles.selectedEnglish}>
                  {selectedMedicine.englishName}
                </Text>
              </View>
            </View>
          ) : (
            <Text style={styles.placeholder}>
              اضغط هنا لاختيار الدواء
            </Text>
          )}

          <Text style={styles.dropdownArrow}>
            {dropdownOpen ? '▲' : '▼'}
          </Text>
        </Pressable>

        {dropdownOpen && (
          <View style={styles.dropdownList}>
            {MEDICINE_CATALOG.map((medicine) => {
              const alreadyAdded = medications.some(
                (item) => item.medicineId === medicine.id
              );

              const isSelected =
                selectedMedicineId === medicine.id;

              return (
                <Pressable
                  key={medicine.id}
                  disabled={alreadyAdded}
                  onPress={() => selectMedicine(medicine.id)}
                  style={[
                    styles.dropdownItem,
                    isSelected && styles.dropdownItemSelected,
                    alreadyAdded && styles.dropdownItemDisabled,
                  ]}
                >
                  <Image
                    source={medicine.image}
                    style={styles.dropdownImage}
                    resizeMode="contain"
                  />

                  <View style={styles.dropdownInfo}>
                    <Text style={styles.dropdownName}>
                      {medicine.name}
                    </Text>

                    <Text style={styles.dropdownEnglish}>
                      {medicine.englishName}
                    </Text>

                    {alreadyAdded && (
                      <Text style={styles.addedLabel}>
                        تمت إضافته مسبقًا ✓
                      </Text>
                    )}
                  </View>

                  <Text style={styles.dropdownCheck}>
                    {alreadyAdded ? '✓' : isSelected ? '●' : '○'}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* Selected Medicine Preview */}
        {selectedMedicine && (
          <View style={styles.previewCard}>
            <Text style={styles.previewLabel}>
              الدواء المختار
            </Text>

            <Image
              source={selectedMedicine.image}
              style={styles.previewImage}
              resizeMode="contain"
            />

            <Text style={styles.previewName}>
              {selectedMedicine.name}
            </Text>

            <Pressable
              onPress={() => {
                setSelectedMedicineId(null);
                setDropdownOpen(true);
              }}
            >
              <Text style={styles.changeMedicine}>
                تغيير الدواء
              </Text>
            </Pressable>
          </View>
        )}

        {/* Dose */}
        <Text style={styles.label}>الجرعة</Text>

        <TextInput
          style={styles.input}
          value={dose}
          onChangeText={setDose}
          placeholder="اكتب الجرعة كما وردت في الوصفة"
          placeholderTextColor={COLORS.gray}
        />

        {/* Schedule */}
        <Text style={styles.label}>مواعيد تناول الدواء</Text>

        <View style={styles.timesRow}>
          {timeOptions.map((item) => {
            const selected = times.includes(item.label);

            return (
              <Pressable
                key={item.label}
                onPress={() => toggleTime(item.label)}
                style={[
                  styles.timeOption,
                  selected && styles.optionSelected,
                ]}
              >
                <Text style={styles.optionText}>
                  {selected ? `✓ ${item.label}` : item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Notes */}
        <Text style={styles.label}>ملاحظات (اختياري)</Text>

        <TextInput
          style={[styles.input, styles.notesInput]}
          value={notes}
          onChangeText={setNotes}
          placeholder="تعليمات إضافية للمريضة"
          placeholderTextColor={COLORS.gray}
          multiline
        />

        {/* Save */}
        <Pressable
          style={styles.saveButton}
          onPress={savePrescription}
          accessibilityRole="button"
        >
          <Text style={styles.saveButtonText}>
            مراجعة وإضافة الدواء
          </Text>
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
    paddingTop: 60,
    paddingBottom: 45,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 22,
  },

  headerTextContainer: {
    flex: 1,
    alignItems: 'flex-end',
    marginLeft: 12,
  },

  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.mint,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    minHeight: 46,
    justifyContent: 'center',
  },

  backText: {
    color: COLORS.teal,
    fontSize: 15,
    fontWeight: '700',
  },

  title: {
    color: COLORS.teal,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'right',
  },

  subtitle: {
    color: COLORS.gray,
    fontSize: 13,
    textAlign: 'right',
    marginTop: 7,
    lineHeight: 21,
  },

  // Patient Card
  patientCard: {
    backgroundColor: COLORS.teal,
    borderRadius: 18,
    padding: 20,
    marginTop: 8,
    alignItems: 'flex-end',
  },

  patientLabel: {
    color: COLORS.mint,
    fontSize: 15,
  },

  patientName: {
    color: COLORS.white,
    fontSize: 23,
    fontWeight: '800',
    marginTop: 5,
  },

  patientDescription: {
    color: COLORS.mint,
    fontSize: 14,
    marginTop: 7,
    textAlign: 'right',
  },

  // Labels
  label: {
    color: COLORS.teal,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 22,
    marginBottom: 10,
  },

  // Dropdown
  dropdownButton: {
    minHeight: 75,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.mint,
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  selectedMedicine: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },

  selectedImage: {
    width: 55,
    height: 55,
  },

  selectedInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },

  selectedName: {
    color: COLORS.teal,
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'right',
  },

  selectedEnglish: {
    color: COLORS.gray,
    fontSize: 12,
    marginTop: 4,
  },

  placeholder: {
    color: COLORS.gray,
    fontSize: 16,
    textAlign: 'right',
    flex: 1,
  },

  dropdownArrow: {
    fontSize: 16,
    color: COLORS.teal,
    marginLeft: 10,
  },

  dropdownList: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#E5EBE6',
  },

  dropdownItem: {
    minHeight: 82,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF0EA',
  },

  dropdownItemSelected: {
    backgroundColor: '#E8F2EB',
    borderRadius: 12,
  },

  dropdownItemDisabled: {
    opacity: 0.45,
  },

  dropdownImage: {
    width: 65,
    height: 65,
  },

  dropdownInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },

  dropdownName: {
    color: COLORS.teal,
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'right',
  },

  dropdownEnglish: {
    color: COLORS.gray,
    fontSize: 12,
    marginTop: 4,
  },

  addedLabel: {
    color: '#A63232',
    fontSize: 11,
    marginTop: 4,
    fontWeight: '700',
  },

  dropdownCheck: {
    color: COLORS.teal,
    fontSize: 19,
    marginHorizontal: 5,
  },

  // Selected Preview
  previewCard: {
    backgroundColor: '#E8F2EB',
    borderRadius: 16,
    padding: 15,
    alignItems: 'center',
    marginTop: 12,
  },

  previewLabel: {
    color: COLORS.gray,
    fontSize: 14,
    fontWeight: '600',
  },

  previewImage: {
    width: 110,
    height: 110,
    marginTop: 7,
  },

  previewName: {
    color: COLORS.teal,
    fontSize: 18,
    fontWeight: '800',
  },

  changeMedicine: {
    color: COLORS.teal,
    fontSize: 14,
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginTop: 9,
  },

  // Inputs
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    minHeight: 60,
    paddingHorizontal: 16,
    fontSize: 17,
    color: COLORS.text,
    textAlign: 'right',
    writingDirection: 'rtl',
  },

  notesInput: {
    minHeight: 105,
    paddingTop: 16,
    textAlignVertical: 'top',
  },

  // Time Options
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

  optionSelected: {
    borderColor: COLORS.teal,
    backgroundColor: '#E8F2EB',
  },

  optionText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },

  // Save Button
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
    fontSize: 19,
    fontWeight: '700',
  },
});
