# Google reviews badge

The homepage badge reads `/api/google-reviews`. That route calls Google Place Details and returns `rating` and `user_ratings_total`. If the env vars are missing or Google fails, the badge keeps the hardcoded **5.0** / **13**.

## Environment variables (Vercel → Settings → Environment Variables)

| Name | Notes |
|---|---|
| `GOOGLE_PLACES_API_KEY` | Server-only. Mark **Sensitive**. Never commit it. Restrict the key to Places API (New). |
| `GOOGLE_PLACE_ID` | Place ID for Luminate Web Design & Development LLC. |

Enable both for Preview and Production, then redeploy.

Successful responses are cached at the CDN for 12 hours (`s-maxage=43200`). Fallback responses cache for 5 minutes.

## Testing

`npm run test:reviews`
