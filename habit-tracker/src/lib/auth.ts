import { User, Session } from '../types/auth';
import { getItem, setItem, removeItem } from './storage';
import { STORAGE_KEYS } from './constants';

export function getUsers(): User[] {
  return getItem<User[]>(STORAGE_KEYS.USERS) ?? [];
}

export function saveUsers(users: User[]): void {
  setItem(STORAGE_KEYS.USERS, users);
}

export function getSession(): Session | null {
  return getItem<Session>(STORAGE_KEYS.SESSION);
}

export function saveSession(session: Session): void {
  setItem(STORAGE_KEYS.SESSION, session);
}

export function clearSession(): void {
  removeItem(STORAGE_KEYS.SESSION);
}

export function signUp(email: string, password: string): {
  success: boolean;
  error: string | null;
  session: Session | null;
} {
  if (!email || !password) {
    return {
      success: false,
      error: 'Email and password are required',
      session: null,
    };
  }

  const users = getUsers();
  const exists = users.find((u) => u.email === email);

  if (exists) {
    return {
      success: false,
      error: 'User already exists',
      session: null,
    };
  }

  const newUser: User = {
    id: crypto.randomUUID(),
    email,
    password,
    createdAt: new Date().toISOString(),
  };

  saveUsers([...users, newUser]);

  const session: Session = {
    userId: newUser.id,
    email: newUser.email,
  };

  saveSession(session);

  return {
    success: true,
    error: null,
    session,
  };
}

export function logIn(email: string, password: string): {
  success: boolean;
  error: string | null;
  session: Session | null;
} {
  if (!email || !password) {
    return {
      success: false,
      error: 'Invalid email or password',
      session: null,
    };
  }

  const users = getUsers();
  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return {
      success: false,
      error: 'Invalid email or password',
      session: null,
    };
  }

  const session: Session = {
    userId: user.id,
    email: user.email,
  };

  saveSession(session);

  return {
    success: true,
    error: null,
    session,
  };
}

export function logOut(): void {
  clearSession();
}