# Social, WhatsApp and one-time-link sign-in

The app side is finished. The backend routes below don't exist yet (they return
404), so until they are added the app shows "… isn't available yet. Please
continue with email for now."

All routes are `POST`, sent like `POST /login`: JSON body, the
`welvorra-session` cookie and the `X-XSRF-TOKEN` header. On success they must
**start the normal web session** (same as a password login) and return `200`
with the user, so the app can skip the extra `GET /api/mobile/me`:

```json
{ "user": { "id": 1, "name": "…", "email": "…", "role": "buyer", "email_verified_at": "…" } }
```

Errors use the usual Laravel shape: `422 { "message", "errors": { field: [msg] } }`.
The app shows `message` (or the first field error) in a toast.

## 1. Apple / Facebook: `POST /api/mobile/auth/social`

| Field | When | Notes |
| --- | --- | --- |
| `provider` | always | `apple` or `facebook` |
| `id_token` | Apple; Facebook Limited Login (iOS) | JWT. Verify signature + `aud` (Apple: bundle id `com.velloraproperties`; Facebook: the app id) |
| `access_token` | Facebook classic login | Check with `GET graph.facebook.com/me?fields=id,name,email` |
| `authorization_code` | Apple | Optional, for Apple refresh tokens / account deletion |
| `name`, `email` | Apple, **first sign-in only** | Apple sends them once; save them then |
| `role` | always | `buyer` by default, for new accounts |
| `device_name` | always | `ios` / `android` |

Find the user by provider id (`sub`), else by verified email; create one if
none exists. Laravel Socialite has `userFromToken()` for Facebook; for Apple use
the `socialiteproviders/apple` driver or verify the JWT against
`https://appleid.apple.com/auth/keys`.

## 2. WhatsApp code

`POST /api/mobile/auth/whatsapp/send-code` with `{ "phone": "+971501234567" }`
(E.164). Send a 6-digit code through the WhatsApp Business API (or Twilio),
valid for ~10 minutes; rate-limit per number. Reply
`{ "message": "We sent a code to … on WhatsApp." }`.

`POST /api/mobile/auth/whatsapp/verify` with
`{ "phone": "+971501234567", "code": "123456", "device_name": "ios" }`.
Start the session and return the user. Create the account if the number is new.

## 3. One-time link (live)

- `POST /api/mobile/login-link` `{ "email": "…" }` emails the link.
- `GET /api/mobile/login-link/{token}` is the page the email opens. Its button
  must point to `welvorra://login-link?token={token}` to open the app.
- `POST /api/mobile/login-link/verify` `{ "token": "…", "device_name": "ios" }`
  starts the session.

## Facebook app keys (needed before the Facebook button works)

Create the app at developers.facebook.com (Facebook Login, iOS bundle
`com.velloraproperties`, Android package `com.velloraproperties` + key hashes),
then:

- iOS: Xcode › target › Build Settings › `FACEBOOK_APP_ID`, `FACEBOOK_CLIENT_TOKEN`
- Android: `android/gradle.properties` › `FACEBOOK_APP_ID=…`, `FACEBOOK_CLIENT_TOKEN=…`
- JS: `SOCIAL_AUTH.facebookEnabled = true` in `src/constants/apiConstants.ts`

## Sign in with Apple

The entitlement is in `ios/VelloraProperties/VelloraProperties.entitlements`.
Enable "Sign in with Apple" for the `com.velloraproperties` App ID in the Apple
Developer portal (Xcode's automatic signing usually does this). The Apple button
shows on iOS only.
