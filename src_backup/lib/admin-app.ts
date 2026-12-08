import { getApps, initializeApp, cert, type App } from 'firebase-admin/app';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

let cachedApp: App | null = null;

/**
 * Load the Firebase Admin credentials from the most reliable source.
 *
 * Order of precedence:
 * 1. FIREBASE_ADMIN_SERVICE_ACCOUNT environment variable (production ready).
 * 2. .secrets/firebase-admin.json file (local development).
 *
 * Never expose this credential to the client.
 */
function loadAdminCredentials(): Record<string, unknown> {
  // 1. Environment variable (production / deployment)
  const raw = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT;
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      throw new Error('FIREBASE_ADMIN_SERVICE_ACCOUNT is set but is not valid JSON.');
    }
  }

  // 2. Local file fallback (development only)
  const secretsPath = resolve(process.cwd(), '.secrets/firebase-admin.json');
  if (existsSync(secretsPath)) {
    try {
      return JSON.parse(readFileSync(secretsPath, 'utf8')) as Record<string, unknown>;
    } catch {
      throw new Error('.secrets/firebase-admin.json exists but is not valid JSON.');
    }
  }

  throw new Error(
    'Firebase Admin credentials not found. Set FIREBASE_ADMIN_SERVICE_ACCOUNT or create .secrets/firebase-admin.json.',
  );
}

/**
 * Initialize the Firebase Admin SDK.
 * Every server module should use this function.
 */
export function initAdminApp(): App {
  if (cachedApp) return cachedApp;
  const existing = getApps();
  if (existing.length > 0) {
    cachedApp = existing[0];
    return cachedApp;
  }

  const parsed = loadAdminCredentials();

  // Verify project ID matches expected value (prevent accidental wrong project usage).
  const expectedProjectId = 'cysecx-3e43d';
  if (parsed.project_id && parsed.project_id !== expectedProjectId) {
    throw new Error(
      `Firebase Admin project_id mismatch: got "${parsed.project_id}", expected "${expectedProjectId}".`,
    );
  }

  cachedApp = initializeApp({ credential: cert(parsed as any) });
  return cachedApp;
}