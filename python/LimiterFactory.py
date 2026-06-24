from TokenBucketLimiter import TokenBucketLimiter
from SlidingWindowLogLimiter import SlidingWindowLogLimiter

class LimiterFactory:
    def create(self, config:dict):
        algorithm = config.get("algorithm")
        algo_config = config.get("algoConfig",{})

        if algorithm == "TokenBucket":
            return TokenBucketLimiter(
                capacity = algo_config.get("capacity",0),
                refill_rate_per_second = algo_config.get("refillRatePerSecond",0),
            )
        
        if algorithm == "SlidingWindow":
            return SlidingWindowLogLimiter(
                max_requests=algo_config.get("maxRequest", 0),
                window_ms=algo_config.get("windowsMs", 0)
            )
        raise ValueError(f"Unknown algorithm: {algorithm}")
    

