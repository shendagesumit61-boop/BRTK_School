import { db, isFirebaseLive } from './config';
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc 
} from 'firebase/firestore';
import { 
  INITIAL_STUDENTS, 
  INITIAL_SUBJECTS, 
  INITIAL_MARKS, 
  INITIAL_ATTENDANCE, 
  INITIAL_CULTURAL, 
  INITIAL_SPORTS, 
  INITIAL_NOTICES, 
  INITIAL_SCHOOL_INFO 
} from '../constants/initialData';
import { SCHOOL_CLASSES } from '../constants/classes';
import { getStoredUsers, saveStoredUsers } from './authService';

const STORE_PREFIX = 'smart_school_';

const COLLECTIONS = {
  classes: SCHOOL_CLASSES,
  subjects: INITIAL_SUBJECTS,
  students: INITIAL_STUDENTS,
  marks: INITIAL_MARKS,
  attendance: INITIAL_ATTENDANCE,
  cultural: INITIAL_CULTURAL,
  sports: INITIAL_SPORTS,
  notices: INITIAL_NOTICES,
  schoolInfo: INITIAL_SCHOOL_INFO
};

export const initFirestoreFallback = () => {
  Object.keys(COLLECTIONS).forEach(key => {
    const existing = localStorage.getItem(`${STORE_PREFIX}${key}`);
    if (!existing) {
      localStorage.setItem(`${STORE_PREFIX}${key}`, JSON.stringify(COLLECTIONS[key]));
    }
  });
};

export const firestoreService = {
  // Fetch collection
  getCollection: async (name) => {
    if (name === 'users') {
      return getStoredUsers();
    }

    if (isFirebaseLive && db) {
      try {
        const colRef = collection(db, name);
        const snapshot = await getDocs(colRef);
        const docs = [];
        snapshot.forEach(docSnap => {
          docs.push({ id: docSnap.id, ...docSnap.data() });
        });
        if (docs.length > 0) return docs;
      } catch (e) {
        console.warn(`Firestore getCollection (${name}) fallback:`, e.message);
      }
    }

    initFirestoreFallback();
    const raw = localStorage.getItem(`${STORE_PREFIX}${name}`);
    try {
      return raw ? JSON.parse(raw) : (COLLECTIONS[name] || []);
    } catch (e) {
      return COLLECTIONS[name] || [];
    }
  },

  // Save full collection
  saveCollection: (name, data) => {
    if (name === 'users') {
      saveStoredUsers(data);
      return;
    }
    localStorage.setItem(`${STORE_PREFIX}${name}`, JSON.stringify(data));
  },

  // Add item
  addItem: async (name, item) => {
    const newItem = {
      ...item,
      id: item.id || `${name.slice(0, 3)}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString()
    };

    if (isFirebaseLive && db) {
      try {
        const docRef = await addDoc(collection(db, name), newItem);
        newItem.id = docRef.id;
      } catch (e) {
        console.warn(`Firestore addDoc error:`, e.message);
      }
    }

    initFirestoreFallback();
    const list = await firestoreService.getCollection(name);
    const updated = [newItem, ...(Array.isArray(list) ? list : [])];
    firestoreService.saveCollection(name, updated);
    return newItem;
  },

  // Update item
  updateItem: async (name, id, updates) => {
    if (isFirebaseLive && db) {
      try {
        const docRef = doc(db, name, id);
        await updateDoc(docRef, updates);
      } catch (e) {
        console.warn(`Firestore updateDoc error:`, e.message);
      }
    }

    initFirestoreFallback();
    const list = await firestoreService.getCollection(name);
    if (Array.isArray(list)) {
      const updated = list.map(item => item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item);
      firestoreService.saveCollection(name, updated);
      return updated.find(i => i.id === id);
    }
    return updates;
  },

  // Delete item
  deleteItem: async (name, id) => {
    if (isFirebaseLive && db) {
      try {
        const docRef = doc(db, name, id);
        await deleteDoc(docRef);
      } catch (e) {
        console.warn(`Firestore deleteDoc error:`, e.message);
      }
    }

    initFirestoreFallback();
    const list = await firestoreService.getCollection(name);
    if (Array.isArray(list)) {
      const updated = list.filter(item => item.id !== id);
      firestoreService.saveCollection(name, updated);
      return true;
    }
    return false;
  },

  // Reset to initial data
  resetAll: () => {
    Object.keys(COLLECTIONS).forEach(key => {
      localStorage.setItem(`${STORE_PREFIX}${key}`, JSON.stringify(COLLECTIONS[key]));
    });
    localStorage.removeItem('smart_school_teachers_users');
    getStoredUsers();
    return true;
  }
};

