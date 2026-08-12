# Real-time integration

## Voice WebSocket

Keep socket lifecycle outside page components.

Suggested event contract:

```json
{ "event": "session.ready", "data": { "sessionId": "..." } }
{ "event": "transcript.partial", "data": { "text": "...", "timestamp": "..." } }
{ "event": "transcript.final", "data": { "text": "...", "timestamp": "..." } }
{ "event": "ai.response", "data": { "chunk": "...", "done": false } }
{ "event": "session.completed", "data": {} }
```

The voice store should update only client interaction state; persistent session data should be invalidated through TanStack Query.

## Notifications SSE

Expected event names:

- `notification`
- `conversation.update`
- `analytics.update`

The `SSEClient` preserves the last received event ID and reconnects after transient network failures.

## Browser audio

The microphone hook uses:

- `navigator.mediaDevices.getUserMedia`
- `AudioContext`
- `AnalyserNode`
- `requestAnimationFrame`

Cleanup is mandatory for:

- media tracks
- AudioContext
- animation frames

Never send raw microphone data to a third party directly from a component. Route it through the authenticated real-time transport and enforce server-side authorization.
