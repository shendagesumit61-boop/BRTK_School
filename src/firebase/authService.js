import { auth, isFirebaseLive } from './config';
import { signInWithEmailAndPassword, signOut as fbSignOut } from 'firebase/auth';
import { INITIAL_USERS } from '../constants/initialData';

const LOCAL_STORAGE_USER_KEY = 'smart_school_auth_user';
const LOCAL_STORAGE_USERS_STORE = 'smart_school_teachers_users';

export const getStoredUsers = () => {
  const data = localStorage.getItem(LOCAL_STORAGE_USERS_STORE);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_USERS_STORE, JSON.stringify(INITIAL_USERS));
    return INITIAL_USERS;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_USERS;
  }
};

export const saveStoredUsers = (users) => {
  localStorage.setItem(LOCAL_STORAGE_USERS_STORE, JSON.stringify(users));
};

export const authService = {
  // Login
  login: async (email, password, expectedRole) => {
    // If live Firebase is configured
    if (isFirebaseLive && auth) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const allUsers = getStoredUsers();
        let user = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (!user) {
          user = {
            id: userCredential.user.uid,
            name: userCredential.user.displayName || email.split('@')[0],
            email: userCredential.user.email,
            role: expectedRole || 'teacher'
          };
        }
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(user));
        return user;
      } catch (err) {
        console.warn("Live Firebase auth fallback to local store:", err);
      }
    }

    // Local / Simulated Auth
    await new Promise(r => setTimeout(r, 300));
    const allUsers = getStoredUsers();
    const user = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase().trim());

    if (!user) {
      throw new Error("या ईमेल आयडीने कोणतेही खाते सापडले नाही. (No account found with this email)");
    }

    if (expectedRole && user.role !== expectedRole) {
      throw new Error(
        expectedRole === 'principal'
          ? "हे खाते शिक्षकाचे आहे. कृपया 'शिक्षक लॉगिन' निवडा. (This is a Teacher account. Please select Teacher Login)"
          : "हे खाते मुख्याध्यापकांचे आहे. कृपया 'मुख्याध्यापक लॉगिन' निवडा. (This is a Principal account. Please select Principal Login)"
      );
    }

    if (password && password.length < 4) {
      throw new Error("पासवर्ड किमान ४ अक्षरांचा असणे आवश्यक आहे. (Password must be at least 4 characters)");
    }

    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(user));
    return user;
  },

  // Logout
  logout: async () => {
    if (isFirebaseLive && auth) {
      try {
        await fbSignOut(auth);
      } catch (e) {
        console.warn("Firebase signout warning:", e);
      }
    }
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
  },

  // Current session
  getCurrentUser: () => {
    const raw = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }
};

