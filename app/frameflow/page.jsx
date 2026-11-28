import '../mobile-simulator/product.css';
import './frameflow.css';
import PageReady from '../../components/PageReady';
import { Mark } from '../../components/ui/Mockups';
import { site } from '../../data/portfolio';
import { frameflow as ff } from '../../data/frameflow';

const path = `/${ff.slug}/`;
const big = { padding: '14px 26px', fontSize: 16 };

export const metadata = {
  title: `${ff.name} — free video editor for web, Mac and Windows`,
  description:
    'FrameFlow Studio is a free, local-first video editor with a multi-track timeline, animated text, word-by-word captions, filters and 4K export. Runs in the browser, or download it for Mac and Windows.',
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    url: path,
    title: `${ff.name} — free video editor`,
    description: ff.summary,
    images: [{ url: '/frameflow/icon.png', width: 256, height: 256, alt: `${ff.name} icon` }],
  },
  twitter: {
    card: 'summary',
    title: `${ff.name} — free video editor`,
    description: ff.summary,
    images: [{ url: '/frameflow/icon.png', alt: `${ff.name} icon` }],
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: ff.name,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web, macOS, Windows',
  softwareVersion: ff.version,
  description: ff.summary,
  url: `${site.url}${path}`,
  image: `${site.url}/frameflow/icon.png`,
  screenshot: ff.shots.map((s) => `${site.url}${s.src}`),
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: site.name, url: site.url },
  downloadUrl: [ff.mac.href, ff.windows.href],
  installUrl: ff.webUrl,
};

export default function FrameFlow() {
  return (
    <div className="dl ff">
      <PageReady />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="dl__bar">
        <a href="/" className="brand" aria-label={`${site.name}, home`}>
          <Mark initials={site.initials} />
          <span className="brand__word">{site.firstName.toUpperCase()}</span>
        </a>
        <nav aria-label={ff.name}>
          <a href="#features">Features</a>
          <a href="#download">Download</a>
          <a className="pill pill--pink" href={ff.webUrl} target="_blank" rel="noopener noreferrer">
            Open the app
          </a>
        </nav>
      </header>

      <main className="dl__wrap">
        <section className="dl__hero">
          <p className="dl__eyebrow">
            <img src="/frameflow/icon.png" alt="" width="22" height="22" />
            Video editor · Free
          </p>
          <h1 className="display dl__title">FrameFlow</h1>
          <p className="dl__lead">{ff.summary}</p>
          <div className="dl__ctas">
            <a className="pill pill--pink" href={ff.webUrl} target="_blank" rel="noopener noreferrer" style={big}>
              Start editing in your browser
            </a>
            <a className="pill pill--ghost" href="#download" style={big}>
              Download for Mac or Windows
            </a>
          </div>
          <p className="dl__meta">No account · No watermark · No uploads · Works offline</p>

          <div className="ff__phones">
            {ff.shots.map((s, i) => (
              <figure key={s.src}>
                <img src={s.src} alt={s.alt} width="640" height="1073" loading={i ? 'lazy' : 'eager'} />
              </figure>
            ))}
          </div>
        </section>

        <section className="dl__section" id="features">
          <h2 className="display dl__h2">Made for every cut.</h2>
          <div className="dl__grid">
            {ff.features.map((f) => (
              <article className="dl__card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="dl__section" id="download">
          <h2 className="display dl__h2">Get FrameFlow.</h2>
          <div className="ff__downloads">
            <a className="ff__dl" href={ff.webUrl} target="_blank" rel="noopener noreferrer">
              <b>Web</b>
              <span>Runs in Chrome, Edge and Safari. Install it from the browser to use it offline.</span>
              <em>Open the app ↗</em>
            </a>
            <a className="ff__dl" href={ff.mac.href} download>
              <b>macOS</b>
              <span>{ff.mac.note}</span>
              <em>Download .dmg · {ff.mac.size}</em>
            </a>
            <a className="ff__dl" href={ff.windows.href} download>
              <b>Windows</b>
              <span>{ff.windows.note}</span>
              <em>Download .exe · {ff.windows.size}</em>
            </a>
          </div>
          <p className="ff__note">
            The desktop apps aren’t signed by Apple or Microsoft yet. On a Mac, if it won’t open the first time, go to{' '}
            <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>. On Windows, choose <b>More info → Run anyway</b>.
          </p>
        </section>

        <section className="dl__section">
          <div className="dl__privacy">
            <div>
              <h2 className="display dl__h2" style={{ marginBottom: 18 }}>
                Your footage stays yours.
              </h2>
              <p>
                Every frame is decoded, previewed and exported on your own device, by the same engine, so what you scrub
                is exactly what you export. Projects are saved locally and can be backed up to a single file.
              </p>
            </div>
            <ul>
              {ff.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="dl__foot">
          <span>
            {ff.name} {ff.version} · Made by {site.name}
          </span>
          <span>
            <a href={`mailto:${site.email}`}>Support</a>
            <a href="/">Portfolio</a>
          </span>
        </footer>
      </main>
    </div>
  );
}
