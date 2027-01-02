// THE ONE PLACE to change Dingaloo downloads. Every page, portal and QR code reads this file.
// Printed QR codes open dingaloo.com/get, so they never need to change.
//   status: 'live'  = everyone sees the download button
//           'early' = only people with an invite code see it
//           'parents' = ready for parents, coming soon for kids
//           'beta'  = everyone sees the early download (earlyUrl), before the store version is approved
//           'soon'  = shows "coming soon" and the email sign-up
window.DINGALOO_LINKS = {
  ios:     { name: 'iPhone or iPad', icon: '🍎', status: 'soon',  url: 'https://apps.apple.com/app/id6850455350', button: 'Download on the App Store',
             earlyUrl: 'https://testflight.apple.com/join/kVUYxjFR', earlyButton: 'Get the early version (TestFlight)' },
  android: { name: 'Android',        icon: '🤖', status: 'beta', url: 'https://play.google.com/store/apps/details?id=com.adamswireless.dingaloo', button: 'Get it on Google Play',
             earlyUrl: 'https://dingaloo.com/k.apk', earlyButton: 'Download the early version' },
  windows: { name: 'Windows',        icon: '🪟', status: 'parents',  url: 'https://dingaloo.com/computer', button: 'Get the parent app' },
  mac:     { name: 'Mac',            icon: '💻', status: 'parents',  url: 'https://dingaloo.com/computer', button: 'Get the parent app' }
};
window.DINGALOO = {
  // Which device is this? 'ios' | 'android' | 'mac' | 'windows' | ''
  device() {
    const u = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/.test(u)) return 'android';
    if (/Macintosh/.test(u)) return 'mac';
    if (/Windows/.test(u)) return 'windows';
    return '';
  },
  platform(p) { return Object.prototype.hasOwnProperty.call(window.DINGALOO_LINKS, p) ? p : ''; },
  cleanCode(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12); },
  getUrl(p) { return 'https://dingaloo.com/get' + (this.platform(p) ? '?p=' + p : ''); },
  joinUrl(code, p) { return 'https://dingaloo.com/join?code=' + encodeURIComponent(this.cleanCode(code)) + (this.platform(p) ? '&p=' + p : ''); },
  // QR code as an SVG image, drawn on this page. Nothing is sent to another company.
  qr(text, label) {
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    const n = q.getModuleCount(), m = 4; let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + m} ${r + m}h1v1h-1z`;
    const safe = String(label || 'QR code').replace(/[&<>"]/g, '');
    return `<svg role="img" aria-label="${safe}" viewBox="0 0 ${n + 2 * m} ${n + 2 * m}" shape-rendering="crispEdges" style="width:100%;max-width:200px;background:#fff;border:1px solid #d6e3f5;border-radius:12px;display:block"><path fill="#fff" d="M0 0h${n + 2 * m}v${n + 2 * m}H0z"/><path fill="#111" d="${d}"/></svg>`;
  }
};
