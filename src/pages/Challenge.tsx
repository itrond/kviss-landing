import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import StoreButtons from '../components/StoreButtons'
import { DAILY_MAX, appLinkFor, platform, playUrlFor, rpc } from '../lib/kviss'

/** Det appen deler: kviss.games/u/<gjengkode>?d=<delekode>. */
interface ShareInfo {
  code: string
  day: string
  total: number
  name: string | null
  groupCode: string
  groupName: string
  todayTotal: number | null
}

interface GroupInfo {
  code: string
  name: string
  ownerName: string | null
  members: number
  day: string
  played: number
  best: number | null
  leaderName: string | null
}

type State =
  | { kind: 'loading' }
  | { kind: 'ready'; share: ShareInfo | null; group: GroupInfo | null }

const MONTHS = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember']

function dayLabel(day: string) {
  const [, m, d] = day.split('-').map(Number)
  return `${d}. ${MONTHS[m - 1]}`
}

/** Delekoden logges som «åpnet» én gang per økt i nettleseren. */
function logOnce(code: string, step: 'opened' | 'store', p: string) {
  const key = `kviss.share.${step}.${code}`
  try {
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
  } catch { /* privat modus */ }
  rpc('kviss_share_log', { p_code: code, p_step: step, p_platform: p }).catch(() => {})
}

export default function Challenge({ groupCode }: { groupCode: string }) {
  const shareCode = new URLSearchParams(window.location.search).get('d')?.trim().toLowerCase() || null
  const [state, setState] = useState<State>({ kind: 'loading' })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let alive = true
    Promise.all([
      shareCode ? rpc<ShareInfo | null>('kviss_share_info', { p_code: shareCode }).catch(() => null) : Promise.resolve(null),
      rpc<GroupInfo | null>('kviss_group_by_code', { p_code: groupCode }).catch(() => null),
    ]).then(([share, group]) => {
      if (!alive) return
      setState({ kind: 'ready', share, group })
    })
    if (shareCode) logOnce(shareCode, 'opened', platform())
    return () => { alive = false }
  }, [groupCode, shareCode])

  const code = (state.kind === 'ready' && (state.share?.groupCode || state.group?.code)) || groupCode.toUpperCase()

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* ikke tillatt */ }
  }

  return (
    <div style={{ position: 'relative', minHeight: '100svh' }}>
      <Navbar />
      <div style={{
        position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
        width: '700px', height: '700px', maxWidth: '100vw',
        background: 'radial-gradient(circle, rgba(245,224,49,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />
      <main style={{
        position: 'relative',
        maxWidth: '620px',
        margin: '0 auto',
        padding: 'clamp(96px, 12vw, 128px) clamp(20px, 5vw, 40px) 64px',
        textAlign: 'center',
      }}>
        {state.kind === 'loading' ? (
          <p style={{ color: 'var(--text-dim)', fontSize: '15px', padding: '80px 0' }}>Henter utfordringen …</p>
        ) : (
          <Content share={state.share} group={state.group} />
        )}

        {state.kind === 'ready' && (state.share || state.group) && (
          <div style={{
            marginTop: '40px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(24px, 4vw, 36px)',
            textAlign: 'left',
          }}>
            {platform() === 'android' ? (
              <Step n={1} title="Bli med i gjengen">
                <p style={stepText}>Har du ikke Kviss ennå, kommer du til Google Play. Du er med i gjengen når du åpner appen.</p>
                <a href={appLinkFor(code, shareCode)} onClick={() => shareCode && logOnce(shareCode, 'store', platform())} style={bigButton}>
                  Bli med i Kviss →
                </a>
              </Step>
            ) : (
              <>
                {platform() === 'ios' && (
                  <Step n={1} title="Har du Kviss?">
                    <a href={appLinkFor(code, shareCode)} style={bigButton}>Åpne gjengen i Kviss →</a>
                  </Step>
                )}
                <Step n={platform() === 'ios' ? 2 : 1} title={platform() === 'ios' ? 'Ellers: last ned Kviss' : 'Last ned Kviss'}>
                  <div style={{ marginTop: '14px' }}>
                    <StoreButtons playHref={playUrlFor(code, shareCode)} onStore={() => shareCode && logOnce(shareCode, 'store', platform())} />
                  </div>
                </Step>
                <Step n={platform() === 'ios' ? 3 : 2} title="Bli med i gjengen">
                  <p style={stepText}>Åpne <b style={{ color: 'var(--text)' }}>Gjenger</b> i appen, trykk <b style={{ color: 'var(--text)' }}>Bli med</b> og skriv inn koden:</p>
                  <button onClick={copy} style={codeButton}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 900, letterSpacing: '6px' }}>{code}</span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: copied ? 'var(--mint)' : 'var(--text-mid)' }}>
                      {copied ? 'Kopiert ✓' : 'Kopier'}
                    </span>
                  </button>
                </Step>
              </>
            )}
            <Step n={platform() === 'android' ? 2 : platform() === 'ios' ? 4 : 3} title="Spill dagens kviss" last>
              <p style={stepText}>Sju spørsmål, et par minutter. Så ser dere hvem som vant – i dag og hele uka.</p>
            </Step>
          </div>
        )}
      </main>
    </div>
  )
}

function Content({ share, group }: { share: ShareInfo | null; group: GroupInfo | null }) {
  const name = share?.name || group?.ownerName || null
  const today = group?.day

  if (share) {
    const old = today && share.day !== today
    return (
      <>
        <Eyebrow>Utfordring</Eyebrow>
        <h1 style={h1}>
          {name ?? 'En venn'} fikk{' '}
          <span style={{ color: 'var(--yellow)' }}>{share.total}</span>
          <span style={{ color: 'var(--text-mid)' }}> av {DAILY_MAX}</span>
        </h1>
        <p style={lead}>
          {old
            ? `i Dagens kviss ${dayLabel(share.day)}. Det er ny kviss i dag – bli med i gjengen og se om du slår ${name ?? 'vennen din'} neste gang.`
            : 'i Dagens kviss i dag. Klarer du mer? Sju spørsmål – like for alle.'}
        </p>
        {group && group.members > 1 && <GroupLine group={group} />}
      </>
    )
  }

  if (group) {
    return (
      <>
        <Eyebrow>Invitasjon</Eyebrow>
        <h1 style={h1}>Bli med i <span style={{ color: 'var(--yellow)' }}>{group.name}</span></h1>
        <p style={lead}>
          {name ? `${name} har invitert deg til en gjeng i Kviss.` : 'Du er invitert til en gjeng i Kviss.'} Sju nye spørsmål hver morgen kl. 06 – hvem av dere vinner?
        </p>
        <GroupLine group={group} />
      </>
    )
  }

  return (
    <>
      <Eyebrow>Kviss</Eyebrow>
      <h1 style={h1}>Fant ikke gjengen</h1>
      <p style={lead}>Koden er kanskje skrevet feil, eller gjengen finnes ikke lenger. Last ned Kviss og spill dagens sju spørsmål likevel.</p>
      <div style={{ marginTop: '32px' }}><StoreButtons center /></div>
    </>
  )
}

function GroupLine({ group }: { group: GroupInfo }) {
  const parts = [
    `${group.members} ${group.members === 1 ? 'medlem' : 'medlemmer'}`,
    group.played > 0 ? `${group.played} har spilt i dag` : null,
    group.leaderName && group.best != null ? `${group.leaderName} leder med ${group.best}` : null,
  ].filter(Boolean)
  return (
    <div style={{
      display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px',
      marginTop: '22px',
    }}>
      {parts.map(p => (
        <span key={p} style={{
          fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: 'var(--text-mid)',
          border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', padding: '6px 14px',
        }}>{p}</span>
      ))}
    </div>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      background: 'rgba(46,255,213,0.06)', border: '1px solid rgba(46,255,213,0.2)',
      borderRadius: '100px', padding: '6px 14px', marginBottom: '24px',
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--mint)', boxShadow: '0 0 8px var(--mint)' }} />
      <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, color: 'var(--mint)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
        {children}
      </span>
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

const h1: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(32px, 6vw, 52px)',
  fontWeight: 900,
  color: 'var(--text)',
  letterSpacing: '-1px',
  lineHeight: 1.08,
  marginBottom: '16px',
}

const lead: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 'clamp(16px, 1.8vw, 19px)',
  color: 'var(--text-mid)',
  lineHeight: 1.6,
  maxWidth: '480px',
  margin: '0 auto',
}

const stepText: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: '15px',
  color: 'var(--text-mid)',
  lineHeight: 1.6,
  marginTop: '6px',
}

const bigButton: React.CSSProperties = {
  display: 'inline-block',
  marginTop: '14px',
  padding: '15px 26px',
  borderRadius: '14px',
  background: 'var(--yellow)',
  color: 'var(--bg)',
  fontFamily: 'var(--font-display)',
  fontWeight: 800,
  fontSize: '17px',
  textDecoration: 'none',
  boxShadow: '0 12px 32px rgba(245,224,49,0.3)',
}

const codeButton: React.CSSProperties = {
  marginTop: '14px',
  display: 'flex', alignItems: 'center', gap: '14px',
  background: 'rgba(245,224,49,0.06)',
  border: '1px dashed rgba(245,224,49,0.4)',
  borderRadius: '12px',
  padding: '12px 18px',
  cursor: 'pointer',
  color: 'var(--yellow)',
}
