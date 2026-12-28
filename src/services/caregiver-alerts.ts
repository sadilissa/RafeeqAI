import { useSyncExternalStore } from 'react';

// بيانات مشتركة في الذاكرة فقط: تُمسح عند إغلاق التطبيق
export const REMINDERS = [
  { id: '1', name: 'دواء تجريبي 1', time: '09:00 صباحًا', hour: 9, minute: 0 },
  { id: '2', name: 'دواء تجريبي 2', time: '02:00 ظهرًا', hour: 14, minute: 0 },
  { id: '3', name: 'دواء تجريبي 3', time: '08:00 مساءً', hour: 20, minute: 0 },
];

export type Reminder = (typeof REMINDERS)[number];

export type CaregiverAlert = {
  key: string;
  type: 'due' | 'taken';
  title: string;
  detail: string;
};

type State = {
  takenIds: string[];
  alerts: CaregiverAlert[];
};

let state: State = { takenIds: [], alerts: [] };
const listeners = new Set<() => void>();

function setState(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useCareState() {
  return useSyncExternalStore(subscribe, () => state);
}

function formatClock(date: Date) {
  const hours = date.getHours();
  const hour12 = String(hours % 12 || 12).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${hour12}:${minutes} ${hours < 12 ? 'صباحًا' : 'مساءً'}`;
}

export function addDueAlert(key: string, name: string, time: string) {
  if (state.alerts.some((alert) => alert.key === key)) return;

  setState({
    ...state,
    alerts: [
      { key, type: 'due', title: `حان موعد ${name}`, detail: `موعد الدواء ${time}` },
      ...state.alerts,
    ],
  });
}

// ترجع false إذا كان الدواء مسجلًا من قبل
export function markTaken(item: Reminder) {
  if (state.takenIds.includes(item.id)) return false;

  setState({
    takenIds: [...state.takenIds, item.id],
    alerts: [
      {
        key: `taken-${item.id}`,
        type: 'taken',
        title: `أكّد المريض تناول ${item.name}`,
        detail: `سُجّل الساعة ${formatClock(new Date())}`,
      },
      ...state.alerts,
    ],
  });

  return true;
}
