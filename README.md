<div align="center">

# 🔐 CODE VAULT

**A personal code snippet library for verified `@ac.bd` users.**

<br>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Firestore](https://img.shields.io/badge/Firestore-FF6F00?style=for-the-badge&logo=firebase&logoColor=white)
![Node](https://img.shields.io/badge/Node-22_LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

</div>

<hr>

## ⚡ **Features**

- **Auth:** Email/Password + Google, restricted to **verified `@ac.bd`** accounts
- **Notes:** Create, list, edit, delete (`title`, `content`, `userId`, `createdAt`)
- **Security:** Firestore rules enforce ownership, since UI checks are only for usability
- **Offline:** Local Firestore cache. **Sign out on shared computers.**
- **Extras:** Email verification, password reset

<hr>

## 🛠️ **Local Setup**

1. Create a Firebase project and register a **Web app**.
2. Enable **Email/Password** and **Google** under *Authentication → Sign-in method*.
3. Create a **Cloud Firestore** database.
4. Copy `.env.example` → `.env.local` and fill in the `VITE_FIREBASE_*` values.
   > ⚠️ **These are bundled into the browser. Never add service-account keys.**
5. Run:
   ```sh
   npm ci
   npm run dev
   ```
6. Publish rules:
   ```sh
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules --project YOUR_PROJECT_ID
   ```

Add `localhost` under *Authentication → Settings → Authorized domains*. Add your production domain there when you host the app.

> **Migration:** Old `users/{uid}/snippets` data is **not** moved to `notes` automatically.

<hr>

## ✅ **Acceptance Checklist**

- [ ] Register and verify with `@ac.bd`; **non-institutional emails are rejected**
- [ ] Sign in via Email/Password or Google (verified accounts only)
- [ ] Auth persists on refresh; `/dashboard` redirects when signed out
- [ ] Notes CRUD works; each document carries the user's `userId`
- [ ] Sign out and confirm protected routes redirect to login

<hr>

<div align="center">

**🔒 Keep `.env.local`, SSH keys, and service-account credentials out of Git.**
**Firestore rules, not hidden frontend values, protect user data.**

</div>