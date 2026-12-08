# Admin Setup

## 1. Provision the Firebase Admin service account
1. Firebase Console → Project settings → Service accounts → **Generate new private key**.
2. Save it as `serviceAccount.json` (git-ignored) and collapse it to one line for the env var:
   ```bash
   node -e "console.log(JSON.stringify(require('./serviceAccount.json')))"
   ```
3. Put the output in your **server** env:
   ```
   FIREBASE_ADMIN_SERVICE_ACCOUNT={"type":"service_account",...}
   ```

## 2. Create the first admin
1. Register a normal account at `/login`.
2. Firebase Console → Authentication → Users → copy the user's UID.
3. Grant the claim:
   ```bash
   node scripts/grant-admin.mjs <UID>
   ```
4. Sign out and back in (the claim is read from the token), then open `/admin`.

`/admin` redirects to `/login` unless the session cookie is valid **and** carries `admin: true`.

## 3. Revoke admin
```bash
node -e "const {initializeApp,cert}=require('firebase-admin/app');const {getAuth}=require('firebase-admin/auth');initializeApp({credential:cert(require('./serviceAccount.json'))});getAuth().setCustomUserClaims('UID',{admin:false}).then(()=>getAuth().revokeRefreshTokens('UID')).then(()=>console.log('done'))"
```
Claim changes propagate on the next token refresh (up to 1 hour); `revokeRefreshTokens` forces re-authentication.
