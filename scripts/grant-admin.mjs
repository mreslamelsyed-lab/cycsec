// scripts/grant-admin.mjs
//
// Safely assigns or revokes the `admin: true` custom claim on a Firebase user.
// Custom claims are verified server-side via `verifySessionCookie()` in
// src/lib/auth-server.ts. Client-side roles/localStorage are never trusted.
//
// Usage:
//   // Grant admin privileges to a user:
//   node scripts/grant-admin.mjs <UID>
//
//   // Revoke admin privileges from a user:
//   node scripts/grant-admin.mjs <UID> --revoke
//
//   // Use a custom service-account path (defaults to ./serviceAccount.json):
//   node scripts/grant-admin.mjs <UID> --sa ./path/to/serviceAccount.json
//
// Instructions for granting the FIRST administrator:
//
//   1. Register a user account via http://localhost:3000/login (or Firebase Console).
//   2. Find the user's UID (Firebase Console → Authentication → Users → click the user).
//   3. Set FIREBASE_ADMIN_SERVICE_ACCOUNT in your environment (see docs/FIREBASE_SETUP.md,
//      step 7 — a single-line JSON string of your service account).
//   4. Run: node scripts/grant-admin.mjs <UID>
//   5. Tell the user to sign out and sign back in so the custom claim appears
//      in their ID token.
//
// Security notes:
//   - Normal users must never be granted admin automatically.
//   - Never trust client-side roles or user-submitted admin flags.
//   - Do not commit serviceAccount.json to version control.
//   - Only accounts that legitimately need to manage CYSECX should be promoted.
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { readFileSync } from 'node:fs';

const uid = process.argv[2];
const revoke = process.argv.includes('--revoke');
const saArg = process.argv.find((arg) => arg.startsWith('--sa='));
const saPath = saArg ? saArg.split('=')[1] : './serviceAccount.json';

if (!uid) {
  console.error('Usage: node scripts/grant-admin.mjs <UID> [--revoke] [--sa <path>]');
  process.exit(1);
}

if (!process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT) {
  console.error(
    'FIREBASE_ADMIN_SERVICE_ACCOUNT is not set. Set it to a single-line JSON string of your service account.',
  );
  process.exit(1);
}

let parsed;
try {
  parsed = JSON.parse(process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT);
} catch {
  console.error('FIREBASE_ADMIN_SERVICE_ACCOUNT is not valid JSON.');
  process.exit(1);
}

const existing = getApps();
if (existing.length === 0) {
  initializeApp({ credential: cert(parsed) });
}

async function main() {
  try {
    if (revoke) {
      await getAuth().setCustomUserClaims(uid, { admin: false });
      console.log(`Revoked admin from ${uid}. The user must sign out and back in.`);
    } else {
      await getAuth().setCustomUserClaims(uid, { admin: true });
      console.log(`Granted admin to ${uid}. The user must sign out and back in for the claim to appear.`);
    }
  } catch (e) {
    console.error('Failed:', e instanceof Error ? e.message : String(e));
    process.exit(1);
  }
}

main();