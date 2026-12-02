import { validateSupport } from '../src/screens/ContactSupportScreen/data';
import {
  createInitialDraft,
  isStepValid,
  stepErrors,
} from '../src/screens/SellFlowScreen/data';

test('contact support form validation', () => {
  const ok = { name: 'Sam Lee', email: 'sam@test.com', country: 'AE', phone: '', message: 'I need help with my listing' };
  expect(validateSupport(ok)).toEqual({});
  const bad = validateSupport({ name: '', email: 'sam@', country: 'AE', phone: '12', message: 'hi' });
  expect(Object.keys(bad).sort()).toEqual(['email', 'message', 'name', 'phone']);
});

test('sell flow step errors explain what is missing', () => {
  const draft = createInitialDraft(null);
  expect(stepErrors(2, draft)).toEqual({
    community: 'Select a community',
    building: 'Enter the building or project name',
  });
  expect(isStepValid(2, draft)).toBe(false);
  const contact = stepErrors(6, { ...draft, contactName: 'Sam', mobile: '501234567', email: 'bad' });
  expect(contact.email).toBe('Enter a valid email address');
  expect(contact.authorised).toBeDefined();
  expect(isStepValid(5, draft)).toBe(true);
});

test('phone numbers split and join by country', () => {
  const { joinPhone, splitPhone, isValidLocalPhone } = require('../src/utils/phone');
  expect(splitPhone('+971501234567')).toMatchObject({ country: { iso: 'AE' }, local: '501234567' });
  expect(splitPhone('+919876543210')).toMatchObject({ country: { iso: 'IN' }, local: '9876543210' });
  expect(splitPhone('+447911123456')).toMatchObject({ country: { iso: 'GB' }, local: '7911123456' });
  expect(joinPhone('IN', '09876543210')).toBe('+919876543210');
  expect(joinPhone('AE', '')).toBeUndefined();
  expect(isValidLocalPhone('501234567', 'AE')).toBe(true);
  expect(isValidLocalPhone('501234567', 'IN')).toBe(false);
});
