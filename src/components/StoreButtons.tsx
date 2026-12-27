import { APP_STORE_URL, PLAY_STORE_URL, platform } from '../lib/kviss'

/** App Store og Google Play. Telefonens egen butikk står først. */
export default function StoreButtons({ center = false, onStore, playHref = PLAY_STORE_URL }: { center?: boolean; onStore?: (store: 'ios' | 'android') => void; playHref?: string }) {
  const p = platform()
  const stores = [
    { id: 'ios' as const, href: APP_STORE_URL, label: 'App Store', icon: '📱', sub: 'Last ned i' },
    { id: 'android' as const, href: playHref, label: 'Google Play', icon: '▶', sub: 'Last ned fra' },
  ].sort((a, b) => (a.id === p ? -1 : b.id === p ? 1 : 0))

  return (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: center ? 'center' : 'flex-start' }}>
      {stores.map((s, i) => (
        <a
          key={s.id}
          href={s.href}
          onClick={() => onStore?.(s.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '11px 22px 11px 18px',
            borderRadius: '12px',
            textDecoration: 'none',
            background: i === 0 ? 'var(--yellow)' : 'rgba(255,255,255,0.05)',
            border: i === 0 ? '1px solid var(--yellow)' : '1px solid rgba(255,255,255,0.12)',
            color: i === 0 ? 'var(--bg)' : 'var(--text)',
            transition: 'transform 0.15s, box-shadow 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            if (i === 0) e.currentTarget.style.boxShadow = '0 12px 32px rgba(245,224,49,0.35)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <span style={{ fontSize: '20px', lineHeight: 1, width: '24px', textAlign: 'center' }}>{s.icon}</span>
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 600, opacity: 0.75 }}>{s.sub}</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700 }}>{s.label}</span>
          </span>
        </a>
      ))}
    </div>
  )
}
