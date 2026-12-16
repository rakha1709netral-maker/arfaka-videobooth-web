/* ============================================================================
 * Arfaka 360 Studio — Kinetic Gen-Z Web Booth (HTML5 + Tailwind + Vanilla JS)
 * 1:1 business logic with _ref_flutter + full-stack ServerStorageService,
 * IndexedDB + localStorage resilience, Idle Attract Mode, and Bento Split-Screen
 * ========================================================================== */

'use strict';

// ============================================================================
// 1. SVG Icons (100% offline, crisp stroke/fill)
// ============================================================================
const ICONS = {
  threesixty: '<svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor"><path d="M12 7C6.48 7 2 8.79 2 11c0 1.62 2.41 3.01 5.88 3.63l-.01.01 1.41 1.41L12 13.33 9.28 10.6l-1.41 1.42.63.63C5.67 12.16 4 11.4 4 11c0-.76 3.17-2 8-2s8 1.24 8 2c0 .57-1.71 1.38-4.78 1.82v2.02C19.16 14.3 22 12.79 22 11c0-2.21-4.48-4-10-4z"/></svg>',
  add: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  mosaicOutline: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="7" rx="1.5"/><rect x="13" y="12" width="8" height="9" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/></svg>',
  mosaic: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="7" rx="1.5"/><rect x="13" y="12" width="8" height="9" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/></svg>',
  cloudUploadOutline: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16l-4-4-4 4M12 12v9"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>',
  cloudUpload: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/></svg>',
  cloudDone: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM10 17l-3.5-3.5 1.41-1.41L10 14.17 15.18 9l1.41 1.41L10 17z"/></svg>',
  cloudOutline: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
  tune: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',
  arrowBack: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
  arrowForward: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
  arrowOutward: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>',
  phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="18" r="1"/></svg>',
  movie: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 12h20"/></svg>',
  delete: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m5 0V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2"/></svg>',
  chevronRight: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  speed: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
  music: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  sparkles: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
  videocam: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
  removeCircle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
  audioFile: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-5l3-1"/></svg>',
  volumeUp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  pause: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  addPhoto: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  videoFile: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polygon points="10 12 15 15 10 18 10 12"/></svg>',
  cropPortrait: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="3" width="12" height="18" rx="2"/></svg>',
  qrCode: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 21h2M21 14v2"/></svg>',
  folderOpen: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  refresh: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  share: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
  download: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  contentCut: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
  cameraSwitch: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7h-3l-2-2H9L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M9 13a3 3 0 0 1 5.12-2.12L15 12"/><path d="M15 13a3 3 0 0 1-5.12 2.12L9 14"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  recordDot: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8"/></svg>',
  timelapse: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
  info: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  copy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  openInNew: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  standby: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>',
};

function iconHtml(name, extraClass = '') {
  return `<span class="inline-flex items-center justify-center ${extraClass}">${ICONS[name] || ''}</span>`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function uuidv4() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function formatError(err) {
  if (!err) return 'Terjadi kesalahan.';
  const msg = err.message || String(err);
  return msg.replace(/^(Bad state: |Exception: |Error: )/, '');
}

// ============================================================================
// 2. Pure-JS Offline QR Code Generator (SVG output, Model 2, EC Level L)
// ============================================================================
const QR = (() => {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let v = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = v;
    EXP[i + 255] = v;
    LOG[v] = i;
    v <<= 1;
    if (v & 256) v ^= 0x11d;
  }

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = data.slice();
    for (let i = 0; i < ecCount; i++) res.push(0);
    for (let i = 0; i < data.length; i++) {
      const factor = res[i];
      if (factor !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], factor);
        }
      }
    }
    return res.slice(data.length);
  }

  const SPECS_L = {
    1:  [26,  7, 1, 19, 0, 0],
    2:  [44, 10, 1, 34, 0, 0],
    3:  [70, 15, 1, 55, 0, 0],
    4:  [100, 20, 1, 80, 0, 0],
    5:  [134, 26, 1, 108, 0, 0],
    6:  [172, 18, 2, 68, 0, 0],
    7:  [196, 20, 2, 78, 0, 0],
    8:  [242, 24, 2, 97, 0, 0],
    9:  [292, 30, 2, 116, 0, 0],
    10: [346, 18, 2, 68, 2, 69],
    11: [404, 20, 4, 81, 0, 0],
    12: [466, 24, 2, 92, 2, 93],
  };

  const ALIGN_POS = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
    7: [6, 22, 38],
    8: [6, 24, 42],
    9: [6, 26, 46],
    10: [6, 28, 50],
    11: [6, 30, 54],
    12: [6, 32, 58],
  };

  function encodeMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    let version = 1;
    while (version <= 12) {
      const s = SPECS_L[version];
      const dataCap = s[2] * s[3] + s[4] * s[5];
      const headerBits = 4 + (version < 10 ? 8 : 16);
      if (Math.ceil((headerBits + bytes.length * 8) / 8) <= dataCap) break;
      version++;
    }
    if (version > 12) version = 12;

    const spec = SPECS_L[version];
    const dataCap = spec[2] * spec[3] + spec[4] * spec[5];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    pushBits(0b0100, 4);
    pushBits(bytes.length, version < 10 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);
    const maxBits = dataCap * 8;
    for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (bits.length < maxBits) {
      pushBits(padBytes[padIdx % 2], 8);
      padIdx++;
    }

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      codewords.push(byte);
    }

    const blocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < spec[2]; b++) {
      const slice = codewords.slice(offset, offset + spec[3]);
      offset += spec[3];
      blocks.push(slice);
      ecBlocks.push(rsRemainder(slice, spec[1]));
    }
    for (let b = 0; b < spec[4]; b++) {
      const slice = codewords.slice(offset, offset + spec[5]);
      offset += spec[5];
      blocks.push(slice);
      ecBlocks.push(rsRemainder(slice, spec[1]));
    }

    const finalBytes = [];
    const maxDataLen = Math.max(spec[3], spec[5]);
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of blocks) {
        if (i < blk.length) finalBytes.push(blk[i]);
      }
    }
    for (let i = 0; i < spec[1]; i++) {
      for (const ec of ecBlocks) finalBytes.push(ec[i]);
    }

    const size = version * 4 + 17;
    const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const fixed = Array.from({ length: size }, () => new Uint8Array(size));

    const setModule = (r, c, dark) => {
      grid[r][c] = dark ? 1 : 0;
      fixed[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const isBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const isCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setModule(r, c, inOuter && (isBorder || isCenter));
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    const pos = ALIGN_POS[version];
    for (const r0 of pos) {
      for (const c0 of pos) {
        if (fixed[r0][c0]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
            setModule(r0 + dr, c0 + dc, dark);
          }
        }
      }
    }

    for (let i = 8; i < size - 8; i++) {
      if (!fixed[6][i]) setModule(6, i, i % 2 === 0);
      if (!fixed[i][6]) setModule(i, 6, i % 2 === 0);
    }

    setModule(size - 8, 8, true);
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        fixed[8][i] = 1;
        fixed[i][8] = 1;
      }
    }
    for (let i = size - 8; i < size; i++) {
      fixed[8][i] = 1;
      fixed[i][8] = 1;
    }

    if (version >= 7) {
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 3; j++) {
          fixed[i][size - 11 + j] = 1;
          fixed[size - 11 + j][i] = 1;
        }
      }
      let rem = version;
      for (let i = 0; i < 12; i++) {
        rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      }
      const verBits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const dark = ((verBits >>> i) & 1) === 1;
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        grid[a][b] = dark ? 1 : 0;
        grid[b][a] = dark ? 1 : 0;
      }
    }

    const dataBits = [];
    for (const byte of finalBytes) {
      for (let b = 7; b >= 0; b--) dataBits.push((byte >>> b) & 1);
    }
    let bitIdx = 0;
    let dir = -1;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = dir === -1 ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!fixed[r][c]) {
            grid[r][c] = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
          }
        }
      }
      dir = -dir;
    }

    const maskFns = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
    ];

    function applyFormat(g, maskId) {
      const data = (0b01 << 3) | maskId;
      let rem = data;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const fmt = ((data << 10) | rem) ^ 0x5412;
      for (let i = 0; i < 15; i++) {
        const bit = (fmt >>> i) & 1;
        if (i < 6) g[i][8] = bit;
        else if (i < 8) g[i + 1][8] = bit;
        else g[size - 15 + i][8] = bit;

        if (i < 8) g[8][size - 1 - i] = bit;
        else if (i < 9) g[8][7] = bit;
        else g[8][14 - i] = bit;
      }
    }

    function penalty(g) {
      let score = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (g[r][c] === g[r][c - 1]) run++;
          else {
            if (run >= 5) score += run - 2;
            run = 1;
          }
        }
        if (run >= 5) score += run - 2;
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (g[r][c] === g[r - 1][c]) run++;
          else {
            if (run >= 5) score += run - 2;
            run = 1;
          }
        }
        if (run >= 5) score += run - 2;
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v0 = g[r][c];
          if (v0 === g[r][c + 1] && v0 === g[r + 1][c] && v0 === g[r + 1][c + 1]) score += 3;
        }
      }
      return score;
    }

    let bestGrid = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const cand = grid.map((row) => row.slice());
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!fixed[r][c] && maskFns[m](r, c)) cand[r][c] ^= 1;
        }
      }
      applyFormat(cand, m);
      const s = penalty(cand);
      if (s < bestScore) {
        bestScore = s;
        bestGrid = cand;
      }
    }
    return bestGrid;
  }

  function toSvg(text, px = 240) {
    const matrix = encodeMatrix(text);
    const n = matrix.length;
    let path = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c] === 1) path += `M${c},${r}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#FFFFFF"/><path d="${path}" fill="#000000"/></svg>`;
  }

  return { toSvg };
})();

// ============================================================================
// 3. Domain Models (1:1 lib/domain/models.dart)
// ============================================================================
function secondsLabel(milliseconds) {
  const num = Number(milliseconds || 0);
  const fixed = num % 1000 === 0 ? 0 : 2;
  return `${(num / 1000).toFixed(fixed)} dtk`;
}

class SpeedSegment {
  constructor({ sourceMs, speed }) {
    this.sourceMs = Number(sourceMs);
    this.speed = Number(speed);
  }
  get outputMs() {
    return this.sourceMs / this.speed;
  }
  get label() {
    const s = Math.round(this.speed) === this.speed ? Math.round(this.speed) : this.speed;
    return `${s}×`;
  }
  toJson() {
    return { sourceMs: this.sourceMs, speed: this.speed };
  }
  static fromJson(json) {
    return new SpeedSegment({ sourceMs: json.sourceMs, speed: json.speed });
  }
}

class RenderRecipe {
  static filters = {
    original: 'Original',
    warm: 'Warm',
    cool: 'Cool',
    vivid: 'Vivid',
    mono: 'Hitam putih',
  };

  constructor({
    segments,
    musicPath = null,
    framePath = null,
    musicStartMs = 0,
    musicVolume = 0.8,
    loopMusic = true,
    keepCameraAudio = false,
    fadeMs = 500,
    trimStartMs = 0,
    width = 720,
    height = null,
    fps = 30,
    boomerang = false,
    filter = 'original',
    filterStrength = 0.7,
  }) {
    this.segments = Object.freeze(segments.map((s) => (s instanceof SpeedSegment ? s : new SpeedSegment(s))));
    this.musicPath = musicPath ?? null;
    this.framePath = framePath ?? null;
    this.musicStartMs = Number(musicStartMs ?? 0);
    this.musicVolume = Number(musicVolume ?? 0.8);
    this.loopMusic = loopMusic !== false;
    this.keepCameraAudio = Boolean(keepCameraAudio);
    this.fadeMs = Number(fadeMs ?? 500);
    this.trimStartMs = Number(trimStartMs ?? 0);
    this.width = Number(width ?? 720);
    this.height =
      this.width === 720 ? 1280 :
      this.width === 1080 ? 1920 :
      this.width === 2160 ? 3840 :
      1280;
    this.fps = Number(fps ?? 30);
    this.boomerang = Boolean(boomerang);
    this.filter = filter || 'original';
    this.filterStrength = Number(filterStrength ?? 0.7);
  }

  get resolutionLabel() {
    if (this.width === 720) return '720p';
    if (this.width === 2160) return '4K';
    return '1080p';
  }

  get sourceMs() {
    return this.segments.reduce((sum, s) => sum + s.sourceMs, 0);
  }

  get forwardUs() {
    return Math.round(this.segments.reduce((sum, s) => sum + s.outputMs, 0) * 1000);
  }

  get outputUs() {
    return this.forwardUs * (this.boomerang ? 2 : 1);
  }

  get outputSeconds() {
    return this.outputUs / 1000000;
  }

  get outputMs() {
    return Math.round(this.outputUs / 1000);
  }

  static preset(index) {
    if (index === 1) {
      return new RenderRecipe({
        segments: [
          new SpeedSegment({ sourceMs: 2000, speed: 2 }),
          new SpeedSegment({ sourceMs: 4000, speed: 0.5 }),
        ],
      });
    }
    if (index === 2) {
      return new RenderRecipe({
        segments: [
          new SpeedSegment({ sourceMs: 2000, speed: 2 }),
          new SpeedSegment({ sourceMs: 3000, speed: 0.5 }),
          new SpeedSegment({ sourceMs: 2000, speed: 2 }),
          new SpeedSegment({ sourceMs: 3000, speed: 0.5 }),
        ],
      });
    }
    return new RenderRecipe({
      segments: [
        new SpeedSegment({ sourceMs: 2000, speed: 2 }),
        new SpeedSegment({ sourceMs: 3000, speed: 0.5 }),
        new SpeedSegment({ sourceMs: 2000, speed: 2 }),
      ],
    });
  }

  validate() {
    if (!this.segments.length || this.segments.length > 8) return 'Gunakan 1 sampai 8 segmen.';
    for (const s of this.segments) {
      if (!Number.isFinite(s.sourceMs) || s.sourceMs < 250 || s.sourceMs > 30000) {
        return 'Durasi setiap segmen harus 0,25–30 detik.';
      }
      if (!Number.isFinite(s.speed) || s.speed < 0.25 || s.speed > 4) {
        return 'Kecepatan harus 0,25×–4×.';
      }
    }
    if (this.sourceMs > 60000) return 'Total rekaman maksimal 60 detik.';
    if (this.outputUs > 180000000) return 'Total video hasil maksimal 180 detik.';
    if (this.musicStartMs < 0 || this.trimStartMs < 0) return 'Titik awal tidak boleh negatif.';
    if (!Number.isFinite(this.musicVolume) || this.musicVolume < 0 || this.musicVolume > 1) {
      return 'Volume musik tidak valid.';
    }
    if (this.fadeMs < 0 || this.fadeMs > 5000) return 'Fade maksimal 5 detik.';
    if (
      !(this.filter in RenderRecipe.filters) ||
      !Number.isFinite(this.filterStrength) ||
      this.filterStrength < 0 ||
      this.filterStrength > 1
    ) {
      return 'Pengaturan filter tidak valid.';
    }
    const validRes =
      (this.width === 720 && this.height === 1280) ||
      (this.width === 1080 && this.height === 1920) ||
      (this.width === 2160 && this.height === 3840);
    if (!validRes || this.fps !== 30) return 'Profil output belum didukung.';
    return null;
  }

  minimumCaptureFps() {
    const minSpeed = this.segments.reduce((m, s) => Math.min(m, s.speed), Infinity);
    return Math.ceil(this.fps / minSpeed);
  }

  toJson() {
    return {
      segments: this.segments.map((s) => s.toJson()),
      musicPath: this.musicPath,
      framePath: this.framePath,
      musicStartMs: this.musicStartMs,
      musicVolume: this.musicVolume,
      loopMusic: this.loopMusic,
      keepCameraAudio: this.keepCameraAudio,
      fadeMs: this.fadeMs,
      trimStartMs: this.trimStartMs,
      width: this.width,
      height: this.height,
      fps: this.fps,
      boomerang: this.boomerang,
      filter: this.filter,
      filterStrength: this.filterStrength,
    };
  }

  withChanges(changes) {
    return RenderRecipe.fromJson({ ...this.toJson(), ...changes });
  }

  static fromJson(json) {
    return new RenderRecipe({
      segments: (json.segments || []).map((s) => SpeedSegment.fromJson(s)),
      musicPath: json.musicPath ?? null,
      framePath: json.framePath ?? null,
      musicStartMs: json.musicStartMs ?? 0,
      musicVolume: json.musicVolume ?? 0.8,
      loopMusic: json.loopMusic ?? true,
      keepCameraAudio: json.keepCameraAudio ?? false,
      fadeMs: json.fadeMs ?? 500,
      trimStartMs: json.trimStartMs ?? 0,
      width: json.width ?? 720,
      height: json.height ?? 1920,
      fps: json.fps ?? 30,
      boomerang: json.boomerang ?? false,
      filter: json.filter ?? 'original',
      filterStrength: json.filterStrength ?? 0.7,
    });
  }
}

class BoothEvent {
  constructor({
    id,
    name,
    createdAt,
    recipe,
    countdownSeconds = 5,
    cueAtSeconds = 3,
    captureFps = 60,
    mirrorPreview = true,
    mirrorMode = 'auto',
    folderId = null,
    folderUrl = null,
    driveEmail = null,
  }) {
    this.id = id;
    this.name = name;
    this.createdAt = createdAt instanceof Date ? createdAt : new Date(createdAt);
    this.recipe = recipe instanceof RenderRecipe ? recipe : RenderRecipe.fromJson(recipe);
    this.countdownSeconds = Number(countdownSeconds ?? 5);
    this.cueAtSeconds = Number(cueAtSeconds ?? 3);
    this.captureFps = Number(captureFps ?? 60);
    this.mirrorPreview = mirrorPreview !== false;
    this.mirrorMode = ['off', 'front', 'all', 'auto'].includes(mirrorMode) ? mirrorMode : 'auto';
    this.folderId = folderId ?? null;
    this.folderUrl = folderUrl ?? null;
    this.driveEmail = driveEmail ?? null;
  }

  get driveReady() {
    return this.folderId != null && this.folderUrl != null && this.driveEmail != null;
  }

  toJson() {
    return {
      id: this.id,
      name: this.name,
      createdAt: this.createdAt.toISOString(),
      recipe: this.recipe.toJson(),
      countdownSeconds: this.countdownSeconds,
      cueAtSeconds: this.cueAtSeconds,
      captureFps: this.captureFps,
      mirrorPreview: this.mirrorPreview,
      mirrorMode: this.mirrorMode,
      folderId: this.folderId,
      folderUrl: this.folderUrl,
      driveEmail: this.driveEmail,
    };
  }

  static fromJson(json) {
    return new BoothEvent({
      id: json.id,
      name: json.name,
      createdAt: new Date(json.createdAt),
      recipe: RenderRecipe.fromJson(json.recipe),
      countdownSeconds: json.countdownSeconds ?? 5,
      cueAtSeconds: json.cueAtSeconds ?? 3,
      captureFps: json.captureFps ?? 60,
      mirrorPreview: json.mirrorPreview !== false,
      mirrorMode: json.mirrorMode || 'auto',
      folderId: json.folderId ?? null,
      folderUrl: json.folderUrl ?? null,
      driveEmail: json.driveEmail ?? null,
    });
  }
}

const JobState = Object.freeze({
  recorded: 'recorded',
  rendering: 'rendering',
  ready: 'ready',
  uploading: 'uploading',
  complete: 'complete',
  renderFailed: 'renderFailed',
  uploadFailed: 'uploadFailed',
});

class CaptureJob {
  constructor(data) {
    this.data = Object.freeze({ ...data });
  }
  get id() { return this.data.id; }
  get eventId() { return this.data.eventId; }
  get eventName() { return this.data.eventName; }
  get code() { return this.data.code; }
  get createdAt() { return new Date(this.data.createdAt); }
  get sourcePath() { return this.data.sourcePath; }
  get outputPath() { return this.data.outputPath ?? null; }
  get folderId() { return this.data.folderId ?? null; }
  get folderUrl() { return this.data.folderUrl ?? null; }
  get driveFileId() { return this.data.driveFileId ?? null; }
  get driveUrl() { return this.data.driveUrl ?? null; }
  get error() { return this.data.error ?? null; }
  get attempts() { return Number(this.data.attempts ?? 0); }
  get nextRetryAt() { return Number(this.data.nextRetryAt ?? 0); }
  get state() { return this.data.state; }
  get recipe() { return RenderRecipe.fromJson(this.data.recipe); }
  get stateLabel() {
    switch (this.state) {
      case JobState.recorded: return 'Menunggu render';
      case JobState.rendering: return 'Rendering…';
      case JobState.ready: return 'Siap diunggah';
      case JobState.uploading: return 'Uploading ke Server…';
      case JobState.complete: return 'Siap Scan!';
      case JobState.renderFailed: return 'Render perlu diulang';
      case JobState.uploadFailed: return 'Upload tertunda';
      default: return String(this.state);
    }
  }
}

class SessionSlot {
  constructor({ id, eventId, folderId, url, claimedBy = null }) {
    this.id = id;
    this.eventId = eventId;
    this.folderId = folderId;
    this.url = url;
    this.claimedBy = claimedBy ?? null;
  }
}

// ============================================================================
// 4. Hybrid Storage (IndexedDB Primary + localStorage Metadata Mirror)
// ============================================================================
class Listenable {
  constructor() {
    this._listeners = new Set();
  }
  addListener(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }
  notifyListeners() {
    for (const fn of [...this._listeners]) {
      try { fn(); } catch (err) { console.error(err); }
    }
  }
}

function getDefaultServerUrl() {
  if (typeof window !== 'undefined' && window.location) {
    const { protocol, hostname, origin } = window.location;
    if (protocol.startsWith('http') && hostname && !['localhost', '127.0.0.1', ''].includes(hostname)) {
      return origin.replace(/\/$/, '');
    }
  }
  return 'https://booth.rakhayuda.my.id';
}

class BoothStore extends Listenable {
  constructor(db) {
    super();
    this.db = db;
    this.events = [];
    this.jobs = [];
    this.slots = [];
    this.serverUrl = getDefaultServerUrl();
    this.autoUpload = true;
    this.idleSeconds = 45;
    this._memoryFiles = new Map();
    this._objectUrlCache = new Map();
  }

  static async open() {
    let db = null;
    if (typeof indexedDB !== 'undefined') {
      try {
        db = await new Promise((resolve, reject) => {
          const req = indexedDB.open('booth360_db', 1);
          req.onupgradeneeded = () => {
            const d = req.result;
            if (!d.objectStoreNames.contains('events')) d.createObjectStore('events', { keyPath: 'id' });
            if (!d.objectStoreNames.contains('jobs')) {
              const jobs = d.createObjectStore('jobs', { keyPath: 'id' });
              jobs.createIndex('event_id', 'eventId', { unique: false });
              jobs.createIndex('created_at', 'createdAt', { unique: false });
            }
            if (!d.objectStoreNames.contains('slots')) {
              const slots = d.createObjectStore('slots', { keyPath: 'id' });
              slots.createIndex('event_id', 'eventId', { unique: false });
              slots.createIndex('claimed_by', 'claimedBy', { unique: false });
            }
            if (!d.objectStoreNames.contains('files')) d.createObjectStore('files', { keyPath: 'path' });
            if (!d.objectStoreNames.contains('settings')) d.createObjectStore('settings', { keyPath: 'key' });
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error || new Error('IndexedDB gagal.'));
        });
      } catch (err) {
        console.warn('IndexedDB unavailable, using localStorage fallback:', err);
      }
    }

    const store = new BoothStore(db);
    await store.reload();
    return store;
  }

  _lsGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  _lsSet(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  _mirrorToLocalStorage() {
    this._lsSet('booth360_events', this.events.map((e) => e.toJson()));
    this._lsSet('booth360_jobs', this.jobs.map((j) => j.data));
    this._lsSet('booth360_slots', this.slots);
    this._lsSet('booth360_settings', {
      serverUrl: this.serverUrl,
      autoUpload: this.autoUpload,
      idleSeconds: this.idleSeconds,
    });
  }

  _tx(names, mode = 'readonly') {
    return this.db.transaction(names, mode);
  }

  _req(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  _safePath(relative) {
    if (!relative || relative.startsWith('/') || relative.includes('..')) {
      throw new Error('Lokasi media tidak valid.');
    }
    return relative;
  }

  async putFile(relative, blob) {
    const safePath = this._safePath(relative);
    this._memoryFiles.set(safePath, blob);
    if (this.db) {
      const tx = this._tx(['files'], 'readwrite');
      await this._req(
        tx.objectStore('files').put({
          path: safePath,
          blob,
          type: blob.type || '',
          size: blob.size || 0,
          updatedAt: Date.now(),
        })
      );
    }
    const cached = this._objectUrlCache.get(safePath);
    if (cached) {
      URL.revokeObjectURL(cached);
      this._objectUrlCache.delete(safePath);
    }
    return safePath;
  }

  async getFileBlob(relative) {
    const safePath = this._safePath(relative);
    if (this.db) {
      const tx = this._tx(['files'], 'readonly');
      const rec = await this._req(tx.objectStore('files').get(safePath));
      if (rec?.blob) return rec.blob;
    }
    return this._memoryFiles.get(safePath) || null;
  }

  async getFileUrl(relative) {
    if (!relative) return null;
    if (this._objectUrlCache.has(relative)) return this._objectUrlCache.get(relative);
    const blob = await this.getFileBlob(relative);
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    this._objectUrlCache.set(relative, url);
    return url;
  }

  async deleteFile(relative) {
    const safePath = this._safePath(relative);
    this._memoryFiles.delete(safePath);
    const cached = this._objectUrlCache.get(safePath);
    if (cached) {
      URL.revokeObjectURL(cached);
      this._objectUrlCache.delete(safePath);
    }
    if (this.db) {
      const tx = this._tx(['files'], 'readwrite');
      await this._req(tx.objectStore('files').delete(safePath));
    }
  }

  async setSetting(key, value) {
    if (key === 'serverUrl') this.serverUrl = value;
    if (key === 'autoUpload') this.autoUpload = Boolean(value);
    if (key === 'idleSeconds') this.idleSeconds = Number(value);

    if (this.db) {
      const tx = this._tx(['settings'], 'readwrite');
      await this._req(tx.objectStore('settings').put({ key, value }));
    }
    this._mirrorToLocalStorage();
    this.notifyListeners();
  }

  async reload() {
    let rawEvents = [];
    let rawJobs = [];
    let rawSlots = [];

    if (this.db) {
      const tx = this._tx(['events', 'jobs', 'slots', 'settings'], 'readonly');
      const [evRows, jobRows, slotRows, sUrl, sAuto, sIdle] = await Promise.all([
        this._req(tx.objectStore('events').getAll()),
        this._req(tx.objectStore('jobs').getAll()),
        this._req(tx.objectStore('slots').getAll()),
        this._req(tx.objectStore('settings').get('serverUrl')),
        this._req(tx.objectStore('settings').get('autoUpload')),
        this._req(tx.objectStore('settings').get('idleSeconds')),
      ]);
      rawEvents = evRows;
      rawJobs = jobRows;
      rawSlots = slotRows;
      if (sUrl?.value) this.serverUrl = sUrl.value;
      if (sAuto && typeof sAuto.value === 'boolean') this.autoUpload = sAuto.value;
      if (sIdle && typeof sIdle.value === 'number') this.idleSeconds = sIdle.value;
    } else {
      rawEvents = this._lsGet('booth360_events', []);
      rawJobs = this._lsGet('booth360_jobs', []);
      rawSlots = this._lsGet('booth360_slots', []);
      const s = this._lsGet('booth360_settings', {});
      if (s.serverUrl) this.serverUrl = s.serverUrl;
      if (typeof s.autoUpload === 'boolean') this.autoUpload = s.autoUpload;
      if (typeof s.idleSeconds === 'number') this.idleSeconds = s.idleSeconds;
    }

    this.events = rawEvents
      .map((r) => BoothEvent.fromJson(r))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    this.jobs = rawJobs
      .map((r) => new CaptureJob(r))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    this.slots = rawSlots
      .map((r) => new SessionSlot(r))
      .sort((a, b) => a.id.localeCompare(b.id));

    this._mirrorToLocalStorage();
    this.notifyListeners();
  }

  event(id) {
    const found = this.events.find((e) => e.id === id);
    if (!found) throw new Error('Event tidak ditemukan.');
    return found;
  }

  job(id) {
    const found = this.jobs.find((j) => j.id === id);
    if (!found) throw new Error('Sesi tidak ditemukan.');
    return found;
  }

  availableSlots(eventId) {
    return this.slots.filter((s) => s.eventId === eventId && s.claimedBy == null).length;
  }

  async saveEvent(event) {
    const json = event.toJson();
    if (this.db) {
      const tx = this._tx(['events'], 'readwrite');
      await this._req(tx.objectStore('events').put(json));
      await this.reload();
    } else {
      const next = this._lsGet('booth360_events', []).filter((e) => e.id !== json.id);
      next.push(json);
      this._lsSet('booth360_events', next);
      await this.reload();
    }
  }

  async updateEvent(id, changes) {
    if (this.db) {
      const tx = this._tx(['events'], 'readwrite');
      const st = tx.objectStore('events');
      const row = await this._req(st.get(id));
      if (!row) throw new Error('Event tidak ditemukan.');
      await this._req(st.put({ ...row, ...changes }));
      await this.reload();
    } else {
      const list = this._lsGet('booth360_events', []);
      const idx = list.findIndex((e) => e.id === id);
      if (idx < 0) throw new Error('Event tidak ditemukan.');
      list[idx] = { ...list[idx], ...changes };
      this._lsSet('booth360_events', list);
      await this.reload();
    }
  }

  async addJob(job) {
    if (this.db) {
      const tx = this._tx(['jobs'], 'readwrite');
      await this._req(tx.objectStore('jobs').add(job.data));
    } else {
      const list = this._lsGet('booth360_jobs', []);
      list.push(job.data);
      this._lsSet('booth360_jobs', list);
    }
    await this.reload();
  }

  async updateJob(id, changes) {
    if (this.db) {
      const tx = this._tx(['jobs'], 'readwrite');
      const st = tx.objectStore('jobs');
      const row = await this._req(st.get(id));
      if (!row) throw new Error('Sesi tidak ditemukan.');
      await this._req(st.put({ ...row, ...changes }));
    } else {
      const list = this._lsGet('booth360_jobs', []);
      const idx = list.findIndex((j) => j.id === id);
      if (idx < 0) throw new Error('Sesi tidak ditemukan.');
      list[idx] = { ...list[idx], ...changes };
      this._lsSet('booth360_jobs', list);
    }
    await this.reload();
  }

  async deleteJob(id) {
    const removed = this.jobs.find((j) => j.id === id);
    if (!removed) return;
    if (removed.state === JobState.rendering || removed.state === JobState.uploading) {
      throw new Error('Video sedang diproses dan belum bisa dihapus.');
    }

    if (this.db) {
      const tx = this._tx(['jobs', 'slots'], 'readwrite');
      await this._req(tx.objectStore('jobs').delete(id));
      if (removed.driveFileId == null) {
        const allSlots = await this._req(tx.objectStore('slots').getAll());
        for (const s of allSlots) {
          if (s.claimedBy === id) await this._req(tx.objectStore('slots').put({ ...s, claimedBy: null }));
        }
      }
    } else {
      this._lsSet('booth360_jobs', this._lsGet('booth360_jobs', []).filter((j) => j.id !== id));
    }

    const candidates = new Set([removed.sourcePath, `captures/${id}/result.mp4`]);
    if (removed.outputPath) candidates.add(removed.outputPath);
    try {
      await this._deleteUnreferencedFiles(candidates);
    } finally {
      await this.reload();
    }
  }

  async deleteEvent(id) {
    const removedEvent = this.events.find((e) => e.id === id);
    if (!removedEvent) return;
    const eventJobs = this.jobs.filter((j) => j.eventId === id);
    if (eventJobs.some((j) => j.state === JobState.rendering || j.state === JobState.uploading)) {
      throw new Error('Event memiliki video yang sedang diproses.');
    }

    if (this.db) {
      const tx = this._tx(['events', 'jobs', 'slots'], 'readwrite');
      for (const j of eventJobs) await this._req(tx.objectStore('jobs').delete(j.id));
      const allSlots = await this._req(tx.objectStore('slots').getAll());
      for (const s of allSlots) {
        if (s.eventId === id) await this._req(tx.objectStore('slots').delete(s.id));
      }
      await this._req(tx.objectStore('events').delete(id));
    } else {
      this._lsSet('booth360_events', this._lsGet('booth360_events', []).filter((e) => e.id !== id));
      this._lsSet('booth360_jobs', this._lsGet('booth360_jobs', []).filter((j) => j.eventId !== id));
      this._lsSet('booth360_slots', this._lsGet('booth360_slots', []).filter((s) => s.eventId !== id));
    }

    const candidates = new Set();
    if (removedEvent.recipe.musicPath) candidates.add(removedEvent.recipe.musicPath);
    if (removedEvent.recipe.framePath) candidates.add(removedEvent.recipe.framePath);
    for (const j of eventJobs) {
      candidates.add(j.sourcePath);
      if (j.outputPath) candidates.add(j.outputPath);
      candidates.add(`captures/${j.id}/result.mp4`);
    }
    try {
      await this._deleteUnreferencedFiles(candidates);
    } finally {
      await this.reload();
    }
  }

  async _deleteUnreferencedFiles(candidates) {
    let jobRows = [];
    let eventRows = [];
    if (this.db) {
      const tx = this._tx(['jobs', 'events'], 'readonly');
      [jobRows, eventRows] = await Promise.all([
        this._req(tx.objectStore('jobs').getAll()),
        this._req(tx.objectStore('events').getAll()),
      ]);
    } else {
      jobRows = this._lsGet('booth360_jobs', []);
      eventRows = this._lsGet('booth360_events', []);
    }

    const referenced = new Set();
    for (const row of jobRows) {
      referenced.add(row.sourcePath);
      if (row.outputPath) referenced.add(row.outputPath);
      const r = RenderRecipe.fromJson(row.recipe);
      if (r.musicPath) referenced.add(r.musicPath);
      if (r.framePath) referenced.add(r.framePath);
    }
    for (const row of eventRows) {
      const ev = BoothEvent.fromJson(row);
      if (ev.recipe.musicPath) referenced.add(ev.recipe.musicPath);
      if (ev.recipe.framePath) referenced.add(ev.recipe.framePath);
    }
    for (const rel of candidates) {
      if (rel && !referenced.has(rel)) await this.deleteFile(rel);
    }
  }

  async addSlot(slot) {
    if (this.db) {
      const tx = this._tx(['slots'], 'readwrite');
      const st = tx.objectStore('slots');
      if (!(await this._req(st.get(slot.id)))) {
        await this._req(st.put({
          id: slot.id,
          eventId: slot.eventId,
          folderId: slot.folderId,
          url: slot.url,
          claimedBy: slot.claimedBy,
        }));
      }
    } else {
      const list = this._lsGet('booth360_slots', []);
      if (!list.some((s) => s.id === slot.id)) {
        list.push(slot);
        this._lsSet('booth360_slots', list);
      }
    }
    await this.reload();
  }

  async reserveSlot(eventId, captureId) {
    const already = this.slots.find((s) => s.claimedBy === captureId);
    if (already) return already;
    const avail = this.slots
      .filter((s) => s.eventId === eventId && s.claimedBy == null)
      .sort((a, b) => a.id.localeCompare(b.id));
    if (!avail.length) return null;
    const item = { ...avail[0], claimedBy: captureId };
    if (this.db) {
      const tx = this._tx(['slots'], 'readwrite');
      await this._req(tx.objectStore('slots').put(item));
    } else {
      const list = this._lsGet('booth360_slots', []).map((s) => (s.id === item.id ? item : s));
      this._lsSet('booth360_slots', list);
    }
    await this.reload();
    return new SessionSlot(item);
  }

  async recoverInterruptedJobs() {
    for (const job of [...this.jobs]) {
      if (job.state === JobState.rendering) {
        await this.updateJob(job.id, { state: JobState.recorded, error: 'Render terputus; dijadwalkan ulang.' });
      } else if (job.state === JobState.uploading) {
        await this.updateJob(job.id, { state: JobState.ready, error: null });
      }
    }
  }

  async storageEstimate() {
    if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.estimate) {
      return await navigator.storage.estimate();
    }
    return null;
  }
}

// ============================================================================
// 5. ServerStorageService (1:1 _ref_flutter/lib/services/server_storage_service.dart)
// ============================================================================
class DriveFailure extends Error {
  constructor(message, { retryable = false } = {}) {
    super(message);
    this.retryable = retryable;
  }
}

class ServerStorageService {
  constructor(store) {
    this.store = store;
    this.chunkSize = 4 * 1024 * 1024;
  }

  get baseUrl() {
    return (this.store.serverUrl || getDefaultServerUrl()).replace(/\/$/, '');
  }

  _eventHeaders(eventId) {
    return {
      'X-Booth-Event-Token': eventId,
      Accept: 'application/json',
    };
  }

  async _json(response) {
    let body = {};
    try {
      const txt = await response.text();
      if (txt) body = JSON.parse(txt);
    } catch (_) {}
    if (!response.ok) {
      throw new DriveFailure(
        body.error || `Server video gagal merespons (${response.status}).`,
        { retryable: response.status >= 500 || response.status === 408 }
      );
    }
    return body;
  }

  async healthCheck() {
    const res = await fetch(`${this.baseUrl}/healthz`, { method: 'GET', cache: 'no-store' });
    const data = await this._json(res);
    return Boolean(data.ok);
  }

  async prepareEvent(store, eventId) {
    const event = store.event(eventId);
    await store.updateEvent(eventId, {
      folderId: event.id,
      folderUrl: `${this.baseUrl}/e/${event.id}`,
      driveEmail: 'server',
    });
  }

  async prepareSlots(store, eventId, count = 5) {
    const event = store.event(eventId);
    if (!event.driveReady) await this.prepareEvent(store, eventId);
    let response;
    try {
      response = await fetch(`${this.baseUrl}/api/v1/slots`, {
        method: 'POST',
        headers: {
          ...this._eventHeaders(eventId),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count }),
      });
    } catch (err) {
      throw new DriveFailure(
        `Server tidak dapat dijangkau (${err.message}). Video tetap aman tersimpan di browser.`,
        { retryable: true }
      );
    }
    const body = await this._json(response);
    for (const slot of body.slots || []) {
      await store.addSlot(
        new SessionSlot({
          id: slot.id,
          eventId,
          folderId: slot.id,
          url: slot.url,
        })
      );
    }
  }

  async _ensureSlot(store, job) {
    if (job.folderId != null) return;
    let slot = await store.reserveSlot(job.eventId, job.id);
    if (!slot) {
      await this.prepareSlots(store, job.eventId, 1);
      slot = await store.reserveSlot(job.eventId, job.id);
    }
    if (!slot) throw new DriveFailure('Slot video belum tersedia.');
    await store.updateJob(job.id, {
      folderId: slot.folderId,
      folderUrl: slot.url,
    });
  }

  async upload(store, jobId, onProgress) {
    let job = store.job(jobId);
    await this._ensureSlot(store, job);
    job = store.job(jobId);
    const outputPath = job.outputPath;
    const slot = job.folderId;
    if (!outputPath) throw new DriveFailure('Render video belum selesai.');
    if (!slot) throw new DriveFailure('Slot video belum tersedia.');
    const blob = await store.getFileBlob(outputPath);
    if (!blob) throw new DriveFailure('File video tidak ditemukan.');

    const size = blob.size;
    let offset = 0;
    while (offset < size) {
      const end = Math.min(offset + this.chunkSize, size);
      const chunk = blob.slice(offset, end);
      let response;
      try {
        response = await fetch(`${this.baseUrl}/api/v1/videos/${slot}`, {
          method: 'PUT',
          headers: {
            ...this._eventHeaders(job.eventId),
            'Content-Type': blob.type || 'video/mp4',
            'Content-Range': `bytes ${offset}-${end - 1}/${size}`,
          },
          body: chunk,
        });
      } catch (err) {
        throw new DriveFailure(`Gagal mengunggah ke server: ${err.message}`, { retryable: true });
      }
      if (response.status === 409) {
        const body = await this._json(response);
        const received = Number(body.received);
        if (!Number.isFinite(received) || received <= offset || received > size) {
          throw new DriveFailure('Offset upload server tidak valid.', { retryable: true });
        }
        offset = received;
        continue;
      }
      const body = await this._json(response);
      offset = end;
      onProgress(offset / size);
      await store.updateJob(jobId, { uploadedBytes: offset });
      if (body.state === 'ready') {
        await store.updateJob(jobId, {
          state: JobState.complete,
          driveFileId: slot,
          driveUrl: body.url || `${this.baseUrl}/v/${slot}`,
          uploadedBytes: size,
          attempts: 0,
          nextRetryAt: 0,
          error: null,
        });
      }
    }
    if (store.job(jobId).state !== JobState.complete) {
      throw new DriveFailure('Server belum mengonfirmasi video selesai.', { retryable: true });
    }
  }
}

// ============================================================================
// 6. MediaEngine (iOS MP4 & Android WebM + Speed, Boomerang, Filter, PNG, MP3)
// ============================================================================
class MediaEngine extends Listenable {
  constructor() {
    super();
    this._cancelToken = null;
  }

  async probe(blob, hintDurationMs = 0) {
    if (blob.type && blob.type.startsWith('audio/')) {
      return await this._probeAudio(blob);
    }
    return await this._probeVideo(blob, hintDurationMs);
  }

  async _probeAudio(blob) {
    const url = URL.createObjectURL(blob);
    try {
      const audio = document.createElement('audio');
      audio.preload = 'metadata';
      audio.src = url;
      await new Promise((resolve, reject) => {
        audio.onloadedmetadata = resolve;
        audio.onerror = () => reject(new Error('File audio tidak dapat dibaca.'));
      });
      const durationMs = Number.isFinite(audio.duration) ? Math.round(audio.duration * 1000) : 0;
      if (durationMs > 0) return { durationMs, width: 0, height: 0, frameRate: 0 };

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      try {
        const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
        return { durationMs: Math.round(buf.duration * 1000), width: 0, height: 0, frameRate: 0 };
      } finally {
        await ctx.close().catch(() => {});
      }
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async _probeVideo(blob, hintDurationMs = 0) {
    const url = URL.createObjectURL(blob);
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('webkit-playsinline', 'true');
    video.preload = 'auto';
    video.src = url;
    try {
      await new Promise((resolve, reject) => {
        video.onloadedmetadata = resolve;
        video.onerror = () => reject(new Error('Video tidak dapat dibaca.'));
      });

      let durationSec = video.duration;
      if (!Number.isFinite(durationSec) || durationSec <= 0) {
        await new Promise((resolve) => {
          const onTime = () => {
            video.removeEventListener('timeupdate', onTime);
            resolve();
          };
          video.addEventListener('timeupdate', onTime);
          video.currentTime = 1e101;
          setTimeout(resolve, 600);
        });
        durationSec = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : (hintDurationMs / 1000);
        video.currentTime = 0;
      }

      const durationMs = Math.max(Math.round(durationSec * 1000), hintDurationMs || 0);
      if (!durationMs) throw new Error('Durasi media tidak ditemukan.');
      return {
        durationMs,
        width: video.videoWidth || 0,
        height: video.videoHeight || 0,
        frameRate: 30,
      };
    } finally {
      video.src = '';
      URL.revokeObjectURL(url);
    }
  }

  _mapForwardMs(segments, trimStartMs, outputMs) {
    let outCursor = 0;
    let srcCursor = trimStartMs;
    for (const seg of segments) {
      const segOutMs = seg.outputMs;
      if (outputMs <= outCursor + segOutMs || seg === segments[segments.length - 1]) {
        const localOut = Math.max(0, Math.min(segOutMs, outputMs - outCursor));
        return srcCursor + localOut * seg.speed;
      }
      outCursor += segOutMs;
      srcCursor += seg.sourceMs;
    }
    return srcCursor;
  }

  _pickRecorderMime() {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent || '');
    const candidates = isIOS
      ? ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm']
      : [
          'video/webm;codecs=vp9,opus',
          'video/webm;codecs=vp8,opus',
          'video/webm',
          'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
          'video/mp4',
        ];
    for (const type of candidates) {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(type)) return type;
    }
    return '';
  }

  _cssFilter(filter, strength) {
    if (filter === 'vivid') {
      return `saturate(${Math.round(100 + 25 * strength)}%) contrast(${Math.round(100 + 12 * strength)}%)`;
    }
    if (filter === 'mono') {
      return `grayscale(${Math.round(100 * strength)}%)`;
    }
    if (filter === 'warm') {
      return `sepia(${Math.round(18 * strength)}%) saturate(${Math.round(100 + 8 * strength)}%) hue-rotate(${-Math.round(8 * strength)}deg)`;
    }
    if (filter === 'cool') {
      return `saturate(${Math.round(100 + 5 * strength)}%) hue-rotate(${Math.round(12 * strength)}deg) brightness(${Math.round(100 + 3 * strength)}%)`;
    }
    return 'none';
  }

  async _mixAudioOffline(store, recipe, sourceBlob, totalMs) {
    const sampleRate = 44100;
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineCtx) return null;
    const length = Math.max(1, Math.ceil((totalMs / 1000) * sampleRate));
    const offline = new OfflineCtx(2, length, sampleRate);
    let hasAudio = false;

    if (recipe.musicPath) {
      const musicBlob = await store.getFileBlob(recipe.musicPath);
      if (!musicBlob) throw new Error('Aset event tidak ditemukan: musicPath.');
      const musicBuf = await offline.decodeAudioData(await musicBlob.arrayBuffer());
      const startSec = recipe.musicStartMs / 1000;
      if (startSec >= musicBuf.duration) throw new Error('Titik awal musik melewati akhir lagu.');
      const availableSec = musicBuf.duration - startSec;
      const totalSec = totalMs / 1000;
      if (!recipe.loopMusic && availableSec + 0.05 < totalSec) {
        throw new Error('Lagu terlalu pendek; aktifkan ulang musik.');
      }

      const masterGain = offline.createGain();
      const fadeSec = Math.min(recipe.fadeMs / 1000, totalSec / 2);
      const vol = recipe.musicVolume;
      if (fadeSec > 0.01) {
        masterGain.gain.setValueAtTime(0, 0);
        masterGain.gain.linearRampToValueAtTime(vol, fadeSec);
        masterGain.gain.setValueAtTime(vol, Math.max(fadeSec, totalSec - fadeSec));
        masterGain.gain.linearRampToValueAtTime(0, totalSec);
      } else {
        masterGain.gain.setValueAtTime(vol, 0);
      }
      masterGain.connect(offline.destination);

      let cursorSec = 0;
      while (cursorSec < totalSec - 0.005) {
        const playLen = Math.min(availableSec, totalSec - cursorSec);
        const src = offline.createBufferSource();
        src.buffer = musicBuf;
        src.connect(masterGain);
        src.start(cursorSec, startSec, playLen);
        cursorSec += playLen;
      }
      hasAudio = true;
    }

    if (recipe.keepCameraAudio) {
      try {
        const camBuf = await offline.decodeAudioData(await sourceBlob.arrayBuffer());
        let srcCursorSec = recipe.trimStartMs / 1000;
        let outCursorSec = 0;
        for (const seg of recipe.segments) {
          const segSrcSec = seg.sourceMs / 1000;
          const segOutSec = seg.outputMs / 1000;
          if (srcCursorSec < camBuf.duration) {
            const src = offline.createBufferSource();
            src.buffer = camBuf;
            src.playbackRate.value = seg.speed;
            src.connect(offline.destination);
            src.start(outCursorSec, srcCursorSec, Math.min(segSrcSec, camBuf.duration - srcCursorSec));
          }
          srcCursorSec += segSrcSec;
          outCursorSec += segOutSec;
        }
        hasAudio = true;
      } catch (_) {}
    }

    if (!hasAudio) return null;
    return await offline.startRendering();
  }

  async render(store, job, onProgress) {
    const recipe = job.recipe;
    const validationErr = recipe.validate();
    if (validationErr) throw new Error(validationErr);

    const sourceBlob = await store.getFileBlob(job.sourcePath);
    if (!sourceBlob) throw new Error('Klip asli tidak ditemukan.');

    const info = await this.probe(sourceBlob, job.data.sourceDurationMs || 0);
    if (info.durationMs + 34 < recipe.sourceMs + recipe.trimStartMs) {
      throw new Error(
        `Rekaman ${secondsLabel(info.durationMs)} terlalu pendek untuk preset ${secondsLabel(recipe.sourceMs + recipe.trimStartMs)}.`
      );
    }

    let frameBitmap = null;
    if (recipe.framePath) {
      const frameBlob = await store.getFileBlob(recipe.framePath);
      if (!frameBlob) throw new Error('Aset event tidak ditemukan: framePath.');
      frameBitmap = await createImageBitmap(frameBlob);
    }

    const token = { cancelled: false };
    this._cancelToken = token;

    const width = recipe.width;
    const height = recipe.height;
    const fps = recipe.fps;
    const forwardMs = Math.round(recipe.forwardUs / 1000);
    const totalMs = recipe.outputMs;
    const forwardFrames = Math.max(1, Math.round((forwardMs / 1000) * fps));

    const workCanvas = document.createElement('canvas');
    workCanvas.width = width;
    workCanvas.height = height;
    const wCtx = workCanvas.getContext('2d', {
      willReadFrequently: recipe.filter === 'warm' || recipe.filter === 'cool',
    });

    const sourceUrl = URL.createObjectURL(sourceBlob);
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('webkit-playsinline', 'true');
    video.preload = 'auto';
    video.src = sourceUrl;

    const frameBlobs = [];
    const boomerangBitmaps = recipe.boomerang ? [] : null;
    const cssFilter = this._cssFilter(recipe.filter, recipe.filterStrength);

    try {
      await new Promise((resolve, reject) => {
        video.onloadeddata = resolve;
        video.onerror = () => reject(new Error('Gagal memuat video sumber.'));
      });

      const vw = video.videoWidth || width;
      const vh = video.videoHeight || height;
      const scale = Math.max(width / vw, height / vh);
      const drawW = vw * scale;
      const drawH = vh * scale;
      const drawX = (width - drawW) / 2;
      const drawY = (height - drawH) / 2;

      for (let f = 0; f < forwardFrames; f++) {
        if (token.cancelled) throw new Error('Render dibatalkan.');
        const outTimeMs = (f / fps) * 1000;
        const srcTimeMs = Math.min(
          Math.max(0, this._mapForwardMs(recipe.segments, recipe.trimStartMs, outTimeMs)),
          Math.max(0, info.durationMs - 10)
        );

        await new Promise((resolve) => {
          const targetSec = srcTimeMs / 1000;
          if (Math.abs(video.currentTime - targetSec) < 0.004) {
            resolve();
            return;
          }
          const onSeeked = () => {
            video.removeEventListener('seeked', onSeeked);
            resolve();
          };
          video.addEventListener('seeked', onSeeked);
          video.currentTime = targetSec;
        });

        wCtx.save();
        wCtx.clearRect(0, 0, width, height);
        wCtx.filter = cssFilter;
        wCtx.drawImage(video, drawX, drawY, drawW, drawH);
        wCtx.restore();

        if (frameBitmap) {
          wCtx.drawImage(frameBitmap, 0, 0, width, height);
        }

        const frameBlob = await new Promise((resolve) => workCanvas.toBlob(resolve, 'image/jpeg', 0.9));
        if (boomerangBitmaps) {
          boomerangBitmaps.push(await createImageBitmap(frameBlob));
        } else {
          frameBlobs.push(frameBlob);
        }
        onProgress(0.55 * ((f + 1) / forwardFrames));
      }
    } finally {
      video.src = '';
      URL.revokeObjectURL(sourceUrl);
      if (frameBitmap) frameBitmap.close();
    }

    if (token.cancelled) throw new Error('Render dibatalkan.');
    onProgress(0.60);
    const mixedAudio = await this._mixAudioOffline(store, recipe, sourceBlob, totalMs);
    if (token.cancelled) throw new Error('Render dibatalkan.');
    onProgress(0.65);

    const outCanvas = document.createElement('canvas');
    outCanvas.width = width;
    outCanvas.height = height;
    const oCtx = outCanvas.getContext('2d');
    const stream = outCanvas.captureStream(fps);

    let audioCtx = null;
    let audioSrc = null;
    if (mixedAudio) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx();
      const dest = audioCtx.createMediaStreamDestination();
      audioSrc = audioCtx.createBufferSource();
      audioSrc.buffer = mixedAudio;
      audioSrc.connect(dest);
      for (const track of dest.stream.getAudioTracks()) stream.addTrack(track);
    }

    const mimeType = this._pickRecorderMime();
    const bitrate = width === 720 ? 3500000 : width === 1080 ? 6000000 : 12000000;
    const recorder = new MediaRecorder(stream, {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: bitrate,
    });
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const sequenceIndices = [];
    const forwardFrameCount = boomerangBitmaps ? boomerangBitmaps.length : frameBlobs.length;
    for (let i = 0; i < forwardFrameCount; i++) sequenceIndices.push(i);
    if (recipe.boomerang) {
      for (let i = forwardFrameCount - 1; i >= 0; i--) sequenceIndices.push(i);
    }

    if (boomerangBitmaps) {
      oCtx.drawImage(boomerangBitmaps[sequenceIndices[0]], 0, 0, width, height);
    } else {
      const firstBmp = await createImageBitmap(frameBlobs[sequenceIndices[0]]);
      oCtx.drawImage(firstBmp, 0, 0, width, height);
      firstBmp.close();
    }

    const stopped = new Promise((resolve, reject) => {
      recorder.onstop = resolve;
      recorder.onerror = (ev) => reject(ev.error || new Error('MediaRecorder gagal.'));
    });

    recorder.start(200);
    if (audioSrc && audioCtx) {
      if (audioCtx.state === 'suspended') await audioCtx.resume();
      audioSrc.start();
    }

    const startTime = performance.now();
    const totalFramesOut = sequenceIndices.length;
    const frameIntervalMs = 1000 / fps;

    try {
      for (let idx = 0; idx < totalFramesOut; idx++) {
        if (token.cancelled) throw new Error('Render dibatalkan.');
        const targetTime = startTime + idx * frameIntervalMs;
        const waitMs = targetTime - performance.now();
        if (waitMs > 2) await new Promise((r) => setTimeout(r, waitMs));
        if (boomerangBitmaps) {
          oCtx.drawImage(boomerangBitmaps[sequenceIndices[idx]], 0, 0, width, height);
        } else {
          const bmp = await createImageBitmap(frameBlobs[sequenceIndices[idx]]);
          oCtx.drawImage(bmp, 0, 0, width, height);
          bmp.close();
        }
        onProgress(0.65 + 0.35 * ((idx + 1) / totalFramesOut));
      }
      const remain = startTime + totalMs - performance.now();
      if (remain > 0) await new Promise((r) => setTimeout(r, remain));
    } finally {
      if (recorder.state !== 'inactive') recorder.stop();
      if (audioSrc) try { audioSrc.stop(); } catch (_) {}
      if (audioCtx) await audioCtx.close().catch(() => {});
      stream.getTracks().forEach((t) => t.stop());
      if (boomerangBitmaps) {
        for (const bmp of boomerangBitmaps) bmp.close();
      }
    }

    await stopped;
    if (token.cancelled) throw new Error('Render dibatalkan.');

    const outputBlob = new Blob(chunks, { type: mimeType || 'video/webm' });
    if (outputBlob.size < 1024) throw new Error('Video hasil render tidak memiliki frame.');

    const outPath = `captures/${job.id}/result.mp4`;
    await store.putFile(outPath, outputBlob);
    const actualInfo = await this.probe(outputBlob, totalMs);

    if (this._cancelToken === token) this._cancelToken = null;
    return {
      outputPath: outPath,
      durationMs: actualInfo.durationMs || totalMs,
      width: actualInfo.width || width,
      height: actualInfo.height || height,
      mimeType: outputBlob.type,
    };
  }

  cancel() {
    if (this._cancelToken) this._cancelToken.cancelled = true;
  }
}

// ============================================================================
// 7. JobQueue & AppServices
// ============================================================================
class JobQueue extends Listenable {
  constructor(store, engine, storage) {
    super();
    this.store = store;
    this.engine = engine;
    this.storage = storage;
    this.progress = {};
    this._renderBusy = false;
    this._uploadBusy = false;
    this.capturing = false;
    this._activeJobIds = new Set();
    this._deletingJobIds = new Set();
    this._deletingEventIds = new Set();
    this._timer = null;
  }

  get rendering() { return this._renderBusy; }
  get busy() { return this._renderBusy || this._uploadBusy || this.capturing; }

  async start() {
    await this.store.recoverInterruptedJobs();
    this.store.addListener(() => this.kick());
    this._timer = setInterval(() => this.kick(), 15000);
    this.kick();
  }

  setCapturing(val) {
    this.capturing = val;
    this.kick();
    this.notifyListeners();
  }

  _isDeleting(job) {
    return this._deletingJobIds.has(job.id) || this._deletingEventIds.has(job.eventId);
  }

  kick() {
    const oldest = [...this.store.jobs].reverse();
    if (!this._renderBusy && !this.capturing) {
      for (const job of oldest) {
        if (job.state === JobState.recorded && !this._isDeleting(job)) {
          this._render(job);
          break;
        }
      }
    }
    if (!this._uploadBusy && this.store.autoUpload) {
      for (const job of oldest) {
        if (
          !this._isDeleting(job) &&
          (job.state === JobState.ready ||
            (job.state === JobState.uploadFailed &&
              job.nextRetryAt > 0 &&
              job.nextRetryAt <= Date.now()))
        ) {
          this._upload(job);
          break;
        }
      }
    }
  }

  async _render(job) {
    this._activeJobIds.add(job.id);
    this._renderBusy = true;
    this.notifyListeners();
    try {
      await this.store.updateJob(job.id, { state: JobState.rendering, error: null });
      const result = await this.engine.render(this.store, this.store.job(job.id), (p) => {
        this.progress[job.id] = p;
        this.notifyListeners();
      });
      await this.store.updateJob(job.id, {
        state: JobState.ready,
        outputPath: result.outputPath,
        actualDurationMs: result.durationMs,
        actualWidth: result.width,
        actualHeight: result.height,
        outputMimeType: result.mimeType,
      });
    } catch (err) {
      await this.store.updateJob(job.id, { state: JobState.renderFailed, error: formatError(err) });
    } finally {
      this._activeJobIds.delete(job.id);
      this._renderBusy = false;
      delete this.progress[job.id];
      this.notifyListeners();
      this.kick();
    }
  }

  async _upload(job) {
    this._activeJobIds.add(job.id);
    this._uploadBusy = true;
    this.notifyListeners();
    try {
      await this.store.updateJob(job.id, { state: JobState.uploading, error: null });
      await this.storage.upload(this.store, job.id, (p) => {
        this.progress[job.id] = p;
        this.notifyListeners();
      });
    } catch (err) {
      const retryable = err instanceof DriveFailure ? err.retryable : true;
      const attempts = job.attempts + 1;
      const delaySec = Math.min(600, 15 * Math.pow(2, Math.min(attempts - 1, 6)));
      await this.store.updateJob(job.id, {
        state: JobState.uploadFailed,
        error: formatError(err),
        attempts,
        nextRetryAt: retryable ? Date.now() + delaySec * 1000 : 0,
      });
    } finally {
      this._activeJobIds.delete(job.id);
      this._uploadBusy = false;
      delete this.progress[job.id];
      this.notifyListeners();
      this.kick();
    }
  }

  async uploadNow(id) {
    const job = this.store.job(id);
    if (this._uploadBusy || job.state === JobState.uploading || job.state === JobState.complete) return;
    await this._upload(job);
  }

  async retry(id) {
    const job = this.store.job(id);
    if ([JobState.rendering, JobState.uploading, JobState.complete].includes(job.state)) return;
    const willUpload = job.outputPath != null;
    await this.store.updateJob(id, {
      state: willUpload ? JobState.ready : JobState.recorded,
      error: null,
      attempts: 0,
      nextRetryAt: 0,
    });
    if (willUpload && !this._uploadBusy) {
      await this._upload(this.store.job(id));
    }
  }

  async deleteJob(id) {
    if (this._activeJobIds.has(id) || this._deletingJobIds.has(id)) return false;
    const job = this.store.jobs.find((j) => j.id === id);
    if (!job || job.state === JobState.rendering || job.state === JobState.uploading) return false;
    this._deletingJobIds.add(id);
    this.notifyListeners();
    try {
      await this.store.deleteJob(id);
      return true;
    } finally {
      this._deletingJobIds.delete(id);
      this.notifyListeners();
      this.kick();
    }
  }

  async deleteEvent(id) {
    if (this.capturing || this._deletingEventIds.has(id)) return false;
    const eventJobs = this.store.jobs.filter((j) => j.eventId === id);
    if (
      eventJobs.some(
        (j) =>
          this._activeJobIds.has(j.id) ||
          j.state === JobState.rendering ||
          j.state === JobState.uploading
      )
    ) {
      return false;
    }
    this._deletingEventIds.add(id);
    this.notifyListeners();
    try {
      await this.store.deleteEvent(id);
      return true;
    } finally {
      this._deletingEventIds.delete(id);
      this.notifyListeners();
      this.kick();
    }
  }
}

class AppServices {
  constructor(store, media, storage, queue) {
    this.store = store;
    this.media = media;
    this.drive = storage;
    this.queue = queue;
  }

  async importCapture(
    event,
    sourceBlob,
    {
      recipe = null,
      existingSource = null,
      folderId = null,
      folderUrl = null,
      preserveIncomplete = false,
      hintDurationMs = 0,
    } = {}
  ) {
    const selectedRecipe = recipe || event.recipe;
    const err = selectedRecipe.validate();
    if (err) throw new Error(err);

    const info = await this.media.probe(sourceBlob, hintDurationMs);
    const incomplete = info.durationMs + 34 < selectedRecipe.sourceMs + selectedRecipe.trimStartMs;
    if (incomplete && !preserveIncomplete) {
      throw new Error(
        `Video terlalu pendek. Dibutuhkan ${secondsLabel(selectedRecipe.sourceMs + selectedRecipe.trimStartMs)}.`
      );
    }

    const id = uuidv4();
    const now = new Date();
    const pad2 = (n) => String(n).padStart(2, '0');
    const code = `${pad2(now.getHours())}${pad2(now.getMinutes())}${pad2(now.getSeconds())}-${id
      .substring(0, 4)
      .toUpperCase()}`;

    const localPath = existingSource || (await this.store.putFile(`captures/${id}/source.mp4`, sourceBlob));
    const slot = folderId == null ? await this.store.reserveSlot(event.id, id) : null;

    const warnings = [];
    if (info.frameRate > 0 && info.frameRate < selectedRecipe.minimumCaptureFps()) {
      warnings.push(`Sumber ${info.frameRate.toFixed(0)} fps; bagian slow dapat terlihat kurang halus.`);
    }
    if (
      info.width > 0 &&
      info.height > 0 &&
      (info.width < selectedRecipe.width || info.height < selectedRecipe.height)
    ) {
      warnings.push(
        `Sumber ${info.width} × ${info.height}; hasil ${selectedRecipe.resolutionLabel} akan diperbesar tanpa menambah detail.`
      );
    }

    await this.store.addJob(
      new CaptureJob({
        id,
        eventId: event.id,
        eventName: event.name,
        code,
        createdAt: now.toISOString(),
        sourcePath: localPath,
        recipe: selectedRecipe.toJson(),
        state: incomplete ? JobState.renderFailed : JobState.recorded,
        incomplete,
        sourceDurationMs: info.durationMs,
        error: incomplete
          ? 'Rekaman terputus sebelum durasi preset terpenuhi. Klip asli sudah disimpan; gunakan Bagikan rekaman asli untuk mengambilnya, lalu rekam ulang.'
          : null,
        folderId: folderId ?? slot?.folderId ?? null,
        folderUrl: folderUrl ?? slot?.url ?? null,
        captureFrameRate: info.frameRate,
        sourceWarning: warnings.length ? warnings.join(' ') : null,
      })
    );
    return id;
  }
}

// ============================================================================
// 8. Shared UI Helpers (Snackbar, QR Sheet, Dialog, Idle Attract Mode)
// ============================================================================
let snackbarTimer = null;

function showSnack(message, durationMs = 4000) {
  const bar = document.getElementById('snackbar');
  const txt = document.getElementById('snackbar-text');
  txt.textContent = message;
  bar.classList.remove('hidden');
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => bar.classList.add('hidden'), durationMs);
}

function showError(err) {
  showSnack(formatError(err), 6000);
}

function showQrSheet({ url, title, subtitle }) {
  const backdrop = document.getElementById('sheet-backdrop');
  const content = document.getElementById('sheet-content');
  content.innerHTML = `
    <h2 class="headline-small gradient-text">${escapeHtml(title)}</h2>
    ${subtitle ? `<p class="text-white/70 text-sm mt-2.5 leading-relaxed">${escapeHtml(subtitle)}</p>` : ''}
    <div class="qr-frame mt-5">${QR.toSvg(url, 240)}</div>
    <p class="text-xs text-cyan-300/80 mt-3 break-all max-w-xs">${escapeHtml(url)}</p>
    <div class="flex gap-3 w-full mt-5">
      <button type="button" id="qr-copy-btn" class="btn-outlined flex-1">${iconHtml('copy')}<span>Salin Link</span></button>
      <button type="button" id="qr-open-btn" class="btn-filled flex-1">${iconHtml('openInNew')}<span>Buka</span></button>
    </div>
  `;
  backdrop.classList.remove('hidden');

  document.getElementById('qr-copy-btn').onclick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      showSnack('Tautan disalin.');
    } catch (_) {
      showSnack('Tidak dapat menyalin tautan.');
    }
  };
  document.getElementById('qr-open-btn').onclick = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };
}

function closeQrSheet() {
  document.getElementById('sheet-backdrop').classList.add('hidden');
}

function showDialog({ title, bodyHtml, confirmLabel = 'OK', cancelLabel = 'Batal', onConfirm }) {
  return new Promise((resolve) => {
    const backdrop = document.getElementById('dialog-backdrop');
    const card = document.getElementById('dialog-card');
    card.innerHTML = `
      <h3 class="dialog-title">${escapeHtml(title)}</h3>
      <div class="dialog-body">${bodyHtml}</div>
      <div class="dialog-actions">
        ${cancelLabel ? `<button type="button" id="dlg-cancel" class="btn-text">${escapeHtml(cancelLabel)}</button>` : ''}
        <button type="button" id="dlg-confirm" class="btn-tonal">${escapeHtml(confirmLabel)}</button>
      </div>
    `;
    backdrop.classList.remove('hidden');

    const close = (val) => {
      backdrop.classList.add('hidden');
      resolve(val);
    };

    const cancelBtn = document.getElementById('dlg-cancel');
    if (cancelBtn) cancelBtn.onclick = () => close(false);
    document.getElementById('dlg-confirm').onclick = async () => {
      if (onConfirm) {
        const allow = await onConfirm();
        if (allow === false) return;
      }
      close(true);
    };
  });
}

function renderPatternStripHtml(recipe) {
  return `
    <div class="pattern-strip">
      ${recipe.segments
        .map((s) => {
          const flex = Math.max(1, Math.min(1000, Math.round(s.outputMs / 100)));
          const cls = s.speed < 1 ? 'slow' : 'normal';
          return `<div class="pattern-seg ${cls}" style="flex:${flex} 1 0%">${escapeHtml(s.label)}</div>`;
        })
        .join('')}
    </div>
  `;
}

function renderDurationSummaryHtml(recipe) {
  return `
    <div class="booth-card p-5">
      <div class="duration-summary-row">
        <div class="duration-col">
          <div class="duration-label">DURASI REKAM</div>
          <div class="duration-val text-white">${secondsLabel(recipe.sourceMs)}</div>
        </div>
        <div class="text-white/30 px-3">${iconHtml('arrowForward')}</div>
        <div class="duration-col">
          <div class="duration-label">VIDEO HASIL</div>
          <div class="duration-val gradient-text">${secondsLabel(recipe.outputMs)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderSectionTitleHtml(title, subtitle = null) {
  return `
    <div class="section-title-wrap">
      <div>
        <h2 class="title-large">${escapeHtml(title)}</h2>
        ${subtitle ? `<div class="section-subtitle">${escapeHtml(subtitle)}</div>` : ''}
      </div>
    </div>
  `;
}

function renderPipelineStepsHtml(job) {
  const s = job.state;
  const rState =
    s === JobState.rendering || s === JobState.recorded
      ? 'active'
      : [JobState.ready, JobState.uploading, JobState.complete, JobState.uploadFailed].includes(s)
      ? 'done'
      : '';
  const uState =
    s === JobState.uploading
      ? 'active'
      : s === JobState.complete
      ? 'done'
      : '';
  const qState = s === JobState.complete ? 'done' : '';

  return `
    <div class="pipeline-steps">
      <div class="pipe-step ${rState}">1. Rendering</div>
      <div class="pipe-step ${uState}">2. Uploading</div>
      <div class="pipe-step ${qState}">3. Siap Scan!</div>
    </div>
  `;
}

function renderJobTileHtml(job, progress) {
  const isComplete = job.state === JobState.complete;
  const busy = job.state === JobState.rendering || job.state === JobState.uploading;
  return `
    <div class="booth-card clickable p-4" data-job-open="${escapeHtml(job.id)}">
      <div class="flex items-center gap-3.5">
        <div class="p-3 rounded-[14px] ${
          isComplete ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30' : 'bg-white/5 text-white/70'
        }">
          ${iconHtml(isComplete ? 'cloudDone' : 'movie')}
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-bold text-white">${escapeHtml(job.code)}</div>
          <div class="text-xs text-white/55 truncate">${escapeHtml(job.eventName)}</div>
          <div class="text-xs mt-1 font-semibold ${
            job.error ? 'text-amber-300' : isComplete ? 'text-limebrand' : 'text-cyan-300'
          }">${escapeHtml(job.stateLabel)}</div>
        </div>
        <button type="button" class="icon-btn" title="Hapus video dari perangkat" data-job-delete="${escapeHtml(job.id)}" ${busy ? 'disabled' : ''}>
          ${iconHtml('delete')}
        </button>
        <span class="text-white/40">${iconHtml('chevronRight')}</span>
      </div>
      ${
        progress != null
          ? `<div class="linear-progress mt-3"><div class="linear-progress-bar" style="width:${Math.round(progress * 100)}%"></div></div>`
          : ''
      }
    </div>
  `;
}

async function confirmDeleteJob(app, job) {
  const hasServerCopy = job.driveFileId != null || job.driveUrl != null;
  const ok = await showDialog({
    title: 'Hapus video dari HP?',
    bodyHtml: `Rekaman asli, hasil render, dan sesi ini akan dihapus dari penyimpanan aplikasi.${
      hasServerCopy ? '<br><br>Video yang sudah diunggah dan QR di server tetap tersedia.' : ''
    }`,
    confirmLabel: 'Hapus dari HP',
    cancelLabel: 'Batal',
  });
  if (!ok) return;
  try {
    const deleted = await app.queue.deleteJob(job.id);
    showSnack(deleted ? 'Video lokal dihapus.' : 'Video sedang diproses. Coba hapus lagi setelah selesai.');
  } catch (err) {
    showError(err);
  }
}

// ============================================================================
// 9. Idle Attract Mode Controller (45s Inactivity + Manual Standby)
// ============================================================================
class IdleAttractManager {
  constructor(app) {
    this.app = app;
    this.idleEl = document.getElementById('idle-screen');
    this.timer = null;
    this.active = false;
    this.lastActivity = Date.now();

    const onActivity = () => {
      if (this.active) return;
      const now = Date.now();
      if (now - this.lastActivity < 400) return;
      this.lastActivity = now;
      this.resetTimer();
    };

    ['pointerdown', 'touchstart', 'keydown', 'click'].forEach((evt) => {
      window.addEventListener(evt, onActivity, { passive: true });
    });

    const dismiss = (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.hide();
    };
    this.idleEl.addEventListener('click', dismiss);
    this.idleEl.addEventListener('keydown', dismiss);

    this.resetTimer();
  }

  resetTimer() {
    clearTimeout(this.timer);
    const secs = Number(this.app.store.idleSeconds ?? 45);
    if (!secs || secs <= 0) return;
    this.timer = setTimeout(() => {
      if (!this.app.queue.busy) {
        this.show();
      } else {
        this.resetTimer();
      }
    }, secs * 1000);
  }

  show() {
    this.active = true;
    clearTimeout(this.timer);
    this.idleEl.classList.remove('hidden');
  }

  hide() {
    this.active = false;
    this.idleEl.classList.add('hidden');
    this.lastActivity = Date.now();
    this.resetTimer();
  }
}

// ============================================================================
// 10. Main BoothUI + Desktop Split-Screen Bento Stage
// ============================================================================
class BoothUI {
  constructor(app) {
    this.app = app;
    this.tab = 0;
    this.stack = [];
    this.homeBody = document.getElementById('home-body');
    this.homeTitle = document.getElementById('home-title');
    this.homeActions = document.getElementById('home-actions');
    this.homeFab = document.getElementById('home-fab');
    this.subpageStackEl = document.getElementById('subpage-stack');
    this.desktopStageEl = document.getElementById('desktop-stage-content');
    this.idleManager = new IdleAttractManager(app);

    const addIconSlot = document.querySelector('[data-icon="add"]');
    if (addIconSlot) addIconSlot.innerHTML = ICONS.add;

    document.getElementById('snackbar-close').onclick = () =>
      document.getElementById('snackbar').classList.add('hidden');
    document.getElementById('sheet-backdrop').onclick = (e) => {
      if (e.target.id === 'sheet-backdrop') closeQrSheet();
    };
    document.getElementById('dialog-backdrop').onclick = (e) => {
      if (e.target.id === 'dialog-backdrop') {
        document.getElementById('dialog-backdrop').classList.add('hidden');
      }
    };

    document.querySelectorAll('.nav-dest').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.tab = Number(btn.dataset.tab);
        this.renderHome();
      });
    });

    this.homeFab.onclick = () => this.openEventEditor(null);

    const onUpdate = () => {
      this.renderHome();
      for (const page of this.stack) {
        if (page.refresh) page.refresh();
      }
      this.renderDesktopStage();
    };
    this.app.store.addListener(onUpdate);
    this.app.queue.addListener(onUpdate);
    this.renderHome();
    this.renderDesktopStage();
  }

  pushPage(pageObj) {
    this.subpageStackEl.classList.remove('hidden');
    this.subpageStackEl.appendChild(pageObj.el);
    this.stack.push(pageObj);
    this.renderDesktopStage();
  }

  popPage() {
    const top = this.stack.pop();
    if (!top) return;
    if (top.cleanup) top.cleanup();
    top.el.remove();
    if (this.stack.length === 0) {
      this.subpageStackEl.classList.add('hidden');
    }
    this.renderDesktopStage();
  }

  replaceTop(pageObj) {
    const top = this.stack.pop();
    if (top) {
      if (top.cleanup) top.cleanup();
      top.el.remove();
    }
    this.pushPage(pageObj);
  }

  // -------------------- Desktop Right-Pane Bento Stage (>= 1024px) --------------------
  async renderDesktopStage() {
    if (!this.desktopStageEl) return;
    const top = this.stack[this.stack.length - 1];
    if (top && top.renderStage) {
      await top.renderStage(this.desktopStageEl);
      return;
    }

    const events = this.app.store.events;
    const latestEvent = events[0];
    const jobs = this.app.store.jobs;
    const readyCount = jobs.filter((j) => j.state === JobState.complete).length;

    if (!latestEvent) {
      this.desktopStageEl.innerHTML = `
        <div class="flex-1 flex flex-col items-center justify-center text-center max-w-lg mx-auto">
          <div class="idle-ring-wrap" style="width:170px;height:170px;margin-bottom:24px;">
            <div class="idle-ring-outer"></div>
            <div class="idle-logo-pill" style="width:116px;padding:10px;">
              <img src="assets/brand/arfaka-logo.png" alt="Arfaka Visual Studio" />
            </div>
          </div>
          <div class="text-xs font-bold tracking-[3px] text-cyan-300 mb-2">KINETIC BENTO STUDIO</div>
          <h2 class="headline-large">Siap Melayani Event<br /><span class="gradient-text">360° Video Booth</span></h2>
          <p class="text-white/60 text-sm mt-4 leading-relaxed">
            Buat event pertama di panel kiri untuk mengatur pola kecepatan slow-mo/fast-spin, frame PNG, musik MP3, dan auto-upload QR.
          </p>
          <div class="flex gap-3 mt-6">
            <button type="button" id="stage-create-btn" class="btn-filled">${iconHtml('add')}<span>Buat Event Pertama</span></button>
            <button type="button" id="stage-standby-btn" class="btn-outlined">${iconHtml('standby')}<span>Mode Standby</span></button>
          </div>
        </div>
      `;
      document.getElementById('stage-create-btn').onclick = () => this.openEventEditor(null);
      document.getElementById('stage-standby-btn').onclick = () => this.idleManager.show();
      return;
    }

    const frameUrl = latestEvent.recipe.framePath
      ? await this.app.store.getFileUrl(latestEvent.recipe.framePath)
      : null;

    this.desktopStageEl.innerHTML = `
      <div class="flex items-center justify-between gap-4 mb-6">
        <div>
          <div class="text-[11px] font-bold tracking-[2.5px] text-cyan-300">STUDIO STAGE · PREVIEW</div>
          <h2 class="headline-small mt-1">${escapeHtml(latestEvent.name)}</h2>
        </div>
        <div class="flex gap-2">
          <button type="button" id="stage-standby-btn" class="btn-outlined">${iconHtml('standby')}<span>Mode Standby</span></button>
          <button type="button" id="stage-start-btn" class="btn-filled">${iconHtml('videocam')}<span>Mulai Booth</span></button>
        </div>
      </div>

      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <div class="col-span-5 flex flex-col items-center justify-center glass-card p-5">
          <div class="relative w-full max-w-[240px] aspect-[9/16] rounded-[20px] overflow-hidden border border-white/15 bg-black/70 flex items-center justify-center">
            <div class="text-center px-4">
              <div class="text-cyan-300 flex justify-center mb-2">${ICONS.threesixty}</div>
              <div class="text-xs font-bold tracking-widest text-white/80">${escapeHtml(latestEvent.recipe.resolutionLabel)} · ${latestEvent.captureFps} FPS</div>
              <div class="text-[11px] text-white/50 mt-1">${escapeHtml(RenderRecipe.filters[latestEvent.recipe.filter] || 'Original')}${latestEvent.recipe.boomerang ? ' + Boomerang' : ''}</div>
            </div>
            ${frameUrl ? `<img src="${frameUrl}" alt="" class="absolute inset-0 w-full h-full object-fill pointer-events-none" />` : ''}
          </div>
        </div>

        <div class="col-span-7 flex flex-col gap-4">
          <div class="bento-hero">
            <div class="text-[11px] font-bold tracking-[2px] text-cyan-300 mb-3">POLA KECEPATAN AKTIF</div>
            ${renderPatternStripHtml(latestEvent.recipe)}
            <div class="mt-4">${renderDurationSummaryHtml(latestEvent.recipe)}</div>
          </div>

          <div class="grid grid-cols-3 gap-3">
            <div class="glass-card p-4">
              <div class="text-[11px] text-white/50 font-semibold">TOTAL EVENT</div>
              <div class="text-2xl font-extrabold mt-1">${events.length}</div>
            </div>
            <div class="glass-card p-4">
              <div class="text-[11px] text-white/50 font-semibold">VIDEO DIREKAM</div>
              <div class="text-2xl font-extrabold mt-1">${jobs.length}</div>
            </div>
            <div class="glass-card p-4">
              <div class="text-[11px] text-white/50 font-semibold">QR SIAP SCAN</div>
              <div class="text-2xl font-extrabold mt-1 text-limebrand">${readyCount}</div>
            </div>
          </div>

          <div class="glass-card p-4 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <div class="text-xs font-bold text-white/85">Server Upload &amp; QR Sharing</div>
              <div class="text-xs text-white/50 truncate mt-0.5">${escapeHtml(this.app.store.serverUrl)}</div>
            </div>
            <button type="button" id="stage-open-event" class="btn-tonal shrink-0">Buka Event</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('stage-standby-btn').onclick = () => this.idleManager.show();
    document.getElementById('stage-start-btn').onclick = () => this.openCapturePage(latestEvent);
    document.getElementById('stage-open-event').onclick = () => this.openEventPage(latestEvent.id);
  }

  // -------------------- HomePage (Event / Antrean / Pengaturan) --------------------
  renderHome() {
    const titles = ['ARFAKA 360', 'Antrean Hasil', 'Pengaturan'];
    this.homeTitle.textContent = titles[this.tab];

    this.homeActions.innerHTML = `
      <button type="button" id="hdr-standby-btn" class="standby-pill-btn" title="Mode Standby / Attract">
        ${iconHtml('standby')}<span>Standby</span>
      </button>
      ${this.tab === 0 ? `<span class="event-count-chip">${this.app.store.events.length}</span>` : ''}
    `;
    document.getElementById('hdr-standby-btn').onclick = () => this.idleManager.show();

    const showFab = this.tab === 0 && this.app.store.events.length > 0;
    this.homeFab.classList.toggle('hidden', !showFab);

    const navIcons = [
      [ICONS.mosaicOutline, ICONS.mosaic],
      [ICONS.cloudUploadOutline, ICONS.cloudUpload],
      [ICONS.tune, ICONS.tune],
    ];
    document.querySelectorAll('.nav-dest').forEach((btn, idx) => {
      const active = idx === this.tab;
      btn.classList.toggle('active', active);
      btn.querySelector('.nav-icon').innerHTML = navIcons[idx][active ? 1 : 0];
    });

    if (this.tab === 0) this._renderEventsTab();
    else if (this.tab === 1) this._renderJobsTab();
    else this._renderSettingsTab();
  }

  _renderEventsTab() {
    const events = this.app.store.events;
    let html = `<div class="list-pad-home">
      <div class="bento-hero mb-5">
        <div class="brand-banner-card">
          <div class="brand-banner-crop">
            <img src="assets/brand/arfaka-logo.png" alt="Arfaka Visual Studio" />
          </div>
        </div>
        <h2 class="headline-large">Siap untuk putaran<br><span class="gradient-text">berikutnya.</span></h2>
        <p class="mt-2.5 text-white/65 text-sm">Satu event. Efek slow-mo &amp; boomerang instan dengan QR upload otomatis.</p>
      </div>
    `;

    if (events.length === 0) {
      html += `
        <div class="empty-state compact mt-1">
          <div class="empty-icon-circle">${ICONS.threesixty}</div>
          <h3 class="headline-small">Mulai dari event pertama</h3>
          <p class="empty-desc">Atur pola gerak video, musik MP3, dan frame PNG. Tetap bisa merekam meski sedang offline.</p>
          <button type="button" id="empty-create-event" class="btn-filled mt-6">
            ${iconHtml('add')}<span>Buat Event</span>
          </button>
        </div>
      `;
    } else {
      for (const ev of events) {
        const videoCount = this.app.store.jobs.filter((j) => j.eventId === ev.id).length;
        const d = ev.createdAt;
        const dateStr = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
        const slotsReady = this.app.store.availableSlots(ev.id);
        html += `
          <div class="booth-card clickable p-5 mt-4" data-event-open="${escapeHtml(ev.id)}">
            <div class="flex items-start justify-between gap-3">
              <h3 class="title-large">${escapeHtml(ev.name)}</h3>
              <span class="text-cyan-300">${iconHtml('arrowOutward')}</span>
            </div>
            <div class="text-white/55 text-xs mt-1">${dateStr}  ·  ${videoCount} video · ${escapeHtml(ev.recipe.resolutionLabel)}</div>
            <div class="mt-4">${renderPatternStripHtml(ev.recipe)}</div>
            <div class="flex items-center justify-between mt-4 text-sm">
              <span class="text-white/60">Rekam ${secondsLabel(ev.recipe.sourceMs)}</span>
              <span class="gradient-text font-extrabold">Hasil ${secondsLabel(ev.recipe.outputMs)}</span>
            </div>
            <hr class="divider" />
            <div class="flex items-center gap-2 text-xs text-white/60">
              <span class="${ev.driveReady ? 'text-cyan-300' : 'text-white/55'}">${iconHtml(ev.driveReady ? 'cloudDone' : 'phone')}</span>
              <span>${ev.driveReady ? `Server terhubung · ${slotsReady} QR siap` : 'Tersimpan lokal (IndexedDB)'}</span>
            </div>
          </div>
        `;
      }
    }

    html += `</div>`;
    this.homeBody.innerHTML = html;

    const emptyBtn = document.getElementById('empty-create-event');
    if (emptyBtn) emptyBtn.onclick = () => this.openEventEditor(null);

    this.homeBody.querySelectorAll('[data-event-open]').forEach((card) => {
      card.onclick = () => this.openEventPage(card.dataset.eventOpen);
    });
  }

  _renderJobsTab() {
    const jobs = this.app.store.jobs;
    if (jobs.length === 0) {
      this.homeBody.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon-circle">${iconHtml('movie')}</div>
          <h3 class="headline-small">Belum ada video</h3>
          <p class="empty-desc">Hasil rekaman, progres render, dan link QR upload akan muncul di sini.</p>
        </div>
      `;
      return;
    }
    this.homeBody.innerHTML = `
      <div class="p-4 pb-24 flex flex-col gap-3">
        ${jobs.map((j) => renderJobTileHtml(j, this.app.queue.progress[j.id])).join('')}
      </div>
    `;
    this._bindJobTileEvents(this.homeBody);
  }

  _renderSettingsTab() {
    const store = this.app.store;
    this.homeBody.innerHTML = `
      <div class="p-4 pb-24">
        ${renderSectionTitleHtml('Server Video &amp; QR Upload', 'Otomatis mengunggah hasil render untuk link QR tamu.')}
        <div class="booth-card p-5 flex flex-col items-stretch">
          <div class="field-box">
            <label class="field-label" for="setting-server-url">Alamat Server Backend</label>
            <input id="setting-server-url" class="field-input text-sm" type="url" value="${escapeHtml(store.serverUrl)}" />
          </div>
          <div class="chip-wrap mt-3">
            <button type="button" class="action-chip text-xs" data-url-preset="same">Same Origin</button>
            <button type="button" class="action-chip text-xs" data-url-preset="https://booth.rakhayuda.my.id">booth.rakhayuda.my.id</button>
            <button type="button" class="action-chip text-xs" data-url-preset="https://videobooth.rakhayuda.my.id">videobooth.rakhayuda.my.id</button>
            <button type="button" class="action-chip text-xs" data-url-preset="http://127.0.0.1:8090">Local :8090</button>
          </div>
          <label class="switch-row mt-3">
            <div>
              <div class="text-sm font-semibold">Auto-upload ke server</div>
              <div class="text-xs text-white/55">Langsung upload setelah render selesai</div>
            </div>
            <input id="setting-auto-upload" type="checkbox" class="switch-input" ${store.autoUpload ? 'checked' : ''} />
            <span class="switch-track"><span class="switch-thumb"></span></span>
          </label>
          <div class="flex gap-2.5 mt-3">
            <button type="button" id="setting-test-server" class="btn-outlined flex-1">Tes Koneksi</button>
            <button type="button" id="setting-save-server" class="btn-filled flex-1">${iconHtml('check')}<span>Simpan</span></button>
          </div>
        </div>

        ${renderSectionTitleHtml('Idle Attract Mode', 'Layar standby otomatis saat tidak ada interaksi.')}
        <div class="booth-card p-5">
          <div class="field-box">
            <label class="field-label" for="setting-idle-secs">Masuk mode standby otomatis setelah</label>
            <select id="setting-idle-secs" class="field-select">
              ${[
                [30, '30 detik'],
                [45, '45 detik (Default)'],
                [60, '60 detik'],
                [120, '2 menit'],
                [0, 'Nonaktif'],
              ]
                .map(([val, lbl]) => `<option value="${val}" ${store.idleSeconds === val ? 'selected' : ''}>${lbl}</option>`)
                .join('')}
            </select>
          </div>
          <button type="button" id="setting-open-standby" class="btn-tonal btn-full mt-3">
            ${iconHtml('standby')}<span>Aktifkan Mode Standby Sekarang</span>
          </button>
        </div>

        ${renderSectionTitleHtml('Penyimpanan Lokal (IndexedDB)')}
        <div class="booth-card p-5">
          <p class="text-white/70 text-sm leading-relaxed">
            Rekaman asli, hasil render, musik MP3, dan frame PNG tersimpan privat di database lokal browser (IndexedDB). Gunakan Unduh Langsung / Bagikan untuk menyimpan file ke perangkat.
          </p>
          <div id="storage-quota-info" class="text-cyan-300 text-xs mt-3 font-mono">booth360_db · IndexedDB</div>
        </div>

        <div class="text-center text-white/40 text-xs mt-6">Arfaka Video Booth 360 · Kinetic Studio Web</div>
      </div>
    `;

    store.storageEstimate().then((est) => {
      const el = document.getElementById('storage-quota-info');
      if (el && est && est.usage != null && est.quota != null) {
        const usedMb = (est.usage / (1024 * 1024)).toFixed(1);
        const quotaGb = (est.quota / (1024 * 1024 * 1024)).toFixed(1);
        el.textContent = `booth360_db · Terpakai ${usedMb} MB dari ${quotaGb} GB`;
      }
    });

    this.homeBody.querySelectorAll('[data-url-preset]').forEach((btn) => {
      btn.onclick = () => {
        const p = btn.dataset.urlPreset;
        document.getElementById('setting-server-url').value =
          p === 'same' ? window.location.origin : p;
      };
    });

    document.getElementById('setting-auto-upload').onchange = async (e) => {
      await store.setSetting('autoUpload', e.target.checked);
      if (e.target.checked) this.app.queue.kick();
    };

    document.getElementById('setting-idle-secs').onchange = async (e) => {
      await store.setSetting('idleSeconds', Number(e.target.value));
      this.idleManager.resetTimer();
      showSnack('Waktu standby diperbarui.');
    };

    document.getElementById('setting-open-standby').onclick = () => this.idleManager.show();

    document.getElementById('setting-test-server').onclick = async () => {
      const val = document.getElementById('setting-server-url').value.trim().replace(/\/$/, '');
      if (!val) return showSnack('Isi alamat server terlebih dahulu.');
      await store.setSetting('serverUrl', val);
      try {
        const ok = await this.app.drive.healthCheck();
        showSnack(ok ? 'Server terhubung & siap menerima upload!' : 'Server merespons tidak normal.');
      } catch (err) {
        showSnack(`Server tidak terjangkau: ${formatError(err)}`);
      }
    };

    document.getElementById('setting-save-server').onclick = async () => {
      const val = document.getElementById('setting-server-url').value.trim().replace(/\/$/, '');
      if (!val) return showSnack('Isi alamat server yang valid.');
      await store.setSetting('serverUrl', val);
      showSnack('Pengaturan server disimpan.');
    };
  }

  _bindJobTileEvents(container) {
    container.querySelectorAll('[data-job-open]').forEach((el) => {
      el.onclick = (e) => {
        if (e.target.closest('[data-job-delete]')) return;
        this.openReviewPage(el.dataset.jobOpen);
      };
    });
    container.querySelectorAll('[data-job-delete]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const job = this.app.store.jobs.find((j) => j.id === btn.dataset.jobDelete);
        if (job) confirmDeleteJob(this.app, job);
      };
    });
  }

  // -------------------- EventPage (1:1 lib/ui/event_page.dart) --------------------
  _createEventPageObject(eventId) {
    const el = document.createElement('div');
    el.className = 'subpage-layer';
    let preparing = false;
    let importing = false;

    const render = () => {
      const event = this.app.store.events.find((item) => item.id === eventId);
      if (!event) {
        el.innerHTML = `
          <header class="app-bar">
            <div class="app-bar-left">
              <button type="button" class="icon-btn" data-back>${iconHtml('arrowBack')}</button>
              <h1 class="app-bar-sub-title">Event</h1>
            </div>
          </header>
          <div class="flex-1 flex items-center justify-center text-white/60">Event sudah dihapus.</div>
        `;
        el.querySelector('[data-back]').onclick = () => this.popPage();
        return;
      }

      const jobs = this.app.store.jobs.filter((j) => j.eventId === event.id);
      const availSlots = this.app.store.availableSlots(event.id);
      const prevScroll = el.querySelector('.scaffold-body')?.scrollTop || 0;

      el.innerHTML = `
        <header class="app-bar">
          <div class="app-bar-left">
            <button type="button" class="icon-btn" data-back>${iconHtml('arrowBack')}</button>
            <h1 class="app-bar-sub-title">${escapeHtml(event.name)}</h1>
          </div>
          <div class="app-bar-actions">
            <button type="button" class="icon-btn" title="Mode Standby" data-standby>${iconHtml('standby')}</button>
            <button type="button" class="icon-btn" title="Edit event" data-edit>${iconHtml('tune')}</button>
            <button type="button" class="icon-btn" title="Hapus event" data-delete-event>${iconHtml('delete')}</button>
          </div>
        </header>

        <div class="scaffold-body">
          <div class="list-pad-page">
            <div class="bento-hero">
              <div class="flex items-center gap-2.5 text-cyan-300">
                ${iconHtml('threesixty', 'w-6 h-6')}
                <span class="text-[11px] tracking-[2.2px] font-bold">BOOTH SIAP</span>
              </div>
              <div class="mt-4">${renderPatternStripHtml(event.recipe)}</div>
              <div class="mt-4 text-white/75 text-sm">
                ${escapeHtml(event.recipe.resolutionLabel)} · ${event.countdownSeconds} dtk countdown · kamera ${event.captureFps} fps
              </div>
              <div class="mt-1 text-white/55 text-xs">
                Tekan remote rig saat angka ${event.cueAtSeconds}.
              </div>
            </div>

            <div class="mt-4">${renderDurationSummaryHtml(event.recipe)}</div>

            <div class="mt-4 flex flex-col gap-2.5">
              <button type="button" id="ep-start-booth" class="btn-filled btn-full" ${this.app.queue.rendering ? 'disabled' : ''}>
                ${iconHtml('videocam')}
                <span>${this.app.queue.rendering ? 'Menunggu render selesai…' : 'Mulai Booth'}</span>
              </button>
              <button type="button" id="ep-import-video" class="btn-outlined btn-full" ${importing ? 'disabled' : ''}>
                ${iconHtml('videoFile')}
                <span>${importing ? 'Menyalin video…' : 'Impor Video dari Perangkat'}</span>
              </button>
              <input type="file" id="ep-import-input" accept="video/*" class="hidden" />
            </div>

            ${renderSectionTitleHtml('Aset Event')}
            <div class="booth-card p-4">
              <div class="flex items-center gap-3.5">
                <span class="text-cyan-300">${iconHtml('music')}</span>
                <div>
                  <div class="text-sm font-semibold">Musik</div>
                  <div class="text-xs text-white/55">${
                    event.recipe.musicPath == null
                      ? 'Belum dipilih'
                      : `MP3 siap · mulai ${secondsLabel(event.recipe.musicStartMs)}`
                  }</div>
                </div>
              </div>
              <hr class="divider" />
              <div class="flex items-center gap-3.5">
                <span class="text-pink-400">${iconHtml('cropPortrait')}</span>
                <div>
                  <div class="text-sm font-semibold">Frame PNG</div>
                  <div class="text-xs text-white/55">${
                    event.recipe.framePath == null ? 'Tanpa frame' : 'PNG transparan siap'
                  }</div>
                </div>
              </div>
            </div>

            ${renderSectionTitleHtml('Ambil Hasil Lewat QR', 'Video otomatis diunggah ke server Video Booth.')}
            <div class="booth-card p-5 flex flex-col items-stretch">
              <div class="flex items-center gap-3">
                <span class="text-cyan-300">${iconHtml(event.driveReady ? 'cloudDone' : 'cloudOutline')}</span>
                <span class="font-bold text-sm">${
                  event.driveReady ? `${availSlots} slot QR sesi siap` : 'Siapkan slot QR sebelum event'
                }</span>
              </div>
              <p class="text-white/60 text-xs leading-relaxed mt-2.5">
                QR sesi membuka halaman download video di server. Slot disiapkan lebih dulu agar siap pakai saat booth ramai.
              </p>
              <button type="button" id="ep-prepare-slots" class="btn-tonal mt-4" ${preparing ? 'disabled' : ''}>
                ${preparing ? '<span class="spinner sm"></span>' : iconHtml('cloudUploadOutline')}
                <span>${
                  preparing
                    ? 'Menyiapkan slot…'
                    : event.driveReady
                    ? 'Siapkan 5 QR Sesi Lagi'
                    : 'Siapkan 5 QR Sesi'
                }</span>
              </button>
              ${
                event.folderUrl
                  ? `<button type="button" id="ep-event-qr" class="btn-text mt-2">${iconHtml('qrCode')}<span>QR Galeri Event</span></button>`
                  : ''
              }
            </div>

            ${renderSectionTitleHtml('Hasil Sesi', `${jobs.length} video`)}
            ${
              jobs.length === 0
                ? '<div class="py-5 text-white/55 text-sm">Hasil sesi pertama akan tampil di sini.</div>'
                : `<div class="flex flex-col gap-3" id="ep-jobs-list">${jobs
                    .map((j) => renderJobTileHtml(j, this.app.queue.progress[j.id]))
                    .join('')}</div>`
            }
          </div>
        </div>
      `;

      el.querySelector('[data-back]').onclick = () => this.popPage();
      el.querySelector('[data-standby]').onclick = () => this.idleManager.show();
      el.querySelector('[data-edit]').onclick = () => this.openEventEditor(event);
      el.querySelector('[data-delete-event]').onclick = async () => {
        const confirmed = await showDialog({
          title: 'Hapus event ini?',
          bodyHtml: `Event “${escapeHtml(event.name)}”, ${jobs.length} sesi, rekaman asli, hasil render, dan aset musik/frame lokal akan dihapus dari perangkat.<br><br>Video yang sudah tersimpan di server tidak ikut terhapus dari server.`,
          confirmLabel: 'Hapus event',
          cancelLabel: 'Batal',
        });
        if (!confirmed) return;
        try {
          const deleted = await this.app.queue.deleteEvent(event.id);
          if (deleted) this.popPage();
          else showSnack('Selesaikan rekam, render, atau upload event ini sebelum menghapusnya.');
        } catch (err) {
          showError(err);
        }
      };

      el.querySelector('#ep-start-booth').onclick = () => this.openCapturePage(event);
      const importInput = el.querySelector('#ep-import-input');
      el.querySelector('#ep-import-video').onclick = () => importInput.click();
      importInput.onchange = async (e) => {
        const file = e.target.files?.[0];
        importInput.value = '';
        if (!file) return;
        importing = true;
        render();
        try {
          const jobId = await this.app.importCapture(event, file);
          this.openReviewPage(jobId);
        } catch (err) {
          showError(err);
        } finally {
          importing = false;
          render();
        }
      };

      el.querySelector('#ep-prepare-slots').onclick = async () => {
        preparing = true;
        render();
        try {
          await this.app.drive.prepareSlots(this.app.store, event.id);
          showSnack('Server dan slot QR sesi siap!');
        } catch (err) {
          showError(err);
        } finally {
          preparing = false;
          render();
        }
      };

      const qrBtn = el.querySelector('#ep-event-qr');
      if (qrBtn) {
        qrBtn.onclick = () =>
          showQrSheet({
            url: event.folderUrl,
            title: 'Semua hasil event',
            subtitle: 'Siapa saja yang memiliki link dapat melihat video event ini.',
          });
      }

      const listEl = el.querySelector('#ep-jobs-list');
      if (listEl) this._bindJobTileEvents(listEl);

      const nextScroll = el.querySelector('.scaffold-body');
      if (nextScroll && prevScroll > 0) nextScroll.scrollTop = prevScroll;
    };

    const renderStage = async (stageEl) => {
      const event = this.app.store.events.find((item) => item.id === eventId);
      if (!event) return;
      const jobs = this.app.store.jobs.filter((j) => j.eventId === event.id);
      const frameUrl = event.recipe.framePath ? await this.app.store.getFileUrl(event.recipe.framePath) : null;

      stageEl.innerHTML = `
        <div class="flex items-center justify-between gap-4 mb-5">
          <div>
            <div class="text-[11px] font-bold tracking-[2.5px] text-cyan-300">EVENT BOOTH STAGE</div>
            <h2 class="headline-small mt-1">${escapeHtml(event.name)}</h2>
          </div>
          <button type="button" id="st-ep-start" class="btn-filled">${iconHtml('videocam')}<span>Mulai Booth</span></button>
        </div>
        <div class="grid grid-cols-12 gap-5 flex-1">
          <div class="col-span-5 glass-card p-5 flex flex-col items-center justify-center">
            <div class="relative w-full max-w-[230px] aspect-[9/16] rounded-[20px] overflow-hidden border border-white/15 bg-black/70 flex items-center justify-center">
              <div class="text-center px-3">
                <div class="text-cyan-300 flex justify-center mb-2">${ICONS.threesixty}</div>
                <div class="text-xs font-bold">${escapeHtml(event.recipe.resolutionLabel)} · ${event.captureFps} FPS</div>
                <div class="text-[11px] text-white/50 mt-1">${escapeHtml(RenderRecipe.filters[event.recipe.filter])}${event.recipe.boomerang ? ' + Boomerang' : ''}</div>
              </div>
              ${frameUrl ? `<img src="${frameUrl}" alt="" class="absolute inset-0 w-full h-full object-fill pointer-events-none" />` : ''}
            </div>
          </div>
          <div class="col-span-7 flex flex-col gap-4">
            <div class="bento-hero">
              <div class="text-[11px] font-bold tracking-[2px] text-cyan-300 mb-3">POLA &amp; DURASI</div>
              ${renderPatternStripHtml(event.recipe)}
              <div class="mt-4">${renderDurationSummaryHtml(event.recipe)}</div>
            </div>
            <div class="glass-card p-5">
              <div class="text-xs font-bold text-white/70 mb-2">RINGKASAN SESI (${jobs.length})</div>
              ${
                jobs.length === 0
                  ? '<div class="text-sm text-white/45">Belum ada rekaman. Tekan Mulai Booth untuk memulai sesi tamu pertama.</div>'
                  : `<div class="flex flex-col gap-2.5 max-h-[220px] overflow-y-auto">${jobs
                      .slice(0, 5)
                      .map((j) => renderJobTileHtml(j, this.app.queue.progress[j.id]))
                      .join('')}</div>`
              }
            </div>
          </div>
        </div>
      `;
      stageEl.querySelector('#st-ep-start').onclick = () => this.openCapturePage(event);
      this._bindJobTileEvents(stageEl);
    };

    render();
    return { el, refresh: render, renderStage };
  }

  openEventPage(eventId) {
    this.pushPage(this._createEventPageObject(eventId));
  }

  // -------------------- EventEditor (BUGFIXED: form submit, zero blur-clobber) --------------------
  openEventEditor(existingEvent) {
    const el = document.createElement('div');
    el.className = 'subpage-layer';

    let assets = existingEvent ? existingEvent.recipe : RenderRecipe.preset(0);
    let segments = assets.segments.map((s) => ({
      durationText: String(s.sourceMs / 1000),
      speed: s.speed,
    }));
    let eventName = existingEvent ? existingEvent.name : '';
    let musicStartText = String(assets.musicStartMs / 1000);
    let countdown = existingEvent ? existingEvent.countdownSeconds : 5;
    let cue = existingEvent ? existingEvent.cueAtSeconds : 3;
    let captureFps = existingEvent ? existingEvent.captureFps : 60;
    let mirrorPreview = existingEvent ? existingEvent.mirrorPreview : true;
    let mirrorMode = existingEvent ? existingEvent.mirrorMode : 'auto';
    let musicName = null;
    let saving = false;
    let importing = false;
    let nameError = '';
    let previewAudio = null;
    let previewPlaying = false;

    const parseMs = (val) => {
      const n = Number(String(val || '').replace(',', '.'));
      return Number.isFinite(n) ? Math.round(n * 1000) : 0;
    };

    const currentRecipe = () =>
      assets.withChanges({
        segments: segments.map((s) => ({
          sourceMs: parseMs(s.durationText),
          speed: Number(s.speed),
        })),
        musicStartMs: parseMs(musicStartText),
      });

    const updateSummaryInPlace = () => {
      const r = currentRecipe();
      const recEl = el.querySelector('#ed-sum-rec');
      const outEl = el.querySelector('#ed-sum-out');
      const minFpsEl = el.querySelector('#ed-min-fps');
      if (recEl) recEl.textContent = `REKAM  ${secondsLabel(r.sourceMs)}`;
      if (outEl) outEl.textContent = `HASIL  ${secondsLabel(r.outputMs)}`;
      if (minFpsEl) {
        minFpsEl.textContent = `Pola ini idealnya memakai minimal ${r.minimumCaptureFps()} fps. Dukungan bergantung pada kamera perangkat.`;
      }
      this.renderDesktopStage();
    };

    const stopAudioPreview = () => {
      if (previewAudio) {
        previewAudio.pause();
        previewAudio = null;
      }
      previewPlaying = false;
    };

    const handleSave = async () => {
      if (saving || importing) return;
      if (!eventName.trim()) {
        nameError = 'Isi nama event.';
        const errEl = el.querySelector('#ed-name-err');
        const boxEl = el.querySelector('#ed-name')?.closest('.field-box');
        if (errEl) errEl.textContent = nameError;
        if (boxEl) boxEl.classList.add('has-error');
        el.querySelector('#ed-name')?.focus();
        el.querySelector('#ed-name')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showSnack('Isi nama event terlebih dahulu.');
        return;
      }

      const finalRecipe = currentRecipe();
      const err = finalRecipe.validate();
      if (err) {
        showError(err);
        return;
      }

      saving = true;
      const saveBtn = el.querySelector('#ed-save-btn');
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<span class="spinner sm"></span><span>Menyimpan…</span>';
      }

      try {
        if (finalRecipe.musicPath) {
          const musicBlob = await this.app.store.getFileBlob(finalRecipe.musicPath);
          if (!musicBlob) throw new Error('Aset musik tidak ditemukan.');
          const info = await this.app.media.probe(musicBlob);
          if (finalRecipe.musicStartMs >= info.durationMs) {
            throw new Error('Titik awal musik melewati akhir lagu.');
          }
          if (!finalRecipe.loopMusic && info.durationMs - finalRecipe.musicStartMs < finalRecipe.outputMs) {
            throw new Error('Lagu terlalu pendek. Aktifkan ulang musik atau pilih bagian lain.');
          }
        }

        if (existingEvent) {
          await this.app.store.updateEvent(existingEvent.id, {
            name: eventName.trim(),
            recipe: finalRecipe.toJson(),
            countdownSeconds: countdown,
            cueAtSeconds: cue,
            captureFps,
            mirrorPreview,
            mirrorMode,
          });
          this.popPage();
          showSnack('Perubahan event disimpan.');
        } else {
          const newEvent = new BoothEvent({
            id: uuidv4(),
            name: eventName.trim(),
            createdAt: new Date(),
            recipe: finalRecipe,
            countdownSeconds: countdown,
            cueAtSeconds: cue,
            captureFps,
            mirrorPreview,
            mirrorMode,
          });
          await this.app.store.saveEvent(newEvent);
          showSnack('Event dibuat! Membuka halaman booth…');
          this.replaceTop(this._createEventPageObject(newEvent.id));
        }
      } catch (err2) {
        showError(err2);
        saving = false;
        render();
      }
    };

    const render = async () => {
      const r = currentRecipe();
      const frameUrl = assets.framePath ? await this.app.store.getFileUrl(assets.framePath) : null;
      const prevScroll = el.querySelector('#ed-scroll')?.scrollTop || 0;

      el.innerHTML = `
        <header class="app-bar">
          <div class="app-bar-left">
            <button type="button" class="icon-btn" id="ed-back">${iconHtml('arrowBack')}</button>
            <h1 class="app-bar-sub-title">${existingEvent ? 'Pengaturan Event' : 'Buat Event'}</h1>
          </div>
        </header>

        <form id="ed-form" class="flex-1 flex flex-col min-h-0" novalidate>
          <div class="scaffold-body" id="ed-scroll">
            <div class="list-pad-editor">
              <p class="text-white/65 text-sm leading-snug mb-3.5">
                Siapkan pola kecepatan, musik, frame PNG, lalu kamera. Durasi video hasil dihitung otomatis.
              </p>

              <div class="field-box ${nameError ? 'has-error' : ''}">
                <label class="field-label" for="ed-name">Nama event</label>
                <input id="ed-name" class="field-input" type="text" maxlength="80" placeholder="Contoh: Wedding Raka &amp; Alya" value="${escapeHtml(eventName)}" />
              </div>
              <div class="field-meta-row">
                <span class="field-error-text" id="ed-name-err">${escapeHtml(nameError)}</span>
                <span class="field-counter" id="ed-name-count">${eventName.length}/80</span>
              </div>

              <div class="chip-wrap mt-3">
                <button type="button" class="action-chip" data-jump="ed-sec-pattern"><span class="chip-icon">${ICONS.speed}</span><span>1 Pola</span></button>
                <button type="button" class="action-chip" data-jump="ed-sec-music"><span class="chip-icon">${ICONS.music}</span><span>2 Musik</span></button>
                <button type="button" class="action-chip" data-jump="ed-sec-appearance"><span class="chip-icon">${ICONS.sparkles}</span><span>3 Tampilan</span></button>
                <button type="button" class="action-chip" data-jump="ed-sec-camera"><span class="chip-icon">${ICONS.videocam}</span><span>4 Kamera</span></button>
              </div>

              <div id="ed-sec-pattern">${renderSectionTitleHtml('1 · Pola Kecepatan', 'Pilih contoh, lalu atur durasi setiap bagian.')}</div>
              <div class="chip-wrap mb-4">
                <button type="button" class="action-chip" data-preset="0">2× · slow · 2×</button>
                <button type="button" class="action-chip" data-preset="1">2× · slow</button>
                <button type="button" class="action-chip" data-preset="2">2× · slow · 2× · slow</button>
              </div>

              <div class="flex flex-col gap-3">
                ${segments
                  .map((seg, i) => {
                    const isSlow = Number(seg.speed) < 1;
                    const segMs = parseMs(seg.durationText);
                    const segInvalid = segMs < 250 || segMs > 30000;
                    return `
                      <div class="booth-card p-3.5 flex items-center gap-2.5">
                        <div class="w-[34px] h-[34px] rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                          isSlow ? 'bg-gradient-to-br from-violet-500 to-cyan-500 text-white' : 'bg-white/10 text-white'
                        }">${i + 1}</div>
                        <div class="flex-1 min-w-0">
                          <div class="field-box ${segInvalid ? 'has-error' : ''}" id="seg-box-${i}">
                            <label class="field-label">Rekam</label>
                            <div class="field-input-row">
                              <input type="text" inputmode="decimal" class="field-input" data-seg-dur="${i}" value="${escapeHtml(seg.durationText)}" />
                              <span class="field-suffix">dtk</span>
                            </div>
                          </div>
                          <div id="seg-err-${i}" class="text-[11px] text-rose-300 mt-0.5 px-1 ${segInvalid ? '' : 'hidden'}">0,25–30 dtk</div>
                        </div>
                        <div class="w-[92px] shrink-0">
                          <div class="field-box" style="padding-right:10px;">
                            <label class="field-label">Speed</label>
                            <select class="field-select" data-seg-speed="${i}">
                              ${[0.25, 0.5, 1, 2, 4]
                                .map((v) => `<option value="${v}" ${Number(seg.speed) === v ? 'selected' : ''}>${v}×</option>`)
                                .join('')}
                            </select>
                          </div>
                        </div>
                        ${
                          segments.length > 1
                            ? `<button type="button" class="icon-btn text-white/70" title="Hapus segmen" data-seg-del="${i}">${iconHtml('removeCircle')}</button>`
                            : ''
                        }
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              ${
                segments.length < 8
                  ? `<button type="button" id="ed-add-seg" class="btn-text mt-2">${iconHtml('add')}<span>Tambah bagian</span></button>`
                  : ''
              }

              <div id="ed-sec-music">${renderSectionTitleHtml('2 · Musik Latar', 'Lagu dipasang sepanjang video hasil.')}</div>
              <button type="button" id="ed-pick-music" class="btn-outlined btn-full" ${importing ? 'disabled' : ''}>
                ${iconHtml('audioFile')}
                <span>${assets.musicPath == null ? 'Impor MP3' : escapeHtml(musicName || 'Ganti MP3')}</span>
              </button>
              <input type="file" id="ed-music-input" accept="audio/mpeg,.mp3,audio/*" class="hidden" />

              ${
                assets.musicPath != null
                  ? `
                    <div class="mt-3.5 space-y-3">
                      <div class="field-box">
                        <label class="field-label" for="ed-music-start">Mulai lagu pada detik</label>
                        <div class="field-input-row">
                          <input id="ed-music-start" type="text" inputmode="decimal" class="field-input" value="${escapeHtml(musicStartText)}" />
                          <span class="field-suffix">dtk</span>
                        </div>
                      </div>
                      <div class="flex items-center gap-3">
                        <span class="text-white/70">${iconHtml('volumeUp')}</span>
                        <input id="ed-music-vol" type="range" min="0" max="1" step="0.01" value="${assets.musicVolume}" class="booth-slider flex-1" />
                        <span id="ed-music-vol-lbl" class="text-sm w-10 text-right">${Math.round(assets.musicVolume * 100)}%</span>
                      </div>
                      <label class="switch-row">
                        <span class="text-sm">Ulangi jika lagu terlalu pendek</span>
                        <input id="ed-loop-music" type="checkbox" class="switch-input" ${assets.loopMusic ? 'checked' : ''} />
                        <span class="switch-track"><span class="switch-thumb"></span></span>
                      </label>
                      <div class="field-box">
                        <label class="field-label" for="ed-fade">Fade masuk &amp; keluar</label>
                        <select id="ed-fade" class="field-select">
                          ${[0, 250, 500, 1000, 2000]
                            .map((v) => `<option value="${v}" ${assets.fadeMs === v ? 'selected' : ''}>${v === 0 ? 'Tanpa fade' : secondsLabel(v)}</option>`)
                            .join('')}
                        </select>
                      </div>
                      <div class="flex items-center justify-between pt-1">
                        <button type="button" id="ed-preview-music" class="btn-text flex-1">
                          ${iconHtml(previewPlaying ? 'pause' : 'play')}<span>Dengarkan lagu</span>
                        </button>
                        <button type="button" id="ed-del-music" class="btn-text text-white/70">Hapus musik</button>
                      </div>
                    </div>
                  `
                  : ''
              }

              <div id="ed-sec-appearance">${renderSectionTitleHtml('3 · Tampilan Video', 'Pilih frame PNG transparan dan efek.')}</div>
              ${
                frameUrl
                  ? `
                    <div class="flex justify-center mb-3.5">
                      <div class="w-[130px] h-[230px] rounded-xl bg-white/10 border border-white/15 flex items-center justify-center overflow-hidden p-1">
                        <img src="${frameUrl}" alt="Pratinjau frame PNG" class="max-w-full max-h-full object-contain" />
                      </div>
                    </div>
                  `
                  : ''
              }
              <button type="button" id="ed-pick-frame" class="btn-outlined btn-full" ${importing ? 'disabled' : ''}>
                ${iconHtml('addPhoto')}
                <span>${assets.framePath == null ? 'Impor PNG Transparan' : 'Ganti Frame'}</span>
              </button>
              <input type="file" id="ed-frame-input" accept="image/png,.png" class="hidden" />
              ${
                assets.framePath != null
                  ? `<button type="button" id="ed-del-frame" class="btn-text btn-full mt-1">Hapus frame</button>`
                  : ''
              }

              ${renderSectionTitleHtml('Efek Video')}
              <label class="switch-row">
                <div>
                  <div class="text-sm font-medium">Boomerang · maju lalu mundur</div>
                  <div class="text-xs text-white/55 mt-0.5">Putar mundur sekali setelah pola selesai. Durasi hasil menjadi dua kali.</div>
                </div>
                <input id="ed-boomerang" type="checkbox" class="switch-input" ${assets.boomerang ? 'checked' : ''} />
                <span class="switch-track"><span class="switch-thumb"></span></span>
              </label>

              <div class="field-box mt-2">
                <label class="field-label" for="ed-filter">Filter video</label>
                <select id="ed-filter" class="field-select">
                  ${Object.entries(RenderRecipe.filters)
                    .map(([k, lbl]) => `<option value="${k}" ${assets.filter === k ? 'selected' : ''}>${escapeHtml(lbl)}</option>`)
                    .join('')}
                </select>
              </div>

              ${
                assets.filter !== 'original'
                  ? `
                    <div class="mt-3">
                      <div id="ed-filter-lbl" class="text-sm mb-2">Kekuatan filter ${Math.round(assets.filterStrength * 100)}%</div>
                      <input id="ed-filter-strength" type="range" min="0" max="1" step="0.05" value="${assets.filterStrength}" class="booth-slider" />
                    </div>
                  `
                  : ''
              }

              <div id="ed-sec-camera">${renderSectionTitleHtml('4 · Kamera &amp; Countdown')}</div>
              <div class="field-box">
                <label class="field-label" for="ed-resolution">Resolusi video hasil</label>
                <select id="ed-resolution" class="field-select">
                  <option value="720" ${assets.width === 720 ? 'selected' : ''}>720p · 720 × 1280</option>
                  <option value="1080" ${assets.width === 1080 ? 'selected' : ''}>1080p · 1080 × 1920</option>
                  <option value="2160" ${assets.width === 2160 ? 'selected' : ''}>4K · 2160 × 3840</option>
                </select>
              </div>

              <div class="field-box mt-3">
                <label class="field-label" for="ed-fps">Frame rate rekam yang diminta</label>
                <select id="ed-fps" class="field-select">
                  ${[30, 60, 120]
                    .map((v) => `<option value="${v}" ${captureFps === v ? 'selected' : ''}>${v} fps</option>`)
                    .join('')}
                </select>
              </div>

              <label class="switch-row mt-3">
                <div>
                  <div class="text-sm font-medium">Cerminkan preview kamera</div>
                  <div class="text-xs text-white/55">Sesuaikan tampilan seperti cermin pada layar operator.</div>
                </div>
                <input id="ed-mirror-preview" type="checkbox" class="switch-input" ${mirrorPreview ? 'checked' : ''} />
                <span class="switch-track"><span class="switch-thumb"></span></span>
              </label>

              <div class="field-box mt-3">
                <label class="field-label" for="ed-mirror-mode">Pemilihan cermin preview</label>
                <select id="ed-mirror-mode" class="field-select" ${mirrorPreview ? '' : 'disabled'}>
                  <option value="auto" ${mirrorMode === 'auto' ? 'selected' : ''}>Otomatis — kamera depan saja</option>
                  <option value="front" ${mirrorMode === 'front' ? 'selected' : ''}>Hanya kamera depan</option>
                  <option value="all" ${mirrorMode === 'all' ? 'selected' : ''}>Semua kamera</option>
                  <option value="off" ${mirrorMode === 'off' ? 'selected' : ''}>Jangan cerminkan</option>
                </select>
              </div>
              <p id="ed-min-fps" class="text-white/55 text-xs my-3">
                Pola ini idealnya memakai minimal ${r.minimumCaptureFps()} fps. Dukungan bergantung pada kamera perangkat.
              </p>

              <div class="flex gap-3">
                <div class="field-box flex-1">
                  <label class="field-label" for="ed-countdown">Countdown</label>
                  <select id="ed-countdown" class="field-select">
                    ${[3, 5, 7, 10]
                      .map((v) => `<option value="${v}" ${countdown === v ? 'selected' : ''}>${v} detik</option>`)
                      .join('')}
                  </select>
                </div>
                <div class="field-box flex-1">
                  <label class="field-label" for="ed-cue">Cue remote</label>
                  <select id="ed-cue" class="field-select">
                    ${Array.from({ length: countdown }, (_, i) => i + 1)
                      .map((v) => `<option value="${v}" ${cue === v ? 'selected' : ''}>Angka ${v}</option>`)
                      .join('')}
                  </select>
                </div>
              </div>

              <label class="switch-row mt-3">
                <div>
                  <div class="text-sm font-medium">Sertakan suara kamera</div>
                  <div class="text-xs text-white/55">Kecepatan suaranya mengikuti bagian video.</div>
                </div>
                <input id="ed-keep-audio" type="checkbox" class="switch-input" ${assets.keepCameraAudio ? 'checked' : ''} />
                <span class="switch-track"><span class="switch-thumb"></span></span>
              </label>
            </div>
          </div>

          <div class="editor-bottom-bar">
            <div class="flex-1 min-w-0">
              <div id="ed-sum-rec" class="text-white/70 text-xs">REKAM  ${secondsLabel(r.sourceMs)}</div>
              <div id="ed-sum-out" class="gradient-text font-extrabold text-sm">HASIL  ${secondsLabel(r.outputMs)}</div>
            </div>
            <button type="submit" id="ed-save-btn" class="btn-filled" ${saving || importing ? 'disabled' : ''}>
              ${iconHtml('check')}<span>${saving ? 'Menyimpan…' : 'Simpan Event'}</span>
            </button>
          </div>
        </form>
      `;

      el.querySelector('#ed-back').onclick = () => this.popPage();

      el.querySelector('#ed-form').onsubmit = (e) => {
        e.preventDefault();
        void handleSave();
      };

      const saveButton = el.querySelector('#ed-save-btn');
      if (saveButton) {
        saveButton.onclick = (e) => {
          e.preventDefault();
          void handleSave();
        };
      }

      const nameInput = el.querySelector('#ed-name');
      nameInput.oninput = () => {
        eventName = nameInput.value;
        nameError = '';
        el.querySelector('#ed-name-count').textContent = `${eventName.length}/80`;
        el.querySelector('#ed-name-err').textContent = '';
        nameInput.closest('.field-box').classList.remove('has-error');
        this.renderDesktopStage();
      };

      el.querySelectorAll('[data-jump]').forEach((btn) => {
        btn.onclick = () => {
          const target = el.querySelector(`#${btn.dataset.jump}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });

      el.querySelectorAll('[data-preset]').forEach((btn) => {
        btn.onclick = () => {
          const p = RenderRecipe.preset(Number(btn.dataset.preset));
          segments = p.segments.map((s) => ({ durationText: String(s.sourceMs / 1000), speed: s.speed }));
          render();
        };
      });

      // Update duration inline WITHOUT destroying DOM on blur!
      el.querySelectorAll('[data-seg-dur]').forEach((inp) => {
        inp.oninput = () => {
          const idx = Number(inp.dataset.segDur);
          segments[idx].durationText = inp.value;
          const ms = parseMs(inp.value);
          const invalid = ms < 250 || ms > 30000;
          el.querySelector(`#seg-box-${idx}`)?.classList.toggle('has-error', invalid);
          el.querySelector(`#seg-err-${idx}`)?.classList.toggle('hidden', !invalid);
          updateSummaryInPlace();
        };
      });

      el.querySelectorAll('[data-seg-speed]').forEach((sel) => {
        sel.onchange = () => {
          const idx = Number(sel.dataset.segSpeed);
          segments[idx].speed = Number(sel.value);
          render();
        };
      });

      el.querySelectorAll('[data-seg-del]').forEach((btn) => {
        btn.onclick = () => {
          segments.splice(Number(btn.dataset.segDel), 1);
          render();
        };
      });

      const addSegBtn = el.querySelector('#ed-add-seg');
      if (addSegBtn) {
        addSegBtn.onclick = () => {
          segments.push({ durationText: '2', speed: 2 });
          render();
        };
      }

      const musicInput = el.querySelector('#ed-music-input');
      el.querySelector('#ed-pick-music').onclick = () => musicInput.click();
      musicInput.onchange = async (e) => {
        const file = e.target.files?.[0];
        musicInput.value = '';
        if (!file) return;
        importing = true;
        render();
        try {
          if (file.size > 100 * 1024 * 1024) throw new Error('Pilih MP3 berukuran maksimal 100 MB.');
          const info = await this.app.media.probe(file);
          if (info.durationMs < 250) throw new Error('File MP3 tidak mempunyai durasi yang dapat dipakai.');
          const rel = await this.app.store.putFile(`assets/${uuidv4()}.mp3`, file);
          stopAudioPreview();
          assets = assets.withChanges({ musicPath: rel });
          musicName = file.name;
          musicStartText = '0';
        } catch (err) {
          showError(err);
        } finally {
          importing = false;
          render();
        }
      };

      const musicStartEl = el.querySelector('#ed-music-start');
      if (musicStartEl) musicStartEl.oninput = () => { musicStartText = musicStartEl.value; };
      const musicVolEl = el.querySelector('#ed-music-vol');
      if (musicVolEl) {
        musicVolEl.oninput = () => {
          const v = Number(musicVolEl.value);
          assets = assets.withChanges({ musicVolume: v });
          el.querySelector('#ed-music-vol-lbl').textContent = `${Math.round(v * 100)}%`;
          if (previewAudio) previewAudio.volume = v;
        };
      }
      const loopMusicEl = el.querySelector('#ed-loop-music');
      if (loopMusicEl) loopMusicEl.onchange = () => { assets = assets.withChanges({ loopMusic: loopMusicEl.checked }); };
      const fadeEl = el.querySelector('#ed-fade');
      if (fadeEl) fadeEl.onchange = () => { assets = assets.withChanges({ fadeMs: Number(fadeEl.value) }); };
      const previewBtn = el.querySelector('#ed-preview-music');
      if (previewBtn) {
        previewBtn.onclick = async () => {
          try {
            if (previewPlaying && previewAudio) {
              stopAudioPreview();
              render();
              return;
            }
            const url = await this.app.store.getFileUrl(assets.musicPath);
            if (!url) return;
            previewAudio = new Audio(url);
            previewAudio.currentTime = parseMs(musicStartText) / 1000;
            previewAudio.volume = assets.musicVolume;
            previewAudio.onended = () => { previewPlaying = false; render(); };
            await previewAudio.play();
            previewPlaying = true;
            render();
          } catch (err) {
            showError(err);
          }
        };
      }
      const delMusicBtn = el.querySelector('#ed-del-music');
      if (delMusicBtn) {
        delMusicBtn.onclick = () => {
          stopAudioPreview();
          assets = assets.withChanges({ musicPath: null });
          musicName = null;
          render();
        };
      }

      const frameInput = el.querySelector('#ed-frame-input');
      el.querySelector('#ed-pick-frame').onclick = () => frameInput.click();
      frameInput.onchange = async (e) => {
        const file = e.target.files?.[0];
        frameInput.value = '';
        if (!file) return;
        importing = true;
        render();
        try {
          if (file.size > 20 * 1024 * 1024) throw new Error('Pilih PNG berukuran maksimal 20 MB.');
          const header = new Uint8Array(await file.slice(0, 8).arrayBuffer());
          if (header.length < 8 || header[0] !== 137 || header[1] !== 80 || header[2] !== 78 || header[3] !== 71) {
            throw new Error('Berkas harus berupa PNG.');
          }
          const bmp = await createImageBitmap(file);
          if (bmp.width > 4096 || bmp.height > 4096) {
            bmp.close();
            throw new Error('Resolusi frame maksimal 4096 × 4096 piksel.');
          }
          const testCanvas = document.createElement('canvas');
          testCanvas.width = bmp.width;
          testCanvas.height = bmp.height;
          const tCtx = testCanvas.getContext('2d');
          tCtx.drawImage(bmp, 0, 0);
          const rgba = tCtx.getImageData(0, 0, bmp.width, bmp.height).data;
          let transparent = false;
          for (let i = 3; i < rgba.length; i += 64) {
            if (rgba[i] < 250) { transparent = true; break; }
          }
          if (!transparent) {
            bmp.close();
            throw new Error('PNG ini tidak transparan dan akan menutupi video. Pilih frame dengan bagian tengah transparan.');
          }

          const normCanvas = document.createElement('canvas');
          normCanvas.width = assets.width;
          normCanvas.height = assets.height;
          const nCtx = normCanvas.getContext('2d');
          const scale = Math.min(assets.width / bmp.width, assets.height / bmp.height);
          const tw = bmp.width * scale;
          const th = bmp.height * scale;
          nCtx.drawImage(bmp, (assets.width - tw) / 2, (assets.height - th) / 2, tw, th);
          bmp.close();

          const normBlob = await new Promise((resolve) => normCanvas.toBlob(resolve, 'image/png'));
          const rel = await this.app.store.putFile(`assets/${uuidv4()}.png`, normBlob);
          assets = assets.withChanges({ framePath: rel });
        } catch (err) {
          showError(err);
        } finally {
          importing = false;
          render();
        }
      };

      const delFrameBtn = el.querySelector('#ed-del-frame');
      if (delFrameBtn) {
        delFrameBtn.onclick = () => {
          assets = assets.withChanges({ framePath: null });
          render();
        };
      }

      el.querySelector('#ed-boomerang').onchange = (e) => {
        assets = assets.withChanges({ boomerang: e.target.checked });
        updateSummaryInPlace();
      };
      el.querySelector('#ed-filter').onchange = (e) => {
        assets = assets.withChanges({ filter: e.target.value });
        render();
      };
      const fsEl = el.querySelector('#ed-filter-strength');
      if (fsEl) {
        fsEl.oninput = () => {
          const val = Number(fsEl.value);
          assets = assets.withChanges({ filterStrength: val });
          el.querySelector('#ed-filter-lbl').textContent = `Kekuatan filter ${Math.round(val * 100)}%`;
        };
      }
      el.querySelector('#ed-resolution').onchange = (e) => {
        const w = Number(e.target.value);
        const h = w === 720 ? 1280 : w === 2160 ? 3840 : 1920;
        assets = assets.withChanges({ width: w, height: h });
        if (w === 2160 && captureFps > 30) captureFps = 30;
        render();
      };
      el.querySelector('#ed-fps').onchange = (e) => { captureFps = Number(e.target.value); };
      el.querySelector('#ed-mirror-preview').onchange = (e) => {
        mirrorPreview = e.target.checked;
        el.querySelector('#ed-mirror-mode').disabled = !mirrorPreview;
        if (!mirrorPreview) mirrorMode = 'off';
        if (mirrorPreview && mirrorMode === 'off') mirrorMode = 'auto';
        el.querySelector('#ed-mirror-mode').value = mirrorMode;
        this.renderDesktopStage();
      };
      el.querySelector('#ed-mirror-mode').onchange = (e) => {
        mirrorMode = e.target.value;
        this.renderDesktopStage();
      };
      el.querySelector('#ed-countdown').onchange = (e) => {
        countdown = Number(e.target.value);
        cue = Math.min(cue, countdown);
        render();
      };
      el.querySelector('#ed-cue').onchange = (e) => { cue = Number(e.target.value); };
      el.querySelector('#ed-keep-audio').onchange = (e) => {
        assets = assets.withChanges({ keepCameraAudio: e.target.checked });
      };

      const nextScroll = el.querySelector('#ed-scroll');
      if (nextScroll && prevScroll > 0) nextScroll.scrollTop = prevScroll;
      this.renderDesktopStage();
    };

    const renderStage = async (stageEl) => {
      const r = currentRecipe();
      const frameUrl = assets.framePath ? await this.app.store.getFileUrl(assets.framePath) : null;
      stageEl.innerHTML = `
        <div class="text-[11px] font-bold tracking-[2.5px] text-cyan-300 mb-1">LIVE RECIPE PREVIEW</div>
        <h2 class="headline-small mb-5">${escapeHtml(eventName.trim() || 'Event Baru')}</h2>
        <div class="grid grid-cols-12 gap-5 flex-1">
          <div class="col-span-5 glass-card p-5 flex items-center justify-center">
            <div class="relative w-full max-w-[230px] aspect-[9/16] rounded-[20px] overflow-hidden border border-white/15 bg-gradient-to-br from-violet-950/60 via-slate-900 to-cyan-950/50 flex items-center justify-center">
              <div class="text-center px-3">
                <div class="text-xs font-bold">${escapeHtml(r.resolutionLabel)} · ${captureFps} FPS</div>
                <div class="text-[11px] text-white/60 mt-1">${escapeHtml(RenderRecipe.filters[r.filter])}${r.boomerang ? ' + Boomerang' : ''}</div>
              </div>
              ${frameUrl ? `<img src="${frameUrl}" alt="" class="absolute inset-0 w-full h-full object-fill pointer-events-none" />` : ''}
            </div>
          </div>
          <div class="col-span-7 flex flex-col gap-4">
            <div class="bento-hero">
              <div class="text-xs font-bold text-white/75 mb-3">POLA KECEPATAN</div>
              ${renderPatternStripHtml(r)}
              <div class="mt-4">${renderDurationSummaryHtml(r)}</div>
            </div>
            <div class="glass-card p-5 text-sm text-white/70 space-y-2">
              <div>Countdown: <strong class="text-white">${countdown} dtk</strong> (cue remote di angka <strong class="text-cyan-300">${cue}</strong>)</div>
              <div>Musik: <strong class="text-white">${assets.musicPath ? 'MP3 Siap' : 'Belum dipilih'}</strong></div>
              <div>Frame PNG: <strong class="text-white">${assets.framePath ? 'Aktif' : 'Tanpa frame'}</strong></div>
            </div>
          </div>
        </div>
      `;
    };

    render();
    return this.pushPage({ el, cleanup: stopAudioPreview, renderStage });
  }

  // -------------------- CapturePage (Flicker-free + iOS/Android compatible) --------------------
  openCapturePage(event) {
    const el = document.createElement('div');
    el.className = 'subpage-layer bg-black';
    this.app.queue.setCapturing(true);

    let stream = null;
    let devices = [];
    let selectedIdx = 0;
    let facingMode = 'environment';
    let countdownVal = null;
    let elapsedMs = 0;
    let initializing = false;
    let recording = false;
    let saving = false;
    let failure = null;
    let savedBlob = null;
    let savedDurationMs = 0;
    let countdownTimer = null;
    let recTimer = null;
    let recorder = null;
    let recStartTime = 0;
    let disposed = false;
    let frameUrlLoaded = null;

    const busy = () => countdownVal !== null || recording || saving;

    const playCueTone = (isAlert) => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = isAlert ? 'triangle' : 'sine';
        osc.frequency.value = isAlert ? 880 : 520;
        gain.gain.setValueAtTime(isAlert ? 0.25 : 0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (isAlert ? 0.24 : 0.1));
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + (isAlert ? 0.25 : 0.11));
        setTimeout(() => ctx.close().catch(() => {}), 350);
      } catch (_) {}
      if (navigator.vibrate) navigator.vibrate(isAlert ? [80, 40, 80] : 25);
    };

    const stopStream = () => {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
    };

    el.innerHTML = `
      <header class="app-bar bg-black">
        <div class="app-bar-left">
          <button type="button" class="icon-btn" id="cap-back">${iconHtml('arrowBack')}</button>
          <h1 class="app-bar-sub-title">${escapeHtml(event.name)}</h1>
        </div>
        <div class="app-bar-actions" id="cap-actions"></div>
      </header>
      <div class="capture-body">
        <div class="capture-stage">
          <div class="capture-viewport">
            <div id="cap-spinner" class="w-full h-full flex items-center justify-center"><div class="spinner"></div></div>
            <video id="cap-video" class="capture-video hidden" autoplay muted playsinline webkit-playsinline></video>
            <img id="cap-frame-img" src="" alt="" class="capture-frame-overlay hidden" />
            <div id="cap-failure-box" class="capture-failure-overlay hidden"></div>
            <div id="cap-countdown-box" class="capture-countdown-overlay hidden"></div>
            <div id="cap-rec-badge" class="rec-badge hidden">
              <span class="rec-dot"></span>
              <span id="cap-rec-time">REC 0.0s</span>
            </div>
          </div>
        </div>
        <div class="capture-controls" id="cap-controls"></div>
      </div>
    `;

    el.querySelector('#cap-back').onclick = () => {
      if (!busy()) this.popPage();
    };

    const render = async () => {
      if (disposed) return;
      if (event.recipe.framePath && frameUrlLoaded === null) {
        frameUrlLoaded = (await this.app.store.getFileUrl(event.recipe.framePath)) || '';
      }
      const isFront =
        devices[selectedIdx]?.label?.toLowerCase().includes('front') ||
        devices[selectedIdx]?.label?.toLowerCase().includes('depan') ||
        facingMode === 'user';
      const shouldMirror =
        event.mirrorPreview &&
        (event.mirrorMode === 'all' ||
          (event.mirrorMode === 'off' ? false : isFront));

      el.querySelector('#cap-back').disabled = busy();
      const actionsEl = el.querySelector('#cap-actions');
      const mirrorLabel = shouldMirror ? 'Nonaktifkan cermin preview' : 'Aktifkan cermin preview';
      if (!busy() && (devices.length > 1 || devices.length === 0)) {
        actionsEl.innerHTML = `
          <button type="button" class="icon-btn" title="${mirrorLabel}" id="cap-mirror">${iconHtml('cropPortrait')}</button>
          <button type="button" class="icon-btn" title="Ganti kamera" id="cap-switch" ${initializing ? 'disabled' : ''}>${iconHtml('cameraSwitch')}</button>
        `;
        el.querySelector('#cap-mirror').onclick = async () => {
          event.mirrorPreview = !event.mirrorPreview;
          event.mirrorMode = event.mirrorPreview ? 'auto' : 'off';
          try {
            await this.app.store.updateEvent(event.id, {
              mirrorPreview: event.mirrorPreview,
              mirrorMode: event.mirrorMode,
            });
          } catch (err) {
            showError(err);
          }
          render();
        };
        el.querySelector('#cap-switch').onclick = () => {
          if (devices.length > 1) selectedIdx = (selectedIdx + 1) % devices.length;
          else facingMode = facingMode === 'environment' ? 'user' : 'environment';
          initCamera();
        };
      } else {
        actionsEl.innerHTML = '';
      }

      const spinnerEl = el.querySelector('#cap-spinner');
      const videoEl = el.querySelector('#cap-video');
      if (stream) {
        spinnerEl.classList.add('hidden');
        videoEl.classList.remove('hidden');
        videoEl.classList.toggle('mirrored', shouldMirror);
        if (videoEl.srcObject !== stream) videoEl.srcObject = stream;
      } else {
        spinnerEl.classList.remove('hidden');
        videoEl.classList.add('hidden');
      }

      const frameEl = el.querySelector('#cap-frame-img');
      if (frameUrlLoaded) {
        if (frameEl.getAttribute('src') !== frameUrlLoaded) frameEl.src = frameUrlLoaded;
        frameEl.classList.remove('hidden');
      } else {
        frameEl.classList.add('hidden');
      }

      const failEl = el.querySelector('#cap-failure-box');
      if (failure) {
        failEl.classList.remove('hidden');
        failEl.innerHTML = `
          <span class="text-amber-300">${ICONS.info}</span>
          <p class="text-sm text-white/85 whitespace-pre-line mt-4">${escapeHtml(failure)}</p>
          <button type="button" id="cap-retry-btn" class="btn-filled mt-5" ${initializing || saving ? 'disabled' : ''}>
            ${savedBlob ? 'Coba simpan rekaman' : 'Coba buka kamera'}
          </button>
        `;
        el.querySelector('#cap-retry-btn').onclick = async () => {
          if (savedBlob) {
            saving = true;
            render();
            try { await saveClip(); } catch (err) { showError(err); } finally {
              saving = false;
              if (!disposed) render();
            }
          } else {
            initCamera();
          }
        };
      } else {
        failEl.classList.add('hidden');
      }

      const cdEl = el.querySelector('#cap-countdown-box');
      if (countdownVal !== null) {
        cdEl.classList.remove('hidden');
        cdEl.innerHTML = `
          <div class="countdown-num">${countdownVal}</div>
          <div class="countdown-cue">${countdownVal === event.cueAtSeconds ? 'TEKAN REMOTE RIG' : 'BERSIAP POSE'}</div>
        `;
      } else {
        cdEl.classList.add('hidden');
      }

      const recBadge = el.querySelector('#cap-rec-badge');
      recBadge.classList.toggle('hidden', !recording);
      if (recording) el.querySelector('#cap-rec-time').textContent = `REC ${(elapsedMs / 1000).toFixed(1)}s`;

      const controlsEl = el.querySelector('#cap-controls');
      controlsEl.innerHTML = `
        ${
          recording
            ? `<div class="linear-progress mb-3"><div id="cap-rec-bar" class="linear-progress-bar" style="width:${Math.min(100, (elapsedMs / event.recipe.sourceMs) * 100)}%"></div></div>`
            : ''
        }
        <div class="text-white/70 text-sm mb-3.5">
          ${
            saving
              ? 'Menyimpan rekaman…'
              : recording
              ? 'Rekam berhenti otomatis'
              : `Rekam ±${secondsLabel(event.recipe.sourceMs + 1500)} → hasil ${secondsLabel(event.recipe.outputMs)}`
          }
        </div>
        <button type="button" id="cap-main-btn" class="btn-filled btn-full" ${
          busy() && countdownVal === null ? 'disabled' : !busy() && (!stream || failure) ? 'disabled' : ''
        }>
          ${iconHtml(countdownVal !== null ? 'close' : 'recordDot')}
          <span>${
            countdownVal !== null
              ? 'Batalkan Countdown'
              : recording
              ? 'Sedang Merekam…'
              : saving
              ? 'Menyimpan…'
              : 'Mulai Countdown'
          }</span>
        </button>
      `;

      el.querySelector('#cap-main-btn').onclick = () => {
        if (countdownVal !== null) {
          clearInterval(countdownTimer);
          countdownTimer = null;
          countdownVal = null;
          render();
        } else if (!busy() && stream && !failure) {
          beginCountdown();
        }
      };
      this.renderDesktopStage();
    };

    const initCamera = async () => {
      if (initializing || disposed) return;
      initializing = true;
      failure = null;
      render();
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('Browser tidak mendukung akses kamera (memerlukan HTTPS atau localhost).');
        }
        stopStream();
        const videoConstraints = {
          width: { ideal: event.recipe.width },
          height: { ideal: event.recipe.height },
          frameRate: { ideal: event.captureFps },
        };
        if (devices.length > 0 && devices[selectedIdx]?.deviceId) {
          videoConstraints.deviceId = { exact: devices[selectedIdx].deviceId };
        } else {
          videoConstraints.facingMode = { ideal: facingMode };
        }

        stream = await navigator.mediaDevices.getUserMedia({
          video: videoConstraints,
          audio: event.recipe.keepCameraAudio,
        });

        const allDevices = await navigator.mediaDevices.enumerateDevices();
        devices = allDevices.filter((d) => d.kind === 'videoinput');
        const activeId = stream.getVideoTracks()[0]?.getSettings()?.deviceId;
        if (activeId && devices.length > 0) {
          const idx = devices.findIndex((d) => d.deviceId === activeId);
          if (idx >= 0) selectedIdx = idx;
        }
      } catch (err) {
        failure = `Kamera belum dapat dibuka. Periksa izin kamera dan dukungan ${event.captureFps} fps.\n${formatError(err)}`;
      } finally {
        initializing = false;
        if (!disposed) render();
      }
    };

    const saveClip = async () => {
      if (!savedBlob) return;
      const id = await this.app.importCapture(event, savedBlob, {
        preserveIncomplete: true,
        hintDurationMs: savedDurationMs,
      });
      savedBlob = null;
      if (!disposed) this.replaceTop(this._createReviewPageObject(id));
    };

    const finishRecording = async () => {
      if (saving || !recording) return;
      clearInterval(recTimer);
      recTimer = null;
      saving = true;
      render();
      try {
        const chunks = recorder._chunks;
        const mimeType = recorder.mimeType || 'video/webm';
        await new Promise((resolve) => {
          recorder.onstop = resolve;
          if (recorder.state !== 'inactive') recorder.stop();
          else resolve();
        });
        savedDurationMs = Math.max(200, Math.round(performance.now() - recStartTime));
        savedBlob = new Blob(chunks, { type: mimeType });
        recording = false;
        await saveClip();
      } catch (err) {
        recording = false;
        failure = `Rekaman belum tersimpan ke antrean. ${formatError(err)}`;
        showError(err);
      } finally {
        saving = false;
        if (!disposed) render();
      }
    };

    const startRecording = () => {
      if (disposed || !stream) return;
      recording = true;
      elapsedMs = 0;
      render();
      try {
        const mime = this.app.media._pickRecorderMime();
        const bitrate = event.recipe.width === 720 ? 3500000 : event.recipe.width === 1080 ? 6000000 : 12000000;
        const chunks = [];
        recorder = new MediaRecorder(stream, {
          ...(mime ? { mimeType: mime } : {}),
          videoBitsPerSecond: bitrate,
        });
        recorder._chunks = chunks;
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };
        recStartTime = performance.now();
        recorder.start(250);
        recTimer = setInterval(() => {
          if (disposed) return;
          elapsedMs = Math.round(performance.now() - recStartTime);
          const badge = el.querySelector('#cap-rec-time');
          const bar = el.querySelector('#cap-rec-bar');
          if (badge) badge.textContent = `REC ${(elapsedMs / 1000).toFixed(1)}s`;
          if (bar) bar.style.width = `${Math.min(100, (elapsedMs / event.recipe.sourceMs) * 100)}%`;
          if (elapsedMs >= event.recipe.sourceMs + 1500) finishRecording();
        }, 100);
      } catch (err) {
        recording = false;
        showError(err);
        render();
      }
    };

    const beginCountdown = () => {
      if (busy() || !stream) return;
      countdownVal = event.countdownSeconds;
      elapsedMs = 0;
      playCueTone(countdownVal === event.cueAtSeconds);
      render();
      countdownTimer = setInterval(() => {
        if (disposed) { clearInterval(countdownTimer); return; }
        if (countdownVal <= 1) {
          clearInterval(countdownTimer);
          countdownTimer = null;
          countdownVal = null;
          startRecording();
        } else {
          countdownVal -= 1;
          playCueTone(countdownVal === event.cueAtSeconds);
          render();
        }
      }, 1000);
    };

    const renderStage = async (stageEl) => {
      stageEl.innerHTML = `
        <div class="flex-1 flex flex-col items-center justify-center text-center max-w-md mx-auto">
          <div class="text-xs font-bold tracking-[2.5px] text-cyan-300 mb-2">CAMERA CAPTURE LIVE</div>
          <h2 class="headline-small mb-3">${escapeHtml(event.name)}</h2>
          <div class="bento-hero w-full text-left">
            <div class="text-xs text-white/60">STATUS KAMERA</div>
            <div class="text-xl font-extrabold mt-1">${
              recording
                ? 'Sedang Merekam…'
                : countdownVal !== null
                ? `Hitung Mundur: ${countdownVal}`
                : saving
                ? 'Menyimpan Klip…'
                : stream
                ? 'Kamera Siap'
                : 'Menghubungkan Kamera…'
            }</div>
            <div class="mt-4">${renderDurationSummaryHtml(event.recipe)}</div>
            <p class="text-xs text-white/55 mt-4 leading-relaxed">
              Cue remote rig muncul pada angka <strong class="text-cyan-300">${event.cueAtSeconds}</strong>. Setelah selesai merekam, sistem otomatis merender dan mengunggah untuk membuat QR client.
            </p>
          </div>
        </div>
      `;
    };

    const cleanup = () => {
      disposed = true;
      clearInterval(countdownTimer);
      clearInterval(recTimer);
      if (recorder && recorder.state !== 'inactive') {
        try { recorder.stop(); } catch (_) {}
      }
      stopStream();
      this.app.queue.setCapturing(false);
    };

    render();
    initCamera();
    this.pushPage({ el, cleanup, renderStage });
  }

  // -------------------- ReviewPage (Pipeline + Auto-QR on Complete + Offline Fallback) --------------------
  _createReviewPageObject(jobId) {
    const el = document.createElement('div');
    el.className = 'subpage-layer';
    let working = false;
    let loadedUrl = null;
    let isPlaying = false;
    let disposed = false;
    let autoQrShown = false;

    el.innerHTML = `
      <header class="app-bar">
        <div class="app-bar-left">
          <button type="button" class="icon-btn" id="rev-back">${iconHtml('arrowBack')}</button>
          <h1 class="app-bar-sub-title" id="rev-title">Sesi</h1>
        </div>
      </header>
      <div class="scaffold-body" id="rev-scroll">
        <div class="list-pad-page" id="rev-page-content">
          <div class="review-player-box" id="rev-player-box">
            <video id="rev-video" class="review-video hidden" loop playsinline webkit-playsinline preload="auto"></video>
            <div id="rev-play-overlay" class="review-play-btn hidden">${iconHtml('play')}</div>
            <div id="rev-placeholder" class="review-placeholder"></div>
          </div>
          <div id="rev-details"></div>
        </div>
      </div>
    `;

    el.querySelector('#rev-back').onclick = () => this.popPage();

    const videoEl = el.querySelector('#rev-video');
    const playOverlayEl = el.querySelector('#rev-play-overlay');
    const placeholderEl = el.querySelector('#rev-placeholder');

    el.querySelector('#rev-player-box').onclick = () => {
      if (!loadedUrl) return;
      if (videoEl.paused) {
        videoEl.play();
        isPlaying = true;
      } else {
        videoEl.pause();
        isPlaying = false;
      }
      playOverlayEl.classList.toggle('hidden', isPlaying);
    };

    const downloadOrShare = async (job) => {
      try {
        const path = job.outputPath || job.sourcePath;
        const blob = await this.app.store.getFileBlob(path);
        if (!blob) throw new Error('File video tidak ditemukan.');
        const ext = blob.type.includes('mp4') ? 'mp4' : 'webm';
        const fileName = `${job.code}.${ext}`;
        const fileObj = new File([blob], fileName, { type: blob.type || 'video/webm' });

        if (navigator.canShare && navigator.canShare({ files: [fileObj] })) {
          await navigator.share({ files: [fileObj], title: `Video Booth 360 · ${job.code}` });
        } else {
          const dlUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = dlUrl;
          a.download = fileName;
          a.click();
          setTimeout(() => URL.revokeObjectURL(dlUrl), 1500);
          showSnack(`Mengunduh ${fileName}`);
        }
      } catch (err) {
        if (err?.name !== 'AbortError') showError(err);
      }
    };

    const openTrimDialog = async (job, onDone) => {
      working = true;
      render();
      try {
        if (!videoEl.paused) videoEl.pause();
        const sourceBlob = await this.app.store.getFileBlob(job.sourcePath);
        if (!sourceBlob) throw new Error('Klip asli tidak ditemukan.');
        const info = await this.app.media.probe(sourceBlob, job.data.sourceDurationMs || 0);
        const maximum = Math.max(0, Math.min(60000, info.durationMs - job.recipe.sourceMs));
        if (maximum < 50) throw new Error('Klip asli tidak mempunyai durasi cadangan untuk menggeser awal.');

        let trimMs = Math.max(0, Math.min(maximum, job.recipe.trimStartMs));
        const backdrop = document.getElementById('dialog-backdrop');
        const card = document.getElementById('dialog-card');

        const accepted = await new Promise((resolve) => {
          card.innerHTML = `
            <h3 class="dialog-title">Geser Awal Rekaman</h3>
            <div class="dialog-body">
              <p id="trim-desc">Lewati ${secondsLabel(trimMs)} di awal. Versi baru tetap memakai pola dan aset sesi ini.</p>
              <input id="trim-slider" type="range" min="0" max="${maximum}" step="50" value="${trimMs}" class="booth-slider mt-4" />
            </div>
            <div class="dialog-actions">
              <button type="button" id="trim-cancel" class="btn-text">Batal</button>
              <button type="button" id="trim-ok" class="btn-filled" style="min-height:42px;padding:0 18px;">Render Versi Baru</button>
            </div>
          `;
          backdrop.classList.remove('hidden');
          const slider = document.getElementById('trim-slider');
          slider.oninput = () => {
            trimMs = Number(slider.value);
            document.getElementById('trim-desc').textContent =
              `Lewati ${secondsLabel(trimMs)} di awal. Versi baru tetap memakai pola dan aset sesi ini.`;
          };
          document.getElementById('trim-cancel').onclick = () => { backdrop.classList.add('hidden'); resolve(false); };
          document.getElementById('trim-ok').onclick = () => { backdrop.classList.add('hidden'); resolve(true); };
        });

        if (!accepted) return;
        const newId = await this.app.importCapture(
          this.app.store.event(job.eventId),
          sourceBlob,
          {
            recipe: job.recipe.withChanges({ trimStartMs: Math.round(trimMs) }),
            existingSource: job.sourcePath,
            folderId: job.folderId,
            folderUrl: job.folderUrl,
            hintDurationMs: info.durationMs,
          }
        );
        if (!disposed) this.replaceTop(this._createReviewPageObject(newId));
      } catch (err) {
        showError(err);
      } finally {
        working = false;
        if (!disposed) onDone();
      }
    };

    const render = async () => {
      if (disposed) return;
      const job = this.app.store.jobs.find((j) => j.id === jobId);
      if (!job) {
        el.querySelector('#rev-title').textContent = 'Sesi';
        el.querySelector('#rev-page-content').innerHTML =
          '<div class="py-12 text-center text-white/60">Sesi telah dihapus.</div>';
        return;
      }

      el.querySelector('#rev-title').textContent = `Sesi ${job.code}`;
      const outputUrl = job.outputPath ? await this.app.store.getFileUrl(job.outputPath) : null;
      const progress = this.app.queue.progress[job.id];
      const canRetry =
        (job.state === JobState.renderFailed && job.data.incomplete !== true) ||
        job.state === JobState.uploadFailed;
      const canUploadNow = job.state === JobState.ready && job.outputPath != null;

      if (outputUrl) {
        if (loadedUrl !== outputUrl) {
          loadedUrl = outputUrl;
          isPlaying = false;
          videoEl.src = outputUrl;
        }
        videoEl.classList.remove('hidden');
        placeholderEl.classList.add('hidden');
        playOverlayEl.classList.toggle('hidden', isPlaying);
      } else {
        loadedUrl = null;
        videoEl.classList.add('hidden');
        playOverlayEl.classList.add('hidden');
        placeholderEl.classList.remove('hidden');
        placeholderEl.innerHTML = `
          ${
            job.state === JobState.rendering || job.state === JobState.recorded
              ? '<div class="spinner"></div>'
              : `<span class="text-cyan-300">${ICONS.movie}</span>`
          }
          <div class="mt-5 text-sm font-semibold text-white/85">${escapeHtml(job.stateLabel)}</div>
        `;
      }

      el.querySelector('#rev-details').innerHTML = `
        <div class="booth-card p-5 mt-5">
          <div class="flex items-center gap-3">
            <span class="text-cyan-300">${iconHtml(job.state === JobState.complete ? 'cloudDone' : 'timelapse')}</span>
            <span class="font-bold">${escapeHtml(job.stateLabel)}</span>
          </div>
          ${renderPipelineStepsHtml(job)}
          ${
            progress != null
              ? `<div class="linear-progress mt-3.5"><div class="linear-progress-bar" style="width:${Math.round(progress * 100)}%"></div></div>`
              : ''
          }
          ${
            job.error
              ? `<p class="text-amber-300 text-sm leading-relaxed mt-3">${escapeHtml(job.error)}</p>`
              : ''
          }
          ${
            job.data.sourceWarning
              ? `<p class="text-amber-300 text-xs mt-2">${escapeHtml(job.data.sourceWarning)}</p>`
              : ''
          }
          <div class="text-white/55 text-xs mt-3">
            Video hasil ${secondsLabel(job.data.actualDurationMs ?? job.recipe.outputMs)} · ${
              job.data.actualWidth ?? job.recipe.width
            } × ${job.data.actualHeight ?? job.recipe.height}
          </div>
        </div>

        ${
          job.driveUrl
            ? `
              <div class="bento-hero mt-4 text-center">
                <div class="text-[11px] font-bold tracking-[2px] text-cyan-300">QR VIDEO SIAP SCAN!</div>
                <div class="qr-frame mt-3 mx-auto">${QR.toSvg(job.driveUrl, 200)}</div>
                <p class="text-xs text-white/65 mt-3">Tamu tinggal scan untuk preview &amp; download langsung.</p>
                <div class="flex gap-2.5 mt-4">
                  <button type="button" id="rev-inline-copy" class="btn-outlined flex-1">${iconHtml('copy')}<span>Salin Link</span></button>
                  <button type="button" id="rev-qr-video" class="btn-filled flex-1">${iconHtml('qrCode')}<span>Perbesar QR</span></button>
                </div>
              </div>
            `
            : ''
        }

        <div class="mt-4 flex flex-col gap-2.5">
          ${
            !job.driveUrl
              ? `<button type="button" id="rev-qr-video" class="btn-filled btn-full" disabled>${iconHtml('qrCode')}<span>QR Video Menunggu Upload…</span></button>`
              : ''
          }

          ${
            canUploadNow
              ? `<button type="button" id="rev-upload-now" class="btn-tonal btn-full">${iconHtml('cloudUploadOutline')}<span>Unggah ke Server Sekarang</span></button>`
              : ''
          }

          ${
            job.folderUrl
              ? `<button type="button" id="rev-qr-folder" class="btn-outlined btn-full">${iconHtml('folderOpen')}<span>QR Folder Sesi · Ambil Nanti</span></button>`
              : ''
          }

          ${
            canRetry
              ? `<button type="button" id="rev-retry" class="btn-filled btn-full">${iconHtml('refresh')}<span>Coba Upload Ulang</span></button>`
              : ''
          }

          ${
            job.outputPath || job.data.incomplete === true
              ? `<button type="button" id="rev-share" class="btn-outlined btn-full">${iconHtml('download')}<span>${
                  job.outputPath == null ? 'Unduh Rekaman Asli' : 'Unduh Langsung / Bagikan'
                }</span></button>`
              : ''
          }

          <button type="button" id="rev-trim-btn" class="btn-text btn-full mt-1" ${
            working || job.data.incomplete === true ? 'disabled' : ''
          }>
            ${iconHtml('contentCut')}<span>Buat Versi dengan Titik Awal Berbeda</span>
          </button>
        </div>
      `;

      // Automatically surface large QR sheet once when upload completes while viewing ReviewPage
      if (job.state === JobState.complete && job.driveUrl && !autoQrShown && window.innerWidth < 1024) {
        autoQrShown = true;
        showQrSheet({
          url: job.driveUrl,
          title: 'Video Kamu Siap!',
          subtitle: `Scan QR untuk preview dan unduh video sesi ${job.code}.`,
        });
      }

      const inlineCopy = el.querySelector('#rev-inline-copy');
      if (inlineCopy && job.driveUrl) {
        inlineCopy.onclick = async () => {
          await navigator.clipboard.writeText(job.driveUrl).catch(() => {});
          showSnack('Link video disalin.');
        };
      }

      const qrVideoBtn = el.querySelector('#rev-qr-video');
      if (qrVideoBtn && job.driveUrl) {
        qrVideoBtn.onclick = () =>
          showQrSheet({
            url: job.driveUrl,
            title: 'Video Kamu Siap!',
            subtitle: `Scan untuk membuka dan mengunduh video sesi ${job.code}.`,
          });
      }

      const uploadNowBtn = el.querySelector('#rev-upload-now');
      if (uploadNowBtn) {
        uploadNowBtn.onclick = async () => {
          try { await this.app.queue.uploadNow(job.id); } catch (err) { showError(err); }
        };
      }

      const qrFolderBtn = el.querySelector('#rev-qr-folder');
      if (qrFolderBtn) {
        qrFolderBtn.onclick = () =>
          showQrSheet({
            url: job.folderUrl,
            title: 'Simpan Link Sesi Kamu',
            subtitle:
              job.state === JobState.complete
                ? `Video sesi ${job.code} sudah tersedia di link ini.`
                : `Video sesi ${job.code} sedang diproses. Simpan link ini, lalu refresh setelah upload selesai.`,
          });
      }

      const retryBtn = el.querySelector('#rev-retry');
      if (retryBtn) {
        retryBtn.onclick = async () => {
          try { await this.app.queue.retry(job.id); } catch (err) { showError(err); }
        };
      }

      const shareBtn = el.querySelector('#rev-share');
      if (shareBtn) shareBtn.onclick = () => downloadOrShare(job);

      el.querySelector('#rev-trim-btn').onclick = () => openTrimDialog(job, () => render());
    };

    const renderStage = async (stageEl) => {
      const job = this.app.store.jobs.find((j) => j.id === jobId);
      if (!job) return;
      const progress = this.app.queue.progress[job.id];
      stageEl.innerHTML = `
        <div class="flex-1 flex flex-col items-center justify-center text-center max-w-md mx-auto">
          <div class="text-xs font-bold tracking-[2.5px] text-cyan-300 mb-2">CLIENT QR &amp; DOWNLOAD STAGE</div>
          <h2 class="headline-small mb-4">Sesi ${escapeHtml(job.code)}</h2>
          <div class="w-full mb-5">${renderPipelineStepsHtml(job)}</div>
          ${
            progress != null
              ? `<div class="linear-progress mb-5"><div class="linear-progress-bar" style="width:${Math.round(progress * 100)}%"></div></div>`
              : ''
          }
          ${
            job.driveUrl
              ? `
                <div class="bento-hero w-full flex flex-col items-center">
                  <div class="qr-frame">${QR.toSvg(job.driveUrl, 250)}</div>
                  <p class="text-sm text-white/80 mt-4">Scan QR untuk preview &amp; unduh video</p>
                  <p class="text-xs text-cyan-300/80 mt-1 break-all">${escapeHtml(job.driveUrl)}</p>
                  <div class="flex gap-3 w-full mt-5">
                    <button type="button" id="st-copy-qr" class="btn-outlined flex-1">${iconHtml('copy')}<span>Salin Link</span></button>
                    <button type="button" id="st-dl-btn" class="btn-filled flex-1">${iconHtml('download')}<span>Unduh MP4</span></button>
                  </div>
                </div>
              `
              : `
                <div class="glass-card p-6 w-full">
                  <div class="text-lg font-bold">${escapeHtml(job.stateLabel)}</div>
                  <p class="text-sm text-white/60 mt-2">${
                    job.error ? escapeHtml(job.error) : 'QR link video akan tampil otomatis di sini begitu upload selesai.'
                  }</p>
                  ${
                    job.outputPath
                      ? `<button type="button" id="st-dl-btn" class="btn-outlined btn-full mt-4">${iconHtml('download')}<span>Unduh Langsung</span></button>`
                      : ''
                  }
                </div>
              `
          }
        </div>
      `;
      const stCopy = stageEl.querySelector('#st-copy-qr');
      if (stCopy && job.driveUrl) {
        stCopy.onclick = async () => {
          await navigator.clipboard.writeText(job.driveUrl).catch(() => {});
          showSnack('Link video disalin.');
        };
      }
      const stDl = stageEl.querySelector('#st-dl-btn');
      if (stDl) stDl.onclick = () => downloadOrShare(job);
    };

    render();
    return { el, refresh: render, renderStage, cleanup: () => { disposed = true; } };
  }

  openReviewPage(jobId) {
    this.pushPage(this._createReviewPageObject(jobId));
  }
}

// ============================================================================
// 11. Bootstrap (1:1 lib/main.dart BoothBootstrap)
// ============================================================================
async function bootstrap() {
  const minDelay = new Promise((r) => setTimeout(r, 900));
  const loadingScreen = document.getElementById('loading-screen');
  const errorScreen = document.getElementById('startup-error-screen');
  const boothApp = document.getElementById('booth-app');

  try {
    const store = await BoothStore.open();
    const media = new MediaEngine();
    const storage = new ServerStorageService(store);
    const queue = new JobQueue(store, media, storage);
    const app = new AppServices(store, media, storage, queue);

    await minDelay;
    loadingScreen.classList.add('hidden');
    boothApp.classList.remove('hidden');

    new BoothUI(app);
    queue.start();
  } catch (err) {
    await minDelay;
    loadingScreen.classList.add('hidden');
    errorScreen.classList.remove('hidden');
    document.getElementById('startup-error-text').textContent =
      `Penyimpanan aplikasi belum dapat dibuka.\n\n${formatError(err)}`;
  }
}

window.addEventListener('DOMContentLoaded', bootstrap);
