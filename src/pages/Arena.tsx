import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import StoreButtons from '../components/StoreButtons'
import { PLAY_STORE_URL, platform, rpc } from '../lib/kviss'

/** Det appen deler fra lobbyen: kviss.games/a/<kode> (QR-koden har ?via=qr). */
interface ArenaInfo {
  code: string
  name: string
  hostName: string
  questionCount: number
  playerCount: number
  started: boolean
  finished: boolean
}

type State = { kind: 'loading' } | { kind: 'ready'; arena: ArenaInfo | null }

const MAX_PLAYERS = 6

/** Åpner arenaen i appen: kviss://a/<kode>. På Android som intent, så
 *  telefonen går til Google Play hvis appen mangler. */
function appLink(code: string, qr: boolean) {
  const path = `a/${code}` + (qr ? '?via=qr' : '')
  if (platform() === 'android') {
    return `intent://${path}#Intent;scheme=kviss;package=no.agitera.kviss;S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};end`
  }
  return `kviss://${path}`
}

export default function Arena({ code }: { code: string }) {
  const upper = code.toUpperCase()
  const qr = new URLSearchParams(window.location.search).get('via') === 'qr'
  const [state, setState] = useState<State>({ kind: 'loading' })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let alive = true
    rpc<ArenaInfo | null>('kviss_arena_by_code', { p_code: upper })
      .catch(() => null)
      .then((arena) => alive && setState({ kind: 'ready', arena }))
    return () => { alive = false }
  }, [upper])

  async function copy() {
    try {
      await navigator.clipboard.writeText(upper)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* ikke tillatt */ }
  }

  const a = state.kind === 'ready' ? state.arena : null
  const closed = !!a && (a.finished || a.playerCount >= MAX_PLAYERS)

  return (
    <div style={{ position: 'relative', minHeight: '100svh' }}>
      <Navbar />
      <div style={{
        position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
        width: '700px', height: '700px', maxWidth: '100vw',
        background: 'radial-gradient(circle, rgba(255,61,90,0.08) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />
      <main style={{
        position: 'relative', maxWidth: '620px', margin: '0 auto',
        padding: 'clamp(96px, 12vw, 128px) clamp(20px, 5vw, 40px) 64px', textAlign: 'center',
      }}>
        {state.kind === 'loading' ? (
          <p style={{ color: 'var(--text-dim)', fontSize: '15px', padding: '80px 0' }}>Henter arenaen …</p>
        ) : !a ? (
          <>
            <h1 style={h1}>Fant ikke arenaen</h1>
            <p style={lead}>Koden {upper} finnes ikke. Sjekk at du har hele lenken.</p>
          </>
        ) : (
          <>
            <div style={{ fontSize: '54px', marginBottom: '8px' }}>🏟️</div>
            <p style={{ ...lead, marginBottom: '6px' }}>{a.hostName} inviterer deg til</p>
            <h1 style={h1}>{a.name}</h1>
            <p style={lead}>
              {a.finished
                ? 'Kampen er over.'
                : a.playerCount >= MAX_PLAYERS
                  ? 'Arenaen er full.'
                  : `${a.questionCount} spørsmål · ${a.playerCount} av ${MAX_PLAYERS} med${a.started ? ' · kampen er i gang' : ''}. Samme spørsmål, samme klokke – den med flest poeng vinner.`}
            </p>
          </>
        )}

        {a && !closed && (
          <div style={card}>
            {platform() !== 'other' && (
              <Step n={1} title="Har du Kviss?">
                <a href={appLink(upper, qr)} style={bigButton}>Bli med i arenaen →</a>
              </Step>
            )}
            <Step n={platform() !== 'other' ? 2 : 1} title={platform() !== 'other' ? 'Ellers: last ned Kviss' : 'Last ned Kviss'}>
              <div style={{ marginTop: '14px' }}>
                <StoreButtons playHref={PLAY_STORE_URL} />
              </div>
            </Step>
            <Step n={platform() !== 'other' ? 3 : 2} title="Skriv inn koden" last>
              <p style={stepText}>Åpne <b style={{ color: 'var(--text)' }}>Arena</b> i appen, trykk <b style={{ color: 'var(--text)' }}>Bli med</b> og skriv:</p>
              <button onClick={copy} style={codeButton}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 900, letterSpacing: '6px' }}>{upper}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: copied ? 'var(--mint)' : 'var(--text-mid)' }}>
                  {copied ? 'Kopiert ✓' : 'Kopier'}
                </span>
              </button>
            </Step>
          </div>
        )}
      </main>
    </div>
  )
}

function Step({ n, title, last, children }: { n: number; title: string; last?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: '16px', paddingBottom: last ? 0 : '26px' }}>
      <div style={{
        flex: 'none', width: '32px', height: '32px', borderRadius: '50%',
        background: 'rgba(245,224,49,0.1)', border: '1px solid rgba(245,224,49,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-display)', fontSize: '13px', fontWeight: 700, color: 'var(--yellow)',
      }}>{n}</div>
      <div style={{ flex: 1, minWidth: 0, paddingTop: '4px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>{title}</div>
        {children}
      </div>
    </div>
  )
}

const card: React.CSSProperties = {
  marginTop: '40px', background: 'var(--bg-card)', border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)', padding: 'clamp(24px, 4vw, 36px)', textAlign: 'left',
}

const h1: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 6vw, 52px)', fontWeight: 900,
  color: 'var(--text)', letterSpacing: '-1px', lineHeight: 1.08, marginBottom: '16px',
}

const lead: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontSize: 'clamp(16px, 1.8vw, 19px)', color: 'var(--text-mid)',
  lineHeight: 1.6, maxWidth: '480px', margin: '0 auto',
}

const stepText: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--text-mid)', lineHeight: 1.6, marginTop: '6px',
}

const bigButton: React.CSSProperties = {
  display: 'inline-block', marginTop: '14px', padding: '15px 26px', borderRadius: '14px',
  background: 'var(--yellow)', color: 'var(--bg)', fontFamily: 'var(--font-display)', fontWeight: 800,
  fontSize: '17px', textDecoration: 'none', boxShadow: '0 12px 32px rgba(245,224,49,0.3)',
}

const codeButton: React.CSSProperties = {
  marginTop: '14px', display: 'flex', alignItems: 'center', gap: '14px',
  background: 'rgba(245,224,49,0.06)', border: '1px dashed rgba(245,224,49,0.4)',
  borderRadius: '12px', padding: '12px 18px', cursor: 'pointer', color: 'var(--yellow)',
}
