import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
    Auth,
    createUserWithEmailAndPassword,
    getAuth,
    initializeAuth,
    signInWithEmailAndPassword,
    signOut,
    User,
} from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { ENV } from '../config/env';

const firebaseConfig = {
  apiKey: ENV.FIREBASE_API_KEY,
  authDomain: ENV.FIREBASE_AUTH_DOMAIN,
  projectId: ENV.FIREBASE_PROJECT_ID,
  storageBucket: ENV.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: ENV.FIREBASE_MESSAGING_SENDER_ID,
  appId: ENV.FIREBASE_APP_ID,
  measurementId: ENV.FIREBASE_MEASUREMENT_ID
};

console.log('Firebase configuration:', JSON.stringify(firebaseConfig, null, 2));

let app: any;
let auth: Auth;
let db: Firestore;

try {
  if (!getApps().length) {
    console.log('Initializing new Firebase app');
    app = initializeApp(firebaseConfig);
    console.log('Firebase app initialized:', app.name);

    auth = initializeAuth(app, {
      persistence: AsyncStorage as any,
    });
    console.log('Firebase authentication initialized');

    db = getFirestore(app);
    console.log('Firebase Firestore initialized');
  } else {
    console.log('Firebase app already initialized');
    app = getApp();
    auth = getAuth(app);
    db = getFirestore(app);
  }
} catch (error) {
  console.error('Firebase initialization error:', error);
  throw error;
}

export { auth, db };

const storeUser = async (user: User) => {
  try {
    await AsyncStorage.setItem(
      'user',
      JSON.stringify({ uid: user.uid, email: user.email })
    );
    console.log('User saved to AsyncStorage:', user.uid);
  } catch (error) {
    console.error('Error saving user to AsyncStorage:', error);
  }
};

export const signIn = async (email: string, password: string) => {
  try {
    if (!auth) {
      console.error('Firebase authentication not initialized');
      throw new Error('Firebase authentication not initialized');
    }
    console.log('Performing sign in for:', email);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    await storeUser(userCredential.user);
    console.log('Sign in successful:', userCredential.user.uid);
    return { user: userCredential.user };
  } catch (error) {
    console.error('Sign in error:', error);
    throw error;
  }
};

export const signUp = async (email: string, password: string) => {
  try {
    if (!auth) {
      console.error('Firebase authentication not initialized');
      throw new Error('Firebase authentication not initialized');
    }
    console.log('Performing sign up for:', email);
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await storeUser(userCredential.user);
    console.log('Sign up successful:', userCredential.user.uid);
    return { user: userCredential.user };
  } catch (error) {
    console.error('Sign up error:', error);
    throw error;
  }
};

export const logout = async () => {
  try {
    if (!auth) {
      console.error('Firebase authentication not initialized');
      throw new Error('Firebase authentication not initialized');
    }
    console.log('Performing logout');
    await AsyncStorage.removeItem('user');
    await signOut(auth);
    console.log('Logout successful');
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};