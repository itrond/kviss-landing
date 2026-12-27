import Navbar from '../components/Navbar'

const s = {
  page: {
    maxWidth: '720px',
    margin: '0 auto',
    padding: 'clamp(100px, 12vw, 140px) clamp(20px, 5vw, 48px) 80px',
  } as React.CSSProperties,
  eyebrow: {
    fontFamily: 'var(--font-display)',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '2px',
    color: 'var(--mint)',
    textTransform: 'uppercase' as const,
    marginBottom: '16px',
  },
  h1: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(28px, 5vw, 42px)',
    fontWeight: 900,
    color: 'var(--text)',
    letterSpacing: '-0.8px',
    lineHeight: 1.15,
    marginBottom: '12px',
  },
  updated: {
    fontFamily: 'var(--font-body)',
    fontSize: '13px',
    color: 'var(--text-dim)',
    marginBottom: '56px',
  },
  section: {
    marginBottom: '48px',
  },
  h2: {
    fontFamily: 'var(--font-display)',
    fontSize: '15px',
    fontWeight: 800,
    color: 'var(--yellow)',
    letterSpacing: '0.2px',
    marginBottom: '12px',
  },
  p: {
    fontFamily: 'var(--font-body)',
    fontSize: '15px',
    color: 'var(--text-mid)',
    lineHeight: 1.75,
    marginBottom: '12px',
  },
  divider: {
    border: 'none',
    borderTop: '1px solid var(--border)',
    margin: '0 0 48px',
  },
  contactBox: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '24px 28px',
    marginTop: '8px',
  },
  contactLabel: {
    fontFamily: 'var(--font-body)',
    fontSize: '13px',
    color: 'var(--text-dim)',
    marginBottom: '4px',
  },
  contactValue: {
    fontFamily: 'var(--font-body)',
    fontSize: '15px',
    color: 'var(--text)',
    fontWeight: 600,
  },
  link: {
    color: 'var(--mint)',
    textDecoration: 'none',
  },
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={s.section}>
      <h2 style={s.h2}>{title}</h2>
      {children}
    </div>
  )
}

export default function Privacy() {
  return (
    <>
      <Navbar />
      <main style={s.page}>
        <p style={s.eyebrow}>Personvern</p>
        <h1 style={s.h1}>Personvernerklæring</h1>
        <p style={s.updated}>Sist oppdatert: 27. desember 2026 (Kviss 1.0)</p>

        <hr style={s.divider} />

        <Section title="Behandlingsansvarlig">
          <p style={s.p}>
            Kviss er utviklet og driftet av Agitera, som er behandlingsansvarlig. Har du spørsmål om
            personvern, ta kontakt på{' '}
            <a href="mailto:firma@agitera.no" style={s.link}>firma@agitera.no</a>.
          </p>
          <div style={s.contactBox}>
            <p style={s.contactLabel}>Utgiver</p>
            <p style={s.contactValue}>Agitera</p>
            <p style={{ ...s.contactLabel, marginTop: '16px' }}>E-post</p>
            <a href="mailto:firma@agitera.no" style={{ ...s.contactValue, ...s.link }}>
              firma@agitera.no
            </a>
          </div>
        </Section>

        <Section title="Hvilke opplysninger samler vi inn?">
          <p style={s.p}>
            Kviss samler bare inn det som trengs for at spillet skal virke. Vi ber
            aldri om navn, e-postadresse, telefonnummer, kontakter eller posisjon.
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Anonym konto.</strong>{' '}
            Første gang du åpner appen, får du en anonym konto (en tilfeldig ID).
            Den knytter resultatene dine til telefonen uten at vi vet hvem du er.
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Kallenavn (valgfritt).</strong>{' '}
            Vil du stå på topplista eller i en gjeng, velger du et kallenavn. Det
            vises for andre spillere. Velger du ikke navn, står du skjult på lista.
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Resultater og svar.</strong>{' '}
            Poengene dine, streaken og svarene du gir på hvert spørsmål lagres. Svarene
            brukes også, uten navn, til å finne ut hvor vanskelig hvert spørsmål er.
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Gjenger og deling.</strong>{' '}
            Lager du eller blir med i en gjeng, lagres medlemskapet og navnet du har
            der. Deler du resultatet, lagres en delekode, slik at vi kan vise hvem som
            utfordret deg og telle hvor mange som åpnet lenken og ble med.
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Pushvarsler (valgfritt).</strong>{' '}
            Slår du på varsler, lagres en varslingsnøkkel for telefonen og klokkeslettene
            du har valgt. Den brukes bare til å si fra om dagens kviss, minne deg på å
            spille og fortelle når noen du har utfordret har spilt. Du kan slå varslene
            av i profilen eller i telefonens innstillinger.
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Teknisk informasjon.</strong>{' '}
            Vi lagrer plattform (iOS eller Android) og appversjon, slik at vi kan be deg
            oppdatere når en gammel versjon ikke virker lenger, og noen få hendelser
            (som første oppstart og første spill) for å se om spillet er lett å komme i
            gang med.
          </p>
        </Section>

        <Section title="Hvem behandler opplysningene for oss?">
          <p style={s.p}>
            Vi selger aldri opplysninger. Disse tjenestene behandler dem på våre vegne:
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Supabase</strong> – database og den anonyme innloggingen
            (servere i EU).
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Google Firebase Cloud Messaging</strong> – leverer pushvarsler
            til telefonen, bare hvis du har slått dem på.
          </p>
          <p style={s.p}>
            <strong style={{ color: 'var(--text)' }}>Apple App Store, Google Play og RevenueCat</strong> – håndterer
            eventuelle kjøp i appen. Vi får aldri kortopplysningene dine.
          </p>
          <p style={s.p}>Alle nettverkskall skjer over kryptert forbindelse (HTTPS).</p>
        </Section>

        <Section title="Annonsering og sporing">
          <p style={s.p}>
            Kviss har ingen reklame og bruker ikke verktøy som følger deg på tvers av
            apper eller nettsteder.
          </p>
        </Section>

        <div id="sletting">
          <Section title="Lagring og sletting av kontoen">
            <p style={s.p}>
              Opplysningene lagres så lenge du har kontoen, eller til du ber oss
              slette den.
            </p>
            <p style={s.p}>
              Vil du slette kontoen og alle opplysningene om deg (resultater, svar,
              kallenavn, gjengmedlemskap og varslingsnøkkel), send en e-post til{' '}
              <a href="mailto:firma@agitera.no?subject=Slett%20Kviss-kontoen%20min" style={s.link}>firma@agitera.no</a>{' '}
              med kallenavnet ditt, eller koden til en gjeng du er med i. Vi sletter
              innen 30 dager og bekrefter på e-post. Avinstallerer du appen, slettes det
              som er lagret på telefonen.
            </p>
          </Section>
        </div>

        <Section title="Dine rettigheter (GDPR)">
          <p style={s.p}>
            Som registrert har du rett til innsyn i, korrigering av og sletting av
            opplysningene vi har om deg. Ta kontakt på{' '}
            <a href="mailto:firma@agitera.no" style={s.link}>firma@agitera.no</a> for
            å benytte deg av disse rettighetene.
          </p>
          <p style={s.p}>
            Du har også rett til å klage til{' '}
            <a
              href="https://www.datatilsynet.no"
              target="_blank"
              rel="noopener noreferrer"
              style={s.link}
            >
              Datatilsynet
            </a>
            {' '}dersom du mener behandlingen av dine personopplysninger er i strid
            med personvernregelverket.
          </p>
        </Section>

        <Section title="Endringer i denne erklæringen">
          <p style={s.p}>
            Vi kan oppdatere denne erklæringen ved behov. Datoen øverst på siden
            viser når erklæringen sist ble revidert.
          </p>
        </Section>

        <div style={{ marginTop: '16px', textAlign: 'center' as const }}>
          <a href="/" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: 'var(--text-dim)',
            textDecoration: 'none',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-mid)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-dim)')}
          >
            ← Tilbake til forsiden
          </a>
        </div>
      </main>
    </>
  )
}
