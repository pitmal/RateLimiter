export const configs = [
  {
    endpoint: "/search",
    algorithm: "TokenBucket",
    algoConfig: {
      capacity: 3,
      refillRatePerSecond: 1,
    },
  },
  {
    endpoint: "/login",
    algorithm: "SlidingWindow",
    algoConfig: {
      maxRequests: 3,
      windowMs: 1000,
    },
  },
];

export const default_config = {
  algorithm: "TokenBucket",
  algoConfig: { capacity: 10, refillRatePerSecond: 1 },
};
