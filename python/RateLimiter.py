from typing import List, Dict
from LimiterFactory import LimiterFactory
from Limiter import Limiter


class RateLimiter:
    def __init__(self, configs:List[dict], default_config:dict | None = None):
        if default_config is None:
            default_config = {
                "algorithm" : "TokenBucket",
                "algoConfig" : {
                    "capacity": 10,
                    "refillRatePerSecond": 1
                }
            }
        factory = LimiterFactory()
        self._limiters: Dict[str, Limiter]= {}
        for config in configs:
            endpoint = config["endpoint"]
            if endpoint is None:
                continue
            limiter = factory.create(config)
            self._limiters[endpoint]=limiter
        
        self._default_limiter = factory.create(default_config)

    def allow(self, client_id:str, endpoint:str):
        limiter = self._limiters.get(endpoint, self._default_limiter)
        return limiter.allow(client_id)
    
if __name__ == "__main__":
    rate_limiter = RateLimiter(
        configs=[
            {
                "endpoint": "/search",
                "algorithm": "TokenBucket",
                "algoConfig": {
                    "capacity": 3,
                    "refillRatePerSecond": 1,
                },
            },
            {
                "endpoint": "/login",
                "algorithm": "SlidingWindow",
                "algoConfig": {
                    "maxRequest": 3,
                    "windowsMs": 3000,
                },
            }
        ]
    )

    for i in range(5):
        allowed_search = rate_limiter.allow(
            client_id="user-1",
            endpoint="/search",
        )
        print(f"[SEARCH] Request {i + 1}: {allowed_search}")

        allowed_login = rate_limiter.allow(
            client_id="user-1",
            endpoint="/login",
        )
        print(f"[LOGIN] Request {i + 1}: {allowed_login}")


  