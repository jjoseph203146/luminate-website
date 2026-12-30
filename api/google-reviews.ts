import type { VercelRequest, VercelResponse } from '@vercel/node'

export const FALLBACK_RATING = 5
export const FALLBACK_COUNT = 13
export const CACHE_OK = 'public, s-maxage=43200, stale-while-revalidate=86400'
export const CACHE_FALLBACK = 'public, s-maxage=300, stale-while-revalidate=600'

export interface ReviewSummary {
  rating: number
  user_ratings_total: number
  source: 'google' | 'fallback'
}

export interface HandlerDeps {
  fetchImpl?: typeof fetch
  env?: NodeJS.ProcessEnv
}

function fallback(): ReviewSummary {
  return { rating: FALLBACK_RATING, user_ratings_total: FALLBACK_COUNT, source: 'fallback' }
}

function asRating(v: unknown): number | null {
  const n = typeof v === 'number' ? v : typeof v === 'string' ? Number(v) : NaN
  if (!Number.isFinite(n) || n < 0 || n > 5) return null
  return Math.round(n * 10) / 10
}

function asCount(v: unknown): number | null {
  const n = typeof v === 'number' ? v : typeof v === 'string' ? Number(v) : NaN
  if (!Number.isInteger(n) || n < 0) return null
  return n
}

async function fetchNewPlaces(apiKey: string, placeId: string, fetchImpl: typeof fetch): Promise<ReviewSummary | null> {
  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`
  const res = await fetchImpl(url, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'rating,userRatingCount',
    },
  })
  if (!res.ok) return null
  const body = (await res.json()) as { rating?: unknown; userRatingCount?: unknown }
  const rating = asRating(body.rating)
  const count = asCount(body.userRatingCount)
  if (rating == null || count == null) return null
  return { rating, user_ratings_total: count, source: 'google' }
}

async function fetchLegacyPlaces(apiKey: string, placeId: string, fetchImpl: typeof fetch): Promise<ReviewSummary | null> {
  const url = new URL('https://maps.googleapis.com/maps/api/place/details/json')
  url.searchParams.set('place_id', placeId)
  url.searchParams.set('fields', 'rating,user_ratings_total')
  url.searchParams.set('key', apiKey)
  const res = await fetchImpl(url.toString())
  if (!res.ok) return null
  const body = (await res.json()) as { status?: string; result?: { rating?: unknown; user_ratings_total?: unknown } }
  if (body.status && body.status !== 'OK') return null
  const rating = asRating(body.result?.rating)
  const count = asCount(body.result?.user_ratings_total)
  if (rating == null || count == null) return null
  return { rating, user_ratings_total: count, source: 'google' }
}

export async function loadReviewSummary(deps: HandlerDeps = {}): Promise<ReviewSummary> {
  const env = deps.env ?? process.env
  const apiKey = String(env.GOOGLE_PLACES_API_KEY ?? '').trim()
  const placeId = String(env.GOOGLE_PLACE_ID ?? '').trim()
  if (!apiKey || !placeId) return fallback()
  const fetchImpl = deps.fetchImpl ?? fetch
  try {
    const fresh = (await fetchNewPlaces(apiKey, placeId, fetchImpl)) ?? (await fetchLegacyPlaces(apiKey, placeId, fetchImpl))
    return fresh ?? fallback()
  } catch {
    return fallback()
  }
}

function send(res: VercelResponse, status: number, body: unknown, cache: string) {
  res.setHeader('Cache-Control', cache)
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.status(status).json(body)
}

export function createHandler(deps: HandlerDeps = {}) {
  return async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD')
      return send(res, 405, { error: 'method_not_allowed' }, 'no-store')
    }
    const summary = await loadReviewSummary(deps)
    const cache = summary.source === 'google' ? CACHE_OK : CACHE_FALLBACK
    if (req.method === 'HEAD') {
      res.setHeader('Cache-Control', cache)
      return res.status(200).end()
    }
    return send(res, 200, summary, cache)
  }
}

export default createHandler()
