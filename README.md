# 3DLabs MVP (Expo + Firebase)

## 1) Short summary
3DLabs is a simple internal operations app for iPhone and Android with shared schedule, jobs, contacts, tasks, announcements, and admin-only team management. It uses Firebase Auth, Firestore real-time listeners, and Firebase Storage so data syncs live without running your own server.

## 2) Folder structure
```text
src/
  components/
  screens/
  navigation/
  services/
  hooks/
  types/
  utils/
  firebase/
  constants/
firebase/
```

## 3) Firestore data structure
Collections used:
- users
- scheduleItems
- jobs
- contacts
- tasks
- announcements

See typed interfaces in `src/types/models.ts`.

## 4) Firebase Storage structure
- `jobImages/{jobId}/{timestamp-random}.jpg`
- each job stores image records with `downloadURL`, `storagePath`, `uploadedBy`, `uploadedAt`.

## 5) Firebase Auth + permissions approach
- Sign-in uses Firebase Authentication email/password.
- First login creates/merges `users/{uid}` profile.
- User with email matching `EXPO_PUBLIC_ADMIN_EMAIL` gets `admin` role by default.
- App role checks use Firestore profile (`role`, `active`) via `useAuth` hook.

## 6) Firebase security rules
- `firestore.rules` enforces admin-only actions for users, announcements, schedule write/delete, task delete.
- Team members can read all shared data and create/update jobs/contacts and update tasks.
- `storage.rules` allows authenticated reads/writes under `jobImages` for MVP simplicity.

## 7) Main MVP code files
- `App.tsx` app bootstrap + auth gating.
- `src/navigation/AppNavigator.tsx` tabs + admin Team tab.
- `src/screens/*` core screens for dashboard, schedule, jobs, contacts, tasks, announcements, team management.
- `src/services/*` firestore crud/live listeners, storage upload, notifications, calendar add.

## 8) Setup instructions
1. Create a Firebase project.
2. Enable Authentication (Email/Password).
3. Create Firestore database in production mode.
4. Create Storage bucket.
5. Deploy rules:
   - `firebase deploy --only firestore:rules,storage`
6. Copy `.env.example` to `.env` and fill values.
7. Install deps and run Expo.

## 9) Environment variables
From `.env.example`:
- EXPO_PUBLIC_FIREBASE_API_KEY
- EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN
- EXPO_PUBLIC_FIREBASE_PROJECT_ID
- EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET
- EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
- EXPO_PUBLIC_FIREBASE_APP_ID
- EXPO_PUBLIC_ADMIN_EMAIL

## 10) Simplest local run
```bash
npm install
npx expo start
```
Scan QR with Expo Go app.

## 11) Simplest iPhone + Android testing distribution
### Early testing (easiest)
- Use Expo Go + `npx expo start` QR code for iPhone/Android.

### Test builds
1. Install EAS CLI: `npm i -g eas-cli`
2. Login: `eas login`
3. Configure once: `eas build:configure`
4. iPhone internal build: `eas build --platform ios --profile preview`
5. Android internal build: `eas build --platform android --profile preview`
6. Share generated install links with team.

### Later production path
- iOS: submit to TestFlight using `eas submit --platform ios`.
- Android: share internal testing APK/AAB or use Play internal testing.

## 12) Live sync notes
- Every major screen uses Firestore `onSnapshot` listeners via `useCollection`.
- Changes to schedule/jobs/tasks/contacts/announcements appear almost immediately across devices.
- Firestore local cache naturally provides basic offline resilience.
