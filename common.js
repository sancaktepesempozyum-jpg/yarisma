import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import * as F from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const app = initializeApp({
  apiKey: "AIzaSyDAuzgcjxTkTjG6lG-5OgLU6cL5EEAGmvI",
  authDomain: "hemsireliksempozyumu.firebaseapp.com",
  projectId: "hemsireliksempozyumu",
  storageBucket: "hemsireliksempozyumu.firebasestorage.app",
  messagingSenderId: "527029318225",
  appId: "1:527029318225:web:9923b3631ee7d3383e7e70"
});

// Mobil internette bağlantı sorunlarını azaltmak için otomatik long-polling
export const db = F.initializeFirestore(app, {experimentalAutoDetectLongPolling: true});
export const {doc, collection, query, where, onSnapshot, setDoc, updateDoc, getDocs, serverTimestamp} = F;
export const stateRef = doc(db, 'state', 'game');
export const L = ['A', 'B', 'C', 'D', 'E'];
export const COL = ['#d7263d', '#1b6ca8', '#c98a00', '#2e8b57', '#7b4fb5'];
export const sec = ms => (ms / 1000).toFixed(2) + ' sn';
export const $ = id => document.getElementById(id);
export const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
export const watchState = cb => onSnapshot(stateRef, s => cb(s.exists() ? s.data({serverTimestamps: 'estimate'}) : null));
