import { initializeApp } from 'firebase/app';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBO5EReONq2iHHf9yNtltQZMLyqzuiQTW8',
  authDomain: 'digitalmenu-9e1d1.firebaseapp.com',
  projectId: 'digitalmenu-9e1d1',
  storageBucket: 'digitalmenu-9e1d1.firebasestorage.app',
  messagingSenderId: '321969788598',
  appId: '1:321969788598:web:8633b41ad2bc208b857817',
  measurementId: 'G-S0TYVQJKK1',
};

export const app = initializeApp(firebaseConfig);

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

