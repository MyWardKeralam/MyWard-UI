import { generateUsername, normalizeVoterId } from '../utils/validation';

/**
 * Local mock Electoral Roll / Ward DB so the frontend works standalone
 * and defines the exact data contract for the upcoming Quarkus backend.
 */
export const MOCK_VOTER_DB = [
  {
    voterId: 'KRL1045821',
    name: 'Arun Kumar',
    wardNumber: 4,
    wardName: 'Green Valley',
    houseName: 'Thekkedathu House',
    gender: 'Male',
    age: 34,
  },
  {
    voterId: 'KRL1045822',
    name: 'Meera Nair',
    wardNumber: 7,
    wardName: 'Palarivattom North',
    houseName: 'Sreevilasam',
    gender: 'Female',
    age: 29,
  },
  {
    voterId: 'KRL1045823',
    name: 'Fathima Beevi',
    wardNumber: 12,
    wardName: 'Kakkanad Central',
    houseName: 'Puthanveedu',
    gender: 'Female',
    age: 46,
  },
  {
    voterId: 'KRL1045824',
    name: 'Rahul Menon',
    wardNumber: 2,
    wardName: 'Edappally East',
    houseName: 'Nandanam',
    gender: 'Male',
    age: 41,
  },
];

// In-memory registered users store (seeded with one demo resident for quick Login testing)
const registeredUsers = [
  {
    id: 'res-demo-1',
    name: 'Arun Kumar',
    voterId: 'KRL1045821',
    wardNumber: 4,
    wardName: 'Green Valley',
    houseName: 'Thekkedathu House',
    gender: 'Male',
    age: 34,
    username: 'arun.kumar_w04',
    password: 'Password@1',
  },
];

/**
 * Looks up a resident in the Electoral Roll / Ward DB by VoterID.
 * Contract: GET /api/v1/voters/:voterId
 *
 * @param {string} voterId
 * @returns {Promise<{ found: boolean, record?: object }>}
 */
export async function lookupVoterById(voterId) {
  const normalized = normalizeVoterId(voterId);
  await new Promise((resolve) => setTimeout(resolve, 250));

  const match = MOCK_VOTER_DB.find((entry) => entry.voterId === normalized);
  if (!match) {
    return { found: false };
  }

  return {
    found: true,
    record: { ...match },
  };
}

/**
 * Registers a new resident account.
 * Contract: POST /api/v1/auth/register
 *
 * @param {object} payload
 * @returns {Promise<{ ok: boolean, user?: object, token?: string, errorCode?: string }>}
 */
export async function registerResident(payload) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const username =
    payload.username || generateUsername(payload.name, payload.wardNumber);

  const duplicate = registeredUsers.find(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );

  if (duplicate) {
    return { ok: false, errorCode: 'USERNAME_EXISTS' };
  }

  const newUser = {
    id: `res-${Date.now()}`,
    name: payload.name,
    voterId: normalizeVoterId(payload.voterId),
    wardNumber: payload.wardNumber,
    wardName: payload.wardName,
    houseName: payload.houseName,
    gender: payload.gender,
    age: payload.age,
    username,
    password: payload.password,
  };

  registeredUsers.push(newUser);

  const { password: _omitted, ...safeUser } = newUser;
  return {
    ok: true,
    user: safeUser,
    token: `mock-jwt-${newUser.id}`,
  };
}

/**
 * Authenticates an existing resident.
 * Contract: POST /api/v1/auth/login
 *
 * @param {{ username: string, password: string }} credentials
 * @returns {Promise<{ ok: boolean, user?: object, token?: string, errorCode?: string }>}
 */
export async function loginResident({ username, password }) {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const cleanUsername = String(username || '').trim().toLowerCase();
  const match = registeredUsers.find(
    (u) => u.username.toLowerCase() === cleanUsername && u.password === password
  );

  if (!match) {
    return { ok: false, errorCode: 'INVALID_CREDENTIALS' };
  }

  const { password: _omitted, ...safeUser } = match;
  return {
    ok: true,
    user: safeUser,
    token: `mock-jwt-${match.id}`,
  };
}

/**
 * Local mock Elected Representative / Authority DB populated from official portal data.
 * Defines the data contract for the upcoming Quarkus backend.
 */
export const MOCK_AUTHORITY_DB = [
  {
    id: 'auth-001',
    name: 'SUNITHA. R',
    phoneNumber: '9605800684',
    wardReservation: 'WOMEN',
    wardCode: 'G09076001',
    wardReservationCode: 'WOMEN • G09076001',
    panchayatName: 'Nemmara Grama Panchayath',
    wardNumber: 1,
    wardName: 'AYINAMPADAM',
    wardNumberName: 'Ward No. 001 (AYINAMPADAM)',
    district: 'PALAKKAD',
    officeAddress:
      '721, THOTTAMKULAM HOUSE, Muthalappara, Nemmara (P.O), PIN: 678508',
    age: 42,
  },
  {
    id: 'auth-002',
    name: 'RAJESH. K',
    phoneNumber: '9847012345',
    wardReservation: 'GENERAL',
    wardCode: 'G09076004',
    wardReservationCode: 'GENERAL • G09076004',
    panchayatName: 'Nemmara Grama Panchayath',
    wardNumber: 4,
    wardName: 'VALLANGI',
    wardNumberName: 'Ward No. 004 (VALLANGI)',
    district: 'PALAKKAD',
    officeAddress:
      '142, KIZHAKKETHIL HOUSE, Vallangi, Nemmara (P.O), PIN: 678508',
    age: 47,
  },
];

function normalizeNameForMatch(value = '') {
  return String(value).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function normalizePhone(value = '') {
  return String(value).replace(/\D/g, '').slice(-10);
}

/**
 * Verifies an Authority (Ward Member) by Name, Phone Number, and Ward Reservation / Code.
 * Contract: POST /api/v1/auth/authority/verify
 *
 * @param {{ name: string, phoneNumber: string, wardReservationCode: string }} params
 * @returns {Promise<{ found: boolean, record?: object }>}
 */
export async function lookupAuthority({
  name,
  phoneNumber,
  wardReservationCode,
}) {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const targetName = normalizeNameForMatch(name);
  const targetPhone = normalizePhone(phoneNumber);
  const targetCode = String(wardReservationCode || '')
    .trim()
    .toUpperCase();

  if (!targetName || !targetPhone || !targetCode) {
    return { found: false };
  }

  const match = MOCK_AUTHORITY_DB.find((entry) => {
    const nameMatches = normalizeNameForMatch(entry.name) === targetName;
    const phoneMatches = normalizePhone(entry.phoneNumber) === targetPhone;
    const codeMatches =
      entry.wardCode.toUpperCase() === targetCode ||
      entry.wardReservationCode.toUpperCase() === targetCode;
    return nameMatches && phoneMatches && codeMatches;
  });

  if (!match) {
    return { found: false };
  }

  return {
    found: true,
    record: {
      ...match,
      role: 'authority',
    },
  };
}

// In-memory registered authorities store (seeded with one demo authority for Login testing)
const registeredAuthorities = [
  {
    ...MOCK_AUTHORITY_DB[1],
    role: 'authority',
    username: 'rajesh.k_w04',
    password: 'Password@1',
  },
];

/**
 * Registers a new authority account after official record verification.
 * Contract: POST /api/v1/auth/authority/register
 *
 * @param {object} payload
 * @returns {Promise<{ ok: boolean, user?: object, token?: string, errorCode?: string }>}
 */
export async function registerAuthority(payload) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const username =
    payload.username || generateUsername(payload.name, payload.wardNumber);

  const duplicate = registeredAuthorities.find(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );

  if (duplicate) {
    return { ok: false, errorCode: 'USERNAME_EXISTS' };
  }

  const newAuthority = {
    id: payload.id || `auth-${Date.now()}`,
    role: 'authority',
    name: payload.name,
    phoneNumber: payload.phoneNumber,
    wardReservation: payload.wardReservation,
    wardCode: payload.wardCode,
    wardReservationCode: payload.wardReservationCode,
    panchayatName: payload.panchayatName,
    wardNumber: payload.wardNumber,
    wardName: payload.wardName,
    wardNumberName: payload.wardNumberName,
    district: payload.district,
    officeAddress: payload.officeAddress,
    age: payload.age,
    username,
    password: payload.password,
  };

  registeredAuthorities.push(newAuthority);

  const { password: _omitted, ...safeUser } = newAuthority;
  return {
    ok: true,
    user: safeUser,
    token: `mock-authority-jwt-${newAuthority.id}`,
  };
}

/**
 * Authenticates an existing authority account.
 * Contract: POST /api/v1/auth/authority/login
 *
 * @param {{ username: string, password: string }} credentials
 * @returns {Promise<{ ok: boolean, user?: object, token?: string, errorCode?: string }>}
 */
export async function loginAuthority({ username, password }) {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const cleanUsername = String(username || '').trim().toLowerCase();
  const existing = registeredAuthorities.find(
    (u) => u.username.toLowerCase() === cleanUsername
  );

  if (!existing) {
    return { ok: false, errorCode: 'USER_NOT_FOUND' };
  }

  if (existing.password !== password) {
    return { ok: false, errorCode: 'INVALID_CREDENTIALS' };
  }

  const { password: _omitted, ...safeUser } = existing;
  return {
    ok: true,
    user: safeUser,
    token: `mock-authority-jwt-${existing.id}`,
  };
}

