export type SocketHandler = (payload: unknown) => void;

export class WebSocketClient {
  private socket: WebSocket | null = null;
  private reconnectTimer: number | null = null;
  private heartbeatTimer: number | null = null;
  private closedByUser = false;
  private attempts = 0;
  private handlers = new Map<string, Set<SocketHandler>>();

  constructor(private readonly url: string) {}

  connect() {
    this.closedByUser = false;
    this.open();
  }

  private open() {
    try {
      this.socket = new WebSocket(this.url);
      this.socket.onopen = () => {
        this.attempts = 0;
        this.startHeartbeat();
        this.emit("connection", { status: "connected" });
      };
      this.socket.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          this.emit(parsed.event ?? "message", parsed.data ?? parsed);
        } catch {
          this.emit("message", event.data);
        }
      };
      this.socket.onerror = () => this.emit("error", { message: "Realtime connection error" });
      this.socket.onclose = () => {
        this.stopHeartbeat();
        this.emit("connection", { status: "disconnected" });
        if (!this.closedByUser) this.scheduleReconnect();
      };
    } catch {
      this.scheduleReconnect();
    }
  }

  private scheduleReconnect() {
    if (this.closedByUser || this.reconnectTimer) return;
    const delay = Math.min(1000 * 2 ** this.attempts, 10000);
    this.attempts += 1;
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.open();
    }, delay);
  }

  private startHeartbeat() {
    this.stopHeartbeat();
    this.heartbeatTimer = window.setInterval(() => {
      if (this.socket?.readyState === WebSocket.OPEN) this.socket.send(JSON.stringify({ event: "ping" }));
    }, 20000);
  }

  private stopHeartbeat() {
    if (this.heartbeatTimer) window.clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = null;
  }

  subscribe(event: string, handler: SocketHandler) {
    const set = this.handlers.get(event) ?? new Set<SocketHandler>();
    set.add(handler);
    this.handlers.set(event, set);
    return () => set.delete(handler);
  }

  private emit(event: string, payload: unknown) {
    this.handlers.get(event)?.forEach((handler) => handler(payload));
  }

  send(event: string, data: unknown) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ event, data }));
    }
  }

  disconnect() {
    this.closedByUser = true;
    if (this.reconnectTimer) window.clearTimeout(this.reconnectTimer);
    this.stopHeartbeat();
    this.socket?.close();
    this.socket = null;
  }
}
