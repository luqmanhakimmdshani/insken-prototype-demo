// Public demo mode (added by publish/build-pages.mjs).
(() => {
  const BASE = '/insken-prototype-demo/';
  const API = (window.INSKEN_API || '').replace(/\/$/, '');
  const css = document.createElement('style');
  css.textContent = '.demo-bar{position:relative;z-index:100000;background:#b02a2a;color:#fff;text-align:center;padding:8px 12px;font:13px/1.4 Poppins,system-ui,sans-serif}.demo-ai{margin-left:10px;opacity:.85}.demo-ai.on{opacity:1}';
  document.head.append(css);
  document.body.insertAdjacentHTML('afterbegin', '<div class="demo-bar" role="note"><b>PROTOTAIP DEMO</b> — bukan laman rasmi INSKEN. Jangan masukkan maklumat peribadi sebenar. <span class="demo-ai"></span></div>');

  // Site links are root-absolute (/biskaunselor/), including the ones the AI returns; on Pages the site lives under BASE.
  const fix = () => document.querySelectorAll('a[href^="/"]').forEach(a => {
    const h = a.getAttribute('href');
    if (!h.startsWith('//') && !h.startsWith(BASE)) a.setAttribute('href', BASE + h.slice(1));
  });
  fix(); new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });

  // GitHub Pages is static: send /__ai/* to the public backend tunnel. If it is not set or not reachable
  // (ngrok answers with an HTML error page), answer with a clear message instead.
  const offline = () => new Response(JSON.stringify({ error: 'Ciri AI sedang luar talian. Cuba lagi nanti.' }), { status: 503, headers: { 'content-type': 'application/json' } });
  const realFetch = window.fetch.bind(window);
  window.fetch = (url, opts = {}) => {
    const u = String(url), i = u.indexOf('/__ai/');
    if (i < 0) return realFetch(url, opts);
    if (!API) return Promise.resolve(offline());
    const headers = { ...(opts.headers || {}), 'ngrok-skip-browser-warning': '1' }; // skip ngrok's interstitial page
    return realFetch(API + u.slice(i), { ...opts, headers }).then(r => /json/.test(r.headers.get('content-type')) ? r : offline(), offline);
  };
  const status = document.querySelector('.demo-ai');
  fetch('/__ai/status').then(r => r.ok, () => false).then(on => { status.textContent = on ? '● AI dalam talian' : '○ AI luar talian'; status.classList.toggle('on', on); });
})();
