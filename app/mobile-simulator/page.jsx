import './product.css';
import PageReady from '../../components/PageReady';
import { Mark } from '../../components/ui/Mockups';
import { site } from '../../data/portfolio';
import { deviceLab as dl } from '../../data/mobileSimulator';

const path = `/${dl.slug}/`;

export const metadata = {
  title: `${dl.name} — free mobile & responsive simulator for Chrome`,
  description:
    'Device Lab is a free Chrome extension to preview websites on the latest iPhones, foldables, Android phones and tablets, with touch emulation, mockups, full-page screenshots and screen recording.',
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    url: path,
    title: `${dl.name} — mobile & responsive simulator for Chrome`,
    description: dl.summary,
    images: [{ url: dl.shots[0].src, width: 1280, height: 800, alt: dl.shots[0].alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${dl.name} — mobile & responsive simulator for Chrome`,
    description: dl.summary,
    images: [{ url: dl.shots[0].src, alt: dl.shots[0].alt }],
  },
};

function StoreButton({ big = false }) {
  if (!dl.storeUrl) {
    return (
      <span className="pill pill--soon" aria-disabled="true" style={big ? { padding: '14px 26px', fontSize: 16 } : undefined}>
        Coming soon to Chrome
      </span>
    );
  }
  return (
    <a
      className="pill pill--pink"
      href={dl.storeUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={big ? { padding: '14px 26px', fontSize: 16 } : undefined}
    >
      Add to Chrome — it’s free
    </a>
  );
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: dl.name,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Chrome',
  softwareVersion: dl.version,
  description: dl.summary,
  url: `${site.url}${path}`,
  image: `${site.url}${dl.shots[0].src}`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: site.name, url: site.url },
  ...(dl.storeUrl && { downloadUrl: dl.storeUrl, installUrl: dl.storeUrl }),
};

export default function MobileSimulator() {
  return (
    <div className="dl">
      <PageReady />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="dl__bar">
        <a href="/" className="brand" aria-label={`${site.name}, home`}>
          <Mark initials={site.initials} />
          <span className="brand__word">{site.firstName.toUpperCase()}</span>
        </a>
        <nav aria-label="Device Lab">
          <a href="#features">Features</a>
          <a href={`${path}privacy/`}>Privacy</a>
          <StoreButton />
        </nav>
      </header>

      <main className="dl__wrap">
        <section className="dl__hero">
          <p className="dl__eyebrow">
            <img src="/mobile-simulator/icon.png" alt="" width="22" height="22" />
            Chrome extension · Free
          </p>
          <h1 className="display dl__title">{dl.name}</h1>
          <p className="dl__lead">{dl.summary}</p>
          <div className="dl__ctas">
            <StoreButton big />
            <a className="pill pill--ghost" href="#features" style={{ padding: '14px 26px', fontSize: 16 }}>
              See what it does
            </a>
          </div>
          <p className="dl__meta">No account · No tracking · Works on Chrome, Edge, Brave and Arc</p>

          <div className="dl__shot">
            <img src={dl.shots[0].src} alt={dl.shots[0].alt} width="1280" height="800" />
          </div>
          <div className="dl__gallery">
            {dl.shots.slice(1).map((s) => (
              <figure key={s.src}>
                <img src={s.src} alt={s.alt} width="1280" height="800" loading="lazy" />
              </figure>
            ))}
          </div>
        </section>

        <section className="dl__section" id="features">
          <h2 className="display dl__h2">Every screen. One tab.</h2>
          <div className="dl__grid">
            {dl.features.map((f) => (
              <article className="dl__card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="dl__section">
          <h2 className="display dl__h2">Three clicks.</h2>
          <ol className="dl__steps">
            <li>
              <b>Add it to Chrome</b>
              Install Device Lab from the Chrome Web Store and pin it to your toolbar.
            </li>
            <li>
              <b>Open any page</b>
              Click the icon, press Alt+Shift+M, or right-click a link and choose “Open in Device Lab”.
            </li>
            <li>
              <b>Pick a device</b>
              Switch phones, rotate, then grab a mockup, a full-page screenshot or a recording.
            </li>
          </ol>
        </section>

        <section className="dl__section">
          <div className="dl__privacy">
            <div>
              <h2 className="display dl__h2" style={{ marginBottom: 18 }}>
                Private by design.
              </h2>
              <p>
                Device Lab runs entirely on your computer. It has no account, no analytics and no server, and it never
                collects or sends what you browse. Screenshots and recordings go straight to your Downloads folder.
              </p>
              <a className="pill pill--pink" href={`${path}privacy/`}>
                Read the privacy policy
              </a>
            </div>
            <ul>
              <li>Collects no personal data</li>
              <li>Settings stay in your browser</li>
              <li>Changes apply only inside Device Lab</li>
              <li>Free, with no ads</li>
            </ul>
          </div>
        </section>

        <footer className="dl__foot">
          <span>
            {dl.name} {dl.version} · Made by {site.name}
          </span>
          <span>
            <a href={`${path}privacy/`}>Privacy policy</a>
            <a href={`mailto:${site.email}`}>Support</a>
            <a href="/">Portfolio</a>
          </span>
        </footer>
      </main>
    </div>
  );
}
