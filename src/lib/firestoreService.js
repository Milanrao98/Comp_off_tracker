// src/lib/firestoreService.js
// All Firestore read/write operations in one place.

import {
  collection, doc, addDoc, updateDoc, getDocs,
  query, where, orderBy, serverTimestamp, onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

const REQUESTS_COL = "compoff_requests";
const USERS_COL    = "users";

// ── Requests ──────────────────────────────────────────────────────────────────

/** Submit a new comp-off request (status = Pending) */
export async function submitRequest(data) {
  return addDoc(collection(db, REQUESTS_COL), {
    ...data,
    status:          "Pending",
    managerRemarks:  "",
    actionBy:        "",
    actionAt:        null,
    submittedAt:     serverTimestamp(),
    year:            new Date().getFullYear(),
  });
}

/** Manager approves / rejects / marks availed */
export async function updateRequestStatus(reqId, { status, managerRemarks, actionBy }) {
  return updateDoc(doc(db, REQUESTS_COL, reqId), {
    status,
    managerRemarks: managerRemarks || "",
    actionBy:       actionBy || "",
    actionAt:       serverTimestamp(),
  });
}

/** Real-time listener: all requests for a given year */
export function listenAllRequests(year, callback) {
  const q = query(
    collection(db, REQUESTS_COL),
    where("year", "==", year),
    orderBy("submittedAt", "desc")
  );
  return onSnapshot(q, snap =>
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  );
}

/** Real-time listener: requests for a specific employee */
export function listenMyRequests(empId, year, callback) {
  const q = query(
    collection(db, REQUESTS_COL),
    where("empId",  "==", empId),
    where("year",   "==", year),
    orderBy("submittedAt", "desc")
  );
  return onSnapshot(q, snap =>
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  );
}

// ── User profiles ─────────────────────────────────────────────────────────────

/** Save/update user profile after login */
export async function upsertUserProfile(uid, profile) {
  return updateDoc(doc(db, USERS_COL, uid), profile).catch(() =>
    addDoc(collection(db, USERS_COL), { uid, ...profile })
  );
}
