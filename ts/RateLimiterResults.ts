export class RateLimiterResults {
  constructor(
    public readonly allow: boolean,
    public readonly remainning: number,
    public readonly retryAfterMs: number | null,
    public readonly algorithm: string,
  ) {}

  isAllowed() {
    return this.allow;
  }
  getRemainning() {
    return this.remainning;
  }
  getRetryAfterMs() {
    return this.retryAfterMs;
  }
  getAlgorithm() {
    return this.algorithm;
  }
}
