// ─────────────────────────────────────────────────────────────
//  FRAMEFLOW STUDIO (video editor) — product page content.
//  Used by app/frameflow/page.jsx.
//
//  Installers live in Cloudflare R2 (bucket "frameflow-downloads"),
//  served from downloads.shahiruroshen.com. The "latest" links always point
//  at the newest release, so this file only changes when the copy does.
// ─────────────────────────────────────────────────────────────

const downloads = 'https://downloads.shahiruroshen.com/desktop';

export const frameflow = {
  name: 'FrameFlow Studio',
  slug: 'frameflow',
  tagline: 'A free video editor that runs on your device.',
  summary:
    'A multi-track video editor for the browser, Mac and Windows. Animated text, word-by-word captions, filters, effects and 4K export. No account, no watermark, and your footage never leaves your device.',

  version: '0.3.0',
  webUrl: 'https://frameflow.shahiruroshen.com',
  mac: { href: `${downloads}/latest/FrameFlow-Studio-mac.dmg`, size: '224 MB', note: 'macOS 12+ · Apple silicon & Intel' },
  windows: { href: `${downloads}/latest/FrameFlow-Studio-Windows-Setup.exe`, size: '124 MB', note: 'Windows 10 & 11 · 64-bit' },

  features: [
    {
      title: 'A real timeline',
      text: 'Stack video, overlays, text, stickers and audio. Split, trim, reorder and snap to the playhead, clip edges or beat markers.',
    },
    {
      title: 'Text that moves',
      text: 'Gradient, neon, curved and letter-by-letter titles with 20+ entrance, exit and loop animations, plus your own fonts.',
    },
    {
      title: 'Captions, word by word',
      text: 'Generate captions automatically, then make each word light up, pop or fill in karaoke-style as it’s said.',
    },
    {
      title: 'A full audio desk',
      text: 'Extract audio, record voice-overs, cut to the beat, keyframe volume and add voice effects. Detach vocals on-device.',
    },
    {
      title: 'Looks & transitions',
      text: '20 GPU filters, .cube LUTs, 12 effects, 32 transitions, green screen and background removal, previewed live.',
    },
    {
      title: 'Export anywhere',
      text: 'Up to 4K at 60 fps as MP4, GIF or M4A, with presets for TikTok, Reels, Shorts and YouTube.',
    },
  ],

  shots: [
    { src: '/frameflow/editor.jpg', alt: 'FrameFlow editor with a video preview, timeline and tool bar' },
    { src: '/frameflow/timeline.jpg', alt: 'Multi-layer timeline with overlay, text and audio tracks' },
    { src: '/frameflow/text.jpg', alt: 'Text editor with fonts, styles and animations' },
    { src: '/frameflow/captions.jpg', alt: 'Caption editor showing timed subtitles' },
  ],

  stack: ['React', 'TypeScript', 'WebCodecs', 'WebGL', 'Web Audio', 'Electron', 'Cloudflare'],
};
