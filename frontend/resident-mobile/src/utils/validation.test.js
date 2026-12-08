import { describe, expect, it } from 'vitest';
import {
  generateUsername,
  isValidAadhaar,
  isValidPhoneNumber,
  isValidVoterIdFormat,
  normalizeVoterId,
  validatePassword,
} from './validation';
import {
  loginResident,
  lookupAuthority,
  lookupVoterById,
  registerResident,
} from '../services/authService';

describe('validation utilities', () => {
  it('autogenerates username from name and ward number', () => {
    expect(generateUsername('Arun Kumar', 4)).toBe('arun.kumar_w04');
    expect(generateUsername('Meera Nair', 12)).toBe('meera.nair_w12');
    expect(generateUsername('', 4)).toBe('');
    expect(generateUsername('Arun', '')).toBe('');
  });

  it('validates password complexity (8+ chars, upper, lower, special)', () => {
    expect(validatePassword('Strong@1').isValid).toBe(true);
    expect(validatePassword('weak@1').isValid).toBe(false); // too short
    expect(validatePassword('alllower@1').isValid).toBe(false); // no upper
    expect(validatePassword('ALLUPPER@1').isValid).toBe(false); // no lower
    expect(validatePassword('NoSpecial1').isValid).toBe(false); // no special char
  });

  it('normalizes and validates VoterID format', () => {
    expect(normalizeVoterId(' krl 1045821 ')).toBe('KRL1045821');
    expect(isValidVoterIdFormat('KRL1045821')).toBe(true);
    expect(isValidVoterIdFormat('123')).toBe(false);
  });

  it('validates 12-digit Aadhaar and 10-digit phone numbers', () => {
    expect(isValidAadhaar('1234 5678 9012')).toBe(true);
    expect(isValidAadhaar('12345')).toBe(false);
    expect(isValidPhoneNumber('9876543210')).toBe(true);
    expect(isValidPhoneNumber('98765')).toBe(false);
  });
});

describe('authService', () => {
  it('looks up voter details from mock DB for autofill', async () => {
    const res = await lookupVoterById('krl1045822');
    expect(res.found).toBe(true);
    expect(res.record).toMatchObject({
      voterId: 'KRL1045822',
      name: 'Meera Nair',
      wardNumber: 7,
      wardName: 'Palarivattom North',
      houseName: 'Sreevilasam',
      gender: 'Female',
      age: 29,
    });
  });

  it('registers a new resident and allows login', async () => {
    const reg = await registerResident({
      name: 'Meera Nair',
      voterId: 'KRL1045822',
      wardNumber: 7,
      wardName: 'Palarivattom North',
      houseName: 'Sreevilasam',
      gender: 'Female',
      age: 29,
      username: 'meera.nair_w07',
      password: 'Password@1',
    });
    expect(reg.ok).toBe(true);
    expect(reg.user.username).toBe('meera.nair_w07');

    const login = await loginResident({
      username: 'meera.nair_w07',
      password: 'Password@1',
    });
    expect(login.ok).toBe(true);
    expect(login.user.name).toBe('Meera Nair');
  });

  it('verifies authority by name, phone, and ward reservation/code and autofills details', async () => {
    const res = await lookupAuthority({
      name: 'sunitha r',
      phoneNumber: '9605800684',
      wardReservationCode: 'G09076001',
    });
    expect(res.found).toBe(true);
    expect(res.record).toMatchObject({
      role: 'authority',
      name: 'SUNITHA. R',
      panchayatName: 'Nemmara Grama Panchayath',
      wardNumberName: 'Ward No. 001 (AYINAMPADAM)',
      district: 'PALAKKAD',
      officeAddress:
        '721, THOTTAMKULAM HOUSE, Muthalappara, Nemmara (P.O), PIN: 678508',
    });

    const invalid = await lookupAuthority({
      name: 'SUNITHA. R',
      phoneNumber: '0000000000',
      wardReservationCode: 'G09076001',
    });
    expect(invalid.found).toBe(false);
  });
});
