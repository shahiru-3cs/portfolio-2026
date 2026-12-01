// ─────────────────────────────────────────────────────────────
//  FRAMEFLOW STUDIO (video editor) — product page content.
//  Used by app/frameflow/page.jsx.
//
//  Installers live in Cloudflare R2 (bucket "frameflow-downloads"),
//  served from downloads.shahiruroshen.com. The "latest" links always point
//  at the newest release, so only `version` and the sizes change per release.
// ─────────────────────────────────────────────────────────────

const downloads = 'https://downloads.shahiruroshen.com/desktop/latest';

export const frameflow = {
  name: 'FrameFlow Studio',
  slug: 'frameflow',
  tagline: 'A free video editor that runs on your device.',
  summary:
    'A multi-track video editor for the browser, Mac and Windows. Animated text, word-by-word captions, filters, effects and 4K export. No account, no watermark, and your footage never leaves your device.',

  version: '0.3.10',
  webUrl: 'https://app.frameflow.shahiruroshen.com',

  downloads: [
    {
      id: 'web',
      label: 'Web',
      note: 'Chrome, Edge or Safari. Install it from the browser to use it offline.',
      href: 'https://app.frameflow.shahiruroshen.com',
      action: 'Open the app ↗',
      external: true,
    },
    {
      id: 'mac-arm',
      label: 'Mac · Apple silicon',
      note: 'M1, M2, M3, M4 and later · macOS 12+',
      href: `${downloads}/FrameFlow-Studio-mac-AppleSilicon.dmg`,
      action: 'Download .dmg',
      size: '125 MB',
    },
    {
      id: 'mac-intel',
      label: 'Mac · Intel',
      note: 'Intel Core Macs · macOS 12+',
      href: `${downloads}/FrameFlow-Studio-mac-Intel.dmg`,
      action: 'Download .dmg',
      size: '132 MB',
    },
    {
      id: 'win',
      label: 'Windows',
      note: 'Windows 10 & 11 · 64-bit',
      href: `${downloads}/FrameFlow-Studio-Windows-Setup.exe`,
      action: 'Download .exe',
      size: '124 MB',
    },
  ],

  // The big, stand-out features — each gets its own row with a screenshot.
  highlights: [
    {
      kicker: 'Captions',
      title: 'Captions that keep up, word by word.',
      text: 'Generate captions from speech in one tap, then make every word light up, pop, bounce or fill in karaoke-style as it’s said. Restyle every caption at once, or import and export .srt files.',
      points: ['Auto captions in many languages', 'Highlight, Karaoke, Pop, Bounce, Reveal, Box', 'What you preview is what you export'],
      shot: { src: '/frameflow/captions.jpg', alt: 'Caption editor showing timed subtitles' },
    },
    {
      kicker: 'Timeline',
      title: 'A real multi-track timeline.',
      text: 'Stack video, overlays, text, stickers, effects and audio on as many tracks as you need. Snap to the playhead, clip edges or beat markers, and undo with a note that says what it undid.',
      points: ['Split, trim, duplicate, reorder, replace', 'Keyframes for position, scale, opacity and filters', 'Speed curves, freeze frames and reverse'],
      shot: { src: '/frameflow/timeline.jpg', alt: 'Multi-layer timeline with overlay, text and audio tracks' },
    },
    {
      kicker: 'On-device AI',
      title: 'Remove the background. No green screen.',
      text: 'An on-device model cuts people out of every frame, so you can drop yourself onto any background. Auto reframe follows people when you change the frame shape, and scene detection splits long clips for you.',
      points: ['Remove BG and green screen', 'Auto reframe for 9:16, 1:1 and 16:9', 'Detach vocals from music'],
      shot: { src: '/frameflow/editor.jpg', alt: 'FrameFlow editor with a video preview, timeline and tool bar' },
    },
    {
      kicker: 'Text',
      title: 'Titles that move.',
      text: 'Gradient, neon glow, curved and letter-by-letter text with entrance, exit and loop animations. Bring your own TTF or OTF fonts, and type in Sinhala with Singlish typing and an FM ⇄ Unicode converter.',
      points: ['20+ text animations and templates', 'Your own fonts', 'English and සිංහල'],
      shot: { src: '/frameflow/text.jpg', alt: 'Text editor with fonts, styles and animations' },
    },
  ],

  features: [
    { title: 'A full audio desk', text: 'Extract audio, record voice-overs with a countdown, cut to the beat, keyframe volume, J- and L-cuts and voice effects.' },
    { title: 'Looks & transitions', text: '20 GPU filters, .cube LUTs, 12 effects and 32 transitions, previewed live on your own clip.' },
    { title: 'Export anywhere', text: 'Up to 4K at 60 fps as MP4, GIF or M4A, with presets for TikTok, Reels, Shorts and YouTube, and several ratios in one go.' },
    { title: 'Works offline', text: 'Install the web app or the desktop app and edit without a connection. Projects save automatically.' },
    { title: 'Portable backups', text: 'Back up a whole project, media included, to one .ffstudio file and restore it on any device.' },
    { title: 'Smooth on big files', text: 'On-device editing copies keep scrubbing and playback smooth, even with long or heavy footage.' },
  ],

  // ✓ yes · ~ partly / limited · PRO paid tier · ✕ no
  compare: {
    apps: ['FrameFlow', 'CapCut', 'InShot', 'VN', 'iMovie'],
    plans: ['Free', 'Free plan', 'Free plan', 'Free plan', 'Free'],
    groups: [
      {
        name: 'The basics',
        rows: [
          ['Everything free, no Pro tier', 'y', 'n', 'n', 'n', 'y'],
          ['No account needed', 'y', '~', 'y', 'y', 'y'],
          ['No watermark on free exports', 'y', '~', 'n', 'y', 'y'],
          ['Footage never leaves your device', 'y', '~', 'y', 'y', 'y'],
          ['Runs in the browser, no app store', 'y', '~', 'n', 'n', 'n'],
          ['Mac and Windows apps', 'y', 'y', 'n', '~', '~'],
          ['Portable project backup file', 'y', '~', 'n', '~', 'y'],
        ],
      },
      {
        name: 'Editing',
        rows: [
          ['Multi-track timeline', 'y', 'y', '~', 'y', '~'],
          ['Keyframe animation', 'y', 'y', 'y', 'y', 'n'],
          ['Speed curves', 'y', 'y', 'y', 'y', 'n'],
          ['Auto reframe (follows people)', 'y', 'y', 'n', 'n', 'n'],
          ['Scene detection (auto split)', 'y', '~', 'n', 'n', 'n'],
        ],
      },
      {
        name: 'Text & captions',
        rows: [
          ['Auto captions', 'y', 'y', 'p', 'y', 'n'],
          ['Word-by-word caption styles', 'y', 'y', 'n', '~', 'n'],
          ['SRT subtitle import', 'y', '~', 'n', 'n', 'n'],
          ['Sinhala UI, Singlish typing, FM ⇄ Unicode', 'y', 'n', 'n', 'n', 'n'],
        ],
      },
      {
        name: 'Audio & look',
        rows: [
          ['Beat detection & cut to beat', 'y', 'y', 'n', 'y', 'n'],
          ['Remove background (people)', 'y', 'y', 'p', '~', 'n'],
          ['Import .cube LUTs', 'y', '~', 'n', 'y', 'n'],
        ],
      },
      {
        name: 'Export',
        rows: [
          ['Up to 4K · 60 fps', 'y', 'y', 'y', 'y', 'y'],
          ['Several ratios in one export', 'y', 'n', 'n', 'n', 'n'],
          ['YouTube chapters helper', 'y', 'n', 'n', 'n', 'n'],
        ],
      },
    ],
    footnote:
      'Free plans as we understand them in November 2026; other apps change their plans often, so check before you decide. FrameFlow’s auto captions send the clip’s audio to a captioning service; everything else runs on your device. Product names are trademarks of their owners.',
  },

  tutorials: [
    {
      id: 'install',
      level: 'Beginner',
      title: 'Install FrameFlow',
      steps: [
        'On a computer, download the Mac or Windows app below, or open app.frameflow.shahiruroshen.com in Chrome or Edge and click the install icon in the address bar.',
        'On iPhone, open app.frameflow.shahiruroshen.com in Safari, tap Share → Add to Home Screen → Add.',
        'Launch FrameFlow from its icon. It opens full-screen and works offline.',
      ],
    },
    {
      id: 'first-project',
      level: 'Beginner',
      title: 'Start your first project',
      steps: [
        'On Home, tap New project and pick your clips in the order you want them.',
        'Tap Ratio in the bottom tools to switch between 9:16, 1:1, 16:9 and more.',
        'Tap the title to rename it. Everything saves automatically; watch for Saved in the top bar.',
      ],
    },
    {
      id: 'trim',
      level: 'Beginner',
      title: 'Trim, split & arrange',
      steps: [
        'Drag the timeline to scrub; pinch to zoom in for frame-accurate cuts.',
        'Tap a clip, then drag its white handles to trim.',
        'Move the playhead to a cut point and tap Split. Drag a selected clip to reorder it.',
      ],
    },
    {
      id: 'text',
      level: 'Beginner',
      title: 'Add text and make it move',
      steps: [
        'Tap Text and type your words.',
        'Use Templates, Fonts and Styles for colour, outline, glow, gradient and curve.',
        'Open Animations and pick an In, Out and optional Loop animation. Drag, pinch and twist on the preview to place it.',
      ],
    },
    {
      id: 'captions',
      level: 'Intermediate',
      title: 'Auto captions, word by word',
      steps: [
        'Tap Captions → Auto, choose the language and a caption look, then start.',
        'Tap Select all to style to change the font, size and colour of every caption at once.',
        'Open a caption → Animations → Words for Highlight, Karaoke, Pop, Bounce, Reveal or Box.',
      ],
    },
    {
      id: 'audio',
      level: 'Intermediate',
      title: 'Music, voice-over & beats',
      steps: [
        'Tap Audio to import music, add a sound effect, or Extract the sound from a video.',
        'Audio → Voice-over records after a 3-2-1 countdown, right at the playhead.',
        'Audio → Beats drops markers on every beat; Cut video at beats splits the main track to the music.',
      ],
    },
    {
      id: 'greenscreen',
      level: 'Advanced',
      title: 'Remove BG & green screen',
      steps: [
        'Put the background on the main track and add the person clip with Overlay.',
        'Select the overlay and tap Remove BG, or use Filters → Green screen if you shot on green.',
        'Fine-tune with Blend and Mask.',
      ],
    },
    {
      id: 'export',
      level: 'Beginner',
      title: 'Export & back up',
      steps: [
        'Tap Export and pick a preset (TikTok, Reels, Shorts, YouTube) or set resolution and fps yourself.',
        'Choose MP4, GIF or Sound only. Also export as makes extra ratios in one go.',
        'On Home, tap ⋯ on a project → Back up to save a .ffstudio file you can restore anywhere.',
      ],
    },
  ],

  privacy: [
    'No account and no sign-up',
    'Media and projects stay on your device',
    'No watermark, no ads, no tracking',
    'One-file backups you control',
  ],
};
