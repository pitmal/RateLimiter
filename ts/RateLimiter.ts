import { LimiterFactory } from "./LimiterFactory";
import { Limiter } from "./Limiter";
import { configs, default_config } from "./config";

class RateLimiter {
  private readonly limiters: Map<string, Limiter> = new Map();
  private readonly defaultLimiter: Limiter;

  constructor(
    configs: Array<Record<string, any>>,
    defaultConfig: Record<string, any>,
  ) {
    const factory = new LimiterFactory();
    for (const config of configs) {
      const endpoint = config["endpoint"];
      if (!endpoint) {
        continue;
      }
      const limiter = factory.create(config);
      this.limiters.set(endpoint, limiter);
    }
    this.defaultLimiter = factory.create(defaultConfig);
  }

  public allow(clientId: string, endpoint: string) {
    const limiters = this.limiters.get(endpoint) ?? this.defaultLimiter;
    return limiters.allow(clientId);
  }
}

const rate_limiter = new RateLimiter(configs, default_config);
const arr = Array.from({ length: 10 });
for (const [i] of arr.entries()) {
  const allowedSearch = rate_limiter.allow("user-1", "/search");
  console.log(`[SEARCH] Request ${i + 1}: ${JSON.stringify(allowedSearch)}`);

  const allowedLogin = rate_limiter.allow("user-1", "/login");
  console.log(`[LOGIN] Request ${i + 1}: ${JSON.stringify(allowedLogin)}`);
}
