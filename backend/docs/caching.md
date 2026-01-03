# Caching (Database Cache + TTL)

## What is cached

The backend stores required lookup metadata in the PostgreSQL database (e.g., mappings for
postal codes, stations, or administrative regions). This avoids repeated upstream calls for
slow-changing metadata.

## TTL policy

Cached metadata entries use a Time-To-Live (TTL):

- TTL: configured in the application
- TTL is checked on access

## Cache behavior

- Cache hit (not expired): return data from DB
- Cache miss: fetch from provider, store in DB, return stored data
- Cache expired: refresh from provider, update DB, return fresh data
  - If refresh fails, the request fails with an upstream error (unless a stale fallback is implemented)

## Notes

- The database acts as the persistence-backed cache.
- Redis or shared in-memory caching can be added as future work if horizontal scaling is required.
