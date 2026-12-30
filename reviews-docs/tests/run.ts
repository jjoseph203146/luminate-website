import assert from 'node:assert/strict'
import { CACHE_FALLBACK, CACHE_OK, createHandler, loadReviewSummary } from '../../api/google-reviews'

const results: Array<[string, string | null]> = []
async function test(name: string, fn: () => Promise<void> | void) {
  try { await fn(); results.push([name, null]) } catch (e) { results.push([name, e instanceof Error ? e.stack ?? e.message : String(e)]) }
}

function fakeRes() {
  const r: any = { headers: {} as Record<string, string>, code: 0, body: undefined as any, ended: false }
  r.setHeader = (k: string, v: string) => { r.headers[k] = v }
  r.status = (c: number) => { r.code = c; return r }
  r.json = (b: any) => { r.body = b; return r }
  r.end = () => { r.ended = true; return r }
  return r
}

async function main() {
  await test('missing env vars return the hardcoded 5.0 / 13 fallback', async () => {
    const summary = await loadReviewSummary({ env: {} })
    assert.deepEqual(summary, { rating: 5, user_ratings_total: 13, source: 'fallback' })
  })

  await test('Places API (New) rating fields are returned and the key is not echoed', async () => {
    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input)
      assert.match(url, /places\.googleapis\.com\/v1\/places\/ChIJTEST/)
      assert.equal((init?.headers as Record<string, string>)['X-Goog-FieldMask'], 'rating,userRatingCount')
      assert.equal((init?.headers as Record<string, string>)['X-Goog-Api-Key'], 'test-key')
      return new Response(JSON.stringify({ rating: 4.9, userRatingCount: 21 }), { status: 200 })
    }
    const summary = await loadReviewSummary({
      env: { GOOGLE_PLACES_API_KEY: 'test-key', GOOGLE_PLACE_ID: 'ChIJTEST' },
      fetchImpl,
    })
    assert.deepEqual(summary, { rating: 4.9, user_ratings_total: 21, source: 'google' })
    assert.equal(JSON.stringify(summary).includes('test-key'), false)
  })

  await test('legacy Place Details is used when the New API call fails', async () => {
    const fetchImpl: typeof fetch = async (input) => {
      const url = String(input)
      if (url.includes('places.googleapis.com')) return new Response('nope', { status: 403 })
      assert.match(url, /maps\.googleapis\.com\/maps\/api\/place\/details\/json/)
      assert.match(url, /fields=rating(?:%2C|,)user_ratings_total/)
      return new Response(JSON.stringify({ status: 'OK', result: { rating: 5, user_ratings_total: 13 } }), { status: 200 })
    }
    const summary = await loadReviewSummary({
      env: { GOOGLE_PLACES_API_KEY: 'k', GOOGLE_PLACE_ID: 'pid' },
      fetchImpl,
    })
    assert.equal(summary.source, 'google')
    assert.equal(summary.user_ratings_total, 13)
  })

  await test('a failed Google call falls back without throwing', async () => {
    const fetchImpl: typeof fetch = async () => { throw new Error('network down') }
    const summary = await loadReviewSummary({
      env: { GOOGLE_PLACES_API_KEY: 'k', GOOGLE_PLACE_ID: 'pid' },
      fetchImpl,
    })
    assert.equal(summary.source, 'fallback')
    assert.equal(summary.rating, 5)
    assert.equal(summary.user_ratings_total, 13)
  })

  await test('GET is cached for 12 hours on success and briefly on fallback; other methods are refused', async () => {
    const handler = createHandler({ env: {} })
    let res = fakeRes()
    await handler({ method: 'GET' } as any, res)
    assert.equal(res.code, 200)
    assert.equal(res.body.source, 'fallback')
    assert.equal(res.headers['Cache-Control'], CACHE_FALLBACK)

    const ok = createHandler({
      env: { GOOGLE_PLACES_API_KEY: 'k', GOOGLE_PLACE_ID: 'pid' },
      fetchImpl: async () => new Response(JSON.stringify({ rating: 5, userRatingCount: 13 }), { status: 200 }),
    })
    res = fakeRes()
    await ok({ method: 'GET' } as any, res)
    assert.equal(res.body.source, 'google')
    assert.equal(res.headers['Cache-Control'], CACHE_OK)

    res = fakeRes()
    await handler({ method: 'POST' } as any, res)
    assert.equal(res.code, 405)
  })

  const failed = results.filter(([, e]) => e)
  for (const [n, e] of results) console.log(`${e ? '✗' : '✓'} ${n}${e ? `\n    ${e.split('\n').slice(0, 5).join('\n    ')}` : ''}`)
  console.log(`\n${results.length - failed.length}/${results.length} passed`)
  process.exit(failed.length ? 1 : 0)
}
main()
