import '../product.css';
import PageReady from '../../../components/PageReady';
import { Mark } from '../../../components/ui/Mockups';
import { site } from '../../../data/portfolio';
import { deviceLab as dl } from '../../../data/mobileSimulator';

const base = `/${dl.slug}/`;

export const metadata = {
  title: `${dl.name} privacy policy`,
  description: `Privacy policy for the ${dl.name} Chrome extension: it collects no personal data and everything stays on your computer.`,
  alternates: { canonical: `${base}privacy/` },
  openGraph: { type: 'article', url: `${base}privacy/`, title: `${dl.name} privacy policy` },
};

export default function DeviceLabPrivacy() {
  return (
    <div className="dl">
      <PageReady />
      <header className="dl__bar">
        <a href="/" className="brand" aria-label={`${site.name}, home`}>
          <Mark initials={site.initials} />
          <span className="brand__word">{site.firstName.toUpperCase()}</span>
        </a>
        <nav aria-label="Device Lab">
          <a href={base}>{dl.name}</a>
        </nav>
      </header>

      <main className="dl-doc">
        <h1 className="display">Privacy policy</h1>
        <p className="dl__updated">
          {dl.name} for Chrome · Last updated {dl.privacyUpdated}
        </p>

        <p>
          {dl.name} is a Chrome extension for previewing websites inside phone, tablet and desktop frames. It is built to
          work entirely on your own computer.
        </p>

        <h2>What {dl.name} collects</h2>
        <p>
          Nothing. {dl.name} does not collect, store on a server, sell or share any personal or usage data. It has no
          account, no analytics, no ads and no tracking, and it does not send anything to the developer or to any third
          party.
        </p>

        <h2>What stays on your computer</h2>
        <p>{dl.name} saves the following in your browser’s local storage, on your computer only, so the app remembers how you left it:</p>
        <ul>
          <li>your settings (theme, zoom, selected device, rotation, recording options)</li>
          <li>custom devices you add</li>
          <li>a short list of URLs you recently opened in {dl.name}</li>
        </ul>
        <p>
          You can remove all of it at any time with <b>Settings → Reset all settings</b>, or by removing the extension.
        </p>
        <p>Screenshots, mockups and recordings you make are saved straight to your computer’s Downloads folder. They are never uploaded.</p>

        <h2>Websites you preview</h2>
        <p>
          When you open a website in {dl.name}, your browser loads it directly from that website, exactly as it would in a
          normal tab, with the user-agent of the device you picked. {dl.name} does not read, record or transmit the
          contents of the pages you preview. Those websites’ own privacy policies apply to them.
        </p>

        <h2>Permissions</h2>
        <p>
          {dl.name}’s Chrome permissions are used only for its features: showing pages in device frames, sending the
          selected device’s user-agent, opening pages from the toolbar or right-click menu, saving settings, and the
          screenshot, recording and “True emulation” tools you start yourself. Header changes and device emulation apply
          only inside the {dl.name} tab and never to your normal browsing.
        </p>

        <h2>Changes</h2>
        <p>If this policy changes, the updated version will be published on this page with a new date.</p>

        <h2>Contact</h2>
        <p>
          Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>

        <footer className="dl__foot">
          <span>
            {dl.name} · Made by {site.name}
          </span>
          <span>
            <a href={base}>{dl.name}</a>
            <a href="/">Portfolio</a>
          </span>
        </footer>
      </main>
    </div>
  );
}
