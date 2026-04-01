# CompOff Tracker — React + Firebase

A full-stack comp-off management system using React and Firebase (Firestore + Auth).

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Firebase
1. Go to https://console.firebase.google.com → Add project
2. Add a Web app → copy the firebaseConfig
3. Enable Firestore: Build → Firestore Database → Create (test mode)
4. Enable Auth: Build → Authentication → Email/Password → Enable

### 3. Add your Firebase config
Open `src/lib/firebase.js` and replace the placeholder values with your config.

### 4. Run
```bash
npm start
```

---

## Features
- Employee: submit requests, view history, see balance
- Manager: approve/reject, mark availed, view team, export Excel
- Real-time sync via Firestore onSnapshot
- Firebase Auth (email/password)

## Firestore Document Schema

Collection: `compoff_requests`

```
{
  empId, empName, dept,
  holidayDate,        // "YYYY-MM-DD"
  holidayName,
  hoursWorked,        // number
  submittedRemarks,
  submittedByUid,     // Firebase Auth UID
  status,             // Pending | Approved | Rejected | Availed
  managerRemarks,
  actionBy,
  actionAt,           // Firestore Timestamp
  submittedAt,        // Firestore Timestamp
  year                // number
}
```

## Project Structure
```
src/
  lib/
    firebase.js           ← ADD YOUR CONFIG HERE
    firestoreService.js   ← all Firestore operations
  hooks/
    useAuth.js            ← auth context
  components/
    UI.jsx                ← shared primitives
    Layout.jsx            ← shell, topbar, sidebar
  pages/
    AuthPage.jsx          ← login/signup
    SubmitPage.jsx        ← employee submit
    MyRequestsPage.jsx    ← employee history + balance
    PendingPage.jsx       ← manager approvals
    AllRequestsPage.jsx   ← all requests + export
    TeamBalancePage.jsx   ← team overview + monthly heatmap
  styles/global.css
  App.jsx
  index.js
```

## Security Rules
Apply `firestore.rules` via Firebase console or `firebase deploy --only firestore:rules`.
