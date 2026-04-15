# 3DLabs MVP (Expo + Firebase)

## 1) Short summary
3DLabs is a simple internal team app for iPhone/Android with one shared real-time workspace for schedule, jobs, contacts, tasks, announcements, and admin user management.

This MVP is intentionally minimal:
- no custom server to run,
- Firebase as managed backend,
- Expo for easiest mobile install/testing,
- clean TypeScript structure so it can grow.

## 2) Folder structure

```txt
.
├─ App.tsx
├─ app.json
├─ firestore.rules
├─ storage.rules
├─ src/
│  ├─ components/
│  │  ├─ AppScreen.tsx
│  │  ├─ FormField.tsx
│  │  └─ StatusChip.tsx
│  ├─ constants/
│  │  ├─ options.ts
│  │  └─ theme.ts
│  ├─ firebase/
│  │  └─ config.ts
│  ├─ hooks/
│  │  └─ useAuth.ts
│  ├─ navigation/
│  │  ├─ MainTabs.tsx
│  │  └─ RootNavigator.tsx
│  ├─ screens/
│  │  ├─ AdminScreen.tsx
│  │  ├─ AnnouncementsScreen.tsx
│  │  ├─ ContactsScreen.tsx
│  │  ├─ DashboardScreen.tsx
│  │  ├─ JobsScreen.tsx
│  │  ├─ LoginScreen.tsx
│  │  ├─ ScheduleScreen.tsx
│  │  └─ TasksScreen.tsx
│  ├─ services/
│  │  ├─ authService.ts
│  │  ├─ firestoreService.ts
│  │  ├─ notificationService.ts
│  │  └─ storageService.ts
│  ├─ types/
│  │  ├─ models.ts
│  │  └─ navigation.ts
│  └─ utils/
│     └─ date.ts
└─ .env.example
```

## 3) Firestore data structure / collections

### `users` (doc id = auth uid)
```ts
{
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'team';
  active: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `scheduleItems`
```ts
{
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime?: string;
  details?: string;
  assignedUserIds: string[];
  location?: string;
  category: 'meeting' | 'job' | 'reminder' | 'deadline';
  status: 'scheduled' | 'completed' | 'cancelled';
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `jobs`
```ts
{
  referenceId: string;
  title: string;
  description: string;
  contactId: string;
  dueDate: string;
  estimatedCompletionDate?: string;
  status: 'not_started' | 'in_progress' | 'waiting_on_customer' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  assignedUserIds: string[];
  notes: { text: string; createdBy: string; createdAt: Timestamp }[];
  images: {
    downloadURL: string;
    storagePath: string;
    uploadedBy: string;
    uploadedAt: Timestamp;
  }[];
  createdBy: string;
  lastUpdatedBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `contacts`
```ts
{
  firstName: string;
  lastName: string;
  companyName?: string;
  email: string;
  phone: string;
  preferredContactMethod?: 'phone' | 'email' | 'sms';
  type?: 'company' | 'individual';
  tags?: string[];
  notes?: string;
  address?: string;
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `tasks`
```ts
{
  title: string;
  description?: string;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  assignedUserIds: string[];
  status: 'todo' | 'in_progress' | 'done';
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `announcements`
```ts
{
  title: string;
  message: string;
  createdBy: string;
  createdAt: Timestamp;
}
```

## 4) Firebase Storage structure (`jobImages`)

```txt
jobImages/
  {jobId}/
    {timestamp}-{uploadedBy}.jpg
```

Each image record stored in the job doc has:
- `downloadURL`
- `storagePath`
- `uploadedBy`
- `uploadedAt`

## 5) Firebase Auth + permissions approach

- Authentication: Firebase Email/Password.
- Role source of truth: `users/{uid}.role` (`admin` or `team`).
- Active flag source of truth: `users/{uid}.active`.
- App gating:
  - inactive user is blocked in app shell,
  - admin-only UI shown only for `role=admin`.
- Firestore rules enforce permissions server-side (critical).

## 6) Firebase security rules

Use the included files:
- Firestore: `firestore.rules`
- Storage: `storage.rules`

High-level policy:
- Only signed-in active users can read operational data.
- Only admin can manage users, announcements, schedule, and task delete.
- Team can create/update jobs and contacts.

## 7) MVP code for main app files

All main app files are in `src/` and root config files listed above.
This includes:
- auth + profile bootstrap,
- tab navigation,
- dashboard,
- schedule + add-to-device-calendar,
- jobs + photo upload,
- contacts searchable list,
- shared tasks with status filters,
- announcements,
- admin team management,
- notifications permission bootstrap.

## 8) Setup instructions

1. Create Firebase project.
2. Enable Authentication -> Email/Password.
3. Create Firestore database (production mode).
4. Create Storage bucket.
5. Publish security rules:
   - paste `firestore.rules`
   - paste `storage.rules`
6. Create first admin auth user in Firebase Console.
7. Create `users/{uid}` doc for that admin user with:
   - `role: 'admin'`
   - `active: true`
8. Install dependencies and run the app.

## 9) Environment variable list
Create `.env` from `.env.example`:

- `EXPO_PUBLIC_FIREBASE_API_KEY`
- `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
- `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `EXPO_PUBLIC_FIREBASE_APP_ID`

## 10) Simplest steps to run locally

```bash
npm install
cp .env.example .env
# fill in Firebase values
npx expo start
```

Then scan the Expo QR code in Expo Go (iPhone/Android).

## 11) Simplest install/test flow (iPhone + Android)

### Early internal testing (fastest)
1. Install **Expo Go** on devices.
2. Run `npx expo start`.
3. Team scans QR.

### More realistic internal app builds
1. Install EAS CLI: `npm i -g eas-cli`
2. Login: `eas login`
3. Configure once: `eas build:configure`
4. Build iOS internal: `eas build --platform ios --profile preview`
5. Build Android internal: `eas build --platform android --profile preview`
6. Share build links with team.

### Later path to TestFlight / production
- Keep same codebase.
- Create App Store Connect app and Android signing configs.
- Build `production` profile with EAS and submit.

## 12) Live sync notes

Live sync is provided by Firestore `onSnapshot` listeners in each section.
- Any create/update/delete is written once to Firestore.
- All connected users receive updates almost immediately.
- Firestore acts as source of truth.
- Offline cache behavior is Firebase default mobile SDK behavior.
