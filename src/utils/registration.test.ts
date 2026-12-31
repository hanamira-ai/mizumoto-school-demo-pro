import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildVisitAppointmentMessage,
  formatChecklistProgress,
  toggleChecklistItem,
  validateVisitForm,
} from './registration';

test('toggleChecklistItem toggles items without duplicates and formatChecklistProgress formats Indonesian text', () => {
  const itemA = 'Fotokopi rapor terakhir';
  const itemB = 'Pas foto terbaru';

  let checked: string[] = [];
  assert.equal(formatChecklistProgress(checked.length, 4), '0 dari 4 berkas siap');

  checked = toggleChecklistItem(checked, itemA);
  assert.deepEqual(checked, [itemA]);
  assert.equal(formatChecklistProgress(checked.length, 4), '1 dari 4 berkas siap');

  checked = toggleChecklistItem(checked, itemB);
  assert.deepEqual(checked, [itemA, itemB]);
  assert.equal(formatChecklistProgress(checked.length, 4), '2 dari 4 berkas siap');

  checked = toggleChecklistItem(checked, itemA);
  assert.deepEqual(checked, [itemB]);
  assert.equal(formatChecklistProgress(checked.length, 4), '1 dari 4 berkas siap');
});

test('validateVisitForm rejects missing required fields, invalid day/time, and over-limit notes', () => {
  const emptyErrors = validateVisitForm({
    guardianName: '   ',
    day: '',
    time: '',
    note: '',
  });
  assert.ok(emptyErrors.guardianName);
  assert.ok(emptyErrors.day);
  assert.ok(emptyErrors.time);
  assert.equal(emptyErrors.note, undefined);

  const invalidChoiceErrors = validateVisitForm({
    guardianName: 'Budi Santoso',
    day: 'Sabtu',
    time: '19.00',
    note: 'a'.repeat(201),
  });
  assert.equal(invalidChoiceErrors.guardianName, undefined);
  assert.ok(invalidChoiceErrors.day);
  assert.ok(invalidChoiceErrors.time);
  assert.ok(invalidChoiceErrors.note);

  const validErrors = validateVisitForm({
    guardianName: 'Budi Santoso',
    day: 'Rabu',
    time: '09.00',
    note: 'a'.repeat(200),
  });
  assert.deepEqual(validErrors, {});
});

test('buildVisitAppointmentMessage composes exact required Indonesian WhatsApp message with and without note', () => {
  assert.equal(
    buildVisitAppointmentMessage({
      guardianName: '  Budi Santoso  ',
      day: 'Selasa',
      time: '10.00',
      note: '  Ingin melihat ruang kelas  ',
    }),
    'Halo, saya Budi Santoso. Saya ingin membuat janji kunjungan ke SMA Nusa Cendekia pada hari Selasa pukul 10.00 WIB. Ingin melihat ruang kelas (dikirim dari contoh website, Paket Profesional).',
  );

  assert.equal(
    buildVisitAppointmentMessage({
      guardianName: 'Siti Aminah',
      day: 'Jumat',
      time: '08.00',
      note: '   ',
    }),
    'Halo, saya Siti Aminah. Saya ingin membuat janji kunjungan ke SMA Nusa Cendekia pada hari Jumat pukul 08.00 WIB. (dikirim dari contoh website, Paket Profesional).',
  );
});
