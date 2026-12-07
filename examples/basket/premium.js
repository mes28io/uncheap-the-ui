// UNCHEAP version of "Basket" — built with the uncheap-the-ui skill.
// Overrides window.BASKET.uncheap (load after screens.js).
(function () {
  const B = window.BASKET;
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bag: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/>',
    pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    chev: '<path d="m9 6 6 6-6 6"/>', chevd: '<path d="m6 9 6 6 6-6"/>', back: '<path d="m15 6-6 6 6 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6z"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  };
  const I = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24">${P[n]}</svg>`;

  // ---------------- illustrated produce (100×100) ----------------
  const F = {
    tomato: `<defs><radialGradient id="g-tom" cx=".34" cy=".32" r=".8"><stop offset="0" stop-color="#FF8466"/><stop offset=".6" stop-color="#F2482B"/><stop offset="1" stop-color="#C92A16"/></radialGradient></defs>
      <path d="M50 27c21 0 35 13 35 31S71 89 50 89 15 76 15 58s14-31 35-31z" fill="url(#g-tom)"/>
      <path d="M50 22v10M50 32c-4-6-12-7-17-4 6 1 10 4 12 8-6-1-12 1-14 5 6-2 12-1 16 1 0 0 1-1 3-1s3 1 3 1c4-2 10-3 16-1-2-4-8-6-14-5 2-4 6-7 12-8-5-3-13-2-17 4z" fill="#3F8F3B" stroke="#3F8F3B" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="34" cy="48" rx="8" ry="4.5" fill="#fff" opacity=".38" transform="rotate(-32 34 48)"/>`,
    lemon: `<defs><radialGradient id="g-lem" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FFF18A"/><stop offset=".65" stop-color="#FFD21F"/><stop offset="1" stop-color="#E9A800"/></radialGradient></defs>
      <path d="M10 56c3-3 5-4 7-4 4-14 17-23 33-23s29 9 33 23c2 0 4 1 7 4-3 3-5 4-7 4-4 14-17 23-33 23S21 74 17 60c-2 0-4-1-7-4z" fill="url(#g-lem)"/>
      <ellipse cx="38" cy="45" rx="10" ry="4" fill="#fff" opacity=".45" transform="rotate(-18 38 45)"/>`,
    avocado: `<defs><radialGradient id="g-pit" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#B07240"/><stop offset="1" stop-color="#6B3F1C"/></radialGradient></defs>
      <path d="M50 11c15 0 23 19 27 36 5 22-7 41-27 41S18 69 23 47c4-17 12-36 27-36z" fill="#36622A"/>
      <path d="M50 17c11 0 18 16 21 31 4 18-5 34-21 34S25 66 29 48c3-15 10-31 21-31z" fill="#D7E88E"/>
      <path d="M50 30c7 0 12 9 14 19 2 12-3 22-14 22s-16-10-14-22c2-10 7-19 14-19z" fill="#EEF5B6" opacity=".7"/>
      <circle cx="50" cy="60" r="13.5" fill="url(#g-pit)"/><ellipse cx="45" cy="55" rx="4" ry="2.5" fill="#fff" opacity=".3"/>`,
    strawberry: `<defs><radialGradient id="g-str" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FF7B7B"/><stop offset=".6" stop-color="#EE2E45"/><stop offset="1" stop-color="#B9142E"/></radialGradient></defs>
      <path d="M50 90C28 76 16 58 19 43c2-11 14-15 31-15s29 4 31 15c3 15-9 33-31 47z" fill="url(#g-str)"/>
      ${[[34,44],[50,42],[66,44],[28,56],[42,55],[58,55],[72,56],[36,67],[50,66],[64,67],[44,78],[56,78]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4" fill="#FFE28A"/>`).join('')}
      <path d="M50 30c-6-8-16-8-22-3 7 0 11 2 13 5-7 0-12 3-13 8 8-4 15-4 22-2 7-2 14-2 22 2-1-5-6-8-13-8 2-3 6-5 13-5-6-5-16-5-22 3z" fill="#3F8F3B"/>`,
    orange: `<defs><radialGradient id="g-or" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FFC069"/><stop offset=".6" stop-color="#FF9419"/><stop offset="1" stop-color="#E06E00"/></radialGradient></defs>
      <circle cx="50" cy="56" r="33" fill="url(#g-or)"/>
      <path d="M50 24c2-7 9-11 18-10-2 8-9 12-18 10z" fill="#4E9A43"/><circle cx="50" cy="24" r="2.5" fill="#7A5A2A"/>
      <ellipse cx="37" cy="43" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-35 37 43)"/>`,
    bread: `<defs><linearGradient id="g-br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4C985"/><stop offset="1" stop-color="#C47F38"/></linearGradient></defs>
      <path d="M12 62c0-20 17-32 38-32s38 12 38 32v12a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7z" fill="url(#g-br)"/>
      <path d="M30 44c4 4 6 9 6 15M48 40c4 5 6 11 6 18M66 44c4 4 6 9 6 15" fill="none" stroke="#FBE3B8" stroke-width="4" stroke-linecap="round"/>`,
    milk: `<path d="M38 12h24v9l8 12v48a7 7 0 0 1-7 7H37a7 7 0 0 1-7-7V33l8-12z" fill="#fff" stroke="#E6DFD6" stroke-width="2"/>
      <rect x="37" y="8" width="26" height="8" rx="3" fill="#5B7CFA"/><rect x="31" y="48" width="38" height="24" fill="#5B7CFA"/>
      <path d="M40 60c3-4 7-4 10 0s7 4 10 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    eggs: `<ellipse cx="38" cy="58" rx="20" ry="25" fill="#FFF6E6" stroke="#EADCC4" stroke-width="2"/><ellipse cx="64" cy="62" rx="19" ry="23" fill="#F3D6B4" stroke="#E2BE96" stroke-width="2"/>
      <ellipse cx="31" cy="46" rx="5" ry="8" fill="#fff" opacity=".8"/><ellipse cx="58" cy="51" rx="4.5" ry="7" fill="#fff" opacity=".45"/>`,
    broccoli: `<path d="M44 58h12l3 30H41z" fill="#9CC46A"/>
      ${[[34,46,15],[52,38,17],[68,48,14],[44,56,12],[60,58,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3E8E41"/>`).join('')}
      ${[[30,42,5],[50,32,6],[66,44,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#6DB35B" opacity=".8"/>`).join('')}`,
  };
  let uid = 0;
  const uf = (n) => { const u = ++uid; return F[n].replace(/\bg-(tom|lem|pit|str|or|br)\b/g, `g${u}-$1`); };
  const food = (n, extra = '') => `<svg class="food" viewBox="0 0 100 100" ${extra}><ellipse cx="50" cy="93" rx="27" ry="4" fill="#3b2a1a" opacity=".08"/>${uf(n)}</svg>`;
  const TINT = { tomato: '#FFE9E2', lemon: '#FFF6D6', avocado: '#EEF4DF', strawberry: '#FFE6E8', orange: '#FFEFDD', bread: '#F8ECDC', milk: '#E9EEFF', eggs: '#F6EEE3', broccoli: '#E6F1E2' };
  const tile = (n, w, h, r = 20, add = false) => `<div class="tile" style="width:${w}px;height:${h}px;border-radius:${r}px;background:${TINT[n]}">${food(n)}${add ? `<div class="add">${I('plus')}</div>` : ''}</div>`;
  const product = (n, name, unit, price, w = 167, h = 128) => `<div style="width:${w}px;flex:none">${tile(n, w, h, 20, true)}
    <div class="pname">${name}</div><div class="punit">${unit}</div><div class="pprice">${price}</div></div>`;

  const sb = (dark) => B.statusBar ? B.statusBar(dark) : '';
  const statusBar = (dark = false) => {
    const c = dark ? '#fff' : '#1C1917';
    return `<div class="sb" style="color:${c}"><span>9:41</span><span class="ic">
      <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="${c}"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="${c}"/><rect x="10" y="3" width="3" height="9" rx="1" fill="${c}"/><rect x="15" y="0" width="3" height="12" rx="1" fill="${c}"/></svg>
      <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0z" fill="${c}"/><path d="M3.6 7a6.2 6.2 0 0 1 8.8 0l-1.3 1.3a4.4 4.4 0 0 0-6.2 0z" fill="${c}"/><path d="M1.4 4.8a9.4 9.4 0 0 1 13.2 0l-1.3 1.3a7.6 7.6 0 0 0-10.6 0z" fill="${c}"/></svg>
      <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="${c}" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="${c}"/><rect x="24.5" y="4.5" width="1.6" height="4" rx=".8" fill="${c}" opacity=".5"/></svg>
    </span></div>`;
  };
  const homeInd = (c = '#1C1917') => `<div class="home-ind" style="background:${c}"></div>`;
  const tabs = (on) => `<div class="tabs">${[['home','Home'],['search','Search'],['receipt','Orders'],['user','Account']]
    .map(([i,l],k)=>`<div class="${k===on?'on':''}">${I(i)}${l}</div>`).join('')}</div>`;
  const logo = (s = 34) => `<div style="width:${s}px;height:${s}px;border-radius:${s*0.3}px;background:linear-gradient(160deg,#FF7A3D,#FF4D12);display:grid;place-items:center;box-shadow:0 4px 10px rgba(255,90,31,.3)">
    <svg viewBox="0 0 24 24" style="width:${s*0.56}px;height:${s*0.56}px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"><path d="M5 9h14l-1.3 10.5H6.3z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/></svg></div>`;
  const spin = `<div style="width:13px;height:13px;border-radius:7px;border:2px solid #E6DED5;border-top-color:var(--accent);transform:rotate(var(--spin,0deg))"></div>`;

  // a quiet mini-map for the address card
  const map = `<svg viewBox="0 0 350 78" style="display:block;width:100%;height:78px">
    <rect width="350" height="78" fill="#F1ECE5"/>
    <path d="M-10 52 C80 40 150 70 360 30" stroke="#fff" stroke-width="10" fill="none"/>
    <path d="M90 -10 L120 90 M230 -10 L210 90 M-10 18 L360 8" stroke="#fff" stroke-width="6" fill="none"/>
    <rect x="252" y="40" width="60" height="30" rx="6" fill="#E6EED9"/><rect x="20" y="-6" width="50" height="22" rx="6" fill="#E6EED9"/>
    <circle cx="175" cy="38" r="17" fill="#FF5A1F" opacity=".14"/><circle cx="175" cy="38" r="8" fill="#FF5A1F" stroke="#fff" stroke-width="3"/></svg>`;

  const scr = (body, cls = '') => `<div class="scr v-pro ${cls}">${body}</div>`;

  B.uncheap = [
    // 1 — Sign up
    scr(`${statusBar()}
      <div style="position:relative;height:244px;margin-top:-4px">
        ${[['strawberry',26,20,-8,92],['lemon',134,4,5,104],['avocado',258,26,9,96],['bread',62,124,4,98],['tomato',178,118,-6,106],['milk',296,136,-4,78]]
          .map(([n,x,y,r,s])=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg);box-shadow:0 10px 24px rgba(60,40,20,.08);border-radius:26px">${tile(n,s,s,26)}</div>`).join('')}
        <div style="position:absolute;left:0;right:0;bottom:-2px;height:70px;background:linear-gradient(rgba(251,248,244,0),#FBF8F4)"></div>
      </div>
      <div class="pad">
        <div style="display:flex;align-items:center;gap:10px">${logo(32)}<span style="font-weight:750;font-size:19px;letter-spacing:-.5px">Basket</span></div>
        <h1 style="margin-top:16px">Fresh groceries at your door in 30 minutes.</h1>
        <div class="field-l" style="margin-top:22px">Enter your email to get started</div>
        <div class="field ph">${I('mail')}name@example.com</div>
        <div class="help">We'll send a 6-digit code — no password to remember.</div>
        <div class="btn" style="margin-top:18px">Continue with email</div>
        <div class="btn out" style="margin-top:10px"><span style="font-size:19px;margin-top:-3px"></span>Continue with Apple</div>
        <div class="small" style="margin-top:16px;text-align:center;padding:0 6px">By continuing, you agree to our <u>User Agreement</u> and acknowledge that you understand the <u>Privacy Policy</u>.</div>
      </div>${homeInd()}`),

    // 2 — Home (content loaded progressively: skeletons + status for what's still loading)
    scr(`${statusBar()}
      <div class="pad">
        <div style="display:flex;align-items:center;justify-content:space-between;height:46px">
          <div><div class="small" style="font-size:12px">Deliver to</div><div style="display:flex;align-items:center;gap:4px;font-weight:650;font-size:16px">24 Linden St ${I('chevd','xs')}</div></div>
          <div style="width:38px;height:38px;border-radius:19px;background:linear-gradient(160deg,#FFB48A,#FF6A2C);color:#fff;font-weight:650;font-size:14px;display:grid;place-items:center">AM</div>
        </div>
        <div class="field ph" style="height:46px;margin-top:12px;border-radius:14px;font-size:15px">${I('search','s')}Search 12,000 groceries</div>
        <div style="margin-top:14px;height:130px;border-radius:22px;background:linear-gradient(120deg,#FFE3D3,#FFF1E6);position:relative;overflow:hidden;padding:18px">
          <div style="font-size:12px;font-weight:650;color:#C2410C;letter-spacing:.2px">NEW HERE</div>
          <div style="font-size:21px;font-weight:700;letter-spacing:-.6px;line-height:1.15;margin-top:4px;max-width:180px">Free delivery on your first 3 orders</div>
          <div style="margin-top:10px;display:inline-flex;height:30px;padding:0 12px;border-radius:15px;background:#1C1917;color:#fff;font-size:13px;font-weight:600;align-items:center">Claim offer</div>
          <svg class="food" viewBox="0 0 100 100" style="position:absolute;right:58px;top:24px;width:92px;height:92px;transform:rotate(-8deg)">${uf('orange')}</svg>
          <svg class="food" viewBox="0 0 100 100" style="position:absolute;right:-4px;top:44px;width:86px;height:86px;transform:rotate(10deg)">${uf('strawberry')}</svg>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:18px">
          ${[['strawberry','Fruit'],['broccoli','Veggies'],['bread','Bakery'],['milk','Dairy'],['eggs','Eggs']].map(([n,l])=>`<div style="text-align:center;font-size:12.5px;font-weight:550;color:var(--ink2)">${tile(n,60,60,30)}<div style="margin-top:6px">${l}</div></div>`).join('')}
        </div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-top:22px"><h3>Picked for you</h3><span class="alink">See all</span></div>
        <div style="display:flex;align-items:center;gap:7px;font-size:13px;color:var(--ink2);margin-top:4px">${spin}Finding fresh picks near you…</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px 16px;margin-top:12px">
          ${[0,1,2,3].map(()=>`<div><div class="sk" style="height:128px;border-radius:20px"></div><div class="sk" style="height:12px;width:78%;margin-top:11px"></div><div class="sk" style="height:12px;width:42%;margin-top:7px"></div></div>`).join('')}
        </div>
      </div>${tabs(0)}${homeInd()}`),

    // 3 — Orders: empty state that guides
    scr(`${statusBar()}
      <div class="pad"><div class="lt">Orders</div>
        <div style="text-align:center;margin-top:26px">
          <div style="position:relative;width:132px;height:112px;margin:0 auto">
            <div style="position:absolute;inset:8px 6px 0;border-radius:30px;background:#F3EDE6"></div>
            <svg viewBox="0 0 100 100" style="position:absolute;left:8px;top:-6px;width:58px;height:58px;transform:rotate(-14deg)">${uf('bread')}</svg>
            <svg viewBox="0 0 100 100" style="position:absolute;left:58px;top:-10px;width:56px;height:56px;transform:rotate(12deg)">${uf('broccoli')}</svg>
            <svg viewBox="0 0 120 100" style="position:absolute;left:16px;top:30px;width:100px;height:84px"><path d="M14 18h92l-8 74a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="#E3C397"/><path d="M14 18h92l-2 14H16z" fill="#D1AC78"/><path d="M44 46c0 9 7 14 16 14s16-5 16-14" fill="none" stroke="#B88E57" stroke-width="4" stroke-linecap="round"/></svg>
          </div>
          <h2 style="margin-top:18px">No orders yet</h2>
          <div class="muted" style="margin:6px 22px 0">Your first order will show up here — and you can track it from the aisle to your door.</div>
        </div>
        <div class="btn" style="margin-top:20px">Browse groceries</div>
        <div class="link" style="margin-top:14px">How delivery works</div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-top:26px"><h3>Popular near you</h3><span class="alink">See all</span></div>
        <div style="display:flex;gap:12px;margin-top:12px;margin-right:-20px">
          ${product('avocado','Hass avocados','2 ct','$3.49',140,112)}${product('strawberry','Strawberries','1 lb','$4.99',140,112)}${product('lemon','Lemons','4 ct','$2.79',140,112)}
        </div>
      </div>${tabs(2)}${homeInd()}`),

    // 4 — Filters
    scr(`<div style="position:absolute;inset:0;background:var(--bg);z-index:0"></div>
      <div style="position:absolute;inset:0;background:rgba(28,22,16,.5);z-index:1"></div>
      <div style="position:absolute;left:0;right:0;top:0;height:54px;z-index:2">${statusBar(true)}</div>
      <div style="position:absolute;left:0;right:0;bottom:0;top:104px;background:var(--surface);border-radius:30px 30px 0 0;z-index:3;padding:0 20px">
        <div style="width:38px;height:5px;border-radius:3px;background:#E2DBD3;margin:9px auto 12px"></div>
        <div style="display:flex;align-items:center;gap:9px"><h2>Filters</h2><span style="min-width:24px;height:24px;border-radius:12px;background:var(--accent);color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center">3</span>
          <div style="margin-left:auto;width:34px;height:34px;border-radius:17px;background:var(--fill);display:grid;place-items:center;color:var(--ink2)">${I('x','xs')}</div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">${['Under $5','Organic','In stock'].map(c=>`<span class="chip soft">${c}${I('x','xs')}</span>`).join('')}</div>
        <div class="glabel">Sort by</div>
        <div style="display:flex;background:var(--fill);border-radius:13px;padding:3px;height:42px">${['Recommended','Price','Rating'].map((c,k)=>`<div style="flex:1;display:grid;place-items:center;font-size:14px;font-weight:600;border-radius:10px;${k===0?'background:#fff;box-shadow:0 1px 3px rgba(28,25,23,.12)':'color:var(--ink2)'}">${c}</div>`).join('')}</div>
        <div class="glabel">Price</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${['Under $5','$5–10','$10–20','$20+'].map((c,k)=>`<span class="chip ${k===0?'on':''}">${c}</span>`).join('')}</div>
        <div class="glabel">Dietary</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${['Organic','Vegan','Gluten-free','Dairy-free','Keto'].map((c,k)=>`<span class="chip ${k===0?'on':''}">${c}</span>`).join('')}</div>
        <div class="card" style="margin-top:22px;display:flex;align-items:center;padding:14px 16px">
          <div><div style="font-weight:600;font-size:15.5px">In stock only</div><div class="help" style="margin:3px 0 0">Hide items that can't arrive tonight.</div></div><div class="switch"></div></div>
        <div style="position:absolute;left:20px;right:20px;bottom:34px">
          <div class="btn">Show 48 results</div>
          <div class="btn out" style="margin-top:10px">Clear all filters</div></div>
      </div>${homeInd()}`),

    // 5 — Checkout
    scr(`${statusBar()}
      <div class="nav"><div class="ib">${I('back','s')}</div><div class="t">Checkout</div><div></div></div>
      <div class="pad" style="padding-top:6px">
        <div class="card" style="overflow:hidden">
          ${map}
          <div class="row" style="height:60px">${I('pin')}<div style="flex:1"><div style="font-weight:600;font-size:15px">24 Linden Street, Apt 3B</div><div class="small" style="font-size:12.5px">Brooklyn, NY 11211</div></div><span class="alink">Edit</span></div>
          <div class="row">${I('clock')}<div style="flex:1;font-size:15px;font-weight:500">Today, 6:00–6:30 PM</div><span class="alink">Change</span></div>
        </div>
        <div class="field-l" style="margin-top:18px">Note for your driver</div>
        <div class="field" style="font-size:15px">Leave it with the front desk</div>
        <div class="help">Only your driver sees this, at drop-off.</div>
        <div class="card" style="margin-top:14px">
          <div class="row">${I('card')}<div style="flex:1;font-size:15px;font-weight:500">Visa •••• 4242</div><span class="alink">Change</span></div></div>
        <div style="margin-top:14px;padding:0 2px">
          <div class="kv"><span>Subtotal · 12 items</span><span>$58.40</span></div>
          <div class="kv"><span>Delivery</span><span>$3.99</span></div>
          <div class="kv"><span>Service fee</span><span>$1.81</span></div>
          <div class="kv" style="font-size:16px;margin-top:2px"><b>Total</b><b>$64.20</b></div>
        </div>
      </div>
      <div style="position:absolute;left:0;right:0;bottom:0;padding:14px 20px 34px;background:var(--bg);box-shadow:0 -1px 0 var(--line)">
        <div class="small" style="color:var(--ink2);font-size:12.5px;margin-bottom:12px">Refunds go back to your original payment method within 5–7 business days. <b style="color:var(--ink);font-weight:650">Fresh produce is final sale and can't be returned.</b></div>
        <div class="btn">${I('lock','s')}Confirm purchase · $64.20</div>
        <div class="small" style="text-align:center;margin-top:9px">By confirming, you agree to our <u>Terms of Sale</u> and <u>Privacy Policy</u>.</div>
      </div>${homeInd()}`),

    // 6 — Account
    scr(`${statusBar()}
      <div class="pad"><div class="lt">Account</div>
        <div class="card" style="margin-top:14px;padding:16px">
          <div style="display:flex;align-items:center;gap:13px">
            <div style="width:54px;height:54px;border-radius:27px;background:linear-gradient(160deg,#FFB48A,#FF6A2C);color:#fff;font-weight:650;font-size:19px;display:grid;place-items:center">AM</div>
            <div style="flex:1"><div style="font-weight:650;font-size:17px">Alex Morgan</div><div class="small" style="font-size:13px">alex@morgan.co</div></div>
            <div style="height:32px;padding:0 13px;border-radius:16px;background:var(--fill);font-size:13.5px;font-weight:600;display:grid;place-items:center">Edit</div></div>
          <div style="display:flex;margin-top:16px;padding-top:14px;box-shadow:0 -1px 0 var(--line)">
            ${[['24','Orders'],['$86','Saved'],['1,240','Points']].map(([v,l],k)=>`<div style="flex:1;text-align:center;${k?'box-shadow:-1px 0 0 var(--line)':''}"><div style="font-weight:700;font-size:18px;letter-spacing:-.4px">${v}</div><div class="small" style="font-size:12px">${l}</div></div>`).join('')}
          </div></div>
        <div class="glabel">Account</div>
        <div class="card">${[['user','Personal info',''],['pin','Addresses','2'],['card','Payment methods','Visa •• 4242']].map(([i,l,v])=>`<div class="row">${I(i)}${l}<span class="val">${v}</span>${I('chev','chev')}</div>`).join('')}</div>
        <div class="glabel">Preferences</div>
        <div class="card">${[['bell','Notifications','On'],['heart','Saved items','18'],['shield','Privacy','']].map(([i,l,v])=>`<div class="row">${I(i)}${l}<span class="val">${v}</span>${I('chev','chev')}</div>`).join('')}</div>
        <div class="card" style="margin-top:14px"><div class="row" style="color:var(--danger)"><svg class="ico" viewBox="0 0 24 24" style="color:var(--danger)">${P.logout}</svg>Sign out</div></div>
      </div>${tabs(3)}${homeInd()}`),

    // 7 — Personal info: inline error + success toast
    scr(`${statusBar()}
      <div class="nav"><div class="ib">${I('back','s')}</div><div class="t">Personal info</div><div></div></div>
      <div class="pad">
        <div style="text-align:center;margin:10px 0 18px">
          <div style="position:relative;width:84px;height:84px;margin:0 auto">
            <div style="width:84px;height:84px;border-radius:42px;background:linear-gradient(160deg,#FFB48A,#FF6A2C);color:#fff;font-weight:650;font-size:28px;display:grid;place-items:center">AM</div>
            <div style="position:absolute;right:-2px;bottom:-2px;width:30px;height:30px;border-radius:15px;background:#fff;box-shadow:0 0 0 1px var(--line),0 2px 6px rgba(0,0,0,.1);display:grid;place-items:center;color:var(--ink)">${I('camera','xs')}</div></div>
          <div class="alink" style="margin-top:10px">Change photo</div></div>
        <div class="field-l">Name</div><div class="field">Alex Morgan</div>
        <div class="field-l" style="margin-top:16px">Email</div><div class="field">alex@morgan.co</div>
        <div class="help">Receipts and delivery updates go here.</div>
        <div class="field-l" style="margin-top:16px">New password</div>
        <div class="field err">abc12<span style="width:2px;height:20px;background:var(--accent);margin-left:-9px;border-radius:1px"></span></div>
        <div class="help err">${I('info','xs')}Use at least 8 characters — 3 more to go.</div>
        <div class="btn" style="margin-top:24px">Save changes</div>
      </div>
      <div class="toast"><div class="ok">${I('check')}</div><div style="flex:1">Name and email saved</div><span style="color:#FFB48A;font-weight:650">Undo</span></div>
      ${homeInd()}`),
  ];

  B.meta = [
    { name: 'Sign up', rule: 'Legal copy next to every commitment button' },
    { name: 'Home', rule: 'Skeletons + status text, never a dim spinner' },
    { name: 'Orders', rule: 'Empty states always offer a next step' },
    { name: 'Filters', rule: 'Active count + “Clear all filters”' },
    { name: 'Checkout', rule: 'Never re-ask. Never truncate the fine print.' },
    { name: 'Account', rule: 'One icon family. No rainbow blobs.' },
    { name: 'Personal info', rule: 'Specific inline errors. Confirm every save.' },
  ];
  B.food = food; B.F = F; B.tile = tile;
})();
