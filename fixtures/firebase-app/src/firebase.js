import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, addDoc, setDoc } from "firebase/firestore";
import { getDatabase, ref, set } from "firebase/database";

const app = initializeApp({ projectId: "fake-project-for-tests" });
const db = getFirestore(app);
const rtdb = getDatabase(app);

export async function signUp(uid, form) {
  await setDoc(doc(db, "users", uid), { displayName: form.name, email: form.email, phoneNumber: form.phone, dateOfBirth: form.dob });
}

export async function sendChat(chatId, text) {
  await addDoc(collection(db, "chats"), { chatId, message: text, senderIp: "0.0.0.0" });
}

export async function savePayment(uid, card) {
  await addDoc(collection(db, "payments"), { uid, cardLast4: card.last4, upiId: card.upi });
}

export async function shareLocation(uid, lat, lng) {
  await set(ref(rtdb, `locations/${uid}`), { latitude: lat, longitude: lng });
}
