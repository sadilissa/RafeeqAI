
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
  white: '#FFFFFF',
  text: '#284B45',
  gray: '#71817C',
};

const roles = [
  {
    id: 'patient',
   icon: '👤',
    title: 'تجربة المريض',
    description: 'متابعة أدويتك وفحصها واستقبال التذكيرات.',
  },
  {
    id: 'caregiver',
    icon: '👨‍👩‍👦',
    title: 'تجربة المرافق',
    description: 'إضافة أدوية المريض ومتابعة جرعاته.',
  },
];

export default function RoleSelectionScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const continueNext = () => {
    if (!selectedRole) {
      Alert.alert(
        'اختيار المستخدم',
        'يرجى اختيار التجربة المناسبة للمتابعة.'
      );
      return;
    }

    if (selectedRole === 'patient') {
      router.push('/patient-home');
    } else if (selectedRole === 'caregiver') {
      router.push('/caregiver-dashboard');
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
          <Text style={styles.title}>
            أهلًا بك في رفيق
          </Text>

          <Text style={styles.subtitle}>
            كيف تود استخدام التطبيق؟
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
                <View
                  style={[
                    styles.iconContainer,
                    isSelected && styles.selectedIcon,
                  ]}
                >
                  <Text style={styles.roleIcon}>
                    {role.icon}
                  </Text>
                </View>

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
                  {isSelected && (
                    <Text style={styles.checkMark}>✓</Text>
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.continueButton,
            pressed && styles.continuePressed,
          ]}
          onPress={continueNext}
          accessibilityRole="button"
        >
          <Text style={styles.continueText}>
            متابعة
          </Text>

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
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 25,
  },

  backButton: {
    alignSelf: 'flex-start',
    padding: 10,
  },

  backText: {
    color: COLORS.teal,
    fontSize: 16,
    fontWeight: '600',
  },

  heading: {
    alignItems: 'center',
    marginTop: 55,
    marginBottom: 40,
    gap: 12,
  },

  title: {
    color: COLORS.teal,
    fontSize: 29,
    fontWeight: '800',
    textAlign: 'center',
  },

  subtitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 5,
  },

  rolesContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },

  roleCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#E8EDE7',
    padding: 20,
    minHeight: 145,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 14,
  },

  selectedCard: {
    borderColor: COLORS.teal,
    backgroundColor: '#E8F2EB',
  },

  iconContainer: {
    width: 62,
    height: 62,
    borderRadius: 18,
    backgroundColor: COLORS.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedIcon: {
    backgroundColor: COLORS.mint,
  },

  roleIcon: {
    fontSize: 34,
  },

  roleInfo: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 8,
  },

  roleTitle: {
    color: COLORS.teal,
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'right',
  },

  roleDescription: {
    color: COLORS.gray,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'right',
  },

  radio: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#B7C8BD',
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioSelected: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },

  checkMark: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },

  continueButton: {
    minHeight: 62,
    backgroundColor: COLORS.teal,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
    marginTop: 20,
  },

  continuePressed: {
    opacity: 0.8,
  },

  continueText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '800',
  },

  arrow: {
    color: COLORS.mint,
    fontSize: 25,
  },
});
