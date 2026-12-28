
import { useSyncExternalStore } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { MEDICINE_NAMES, type MedicineId } from './api';

export type { MedicineId } from './api';

export type MedicineOption = {
  id: MedicineId;
  name: string;
  englishName: string;
  image: ImageSourcePropType;
};

export const MEDICINE_CATALOG: MedicineOption[] = [
  {
    id: 'trufen_extra',
    name: MEDICINE_NAMES.trufen_extra,
    englishName: 'Trufen Extra',
    image: require('../../assets/images/medicines/trufen_extra.jpeg'),
  },
  {
    id: 'micropirin_100',
    name: MEDICINE_NAMES.micropirin_100,
    englishName: 'Micropirin 100',
    image: require('../../assets/images/medicines/micropirin_100.jpeg'),
  },
  {
    id: 'modex',
    name: MEDICINE_NAMES.modex,
    englishName: 'Modex',
    image: require('../../assets/images/medicines/modex.jpeg'),
  },
];

export type MedicationSchedule = {
  id: string;
  label: string;
  time: string;
  hour: number;
  minute: number;
};

export type Medication = {
  id: string;
  medicineId: MedicineId;
  name: string;
  englishName: string;
  image: ImageSourcePropType;
  dose: string;
  notes: string;
  schedules: MedicationSchedule[];
};

export type Reminder = {
  id: string;
  medicationId: string;
  medicineId: MedicineId;
  name: string;
  englishName: string;
  image: ImageSourcePropType;
  dose: string;
  time: string;
  hour: number;
  minute: number;
};

export type CaregiverAlert = {
  key: string;
  type: 'due' | 'taken';
  title: string;
  detail: string;
};

function createReminders(medications: Medication[]): Reminder[] {
  return medications.flatMap((medication) =>
    medication.schedules.map((schedule) => ({
      id: schedule.id,
      medicationId: medication.id,
      medicineId: medication.medicineId,
      name: medication.name,
      englishName: medication.englishName,
      image: medication.image,
      dose: medication.dose,
      time: schedule.time,
      hour: schedule.hour,
      minute: schedule.minute,
    }))
  );
}

type State = {
  medications: Medication[];
  reminders: Reminder[];
  takenIds: string[];
  alerts: CaregiverAlert[];
};

let state: State = {
  medications: [],
  reminders: [],
  takenIds: [],
  alerts: [],
};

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

export function addMedication(input: {
  medicineId: MedicineId;
  dose: string;
  notes: string;
  schedules: Omit<MedicationSchedule, 'id'>[];
}): boolean {
  if (input.schedules.length === 0) {
    return false;
  }

  // Prevent adding the same catalog medicine twice.
  if (
    state.medications.some(
      (medication) => medication.medicineId === input.medicineId
    )
  ) {
    return false;
  }

  const catalogMedicine = MEDICINE_CATALOG.find(
    (medicine) => medicine.id === input.medicineId
  );

  if (!catalogMedicine) {
    return false;
  }

  const medicationId = `med-${Date.now()}`;

  const medication: Medication = {
    id: medicationId,
    medicineId: catalogMedicine.id,
    name: catalogMedicine.name,
    englishName: catalogMedicine.englishName,
    image: catalogMedicine.image,
    dose: input.dose,
    notes: input.notes,
    schedules: input.schedules.map((schedule, index) => ({
      ...schedule,
      id: `${medicationId}-${index + 1}`,
    })),
  };

  const newReminders = createReminders([medication]);

  setState({
    ...state,
    medications: [...state.medications, medication],
    reminders: [...state.reminders, ...newReminders],
  });

  return true;
}

// Delete a medicine and all its related reminders and confirmations.
export function deleteMedication(
  medicationId: string
): Reminder[] | null {
  const medication = state.medications.find(
    (item) => item.id === medicationId
  );

  if (!medication) {
    return null;
  }

  const scheduleIds = new Set(
    medication.schedules.map((schedule) => schedule.id)
  );

  const nextState: State = {
    medications: state.medications.filter(
      (item) => item.id !== medicationId
    ),

    reminders: state.reminders.filter(
      (item) => item.medicationId !== medicationId
    ),

    takenIds: state.takenIds.filter(
      (id) => !scheduleIds.has(id)
    ),

    alerts: state.alerts.filter(
      (alert) =>
        !scheduleIds.has(alert.key.replace('taken-', '')) &&
        alert.title !== `حان موعد ${medication.name}` &&
        alert.title !== `أكّدت المريضة تناول ${medication.name}`
    ),
  };

  setState(nextState);

  return nextState.reminders;
}

function formatClock(date: Date) {
  const hours = date.getHours();
  const hour12 = String(hours % 12 || 12).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${hour12}:${minutes} ${
    hours < 12 ? 'صباحًا' : 'مساءً'
  }`;
}

export function addDueAlert(
  key: string,
  name: string,
  time: string
) {
  if (state.alerts.some((alert) => alert.key === key)) {
    return;
  }

  setState({
    ...state,
    alerts: [
      {
        key,
        type: 'due',
        title: `حان موعد ${name}`,
        detail: `موعد الدواء ${time}`,
      },
      ...state.alerts,
    ],
  });
}

export function markTaken(item: Reminder) {
  if (state.takenIds.includes(item.id)) {
    return false;
  }

  setState({
    ...state,
    takenIds: [...state.takenIds, item.id],
    alerts: [
      {
        key: `taken-${item.id}`,
        type: 'taken',
        title: `أكّدت المريضة تناول ${item.name}`,
        detail: `سُجّل الساعة ${formatClock(new Date())}`,
      },
      ...state.alerts,
    ],
  });

  return true;
}
