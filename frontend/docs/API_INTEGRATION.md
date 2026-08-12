# API integration map

The frontend isolates HTTP contracts by feature.

## Authentication

- POST `/auth/register`
- POST `/auth/login`
- POST `/auth/refresh`
- POST `/auth/logout`
- GET `/auth/me`

## Dashboard

- GET `/dashboard`

Expected response includes:
- metrics
- activity series
- recent conversations
- service health

## Conversations

- GET `/conversations`
- GET `/conversations/:id`
- GET `/conversations/:id/transcript`

## Documents

- GET `/documents`
- POST `/documents` multipart/form-data
- DELETE `/documents/:id`

## Analytics

- GET `/analytics`

## Admin

- GET `/admin/users`
- PATCH `/admin/users/:id`
- DELETE `/admin/users/:id`

Organization endpoints can be added under `/admin/organizations` while retaining the same service boundary.

## Authentication transport

The Axios interceptor attaches the access token as a Bearer token. Production refresh should be implemented centrally with a single-flight refresh queue if the backend uses short-lived access tokens.

## Error contract

The UI should receive a stable backend shape such as:

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Readable user-safe message",
  "requestId": "req_123"
}
```

Do not expose internal stack traces.
