import { Limiter } from "./Limiter";
import { RateLimiterResults } from "./RateLimiterResults";

export class TokenBucketLimiter implements Limiter {
  private readonly capacity: number;
  private readonly refillRatePerSecond: number;
  private readonly buckets: Map<string, TokenBucket> = new Map();

  constructor(capacity: number, refillRatePerSecond: number) {
    this.capacity = capacity;
    this.refillRatePerSecond = refillRatePerSecond ?? 1;
  }

  allow(key: string): RateLimiterResults {
    let bucket = this.getOrCreateBucket(key);
    const now = Date.now();
    const elapsed = now - bucket.lastRefillTime;
    const tokensToAd = Math.min(
      bucket.tokens + (elapsed * this.refillRatePerSecond) / 1000,
      this.capacity,
    );
    bucket.tokens = tokensToAd;
    bucket.lastRefillTime = now;

    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
      return new RateLimiterResults(true, bucket.tokens, null, "BucketLimiter");
    }

    const tokensNeeded = 1 - bucket.tokens;
    const retryAfterMs = Math.ceil(
      (tokensNeeded * 1000) / this.refillRatePerSecond,
    );

    return new RateLimiterResults(false, 0, retryAfterMs, "BucketLimiter");
  }

  getOrCreateBucket(key: string): TokenBucket {
    let bucket = this.buckets.get(key);
    if (!bucket) {
      bucket = new TokenBucket(this.capacity, Date.now());
      this.buckets.set(key, bucket);
    }
    return bucket;
  }
}

class TokenBucket {
  constructor(
    public tokens: number,
    public lastRefillTime: number,
  ) {}
}
