// "Basket" — a grocery delivery app, built twice from the same brief.
// CHEAP   = what an agent produces with no guidance.
// UNCHEAP = the same brief, built with the uncheap-the-ui skill.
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

  // =====================================================================
  //                               UNCHEAP
  // =====================================================================
  const tabs = (on) => `<div class="tabs">
    ${[['home','Home'],['search','Search'],['receipt','Orders'],['user','Account']].map(([i,l],k) =>
      `<div class="${k===on?'on':''}">${I(i)}${l}</div>`).join('')}</div>`;

  const product = (name, price, unit, hue) => `<div>
    <div style="height:118px;border-radius:14px;background:hsl(${hue} 40% 94%);display:grid;place-items:center;color:hsl(${hue} 35% 42%)">${I('leaf')}</div>
    <div style="font-size:14.5px;font-weight:600;margin-top:8px">${name}</div>
    <div style="font-size:13px;color:var(--ink3)">${unit}</div>
    <div style="font-size:14.5px;font-weight:600;margin-top:2px">${price}</div></div>`;

  const uncheap = [
    // 1 — Sign up (rules 1, 3, 7, 9)
    `<div class="scr v-uncheap">${statusBar()}
      <div class="pad" style="padding-top:30px">
        <div style="width:52px;height:52px;border-radius:14px;background:var(--accent);display:grid;place-items:center;color:#fff">${I('bag')}</div>
        <h1 style="margin-top:28px">Enter your email to get started</h1>
        <div class="muted">Groceries at your door in about 30 minutes.</div>
        <div style="margin-top:26px" class="field-l">Email</div>
        <div class="field ph">${I('mail')}name@example.com</div>
        <div class="help">We'll email you a 6-digit code. No password needed.</div>
        <div class="btn" style="margin-top:20px">Continue with email</div>
        <div style="display:flex;align-items:center;gap:12px;margin:18px 0;color:var(--ink3);font-size:13px"><div style="flex:1;height:1px;background:var(--line)"></div>or<div style="flex:1;height:1px;background:var(--line)"></div></div>
        <div class="btn out"><span style="font-size:19px;margin-top:-3px"></span>Continue with Apple</div>
        <div class="small" style="margin-top:18px;text-align:center;padding:0 8px">By continuing, you agree to our <u>User Agreement</u> and acknowledge that you understand the <u>Privacy Policy</u>.</div>
      </div>${homeInd}</div>`,

    // 2 — Home loading (rule 6): skeleton that mirrors the layout + status text
    `<div class="scr v-uncheap">${statusBar()}
      <div class="pad">
        <div style="display:flex;align-items:center;gap:8px;font-size:14px;color:var(--ink2)">${I('pin')}<span>Deliver to <b style="color:var(--ink)">24 Linden St</b></span></div>
        <h1 style="font-size:26px;margin-top:12px">Good evening, Alex</h1>
        <div style="display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--ink2);margin-bottom:16px">
          <div style="width:14px;height:14px;border-radius:7px;border:2px solid #d5d8dc;border-top-color:var(--accent);transform:rotate(var(--spin,0deg))"></div>Finding fresh picks near you…</div>
        <div class="sk" style="height:132px;border-radius:16px"></div>
        <div style="display:flex;gap:8px;margin:16px 0">${[64,80,58,72].map(w=>`<div class="sk" style="width:${w}px;height:32px;border-radius:16px"></div>`).join('')}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
          ${[0,1,2,3].map(()=>`<div><div class="sk" style="height:118px;border-radius:14px"></div><div class="sk" style="height:12px;width:80%;margin-top:10px"></div><div class="sk" style="height:12px;width:45%;margin-top:7px"></div></div>`).join('')}
        </div></div>${tabs(0)}${homeInd}</div>`,

    // 3 — Orders empty (rule 2): purpose, reason, action
    `<div class="scr v-uncheap">${statusBar()}
      <div class="nav"><span class="t" style="font-size:28px;font-weight:700;letter-spacing:-.5px;margin-left:4px">Orders</span></div>
      <div class="pad" style="text-align:center;padding-top:96px">
        <div style="width:88px;height:88px;border-radius:44px;background:var(--fill);margin:0 auto;display:grid;place-items:center;color:var(--ink2)">${I('receipt','big').replace('class="ico big"','class="ico" style="width:36px;height:36px;stroke-width:1.5"')}</div>
        <h2 style="margin-top:22px">No orders yet</h2>
        <div class="muted" style="padding:0 18px">When you place an order, you'll track it here — from packing to your front door.</div>
        <div class="btn" style="margin-top:26px">Browse groceries</div>
        <div class="link" style="margin-top:18px">How delivery works</div>
      </div>${tabs(2)}${homeInd}</div>`,

    // 4 — Filters (rule 11): active count, removable chips, clear all
    `<div class="scr v-uncheap" style="background:#1d1f22">${statusBar(true)}
      <div style="position:absolute;left:0;right:0;bottom:0;top:96px;background:#fff;border-radius:24px 24px 0 0;padding:10px 20px 0">
        <div style="width:36px;height:5px;border-radius:3px;background:#dcdee1;margin:0 auto 14px"></div>
        <div style="display:flex;align-items:center;justify-content:space-between"><h2 style="margin:0">Filters · 3</h2><div class="ib" style="color:var(--ink2)">${I('x')}</div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 4px">
          ${['Under $5','Organic','In stock'].map(c=>`<span class="chip on">${c}${I('x')}</span>`).join('')}</div>
        <div class="glabel">Price</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${['Under $5','$5–$10','$10–$20','$20+'].map((c,k)=>`<span class="chip ${k===0?'on':''}">${c}</span>`).join('')}</div>
        <div class="glabel">Dietary</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${['Organic','Vegan','Gluten-free','Dairy-free'].map((c,k)=>`<span class="chip ${k===0?'on':''}">${c}</span>`).join('')}</div>
        <div class="glabel">Availability</div>
        <div class="group"><div class="row"><div><div style="font-weight:500">In stock only</div><div class="help" style="margin:2px 0 0">Hide items that can't be delivered tonight.</div></div><div class="switch"></div></div></div>
        <div style="position:absolute;left:20px;right:20px;bottom:34px">
          <div class="btn">Show 48 results</div>
          <div class="btn out" style="margin-top:10px">Clear all filters</div></div>
      </div>${homeInd}</div>`,

    // 5 — Checkout (rules 3, 7, 9, 12, 1)
    `<div class="scr v-uncheap">${statusBar()}
      <div class="nav"><div class="ib">${I('back')}</div><span class="t">Checkout</span><div style="width:40px"></div></div>
      <div class="pad">
        <div class="group">
          <div class="row">${I('pin')}<div style="flex:1"><div style="font-weight:600;font-size:15px">24 Linden Street, Apt 3B</div><div class="small">Brooklyn, NY 11211</div></div><span class="link" style="font-size:14px">Edit</span></div>
          <div class="row">${I('clock')}<div style="flex:1;font-size:15px"><b style="font-weight:600">Today, 6:00–6:30 PM</b></div><span class="link" style="font-size:14px">Edit</span></div>
          <div class="row">${I('card')}<div style="flex:1;font-size:15px">Visa •••• 4242</div><span class="link" style="font-size:14px">Edit</span></div>
        </div>
        <div class="field-l" style="margin-top:16px">Note for your driver</div>
        <div class="field" style="font-size:15px">Leave it with the front desk</div>
        <div class="help">Your driver sees this note at drop-off.</div>
        <div style="margin-top:14px">
          <div class="kv"><span>Subtotal · 12 items</span><span>$58.40</span></div>
          <div class="kv"><span>Delivery</span><span>$3.99</span></div>
          <div class="kv"><span>Service fee</span><span>$1.81</span></div>
          <div class="kv" style="font-size:16px;margin-top:4px"><b>Total</b><b>$64.20</b></div>
        </div>
        <div class="small" style="margin:12px 0 14px;color:var(--ink2)">Refunds go back to your original payment method within 5–7 business days. <b style="color:var(--ink)">Fresh produce is final sale and can't be returned.</b></div>
        <div class="btn acc">${I('lock').replace('class="ico "','class="ico" style="width:18px;height:18px"')}Confirm purchase · $64.20</div>
        <div class="small" style="margin-top:10px;text-align:center">By confirming, you agree to our <u>Terms of Sale</u> and <u>Privacy Policy</u>.</div>
      </div>${homeInd}</div>`,

    // 6 — Settings (rule 8): one icon family, one neutral colour
    `<div class="scr v-uncheap" style="background:#f6f7f8">${statusBar()}
      <div class="nav"><span class="t" style="font-size:28px;font-weight:700;letter-spacing:-.5px;margin-left:4px">Account</span></div>
      <div class="pad">
        <div class="group"><div class="row">
          <div style="width:48px;height:48px;border-radius:24px;background:#e9ebee;display:grid;place-items:center;font-weight:600;color:var(--ink2)">AM</div>
          <div style="flex:1"><div style="font-weight:600">Alex Morgan</div><div class="small">alex@morgan.co</div></div>${I('chev','chev')}</div></div>
        <div class="glabel">Account</div>
        <div class="group">
          ${[['user','Personal info'],['pin','Addresses'],['card','Payment methods']].map(([i,l])=>`<div class="row">${I(i)}${l}${I('chev','chev')}</div>`).join('')}</div>
        <div class="glabel">Preferences</div>
        <div class="group">
          ${[['bell','Notifications'],['heart','Saved items'],['shield','Privacy']].map(([i,l])=>`<div class="row">${I(i)}${l}${I('chev','chev')}</div>`).join('')}</div>
        <div class="group" style="margin-top:20px">
          <div class="row">${I('help')}Help center${I('chev','chev')}</div>
          <div class="row" style="color:var(--danger)">${I('logout').replace('class="ico "','class="ico" style="color:var(--danger)"')}Sign out</div></div>
      </div>${tabs(3)}${homeInd}</div>`,

    // 7 — Edit profile (rules 5 + 4): inline fixable error, kept input, saved toast
    `<div class="scr v-uncheap">${statusBar()}
      <div class="nav"><div class="ib">${I('back')}</div><span class="t">Personal info</span><div style="width:40px"></div></div>
      <div class="pad" style="padding-top:12px">
        <div class="field-l">Name</div><div class="field">Alex Morgan</div>
        <div class="field-l" style="margin-top:16px">Email</div><div class="field">alex@morgan.co</div>
        <div class="help">Order receipts are sent here.</div>
        <div class="field-l" style="margin-top:16px">New password</div><div class="field err">abc12<span style="width:1.5px;height:20px;background:var(--danger);margin-left:-8px"></span></div>
        <div class="help err">${I('info')}Use at least 8 characters.</div>
        <div class="btn" style="margin-top:26px">Save changes</div>
      </div>
      <div class="toast"><div class="ok">${I('check')}</div><div style="flex:1">Name and email saved</div><span style="color:#9fe3bf;font-weight:600">Undo</span></div>
      ${homeInd}</div>`,
  ];

  const meta = [
    { name: 'Sign up', rule: 'Legal copy next to every commitment button' },
    { name: 'Home', rule: 'Skeletons + status text, not a dim spinner' },
    { name: 'Orders', rule: 'No dead-end empty states' },
    { name: 'Filters', rule: 'Active count + “Clear all filters”' },
    { name: 'Checkout', rule: 'Never re-ask, never truncate the fine print' },
    { name: 'Account', rule: 'One icon family. No rainbow blobs.' },
    { name: 'Edit profile', rule: 'Specific inline errors + confirm success' },
  ];

  window.BASKET = { cheap, uncheap, meta, icon: I };
})();
