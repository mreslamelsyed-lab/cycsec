# CYSECX Firebase Setup Guide

This document explains how to configure Firebase from scratch for the CYSECX application.

---

## 1. Create a Firebase project

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add project**.
3. Follow the setup wizard:
   - Accept the Google Analytics terms (optional but recommended).
   - Choose a project name, e.g. `cysecx`.
   - Select the region closest to your users (e.g., `us-central` or `europe-west`).
4. Click **Continue** and **Create project**.

---

## 2. Register the CYSECX web application

1. In the Firebase console, once the project is created, click the **Web icon** (</>).
2. Give your app a name, e.g. `cysecx-web`.
3. **Important**: Keep the default option **“Also set up Firebase Hosting for this app”** unchecked — we are using Next.js only.
4. Click **Register app**.
5. Copy the Firebase config object that appears. You will use the following values in the next step.

---

## 3. Enable Email/Password authentication

1. In the left sidebar, go to **Build → Authentication**.
2. Click **Get started**.
3. Under **Sign-in method**, click **Email/Password**.
4. Click **Enable**.
5. (Optional) Under **Authorized domains**, add your custom domain if you have one. For local development, add `localhost`.

---

## 4. Configure authorized domains

1. In the Firebase console, go to **Build → Authentication → Settings**.
2. Under **Authorized domains**, add:
   - `localhost`
   - Your custom domain (e.g., `cysecx.example.com` if you have one)
3. Save.

---

## 5. Create a Cloud Firestore database

1. In the left sidebar, go to **Build → Firestore Database**.
2. Click **Create database**.
3. Choose **Start in test mode** for development (switch to production mode before going live).
4. Select a location for your database (ideally the same region as your project).
5. Click **Enable**.

---

## 6. Obtain Firebase web configuration values

The values below go into your `.env.local` file. Use the config you copied when registering the web app in step 2.

Create or edit `C:\Users\HP - Victus\Downloads\cysecx\cysecx\.env.local` and add:

```text
# ============================================================
# CYSECX — Environment Variables
# Copy to .env.local for local dev. Never commit real secrets.
# ============================================================

# ---------- Firebase Client (public — safe to expose) ----------
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# ---------- Firebase Admin (SERVER ONLY — never NEXT_PUBLIC_) ----------
# Use a single-line JSON string of your service account.
FIREBASE_ADMIN_SERVICE_ACCOUNT=your-service-account-json-string

# ---------- AI Provider (SERVER ONLY) ----------
# mock | anthropic | openai-compatible
AI_PROVIDER=mock
AI_API_KEY=
AI_BASE_URL=
AI_MODEL=

# ---------- Cloudflare Turnstile ----------
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-turnstile-site-key
TURNSTILE_SECRET_KEY=your-turnstile-secret-key

# ---------- App config ----------
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_COMPANY_EMAIL=contact@cysecx.example
NEXT_PUBLIC_COMPANY_PHONE=+20-XXX-XXX-XXXX
NEXT_PUBLIC_COMPANY_ADDRESS=Alexandria, Egypt
NEXT_PUBLIC_COMPANY_LINKEDIN=
NEXT_PUBLIC_COMPANY_TWITTER=
NEXT_PUBLIC_COMPANY_GITHUB=
```

> **Important**: The `FIREBASE_ADMIN_SERVICE_ACCOUNT` must be a **single-line JSON string** containing your service account key. Do **not** commit this file to version control. Keep it out of Git.

---

## 7. Configure Firebase Admin service-account credentials safely

The Admin SDK needs a service account to verify ID tokens and create session cookies.

1. In the Firebase console, go to **Project Settings → Service accounts**.
2. Click **Generate new private key**. This downloads a `serviceAccount.json` file.
3. **Never** paste the entire JSON file into environment variables in a public repo.
4. Copy the JSON content and **remove all whitespace** (spaces, newlines) so it becomes a single line. This string becomes the value of `FIREBASE_ADMIN_SERVICE_ACCOUNT` in `.env.local`.

Alternatively, you can set up **Workforce Identity Federation** or **Workload Identity Federation** to avoid handling service-account keys directly, but the single-line JSON approach is the simplest for local development.

---

## 8. Deploy Firestore security rules

The repo contains `firebase/firestore.rules`. These rules define who can read/write Firestore documents.

1. Ensure the rules file at `firebase/firestore.rules` matches what you want. The current rules restrict:
   - Users can read their own data and admin data.
   - Admins (`admin: true` custom claim) have full access.
   - `contactSubmissions`, `gameSessions`, `chatConversations`, `websiteSettings`, `auditLogs` are admin-only or server-only.
2. Deploy the rules using the Firebase CLI:

```bash
# Install the CLI if you haven't:
npm install -g firebase-tools

# Log in:
firebase login

# Initialize and deploy (from the cysecx directory):
firebase init firestore
# When prompted, point at the existing rules file: firebase/firestore.rules

# Deploy rules and indexes:
firebase deploy --only firestore:rules,firestore:indexes
```

> **Important**: The rules in `firebase/firestore.rules` require that custom claims (`request.auth.token.admin == true`) come from a verified session cookie. This is enforced by the server-side session setup (`src/api/auth/session/route.ts` and `src/lib/auth-server.ts`). Make sure you deploy the rules after the session code is live.

---

## 9. Deploy Firestore indexes (if required)

Some queries (e.g., ordering by multiple fields, range filters) require indexes. Running the development server may produce index errors in the console; follow the prompts to create them via the Firebase console or CLI:

```bash
firebase deploy --only firestore:indexes
```

Or create them manually in the Firestore console UI under the **Indexes** tab.

---

## 10. Run the project locally

1. Install dependencies (if not already installed):

```bash
npm install
```

2. Ensure `.env.local` exists with all required Firebase values (see step 6).

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

If Firebase is not configured correctly, the app will display a clear error message (see **Missing Credentials** below).

---

## 11. Register a test user

1. Open the app at `http://localhost:3000/login`.
2. Click **Create an account** (or register via the registration form).
3. Enter a valid email address and password.
4. Submit the form.

The user account is now created in Firebase Authentication. You can also create users via the Firebase Console → **Authentication → Users → Add user**.

---

## 12. Test login and logout

1. Register a new account (or use an existing one).
2. Log in with email and password.
3. The navigation should now show **Logout** instead of **Login**.
4. Click **Logout** to clear the session and return to the homepage.

If login/logout does not work, check:
- Your `.env.local` has all `NEXT_PUBLIC_FIREBASE_*` variables.
- The `FIREBASE_ADMIN_SERVICE_ACCOUNT` is a valid single-line JSON string.
- The Firebase rules are deployed.

---

## 13. Assign the first administrator custom claim

By default, newly registered users are **not** administrators. The admin dashboard and API routes check for a custom claim `admin: true` on the user's ID token.

To grant admin privileges to a specific user:

1. Find the **UID** of the user you want to promote. You can get it from:
   - The Firebase Console → **Authentication → Users** → click the user → copy UID.
   - Or look at the session after login (the user's email/uid is displayed in the admin header).

2. Run the grant-admin script (from the `cysecx` directory):

```bash
# Using the project's Node.js setup:
node scripts/grant-admin.mjs <USER_UID>

# Example:
node scripts/grant-admin.mjs abCD1234efGhI5678jKlM
```

This sets the custom claim `{ admin: true }` on the user's token. The user must **sign out and sign back in** for the new claim to appear in their ID token.

> **Security**: Do not grant admin privileges to yourself or any user lightly. Only promote accounts that need to manage the application (e.g., your own account, a superuser).

---

## 14. Verify that normal users cannot access /admin

1. Sign in as a normal (non-admin) user.
2. Try to navigate to `http://localhost:3000/admin`.
3. The user should be redirected to `/login?next=/admin` (or shown an access-denied message).

This protection is enforced by the admin page's `requireAdmin()` check in `src/lib/auth-server.ts`.

---

## 15. Verify that administrators can access /admin

1. Sign in as the user to whom you granted the `admin: true` custom claim.
2. Navigate to `http://localhost:3000/admin`.
3. The admin dashboard should render correctly, showing the available sections.

---

## 16. Configure production environment variables

When you deploy to production (Vercel, Cloudflare Pages, Node host, etc.):

1. Add all `NEXT_PUBLIC_*` variables to your hosting platform's **environment variables** panel. These are safe to expose because they are public Firebase web config.
2. Add the `FIREBASE_ADMIN_SERVICE_ACCOUNT` as a **secret** or **environment variable** that is **NOT** prefixed with `NEXT_PUBLIC_`. The server-side code (`src/lib/admin-app.ts`) reads it from `process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT`, which only the server can access.
3. If using Vercel, you can upload the service-account JSON as a secret and reference it, or set the env var via the dashboard.

> **Never** commit real service-account JSON or private keys to a public repository. The `.env.local` file is gitignored for this reason.

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| "Firebase not configured" error on every page | Missing `NEXT_PUBLIC_FIREBASE_API_KEY` (or other public vars) in `.env.local` | Add all required `NEXT_PUBLIC_FIREBASE_*` vars to `.env.local` |
| Login fails after entering credentials | `FIREBASE_ADMIN_SERVICE_ACCOUNT` missing or invalid JSON | Verify the single-line JSON string is correct and exported |
| Admin dashboard redirects to login even for the promoted user | User has not signed out and back in after claim update | Sign out, then sign in again |
| Firestore rules "missing or insufficient permissions" | Rules not deployed, or session cookie not verified | Run `firebase deploy --only firestore:rules` and ensure the session is properly created via `/api/auth/session` |
| Google Sign-In fails | Domain not added to Authorized domains | Add the domain to Firebase Console → Authentication → Settings → Authorized domains |
| Contact form submissions not saved in production | `FIREBASE_ADMIN_SERVICE_ACCOUNT` missing in production env | Add the service-account JSON string to production environment variables |

---

## Summary Checklist

- [ ] Create Firebase project
- [ ] Register web app (`cysecx-web`)
- [ ] Enable Email/Password auth
- [ ] Add authorized domains (`localhost`, your domain)
- [ ] Create Firestore database (test mode → production later)
- [ ] Copy web config values to `.env.local`
- [ ] Generate service account key → single-line JSON → `FIREBASE_ADMIN_SERVICE_ACCOUNT` in `.env.local`
- [ ] Deploy Firestore rules: `firebase deploy --only firestore:rules,firestore:indexes`
- [ ] Run `npm run dev` and verify the homepage loads
- [ ] Register a test user
- [ ] Test login / logout
- [ ] Promote first user to admin via `node scripts/grant-admin.mjs <UID>`
- [ ] Verify normal users are denied access to `/admin`
- [ ] Verify admin user can access `/admin`

---

### Missing Credentials and Error Handling

The application is designed to behave honestly when Firebase is not configured:

- **Do not use fake authentication**. If the public `NEXT_PUBLIC_FIREBASE_*` vars are missing, `isFirebaseConfigured()` returns `false`, and the login/registration forms show a clear message: *"Firebase is not configured. Please check your environment variables."*
- **Do not create fake sessions**. The session API (`/api/auth/session`) always verifies the ID token with the Firebase Admin SDK. If the Admin SDK cannot initialize (missing `FIREBASE_ADMIN_SERVICE_ACCOUNT`), it returns a 401 error.
- **Display a clear configuration error**. The UI shows `Firebase not configured — this form will not authenticate.` when the public config is absent.
- **Keep the public website usable**. Even without Firebase, the homepage, services, pricing, about, and contact pages render correctly (the contact form will show a warning but still allow submission in dev mode).
- **Do not expose internal secrets**. The `.env.local` file is gitignored. Never commit service-account JSON or private keys.

If you are testing without real Firebase credentials, you can set `AI_PROVIDER=mock` to enable the mock chatbot replies, and the contact form will fall back to a dev-mode "submission NOT persisted" message.
