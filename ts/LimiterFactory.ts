import { TokenBucketLimiter } from "./TokenBucketLimiter";
import { SlidinWindowRateLimiter } from "./SlidingWindowRateLimter";

export class LimiterFactory {
  public create(config: Record<string, any>) {
    const algorithm = config["algorithm"];
    const algoConfig = config["algoConfig"] ?? {};

    if (algorithm === "TokenBucket") {
      return new TokenBucketLimiter(
        algoConfig["capacity"] ?? 1,
        algoConfig["refillRatePerSecond"] ?? 1,
      );
    }
    if (algorithm === "SlidingWindow") {
      return new SlidinWindowRateLimiter(
        algoConfig["maxRequests"] ?? 1,
        algoConfig["windowMs"] ?? 1000,
      );
    }
    throw new Error(`Unknown algorithm ${algorithm}`);
  }
}
