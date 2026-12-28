
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
};

const roles = [
  {
    id: 'patient',
    icon: '💊',
    title: 'مريض',
    description: 'إدارة أدويتي ومواعيدي',
  },
  {
    id: 'caregiver',
    icon: '🤝',
    title: 'مرافق',
    description: 'متابعة أدوية شخص أهتم به',
  },
  {
    id: 'doctor',
    icon: '🩺',
    title: 'طبيب',
    description: 'إدارة الوصفات الطبية',
  },
  {
    id: 'pharmacist',
    icon: '🏥',
    title: 'صيدلي',
    description: 'مراجعة الأدوية وصرفها',
  },
];

export default function RoleSelectionScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

 const continueNext = () => {
  if (!selectedRole) {
    Alert.alert(
      'اختيار المستخدم',
      'يرجى اختيار نوع المستخدم أولًا.'
    );
    return;
  }

  switch (selectedRole) {
    case 'patient':
      router.push('/patient-home');
      break;

    case 'caregiver':
      router.push('/caregiver-dashboard');
      break;

    case 'doctor':
      router.push('/doctor-dashboard');
      break;

    case 'pharmacist':
      router.push('/pharmacist-dashboard');
      break;

    default:
      Alert.alert(
        'خطأ',
        'الدور المحدد غير معروف.'
      );
  }
};

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>→ رجوع</Text>
        </Pressable>

        <View style={styles.heading}>
          <Text style={styles.title}>مرحبًا بك في رفيق</Text>
          <Text style={styles.subtitle}>
            كيف ستستخدم التطبيق؟
          </Text>
          <Text style={styles.hint}>
            اختر الدور المناسب للمتابعة
          </Text>
        </View>

        <View style={styles.rolesContainer}>
          {roles.map((role) => {
            const isSelected = selectedRole === role.id;

            return (
              <Pressable
                key={role.id}
                onPress={() => setSelectedRole(role.id)}
                style={[
                  styles.roleCard,
                  isSelected && styles.selectedCard,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
              >
                <Text style={styles.roleIcon}>{role.icon}</Text>

                <View style={styles.roleInfo}>
                  <Text style={styles.roleTitle}>
                    {role.title}
                  </Text>
                  <Text style={styles.roleDescription}>
                    {role.description}
                  </Text>
                </View>

                <View
                  style={[
                    styles.radio,
                    isSelected && styles.radioSelected,
                  ]}
                >
                  {isSelected && <View style={styles.radioDot} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.continueButton,
            pressed && { opacity: 0.8 },
          ]}
          onPress={continueNext}
        >
          <Text style={styles.continueText}>متابعة</Text>
          <Text style={styles.arrow}>←</Text>
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  container: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 15,
  },

  backButton: {
    alignSelf: 'flex-start',
    padding: 10,
  },

  backText: {
    color: COLORS.teal,
    fontSize: 17,
    fontWeight: '600',
  },

  heading: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
    gap: 10,
  },

  title: {
    color: COLORS.teal,
    fontSize: 29,
    fontWeight: '800',
    textAlign: 'center',
  },

  subtitle: {
    color: COLORS.teal,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },

  hint: {
    color: '#55736B',
    fontSize: 16,
    textAlign: 'center',
  },

  rolesContainer: {
    gap: 14,
    flex: 1,
  },

  roleCard: {
    minHeight: 88,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  selectedCard: {
    borderColor: COLORS.teal,
    backgroundColor: '#E8F2EB',
  },

  roleIcon: {
    fontSize: 32,
  },

  roleInfo: {
    flex: 1,
    gap: 5,
  },

  roleTitle: {
    color: COLORS.teal,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'right',
  },

  roleDescription: {
    color: '#55736B',
    fontSize: 14,
    textAlign: 'right',
  },

  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioSelected: {
    backgroundColor: COLORS.teal,
  },

  radioDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.cream,
  },

  continueButton: {
    minHeight: 65,
    backgroundColor: COLORS.teal,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
    marginTop: 20,
  },

  continueText: {
    color: COLORS.cream,
    fontSize: 21,
    fontWeight: '700',
  },

  arrow: {
    color: COLORS.mint,
    fontSize: 24,
  },
});
