export class SSEClient {
  private source: EventSource | null = null;
  private retryTimer: number | null = null;
  private stopped = false;
  private lastEventId = "";

  constructor(private readonly url: string) {}

  connect(handlers: Record<string, (data: unknown) => void>) {
    this.stopped = false;
    const target = this.lastEventId ? `${this.url}?lastEventId=${encodeURIComponent(this.lastEventId)}` : this.url;
    this.source = new EventSource(target);
    Object.entries(handlers).forEach(([event, handler]) => {
      this.source?.addEventListener(event, (message) => {
        this.lastEventId = (message as MessageEvent).lastEventId || this.lastEventId;
        try { handler(JSON.parse((message as MessageEvent).data)); }
        catch { handler((message as MessageEvent).data); }
      });
    });
    this.source.onerror = () => {
      this.source?.close();
      if (!this.stopped && !this.retryTimer) {
        this.retryTimer = window.setTimeout(() => {
          this.retryTimer = null;
          this.connect(handlers);
        }, 3000);
      }
    };
  }

  disconnect() {
    this.stopped = true;
    if (this.retryTimer) window.clearTimeout(this.retryTimer);
    this.source?.close();
    this.source = null;
  }
}
