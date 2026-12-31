import { ACTIVE_PACKAGE, PACKAGE_INFO } from '../config/site';
import { REGISTRATION_CONTENT } from '../data/content';

export interface VisitFormValues {
  guardianName: string;
  day: string;
  time: string;
  note: string;
}

export interface VisitFormErrors {
  guardianName?: string;
  day?: string;
  time?: string;
  note?: string;
}

export function toggleChecklistItem(
  checkedItems: string[],
  item: string,
): string[] {
  if (checkedItems.includes(item)) {
    return checkedItems.filter((entry) => entry !== item);
  }
  return [...checkedItems, item];
}

export function formatChecklistProgress(
  checkedCount: number,
  total: number,
): string {
  return `${checkedCount} dari ${total} ${REGISTRATION_CONTENT.checklist.progressSuffix}`;
}

export function validateVisitForm(values: VisitFormValues): VisitFormErrors {
  const errors: VisitFormErrors = {};
  const { fields, days, times, maxNoteLength } = REGISTRATION_CONTENT.visitForm;

  if (!values.guardianName.trim()) {
    errors.guardianName = fields.guardianName.requiredError;
  }

  if (!days.includes(values.day as (typeof days)[number])) {
    errors.day = fields.day.requiredError;
  }

  if (!times.includes(values.time as (typeof times)[number])) {
    errors.time = fields.time.requiredError;
  }

  if (values.note.length > maxNoteLength) {
    errors.note = fields.note.maxLengthError;
  }

  return errors;
}

export function buildVisitAppointmentMessage(values: VisitFormValues): string {
  const packageName = PACKAGE_INFO[ACTIVE_PACKAGE].name;
  const trimmedName = values.guardianName.trim();
  const trimmedNote = values.note.trim();
  const notePart = trimmedNote ? ` ${trimmedNote}` : '';

  return `Halo, saya ${trimmedName}. Saya ingin membuat janji kunjungan ke SMA Nusa Cendekia pada hari ${values.day} pukul ${values.time} WIB.${notePart} (dikirim dari contoh website, Paket ${packageName}).`;
}
