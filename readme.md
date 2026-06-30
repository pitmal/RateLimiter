# Rate Limiter Examples

Simple implementations of popular rate limiting algorithms in **TypeScript** and **Python**.

## Implemented algorithms

- Token Bucket
- Sliding Window Log

Both implementations expose a common limiter interface, making it easy to add new algorithms.

## Production

Current implementations keep state **in memory**, so they are suitable only for a single application instance.

In a production environment running multiple servers or containers, the limiter state should be stored in a shared datastore such as **Redis**. This ensures consistent rate limiting across all instances by using atomic operations and key expiration (TTL).
