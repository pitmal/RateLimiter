import { Limiter } from "./Limiter";
import { RateLimiterResults } from "./RateLimiterResults";

export class SlidinWindowRateLimiter implements Limiter {
  private readonly windowMs: number;
  private readonly maxRequests: number;
  private readonly logs: Map<string, RequestLogs> = new Map();

  constructor(maxRequests: number, windowMs: number) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  public allow(key: string): RateLimiterResults {
    const logs = this.getOrCreateLogs(key);
    const now = Date.now();
    const cutoff = now - this.windowMs;

    while (logs.timestamps.length > 0 && logs.timestamps[0] <= cutoff) {
      logs.timestamps.shift();
    }
    if (logs.timestamps.length < this.maxRequests) {
      logs.timestamps.push(now);
      return new RateLimiterResults(
        true,
        this.maxRequests - logs.timestamps.length,
        null,
        "SlidingWindow",
      );
    }

    const retryAfterMs = logs.timestamps[0] + this.windowMs - now;
    return new RateLimiterResults(false, 0, retryAfterMs, "SlidingWindow");
  }

  private getOrCreateLogs(key: string): RequestLogs {
    let logs = this.logs.get(key);
    if (!logs) {
      logs = new RequestLogs();
      this.logs.set(key, logs);
    }
    return logs;
  }
}

class RequestLogs {
  public readonly timestamps: number[] = [];
}
