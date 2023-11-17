import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: 'REDACTED_FIREBASE_API_KEY',
  authDomain: 'whatsapp-clone-2-99e09.firebaseapp.com',
  projectId: 'whatsapp-clone-2-99e09',
  storageBucket: 'whatsapp-clone-2-99e09.appspot.com',
  messagingSenderId: '109534276250',
  appId: '1:109534276250:web:33e3923fc9d14112510d23'
}

const app = !firebase.apps.length
  ? initializeApp(firebaseConfig)
  : firebase.app()

const db = app.firestore()
const auth = app.auth()
const provider = new firebase.auth.GoogleAuthProvider()

export { db, auth, provider }
