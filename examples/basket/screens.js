// "Basket" — a grocery delivery app, built twice from the same brief.
// CHEAP   = what an agent produces with no guidance.
// UNCHEAP = the same brief, built with the uncheap-the-ui skill (see premium.js).
(function () {
  // ---------- one outline icon family (24px grid, 1.75 stroke) ----------
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bag: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>',
    pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    back: '<path d="m15 6-6 6 6 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    note: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6z"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19 13 11"/>',
  };
  const I = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24">${P[n]}</svg>`;

  const statusBar = (dark = false) => {
    const c = dark ? '#fff' : 'currentColor';
    return `<div class="sb" style="${dark ? "color:#fff" : ""}"><span>9:41</span><span class="ic">
      <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="${c}"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="${c}"/><rect x="10" y="3" width="3" height="9" rx="1" fill="${c}"/><rect x="15" y="0" width="3" height="12" rx="1" fill="${c}"/></svg>
      <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0z" fill="${c}"/><path d="M3.6 7a6.2 6.2 0 0 1 8.8 0l-1.3 1.3a4.4 4.4 0 0 0-6.2 0z" fill="${c}"/><path d="M1.4 4.8a9.4 9.4 0 0 1 13.2 0l-1.3 1.3a7.6 7.6 0 0 0-10.6 0z" fill="${c}"/></svg>
      <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="${c}" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="${c}"/><rect x="24.5" y="4.5" width="1.6" height="4" rx=".8" fill="${c}" opacity=".5"/></svg>
    </span></div>`;
  };
  const homeInd = '<div class="home-ind"></div>';

  // =====================================================================
  //                                CHEAP
  // =====================================================================
  const cheapTabs = (on) => `<div class="tabs">
    <div class="${on === 0 ? 'on' : ''}"><span style="font-size:22px">🏠</span>Home</div>
    <div class="${on === 1 ? 'on' : ''}"><svg width="24" height="24" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="#3b82f6" stroke-width="3"/><path d="m20 20-4-4" stroke="#3b82f6" stroke-width="3"/></svg>Search</div>
    <div class="${on === 2 ? 'on' : ''}"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z" fill="#f59e0b"/></svg>Orders</div>
    <div class="${on === 3 ? 'on' : ''}"><span style="font-size:22px">👤</span>Profile</div>
  </div>`;

  const cheap = [
    // 1 — Sign up: no legal copy, cute CTA
    `<div class="scr v-cheap">${statusBar()}
      <div class="pad" style="padding-top:40px">
        <div class="grad" style="width:96px;height:96px;border-radius:28px;display:grid;place-items:center;font-size:46px;box-shadow:0 16px 40px rgba(139,92,246,.4)">🛒</div>
        <h1 style="margin-top:34px">Welcome to Basket! 👋</h1>
        <p class="sub">The smartest way to shop groceries ✨</p>
        <div class="inp">Email</div>
        <div class="btn">Let's go 🚀</div>
      </div>${homeInd}</div>`,

    // 2 — Home loading: bare spinner on dim overlay
    `<div class="scr v-cheap">${statusBar()}
      <div class="pad"><h2>Hey there! 🥑</h2>
        <div class="card grad" style="height:150px;color:#fff;padding:20px"><div style="font-weight:800;font-size:22px">Fresh deals 🔥</div><div style="opacity:.85;margin-top:6px">Up to 50% off today!</div></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
          <div class="card" style="height:170px"></div><div class="card" style="height:170px"></div>
          <div class="card" style="height:170px"></div><div class="card" style="height:170px"></div>
        </div></div>
      ${cheapTabs(0)}
      <div style="position:absolute;inset:0;background:rgba(15,10,40,.45);display:grid;place-items:center;z-index:40">
        <div style="width:54px;height:54px;border-radius:50%;border:5px solid rgba(255,255,255,.3);border-top-color:#fff;transform:rotate(var(--spin,0deg))"></div>
      </div>${homeInd}</div>`,

    // 3 — Orders empty: dead-end empty box
    `<div class="scr v-cheap">${statusBar()}
      <div class="pad"><h2>My Orders 📦</h2>
        <div style="text-align:center;margin-top:24px">
          <div class="grad" style="width:110px;height:110px;border-radius:55px;margin:0 auto;display:grid;place-items:center;font-size:50px">📦</div>
          <div style="font-weight:800;font-size:22px;margin-top:20px">Get your first order</div>
          <div class="sub" style="margin-top:6px">Your orders will show up here.</div>
        </div>
        <div style="height:250px;border:2px dashed #d6d2ff;border-radius:20px;margin-top:4px"></div>
      </div>${cheapTabs(2)}${homeInd}</div>`,

    // 4 — Filters: 8 checked, no reset
    `<div class="scr v-cheap" style="background:#2b2650">${statusBar(true)}
      <div style="position:absolute;left:0;right:0;bottom:0;top:96px;background:#fff;border-radius:28px 28px 0 0;padding:22px">
        <h2 style="margin:0 0 12px">Filters 🎯</h2>
        ${['Under $5','Under $10','Free delivery','In stock','4 stars & up','Organic','Vegan','On sale'].map(l =>
          `<div style="display:flex;align-items:center;gap:12px;padding:12.5px 0;border-bottom:1px solid #f0eefc;font-size:16px;font-weight:600">
            <div style="width:24px;height:24px;border-radius:7px;background:#7c3aed;display:grid;place-items:center;color:#fff;font-size:15px">✓</div>${l}</div>`).join('')}
        <div class="btn" style="margin-top:20px">Apply</div>
      </div>${homeInd}</div>`,

    // 5 — Checkout: re-asks known data, no helper, truncated policy, vague CTA
    `<div class="scr v-cheap">${statusBar()}
      <div class="pad"><h2>Checkout 💳</h2>
        <div class="lbl">Delivery address</div><div class="inp">Enter your address</div>
        <div class="lbl">Phone number</div><div class="inp">Enter your phone</div>
        <div class="lbl">Add a note</div><div class="inp" style="height:84px">Write a note...</div>
        <div class="card" style="margin-top:4px">
          <div style="display:flex;justify-content:space-between;font-weight:700"><span>Total</span><span>$64.20</span></div>
        </div>
        <div style="font-size:13px;color:#6b6a8f;margin:16px 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Refund policy: Refunds go back to your original payment method within 5–7 business days. Fresh produce is final sale.</div>
        <div class="btn">Let's go · $64.20 🎉</div>
      </div>${homeInd}</div>`,

    // 6 — Settings: tinted blobs, mixed icon styles
    `<div class="scr v-cheap">${statusBar()}
      <div class="pad"><h2>Settings ⚙️</h2>
        <div class="card grad" style="color:#fff;display:flex;gap:14px;align-items:center;margin-bottom:14px">
          <div style="width:52px;height:52px;border-radius:26px;background:rgba(255,255,255,.3);display:grid;place-items:center;font-size:26px">😎</div>
          <div><div style="font-weight:800;font-size:17px">Alex Morgan</div><div style="opacity:.85;font-size:14px">Premium member ⭐</div></div></div>
        <div class="card" style="padding:6px 16px">
        ${[
          ['🏠','#dbeafe','Home'],
          ['<svg width="20" height="20" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="#16a34a" stroke-width="3"/><path d="m20 20-4-4" stroke="#16a34a" stroke-width="3"/></svg>','#dcfce7','Search'],
          ['<svg width="20" height="20" viewBox="0 0 24 24"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" fill="#111"/></svg>','#fef9c3','Notifications'],
          ['❤️','#fce7f3','Favorites'],
          ['<svg width="20" height="20" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="#9333ea" stroke-width="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#9333ea" stroke-width="1"/></svg>','#f3e8ff','Privacy'],
          ['👤','#ffedd5','Account'],
          ['<svg width="20" height="20" viewBox="0 0 24 24"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10" fill="none" stroke="#ef4444" stroke-width="2.6"/></svg>','#fee2e2','Log out'],
        ].map(([i, bg, l]) => `<div style="display:flex;align-items:center;gap:14px;padding:9px 0;font-weight:600;font-size:16px"><div class="blob" style="background:${bg}">${i}</div>${l}<span style="margin-left:auto;color:#c4c2dd;font-size:20px">›</span></div>`).join('')}
        </div></div>${cheapTabs(3)}${homeInd}</div>`,

    // 7 — Edit profile: generic modal error
    `<div class="scr v-cheap">${statusBar()}
      <div class="pad"><h2>Edit Profile ✏️</h2>
        <div class="lbl">Name</div><div class="inp" style="color:#1e1b4b">Alex Morgan</div>
        <div class="lbl">Email</div><div class="inp" style="color:#1e1b4b">alex@morgan.co</div>
        <div class="lbl">New password</div><div class="inp" style="color:#1e1b4b">•••</div>
        <div class="btn" style="margin-top:10px">Save</div>
      </div>
      <div style="position:absolute;inset:0;background:rgba(15,10,40,.45);display:grid;place-items:center;z-index:40">
        <div style="width:270px;background:#f2f2f7;border-radius:14px;text-align:center;overflow:hidden">
          <div style="padding:20px 16px 16px"><div style="font-weight:700;font-size:17px">Error</div><div style="font-size:13.5px;margin-top:4px">An error occurred.</div></div>
          <div style="display:flex;border-top:1px solid #d1d1d6;color:#007aff;font-size:17px"><div style="flex:1;padding:11px;border-right:1px solid #d1d1d6">Cancel</div><div style="flex:1;padding:11px;font-weight:600">OK</div></div>
        </div></div>${homeInd}</div>`,
  ];

  // The UNCHEAP version lives in premium.js.
  window.BASKET = { cheap, uncheap: [], meta: [], icon: I };
})();
