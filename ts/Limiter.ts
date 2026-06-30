import { RateLimiterResults } from "./RateLimiterResults";

export interface Limiter {
  allow(key: string): RateLimiterResults;
}
