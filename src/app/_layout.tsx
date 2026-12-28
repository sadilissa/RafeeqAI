import * as Notifications from 'expo-notifications';
import { Stack } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect } from 'react';
import { addDueAlert } from '../services/caregiver-alerts';

const speakReminder = (body: string | null) => {
  if (!body) return;

  Speech.stop();
  Speech.speak(`تذكير من رفيق. ${body}`, {
    language: 'ar-SA',
    rate: 0.85,
  });
};

// تنبيه المرافق يُسجَّل في لوحته ولا يُقرأ، حتى لا يقطع صوت تذكير المريض
const handleNotification = (notification: Notifications.Notification) => {
  const { content, identifier } = notification.request;
  const data = content.data;

  if (data?.audience !== 'caregiver') {
    speakReminder(content.body);
    return;
  }

  if (data.type === 'due') {
    addDueAlert(
      `${identifier}-${notification.date}`,
      String(data.medicineName),
      String(data.time),
    );
  }
};

export default function RootLayout() {
  const response = Notifications.useLastNotificationResponse();

  // التطبيق مفتوح ووصل الإشعار
  useEffect(() => {
    const subscription =
      Notifications.addNotificationReceivedListener(handleNotification);

    return () => subscription.remove();
  }, []);

  // المستخدم ضغط على الإشعار
  useEffect(() => {
    if (response) {
      handleNotification(response.notification);
    }
  }, [response]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
