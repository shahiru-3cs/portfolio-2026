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
    'FrameFlow Studio is a free, local-first video editor with a multi-track timeline, animated text, word-by-word captions, background removal and 4K export. Runs in the browser, or download it for Mac (Apple silicon or Intel) and Windows.',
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
  screenshot: ff.highlights.map((h) => `${site.url}${h.shot.src}`),
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: site.name, url: site.url },
  downloadUrl: ff.downloads.filter((d) => !d.external).map((d) => d.href),
  installUrl: ff.webUrl,
};

const MARKS = {
  y: { cls: 'yes', text: '✓', label: 'Yes' },
  '~': { cls: 'part', text: '~', label: 'Partly' },
  p: { cls: 'paid', text: 'PRO', label: 'Paid tier' },
  n: { cls: 'no', text: '✕', label: 'No' },
};

function Cell({ v, us }) {
  const m = MARKS[v];
  return (
    <td className={us ? 'is-us' : undefined}>
      <span className={`ff-cmp__mark ff-cmp__mark--${m.cls}`} aria-label={m.label}>
        {m.text}
      </span>
    </td>
  );
}

export default function FrameFlow() {
  const { compare: cmp } = ff;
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
          <a href="#compare">Compare</a>
          <a href="#tutorials">Tutorials</a>
          <a href="#download">Download</a>
          <a className="pill pill--pink" href={ff.webUrl} target="_blank" rel="noopener noreferrer">
            Open the app
          </a>
        </nav>
      </header>

      <main className="dl__wrap">
        {/* ── Hero ── */}
        <section className="dl__hero">
          <p className="dl__eyebrow">
            <img src="/frameflow/icon.png" alt="" width="22" height="22" />
            Video editor · Free · v{ff.version}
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
            {ff.highlights.map((h, i) => (
              <figure key={h.shot.src}>
                <img src={h.shot.src} alt={h.shot.alt} width="640" height="1073" loading={i ? 'lazy' : 'eager'} />
              </figure>
            ))}
          </div>
        </section>

        {/* ── Stand-out features ── */}
        <section className="dl__section" id="features">
          <h2 className="display dl__h2">Made for every cut.</h2>
          <div className="ff__spots">
            {ff.highlights.map((h, i) => (
              <article className={`ff__spot ${i % 2 ? 'is-flip' : ''}`} key={h.title}>
                <div className="ff__spot-copy">
                  <p className="ff__kicker">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {h.kicker}
                  </p>
                  <h3 className="display">{h.title}</h3>
                  <p>{h.text}</p>
                  <ul>
                    {h.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
                <figure className="ff__spot-shot">
                  <img src={h.shot.src} alt={h.shot.alt} width="640" height="1073" loading="lazy" />
                </figure>
              </article>
            ))}
          </div>

          <h3 className="ff__sub">And everything else you’d expect</h3>
          <div className="dl__grid">
            {ff.features.map((f) => (
              <article className="dl__card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Comparison ── */}
        <section className="dl__section" id="compare">
          <h2 className="display dl__h2">How it stacks up.</h2>
          <p className="ff__intro">
            The popular editors are great. Here’s where FrameFlow is different, feature by feature, on each app’s free
            plan.
          </p>
          <div className="ff-cmp__scroll">
            <table className="ff-cmp">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {cmp.apps.map((a, i) => (
                    <th scope="col" key={a} className={i === 0 ? 'is-us' : undefined}>
                      {i === 0 && <img src="/frameflow/icon.png" alt="" width="20" height="20" />}
                      {a}
                      <small>{cmp.plans[i]}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              {cmp.groups.map((g) => (
                <tbody key={g.name}>
                  <tr className="ff-cmp__group">
                    <th scope="colgroup" colSpan={cmp.apps.length + 1}>
                      {g.name}
                    </th>
                  </tr>
                  {g.rows.map(([label, ...vals]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {vals.map((v, i) => (
                        <Cell key={cmp.apps[i]} v={v} us={i === 0} />
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="ff-cmp__legend">
            <span><span className="ff-cmp__mark ff-cmp__mark--yes">✓</span> Included free</span>
            <span><span className="ff-cmp__mark ff-cmp__mark--part">~</span> Partly, or with limits</span>
            <span><span className="ff-cmp__mark ff-cmp__mark--paid">PRO</span> Paid tier</span>
            <span><span className="ff-cmp__mark ff-cmp__mark--no">✕</span> Not available</span>
          </p>
          <p className="ff__note">{cmp.footnote}</p>
        </section>

        {/* ── Tutorials ── */}
        <section className="dl__section" id="tutorials">
          <h2 className="display dl__h2">Learn it in minutes.</h2>
          <p className="ff__intro">Short, step-by-step lessons, from installing the app to exporting a polished video.</p>
          <div className="ff__lessons">
            {ff.tutorials.map((t, i) => (
              <details className="ff__lesson" key={t.id} id={`learn-${t.id}`} open={i === 0}>
                <summary>
                  <span className="ff__lesson-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ff__lesson-title">{t.title}</span>
                  <span className="ff__lesson-level">{t.level}</span>
                </summary>
                <ol>
                  {t.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
        </section>

        {/* ── Download ── */}
        <section className="dl__section" id="download">
          <h2 className="display dl__h2">Get FrameFlow.</h2>
          <div className="ff__downloads">
            {ff.downloads.map((d) => (
              <a
                key={d.id}
                className="ff__dl"
                href={d.href}
                {...(d.external ? { target: '_blank', rel: 'noopener noreferrer' } : { download: true })}
              >
                <b>{d.label}</b>
                <span>{d.note}</span>
                <em>
                  {d.action}
                  {d.size && ` · ${d.size}`}
                </em>
              </a>
            ))}
          </div>
          <p className="ff__note">
            <b>Which Mac do I have?</b> Open the Apple menu → <b>About This Mac</b>. If it says <b>Chip: Apple M…</b>,
            pick Apple silicon; if it says <b>Processor: Intel</b>, pick Intel.
          </p>
          <p className="ff__note">
            The desktop apps aren’t signed by Apple or Microsoft yet. On a Mac, if it won’t open the first time, go to{' '}
            <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>. On Windows, choose{' '}
            <b>More info → Run anyway</b>.
          </p>
        </section>

        {/* ── Privacy ── */}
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
              {ff.privacy.map((t) => (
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
