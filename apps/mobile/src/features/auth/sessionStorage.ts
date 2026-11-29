import * as SecureStore from 'expo-secure-store';
import { parseSession, type Session } from './sessionModel';
import type { SessionStorage } from './sessionController';

// Credentials only; no profile or clinical data is ever stored on the device.
const KEY = 'mnhospital.patient.session';

export const secureSessionStorage: SessionStorage = {
  read: async () => {
    const raw = await SecureStore.getItemAsync(KEY);
    return raw ? parseSession(JSON.parse(raw)) : null;
  },
  write: (session: Session) => SecureStore.setItemAsync(KEY, JSON.stringify(session)),
  clear: () => SecureStore.deleteItemAsync(KEY),
};
