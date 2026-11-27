// ─────────────────────────────────────────────────────────────
//  DEVICE LAB (Chrome extension) — product page content.
//  Used by app/mobile-simulator/page.jsx and app/mobile-simulator/privacy/page.jsx.
// ─────────────────────────────────────────────────────────────

export const deviceLab = {
  name: 'Device Lab',
  slug: 'mobile-simulator',
  tagline: 'See your site on the latest phones, foldables and tablets.',
  summary:
    'A free Chrome extension that shows any website inside realistic device frames and makes it behave like the real device: true screen sizes, the device’s user-agent, touch scrolling, plus mockups, full-page screenshots and screen recording.',

  // ▶ Paste the Chrome Web Store link here once the listing is approved, e.g.
  //   'https://chromewebstore.google.com/detail/device-lab/abcdefghijklmnopabcdefghijklmnop'
  //   While it is empty, the page shows "Coming soon to Chrome" instead of "Add to Chrome".
  storeUrl: '',

  version: '1.0.0',
  privacyUpdated: '27 November 2026',

  features: [
    {
      title: 'The latest devices',
      text: 'iPhone 18 Pro, iPhone Duo folded and unfolded, Pixel 11, Galaxy S26 Ultra and Z Fold8, iPads, Android tablets, MacBooks and monitors. Add your own sizes too.',
    },
    {
      title: 'Behaves like the phone',
      text: 'Real user-agent and client hints, touch scrolling with momentum, Dynamic Island, status bar and safe areas that take up space, rotation and foldable creases.',
    },
    {
      title: 'Device mockups',
      text: 'Sharp PNGs of the device and its screen, with a transparent background and soft shadow, or on light, dark and gradient backgrounds.',
    },
    {
      title: 'Full-page screenshots',
      text: 'The whole page, top to bottom, in one tall image. Fixed headers appear once instead of on every screen.',
    },
    {
      title: 'Screen recording',
      text: 'Record the device as an MP4 that plays everywhere. On phones and tablets the mouse pointer never shows; turn on tap circles if you want them.',
    },
    {
      title: 'Works with anything',
      text: 'Localhost dev servers, staging links and sites that normally refuse to be framed. A True emulation window adds network throttling and dark mode.',
    },
  ],

  shots: [
    { src: '/mobile-simulator/screenshot-phone.jpg', alt: 'Device Lab showing a coffee shop website on an iPhone 18 Pro' },
    { src: '/mobile-simulator/screenshot-foldable.jpg', alt: 'The same website on an unfolded iPhone Duo, with the hinge down the middle' },
    { src: '/mobile-simulator/screenshot-tablet.jpg', alt: 'The website on an iPad Air in landscape' },
  ],
};
