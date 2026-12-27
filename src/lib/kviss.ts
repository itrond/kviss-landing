// Den offentlige nøkkelen til Kviss-prosjektet i Supabase (samme som i appen).
// Den er ment å være offentlig; tilgangen styres av RLS og funksjonsrettighetene.
export const SUPABASE_URL = 'https://ldgcnxqxlnlvsygmnrze.supabase.co'
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxkZ2NueHF4bG5sdnN5Z21ucnplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MzEyNDQsImV4cCI6MjA5NTEwNzI0NH0.hqR5jiSEPCAHG2I-yJMO73sgWSuNdYmuEyTK1_W3i84'

export const APP_STORE_URL = 'https://apps.apple.com/no/app/kviss/id6775188919'
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=no.agitera.kviss'

export const DAILY_MAX = 700

export async function rpc<T>(name: string, params: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  })
  if (!res.ok) throw new Error(`${name}: ${res.status}`)
  const text = await res.text()
  return (text ? JSON.parse(text) : null) as T
}

export type Platform = 'ios' | 'android' | 'other'

export function platform(): Platform {
  const ua = navigator.userAgent
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios'
  if (/Android/i.test(ua)) return 'android'
  return 'other'
}
