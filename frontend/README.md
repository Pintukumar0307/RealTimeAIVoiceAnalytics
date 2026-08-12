# PulseAI — Enterprise Real-Time AI Voice Analytics Frontend

Production-oriented React + TypeScript frontend for an enterprise real-time AI voice analytics platform.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- TanStack Query
- Zustand
- Axios
- WebSocket abstraction
- Server-Sent Events abstraction
- React Hook Form + Zod
- Recharts
- Lucide React
- Vitest + React Testing Library compatible test setup
- Playwright
- Docker + Nginx

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

Default mock mode is enabled with `VITE_USE_MOCKS=true`.

Build:

```bash
npm run build
npm run preview
```

Tests:

```bash
npm run test
npm run e2e
```

Docker:

```bash
docker build -t pulseai-frontend .
docker run --rm -p 8080:80 pulseai-frontend
```

## Route map

| Route | Purpose | Access |
|---|---|---|
| `/login` | Authentication | Public |
| `/register` | Registration | Public |
| `/dashboard` | Executive workspace | Authenticated |
| `/voice` | Real-time voice session | Authenticated |
| `/conversations` | Conversation search | Authenticated |
| `/conversations/:id` | Transcript + metadata | Authenticated |
| `/analytics` | Operational analytics | Authenticated |
| `/documents` | RAG document management | Authenticated |
| `/settings` | Profile/theme/notifications/security | Authenticated |
| `/admin` | Admin landing | ADMIN/MANAGER |
| `/admin/users` | User and role management | ADMIN/MANAGER |
| `/admin/organizations` | Organization management | ADMIN/MANAGER |

## Architecture

```text
src/
  app/
    App.tsx
    ErrorBoundary.tsx
    providers/
  components/
    ui/
    navigation/
  features/
    auth/
    dashboard/
    voice/
    conversations/
    analytics/
    documents/
    users/
    settings/
  layouts/
  lib/
    axios/
    websocket/
    sse/
    logger/
  hooks/
  stores/
  routes/
  types/
  config/
  styles/
```

Business/API logic is isolated from presentation. TanStack Query owns server state; Zustand owns client interaction state.

## Authentication contract

The production adapter is prepared for:

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

The mock adapter can be disabled by setting:

```env
VITE_USE_MOCKS=false
```

## Real-time architecture

### WebSocket

`src/lib/websocket/WebSocketClient.ts` provides:

- connection lifecycle
- heartbeat
- exponential reconnect
- event subscriptions
- cleanup

The voice feature owns session UI state and should use the abstraction rather than creating sockets inside page components.

### SSE

`src/lib/sse/SSEClient.ts` provides:

- connection lifecycle
- Last-Event-ID
- reconnect
- event subscriptions
- cleanup

Expected event names include:

- `transcript.partial`
- `transcript.final`
- `ai.response`
- `analytics.update`
- `conversation.update`
- `notification`

## Security

Frontend authorization is UX-only. Backend services remain the source of truth.

Do not place:

- Deepgram credentials
- LLM API keys
- database credentials
- JWT secrets

in the frontend bundle.

File uploads are validated for supported extensions and size before upload. Markdown/HTML content should be sanitized by the eventual production renderer before rendering untrusted data.

## Production integration

Replace the mock adapters in:

- `features/auth/api/authApi.ts`
- `features/dashboard/api/dashboardApi.ts`
- `features/conversations/api/conversationApi.ts`
- `features/documents/api/documentApi.ts`
- `features/analytics/api/analyticsApi.ts`
- `features/users/api/userApi.ts`

without changing the UI components.

## Design quality

The UI intentionally uses a restrained enterprise SaaS language:

- compact information density
- subtle borders
- minimal shadows
- restrained color
- polished hover/focus states
- light/dark theme tokens
- responsive shell
- accessible labels and dialogs
- real-time state indicators
- skeleton/empty/error states
- reduced-motion support

## Production-readiness checklist

- [x] Feature-oriented architecture
- [x] Strict TypeScript
- [x] Centralized Axios client
- [x] TanStack Query server state
- [x] Zustand client state
- [x] WebSocket abstraction
- [x] SSE abstraction
- [x] Auth and RBAC route guards
- [x] Light/dark theme
- [x] Responsive desktop/mobile shell
- [x] Voice workspace + Web Audio lifecycle
- [x] Transcript UI and scroll behavior
- [x] Document upload/processing UX
- [x] Analytics charts
- [x] Admin user/organization screens
- [x] Command palette
- [x] Toast feedback
- [x] Docker/Nginx
- [x] Unit and E2E starter tests

Before production deployment, connect real backend contracts, add server-driven pagination/filter DTOs, configure secure refresh-token strategy, wire authenticated WS/SSE endpoints, add comprehensive component/integration coverage, and run accessibility/security scans.
