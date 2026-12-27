const CATEGORIES = [
  { emoji: '🏔️', name: 'Norge rundt', sub: 'Fjell, fylker og folk', color: 'rgba(46,255,213,0.08)', accent: 'var(--mint)' },
  { emoji: '📜', name: 'Historie', sub: 'Vikinger til i dag', color: 'rgba(255,61,90,0.08)', accent: 'var(--coral)' },
  { emoji: '⚽', name: 'Sport', sub: 'Ski, fotball og OL', color: 'rgba(245,224,49,0.08)', accent: 'var(--yellow)' },
  { emoji: '🎭', name: 'Kultur', sub: 'Musikk, bøker og kunst', color: 'rgba(46,255,213,0.08)', accent: 'var(--mint)' },
  { emoji: '🔬', name: 'Natur og vitenskap', sub: 'Dyr, kroppen og rommet', color: 'rgba(255,61,90,0.08)', accent: 'var(--coral)' },
  { emoji: '🍕', name: 'Mat og drikke', sub: 'Fra brunost til sushi', color: 'rgba(245,224,49,0.08)', accent: 'var(--yellow)' },
  { emoji: '🎬', name: 'Film og serier', sub: 'Store og små skjermer', color: 'rgba(46,255,213,0.08)', accent: 'var(--mint)' },
  { emoji: '🔤', name: 'Språk og ord', sub: 'Ord, uttrykk og dialekter', color: 'rgba(255,61,90,0.08)', accent: 'var(--coral)' },
]

export default function Categories() {
  return (
    <section id="temaer" style={{
      padding: 'clamp(60px, 8vw, 100px) clamp(20px, 5vw, 60px)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ marginBottom: '56px' }}>
          <div className="reveal" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(245,224,49,0.06)',
            border: '1px solid rgba(245,224,49,0.15)',
            borderRadius: '100px',
            padding: '5px 14px',
            marginBottom: '20px',
          }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700, color: 'var(--yellow)', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Temaer
            </span>
          </div>
          <h2 className="reveal reveal-d1" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 900,
            letterSpacing: '-1px',
            lineHeight: 1.05,
            color: 'var(--text)',
            marginBottom: '16px',
          }}>
            Spill når du vil.
          </h2>
          <p className="reveal reveal-d2" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '17px',
            color: 'var(--text-mid)',
            maxWidth: '500px',
            lineHeight: 1.65,
          }}>
            Åtte temaer med 28 pakker du kan spille når som helst. Beste resultat huskes, og du samler stjerner. Eller ta en runde Kviss-pub: ti tilfeldige spørsmål fra hele banken.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '14px',
        }}>
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.name}
              className={`reveal reveal-d${Math.min(i % 5 + 1, 5)}`}
              style={{
                background: cat.color,
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 'var(--radius)',
                padding: '22px 20px',
                transition: 'transform 0.2s, border-color 0.2s, background 0.2s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.transform = 'translateY(-4px)'
                el.style.borderColor = 'rgba(255,255,255,0.14)'
                el.style.background = cat.color.replace('0.08)', '0.13)')
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement
                el.style.transform = 'translateY(0)'
                el.style.borderColor = 'rgba(255,255,255,0.06)'
                el.style.background = cat.color
              }}
            >
              <div style={{ fontSize: '30px', marginBottom: '12px', display: 'block' }}>
                {cat.emoji}
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                fontWeight: 700,
                color: 'var(--text)',
                marginBottom: '6px',
                letterSpacing: '-0.3px',
              }}>
                {cat.name}
              </div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                color: 'var(--text-dim)',
              }}>
                {cat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
