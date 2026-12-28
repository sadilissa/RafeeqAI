import * as Notifications from 'expo-notifications';
import { Stack } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect } from 'react';

const speakReminder = (body: string | null) => {
  if (!body) return;

  Speech.stop();
  Speech.speak(`تذكير من رفيق. ${body}`, {
    language: 'ar-SA',
    rate: 0.85,
  });
};

export default function RootLayout() {
  const response = Notifications.useLastNotificationResponse();

  // التطبيق مفتوح ووصل الإشعار
  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(
      (notification) => speakReminder(notification.request.content.body)
    );

    return () => subscription.remove();
  }, []);

  // المستخدم ضغط على الإشعار
  useEffect(() => {
    if (response) {
      speakReminder(response.notification.request.content.body);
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