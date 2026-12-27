/* Puts a page full screen on a chosen display, the way OBS's projector menu does.
   A button calls ptScreens.open(): a small window opens on this display with the list, and a press there fills the
   chosen display, so the hall never sees a window being dragged about. Browsers go full screen only from a press inside
   the window itself, which is why the list lives there and not in the desk.
   Chrome and Edge only, after the user allows it once; elsewhere the page keeps its F key. */
(() => {
  const CH = typeof BroadcastChannel === 'function' ? new BroadcastChannel('pt-screens-2') : null;
  const can = 'getScreenDetails' in window, mine = /^ptw-/.test(window.name);
  let det = null, box = null, redraw = null, went = 0;
  const ask = async () => {
    if (!det && can) try { det = await window.getScreenDetails(); det.addEventListener('screenschange', () => redraw?.()); } catch (e) {}
    return det;
  };
  const allowed = async () => { try { return (await navigator.permissions.query({ name: 'window-management' })).state === 'granted'; } catch (e) { return false; } };
  const isFull = () => !!document.fullscreenElement || matchMedia('(display-mode: fullscreen)').matches;
  function css() {
    if (document.getElementById('ptsc-css')) return;
    const s = document.createElement('style'); s.id = 'ptsc-css';
    s.textContent = `.ptsc{position:fixed;inset:auto;margin:0;width:max-content;min-width:220px;max-width:calc(100vw - 16px);padding:6px;border:1px solid #2b4470;border-radius:10px;background:#0d1a30;color:#f1f7ff;font:600 15px/1.35 Prompt,"Leelawadee UI",sans-serif;cursor:default}
.ptsc.mid{inset:0;margin:auto;width:min(360px,calc(100vw - 16px));height:max-content}
.ptsc button,.ptsc-go{font:600 15px/1.35 Prompt,"Leelawadee UI",sans-serif;color:#f1f7ff;cursor:pointer;white-space:nowrap}
.ptsc button{display:flex;align-items:center;justify-content:space-between;gap:20px;width:100%;min-height:44px;padding:6px 12px;border:0;border-radius:6px;background:none;text-align:left}
.ptsc button:hover,.ptsc button:focus-visible{background:#1c3557}
.ptsc button:active{background:#25477a}
.ptsc button:focus-visible,.ptsc-go:focus-visible{outline:2px solid #6099ff;outline-offset:-2px}
.ptsc small{color:#a9bde3;font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}
.ptsc p{margin:0;padding:8px 12px;color:#a9bde3;font-size:14px;font-weight:600}
.ptsc hr{height:1px;margin:6px 0;border:0;background:#2b4470}
.ptsc-go{position:fixed;left:12px;top:12px;z-index:9;min-height:44px;padding:6px 16px;border:1px solid #2b4470;border-radius:8px;background:#0d1a30}
.ptsc-go:hover{background:#1c3557}
.ptsc-go[hidden]{display:none}`;
    document.head.append(s);
  }
  async function fill(el, s) {
    went = Date.now();
    try { await el.requestFullscreen(s && s !== det.currentScreen ? { screen: s } : undefined); } catch (e) { return false; }
    // a browser that ignored the choice: the window moves there itself and shows the list again, one more press fills it
    if (s && mine) setTimeout(async () => {
      if (!document.fullscreenElement || det.currentScreen === s || screen.availLeft === s.availLeft && screen.availTop === s.availTop) return;
      try { await document.exitFullscreen(); moveTo(s.availLeft, s.availTop); setTimeout(() => redraw?.(), 500); } catch (e) {}
    }, 800);
    return true;
  }
  // the second press of a double click must not switch full screen off again
  addEventListener('dblclick', e => { if (Date.now() - went < 1000) e.stopImmediatePropagation(); }, true);
  // the list: under a button, or in the middle when there is none. extra = rows under the line: [text, action]
  async function menu(at, el, extra = []) {
    css(); box?.remove();
    const b = box = document.createElement('div'); b.className = 'ptsc' + (at ? '' : ' mid'); b.popover = at ? 'auto' : 'manual';
    b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'เลือกจอ'); document.body.append(b);
    b.addEventListener('keydown', e => { if (e.key !== 'Escape') e.stopPropagation(); });
    const row = (txt, sub, go) => { const x = document.createElement('button'); x.type = 'button'; x.append(txt); if (sub) { const m = document.createElement('small'); m.textContent = sub; x.append(m); } x.onclick = go; return x; };
    const note = t => { const p = document.createElement('p'); p.textContent = t; return p; };
    redraw = () => {
      if (box !== b) return;
      const l = det ? [...det.screens] : [], me = det?.currentScreen, out = [];
      l.forEach((s, i) => out.push(row(`จอ ${i + 1}${s === me ? ' (จอนี้)' : s.label ? ' · ' + s.label : ''}`, `${Math.round(s.width * s.devicePixelRatio)} × ${Math.round(s.height * s.devicePixelRatio)}`, () => { if (at) b.hidePopover(); fill(el, s); })));
      if (!can) out.push(row('เต็มจอนี้', '', () => { if (at) b.hidePopover(); fill(el); }), note('เลือกจอได้ใน Chrome หรือ Edge'));
      else if (!det) out.push(row('เลือกจอ', '', async () => { if (!await ask()) b.append(note('เปิดสิทธิ์ก่อน: กดไอคอนหน้าลิงก์ แล้วอนุญาต การจัดการหน้าต่าง')); else redraw(); }), row('เต็มจอนี้', '', () => fill(el)));
      else if (l.length < 2) out.push(note('เจอจอเดียว: เสียบสาย แล้วกด Win + P เลือก Extend'));
      if (extra.length) out.push(document.createElement('hr'), ...extra.map(([t, go]) => row(t, '', go)));
      b.replaceChildren(...out);
      if (at) { const z = b.getBoundingClientRect(); b.style.left = Math.max(8, Math.min(at.right - z.width, innerWidth - z.width - 8)) + 'px'; b.style.top = (at.bottom + 6 + z.height < innerHeight ? at.bottom + 6 : Math.max(8, at.top - z.height - 6)) + 'px'; }
      const other = l.findIndex(s => s !== me); b.querySelectorAll('button')[Math.max(0, other)]?.focus();
    };
    b.showPopover(); redraw();
  }
  window.ptScreens = {
    // from a click: the small window with the list
    open: url => !!window.open(url, 'ptw-' + Date.now().toString(36), 'popup,width=640,height=460'),
    // one part of this page fills a display. With a single display it simply goes full screen
    async show(btn, el) {
      const at = btn.getBoundingClientRect();
      if (!can || !screen.isExtended) return fill(el);
      if (det || await allowed()) await ask();
      menu(at, el); return true;
    },
    // called by a page made for a big screen. "one" = never two of it on this computer, wherever they are (the countdown has sound)
    page(kind, one) {
      if (window.obsstudio) return;
      css();
      const el = document.documentElement, go = document.createElement('button'); let t = 0;
      go.type = 'button'; go.className = 'ptsc-go'; go.textContent = 'เลือกจอ'; go.hidden = true; document.body.append(go);
      const list = async () => { go.hidden = true; if (det || await allowed()) await ask(); if (isFull()) return; menu(null, el, [['หน้าต่างธรรมดา', () => { shut(); if (mine) try { resizeTo(1280, 760); } catch (e) {} }]]); };
      const shut = () => { box?.remove(); box = null; };
      go.onclick = list;
      const peek = () => { if (isFull() || box) return; go.hidden = false; clearTimeout(t); t = setTimeout(() => { go.hidden = true; }, 4000); };
      addEventListener('pointermove', peek);
      document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement) return mine ? list() : peek();
        shut(); go.hidden = true;
        // an older copy of this same page on that display closes once this one is up; other pages stay open underneath
        setTimeout(() => CH?.postMessage({ from: window.name || '-', kind, at: [screen.availLeft, screen.availTop] }), 600);
      });
      if (CH) CH.onmessage = ({ data: d }) => { if (mine && d?.at && d.from !== window.name && document.fullscreenElement && d.kind === kind && (one || d.at[0] === screen.availLeft && d.at[1] === screen.availTop)) window.close(); };
      if (isFull()) return;
      mine ? list() : peek();
    }
  };
})();
