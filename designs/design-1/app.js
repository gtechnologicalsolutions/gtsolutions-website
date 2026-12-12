(function () {
  const S = window.SITE;
  const { company, products } = S;
  const app = document.getElementById('app');
  const nav = document.getElementById('nav');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // On the live site each product also has its own page at products/<id>/ (built by use-design.js).
  // GT_STATIC is set there; GT_PAGE names the product of a product page.
  const STATIC = !!window.GT_STATIC;
  const pLink = (id) => (STATIC ? `products/${id}/` : `#/products/${id}`);
  const curHash = () => location.hash || (window.GT_PAGE ? `#/products/${window.GT_PAGE}` : '');
  const wa = (msg) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`;
  const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';

  // Line icons for the services, in the same order as services in site-data.js
  // About: the old way of working, and the product that replaces it
  const ABOUT_BA = [
    ['Poojai funds in notebooks', 'poojai-tracker-pro'],
    ['Collections on paper registers', 'vasool-pro'],
    ['Accounts in scattered files', 'finance-pro'],
    ['Renewals tracked by memory', 'insurance-agent-pro'],
  ];
  // Founder cards: band and avatar colours, in order
  const FOUNDER_COLORS = [['#4f46e5', '#7c3aed'], ['#0891b2', '#4f46e5'], ['#7c3aed', '#c026d3']];
  const ABOUT_VALUES = [
    ['Simple first', 'Screens anyone can learn in minutes.', 'M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z', '#4f46e5'],
    ['Your language', 'English and Tamil, side by side.', 'M4 5h8M8 3v2M10 5c-.5 4-3 7-6 8.5M6 9c1 2 3 3.5 5 4.5M13 21l4-10 4 10M14.5 17.5h5', '#0891b2'],
    ['Secure by design', 'Private data, safe logins, regular backups.', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', '#0f766e'],
    ['Always reachable', 'Real people on WhatsApp and phone.', 'M4 5h16v11H9l-5 4zM8 10h8M8 13h5', '#be185d'],
  ];
  // Line icons for the contact section
  const ci = (d) => `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const CI = {
    chat: ci('M4 5h16v11H9l-5 4zM8 10h8M8 13h5'),
    phone: ci('M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z'),
    mail: ci('M3 6h18v12H3zM3 7l9 6 9-6'),
    pin: ci('M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'),
    user: ci('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'),
    msg: ci('M4 5h16v11H9l-5 4z'),
  };
  const SVC_COLORS = ['#4f46e5', '#0891b2', '#2563eb', '#7c3aed', '#0f766e', '#c2410c', '#be185d'];
  const SVC_BANDS = ['linear-gradient(150deg,#4f46e5,#7c3aed)', 'linear-gradient(150deg,#0891b2,#4f46e5)', 'linear-gradient(150deg,#2563eb,#0891b2)', 'linear-gradient(150deg,#7c3aed,#c026d3)', 'linear-gradient(150deg,#0f766e,#0891b2)', 'linear-gradient(150deg,#b7410e,#e11d48)', 'linear-gradient(150deg,#be185d,#7c3aed)'];
  const SVC_ICONS = [
    'M7 2h10v20H7zM11 18h2',
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9M12 3C9.5 5.5 8.5 8.5 8.5 12s1 6.5 3.5 9',
    'M3 4h18v16H3zM3 9h18M6 6.5h.01M9 6.5h.01M7 13h10M7 16h6',
    'M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z',
    'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8zM12 11v5M9.5 13.5L12 11l2.5 2.5',
    'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
    'M4 6h16v10H4zM8 20h8M12 16v4M8 10l2 2 4-4',
  ];

  // Icons for the four 'How we work' steps
  const FLOW_ICONS = [
    'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
    'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
    'M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14',
    'M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M9 13l2 2M14 4c3-1 5-1 6 0 1 1 1 3 0 6l-6 6-6-6zM15 9h.01',
  ];
  // Mock screen content shown inside the phone illustrations
  const SCREENS = {
    'poojai-tracker-pro': { title: 'Temple Ledger', label: 'Temple balance', value: '₹52,500', tag: 'Today' },
    'vasool-pro': { title: 'Today\'s Collection', label: 'Collected today', value: '₹18,400', tag: '12 due' },
    'finance-pro': { title: 'Accounts', label: 'Net balance', value: '₹2,45,000', tag: '+12%' },
    'insurance-agent-pro': { title: 'Renewals', label: 'Due this month', value: '24 policies', tag: '₹3.1L' },
  };
  const phone = (p) => {
    const s = SCREENS[p.id] || { title: p.name, label: p.category, value: '', tag: '' };
    const row = (t, n) => `<div class="screen-row" style="--r:${n}"><i></i><span></span><em>${esc(t)}</em></div>`;
    return `<div class="phone" style="--accent:${p.accent}" aria-hidden="true"><div class="screen">
      <div class="screen-head"><small>${esc(p.name)}</small><b>${esc(s.title)}</b></div>
      <div class="screen-stat"><small>${esc(s.label)}</small><b data-value="${esc(s.value)}">${esc(s.value)}</b></div>
      ${row(s.tag, 0)}${row('✓', 1)}${row('✓', 2)}${row('✓', 3)}${row('✓', 4)}
    </div></div>`;
  };

  // ---------- Fill shared company details ----------
  const fill = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
  fill('[data-company-name]', (el) => (el.textContent = company.name));
  fill('[data-company-tagline]', (el) => (el.textContent = company.tagline));
  fill('[data-company-city]', (el) => (el.textContent = company.city));
  // Offices with a confirmed street address
  const offices = (company.offices || []).filter((o) => o.street);
  const officeAddr = (o) => [o.street, o.locality, o.pin ? `${o.district} - ${o.pin}` : o.district].filter(Boolean).join(', ');
  const mapUrl = (o) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${officeAddr(o)}, Tamil Nadu`)}`;
  const cityLi = document.querySelector('.footer li[data-company-city]');
  if (cityLi) offices.forEach((o) => cityLi.insertAdjacentHTML('afterend', `<li class="footer-text footer-addr"><a href="${mapUrl(o)}" target="_blank" rel="noopener"><b>${esc(o.city)} office</b>${esc(officeAddr(o))}</a></li>`));
  // Empty contact values are hidden from the site
  const drop = (el) => (el.closest('li') || el).remove();
  fill('[data-whatsapp]', (el) => (company.whatsapp ? (el.href = wa(`Hi ${company.name}, I would like to know more.`)) : drop(el)));
  fill('[data-phone]', (el) => (company.phone ? ((el.textContent = company.phone), (el.href = `tel:${company.phone.replace(/\s/g, '')}`)) : drop(el)));
  fill('[data-email]', (el) => (company.email ? ((el.textContent = company.email), (el.href = `mailto:${company.email}`)) : drop(el)));
  // Floating WhatsApp button; on a product page the message names that product
  if (company.whatsapp) {
    const fab = document.createElement('a');
    fab.className = 'wa-fab';
    fab.target = '_blank';
    fab.rel = 'noopener';
    fab.setAttribute('aria-label', 'Chat with us on WhatsApp');
    fab.innerHTML = `${waIcon}<span class="wa-fab-tip" aria-hidden="true">Chat with us</span>`;
    const setMsg = () => {
      const p = products.find((x) => curHash() === `#/products/${x.id}`);
      fab.href = wa(p ? `Hi ${company.name}, I would like to know more about ${p.name}.` : `Hi ${company.name}, I would like to know more.`);
    };
    setMsg();
    window.addEventListener('hashchange', setMsg);
    document.body.appendChild(fab);
  }
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('footerProducts').innerHTML = products.map((p) => `<li><a href="${pLink(p.id)}">${esc(p.name)}</a></li>`).join('');

  // ---------- Nav behaviour ----------
  const setSolid = () => nav.classList.toggle('solid', window.scrollY > 20);
  window.addEventListener('scroll', setSolid, { passive: true });
  const menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.getElementById('navLinks').addEventListener('click', (e) => {
    if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  // ---------- Building blocks ----------
  // Poojai Tracker Pro shows an animated diya instead of its emoji
  const pIcon = (p) => p.id === 'poojai-tracker-pro'
    ? '<span class="diya"><i class="fl"></i><i class="bowl"></i></span>'
    : p.icon;
  // Background layers
  const aurora = '<div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>';
  const floor = '<div class="floor" aria-hidden="true"></div>';
  // Floating rupee symbols for the money products
  const FLOAT_ON = ['vasool-pro', 'finance-pro'];
  const floaters = () => `<div class="floaters" aria-hidden="true">${Array.from({ length: 12 }, (_, i) =>
    `<span style="left:${(i * 37 + 5) % 96}%;font-size:${16 + (i * 7) % 22}px;animation-duration:${9 + (i % 4) * 2.5}s;animation-delay:${-i * 1.6}s">${i % 3 ? '₹' : '◆'}</span>`).join('')}</div>`;
  // Moving strip under the hero
  // Product colour pills: each product, then who it is for, in that product's colour
  const STRIP_FOR = { 'poojai-tracker-pro': 'Temples & Trusts', 'vasool-pro': 'Daily, Weekly & Monthly Collection', 'finance-pro': 'Shops & Small Businesses', 'insurance-agent-pro': 'Policies & Renewals' };
  const STRIP_TINT = { 'insurance-agent-pro': '#64748b' }; // the real accent is too dark on navy
  const STRIP_WEB = ['Static Websites', 'Dynamic Websites', 'E-commerce Sites', 'Booking Websites', 'Web Portals', 'Landing Pages', 'Temple Websites'];
  // Website types section
  // [id, name, one-line description, icon key]
  const WEB_CATS = [
    ['basics', 'Business websites', 'Get your business online with a clean, fast website.', 'business'],
    ['selling', 'Sell & take bookings', 'Let customers buy, book or order from you online.', 'ecommerce'],
    ['portals', 'Portals & web apps', 'Logins, dashboards and tools your customers and team use daily.', 'webapp'],
    ['special', 'Special & ongoing care', 'Temple sites, more than one language, and care after launch.', 'temple'],
  ];
  // Business software section: [id, name, one-line description, icon path]
  const SOFT_CATS = [
    ['sales', 'Sales & customers', 'Never lose an enquiry or an order.', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.500a4 4 0 0 1 0 7M18 14.500a7 7 0 0 1 4 6.500'],
    ['stock', 'Stock & money', 'Know what you have and what you earned.', 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9'],
    ['team', 'Team & operations', 'Run the whole business from one place.', 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4'],
    ['field', 'For your field', 'Made for one kind of work, done properly.', 'M4 8h16v12H4zM9 8V5h6v3M4 13h16M12 12v2'],
  ];
  const SOFT_COLORS = { sales: '#4f46e5', stock: '#0f766e', team: '#7c3aed', field: '#c2410c' };
  const STRIP_SOFT = ['ERP', 'CRM', 'HRMS', 'Inventory', 'Billing & POS'];
  const WEB_COLORS = { basics: '#4f46e5', selling: '#c2410c', portals: '#0891b2', special: '#be185d' };
  const WEB_ICONS = {
    static: 'M4 4h16v16H4zM4 9h16M8 13h8M8 16h5',
    dynamic: 'M4 4h16v16H4zM4 9h16M9 13l2 2 4-4M17 3v2',
    business: 'M4 21V7l8-4 8 4v14M9 21v-5h6v5M9 10h.01M15 10h.01M9 13h.01M15 13h.01',
    landing: 'M12 3l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L3 10l6-1z',
    portfolio: 'M4 6h16v13H4zM9 6V4h6v2M4 12h16',
    blog: 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5',
    ecommerce: 'M3 4h2l2.5 11h11L21 7H6.5M9 20h.01M17 20h.01',
    booking: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3v3H8z',
    restaurant: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c2.5 1 3 4 3 7h-3',
    realestate: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5',
    portal: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
    directory: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
    webapp: 'M3 4h18v13H3zM8 21h8M12 17v4M7 13V9M11 13V7M15 13v-3',
    elearning: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5',
    pwa: 'M7 2h10v20H7zM11 18h2M10 7l2 2 2-2M12 5v4',
    temple: 'M3 21h18M5 21V11h14v10M4 11l8-7 8 7M10 21v-5h4v5',
    multilang: 'M4 5h8M8 3v2M10 5c-.5 4-3 7-6 8.5M6 9c1 2 3 3.5 5 4.5M13 21l4-10 4 10M14.5 17.5h5',
    redesign: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  };
  const strip = () => {
    // editorial ticker: uppercase words, a glowing diamond in the item's colour after each
    const items = S.products.flatMap((p) => {
      const c = STRIP_TINT[p.id] || p.accent;
      return [p.name, STRIP_FOR[p.id] || p.category || ''].map((t) => `<a href="${pLink(p.id)}" style="--c:${c}">${esc(t)}</a>`);
    });
    // website types we build, in one shared colour
    STRIP_WEB.forEach((t) => items.push(`<a href="#/websites" style="--c:#0891b2">${esc(t)}</a>`));
    if (S.software) STRIP_SOFT.forEach((t) => items.push(`<a href="#/software" style="--c:#a78bfa">${esc(t)}</a>`));
    const half = items.join('');
    return `<div class="strip" aria-label="What we build"><div class="strip-track">${half}<span class="strip-dup" aria-hidden="true">${half.replace(/<a /g, '<a tabindex="-1" ')}</span></div></div>`;
  };
  // Product status: 'In daily use' (green, live dot), 'Coming soon' (amber), anything else neutral
  const statusKind = (s) => (/daily use/i.test(s) ? 'live' : /coming soon/i.test(s) ? 'soon' : '');
  const statusTag = (p) => (p.status ? `<span class="p-status ${statusKind(p.status)}">${esc(p.status)}</span>` : '');
  // Hero product line: how many are live and how many are coming soon, from each product's status
  const heroStatus = () => {
    const live = products.filter((p) => statusKind(p.status) === 'live').length;
    const soon = products.filter((p) => statusKind(p.status) === 'soon').length;
    return live && soon ? `${live} live, ${soon} coming soon` : soon ? 'Coming soon' : 'Ready to use';
  };
  const productCard = (p) => `
    <a class="p-card reveal" href="${pLink(p.id)}" style="--accent:${p.accent}">
      <div class="p-top">
        <div class="p-icon" aria-hidden="true">${pIcon(p)}</div>
        <div><h3>${esc(p.name)}</h3><div class="p-sub">${esc(p.category)}</div></div>
        ${statusTag(p)}
      </div>
      <p>${esc(p.summary)}</p>
      <ul class="p-list">${p.highlights.slice(0, 3).map((h) => `<li>${esc(h.title)}</li>`).join('')}</ul>
      <div class="p-foot">
        <div class="chips"><span class="chip chip-accent">${esc(p.category)}</span>${p.platforms.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>
        <span class="more">Explore →</span>
      </div>
    </a>`;

  // Real use: one customer quote, and the products running at customers today
  const proof = () => {
    const t = (S.testimonials || [])[0];
    const live = products.filter((p) => statusKind(p.status) === 'live');
    if (!t && !live.length) return '';
    const tp = t && products.find((p) => p.id === t.product);
    return `
          <div class="proof reveal">
            ${t ? `<figure class="proof-quote">
              <span class="proof-mark" aria-hidden="true">“</span>
              <blockquote>${esc(t.quote)}</blockquote>
              <figcaption><span class="proof-av" aria-hidden="true">${tp ? pIcon(tp) : ''}</span><span><b>${esc(t.who)}</b>${tp ? `<small>Uses ${esc(tp.name)}</small>` : ''}</span></figcaption>
            </figure>` : ''}
            ${live.length ? `<div class="proof-live">
              <span class="kicker">Running today</span>
              ${live.map((p) => `<a class="proof-app" href="${pLink(p.id)}" style="--accent:${p.accent}">
                <span class="p-icon" aria-hidden="true">${pIcon(p)}</span>
                <span><b>${esc(p.name)}</b><small>${esc(p.whoFor)}</small></span>
                <span class="p-status live">Live</span>
              </a>`).join('')}
              <p>Real customers, every day. Ask us for a live demo of the same app.</p>
            </div>` : ''}
          </div>`;
  };

  const head = (kicker, title, text, left) => `
    <div class="section-head${left ? ' left' : ''} reveal">
      <span class="kicker">${esc(kicker)}</span>
      <h2>${title}</h2>
      ${text ? `<p>${esc(text)}</p>` : ''}
    </div>`;

  const ctaBand = (title, text, msg) => `
    <section class="section"><div class="wrap">
      <div class="cta reveal">
        ${floor}
        <div><h2>${esc(title)}</h2><p>${esc(text)}</p></div>
        <div class="hero-actions">
          ${company.whatsapp ? `<a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">${waIcon} Chat on WhatsApp</a>` : ''}
          <a class="btn btn-outline-light" href="#/contact">Send an enquiry</a>
        </div>
      </div>
    </div></section>`;

  // ---------- Pages ----------
  function home() {
    document.title = `${company.name} | Temple, Collection & Finance Software`;
    app.innerHTML = `
      <section class="hero">
        ${aurora}
        <div class="wrap hero-grid">
          <div>
            <span class="pill"><span class="dot"></span> Software products & custom development</span>
            <h1>We build software that <span class="grad-text">runs your business</span>.</h1>
            <p class="lead">${esc(company.tagline)} Android and web apps in English &amp; Tamil, built around the way your team already works.</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/products">Explore products</a>
              <a class="btn btn-outline-light" href="#/contact">Book a free demo</a>
            </div>
            <div class="hero-trust">
              <div class="trust-item"><span class="trust-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/></svg></span><div><strong>${products.length} Products</strong><small>${heroStatus()}</small></div></div>
              <div class="trust-item"><span class="trust-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 5h13v9H3zM7 18h5M9.5 14v4M17 9h4v11h-4zM19 17h.01"/></svg></span><div><strong>Android + Web</strong><small>Platforms</small></div></div>
            </div>
          </div>
          <div class="phones">${products.map(phone).join('')}</div>
        </div>
      </section>
      ${strip()}

      <section class="section" id="products">
        <div class="wrap">
          ${head('Our products', 'Ready-made apps for real businesses', 'Each product is built around how the work is actually done, so your team can start using it from day one.')}
          <div class="grid grid-2">${products.map(productCard).join('')}</div>
          ${proof()}
        </div>
      </section>

      <section class="section soft" id="services">
        <div class="wrap">
          ${head('What we do', 'Services', 'Need something made for your business? We design, build and support custom software end to end.')}
          <div class="tl">${S.services.map((s, i) => `
            <div class="tl-row" style="--c:${SVC_COLORS[i % SVC_COLORS.length]};--bd:${SVC_BANDS[i % SVC_BANDS.length]};--k:${i}">
              <a class="tk" href="${s.link || '#/contact'}" aria-label="${esc(s.title)}. ${esc(s.text)}">
                <span class="tk-stub" aria-hidden="true"><span class="tk-ico">${SVC_ICONS[i] ? `<svg viewBox="0 0 24 24"><path d="${SVC_ICONS[i]}"/></svg>` : s.icon}</span><b>0${i + 1}</b></span>
                <span class="tk-body" aria-hidden="true"><h3><span class="ghost">${esc(s.title)}</span><span class="ty" data-t="${esc(s.title)}"></span></h3><p><span class="ghost">${esc(s.text)}</span><span class="ty" data-t="${esc(s.text)}"></span></p></span>
                <span class="tk-go" aria-hidden="true">Talk →</span>
              </a>
              <span class="tl-dot" aria-hidden="true"></span>
            </div>`).join('')}
          </div>
          <div class="svc-how">
            ${head('How we work', 'From idea to launch in four steps')}
            <div class="flow reveal"><span class="flow-runner" aria-hidden="true"></span>${S.process.map((s, i) => `
              <div class="flow-step" style="--i:${i}">
                <div class="flow-dot"><span>0${i + 1}</span></div>
                <div class="flow-card">
                  <span class="flow-ico" aria-hidden="true">${FLOW_ICONS[i] ? `<svg viewBox="0 0 24 24"><path d="${FLOW_ICONS[i]}"/></svg>` : ''}</span>
                  <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
                </div>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      ${S.software ? `
      <section class="section" id="software">
        <div class="wrap">
          ${head('Business software', 'ERP, CRM, HRMS and more, made to order', 'Start with one part, such as billing or inventory, and add more as your business grows.')}
          <div class="wd reveal">
            ${SOFT_CATS.map(([id, label, sub, icon]) => `
            <div class="wd-col" style="--c:${SOFT_COLORS[id]}">
              <span class="wd-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${icon}"/></svg></span>
              <h3>${esc(label)}</h3>
              <p>${esc(sub)}</p>
              <ul>${S.software.filter((w) => w.cat === id).map((w) => `
                <li><svg class="wd-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12l4 4 8-8"/></svg><span>${esc(w.title)}<small>${esc(w.text)}</small></span></li>`).join('')}
              </ul>
            </div>`).join('')}
            <div class="wd-foot"><span>Need something that isn't here? Tell us how you work and we'll build it.</span><a class="btn btn-primary btn-small" href="#/contact">Get a free quote <span aria-hidden="true">→</span></a></div>
          </div>
        </div>
      </section>` : ''}

      ${S.websites ? `
      <section class="section wd-sec" id="websites">
        <div class="wd-bg" aria-hidden="true">
          <span class="wd-glow g1"></span><span class="wd-glow g2"></span><span class="wd-glow g3"></span>
          ${['w1', 'w2', 'w3', 'w4'].map((c) => `<span class="wd-win ${c}"><i></i><i></i><i></i></span>`).join('')}
          <span class="wd-code c1">&lt;/&gt;</span><span class="wd-code c2">{ }</span>
        </div>
        <div class="wrap">
          ${head('Website development', 'Every kind of website, built for you', 'From a simple one-page site to a full online store or customer portal. Mobile-friendly, fast, and in English & Tamil if you need it.')}
          <div class="wd reveal">
            ${WEB_CATS.map(([id, label, sub, icon]) => `
            <div class="wd-col" style="--c:${WEB_COLORS[id]}">
              <span class="wd-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${WEB_ICONS[icon]}"/></svg></span>
              <h3>${esc(label)}</h3>
              <p>${esc(sub)}</p>
              <ul>${S.websites.filter((w) => w.cat === id).map((w) => `
                <li title="${esc(w.text)}"><svg class="wd-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12l4 4 8-8"/></svg>${esc(w.title)}</li>`).join('')}
              </ul>
            </div>`).join('')}
            <div class="wd-foot"><span>Not sure which one you need? We'll suggest the right fit.</span><a class="btn btn-primary btn-small" href="#/contact">Get a free quote <span aria-hidden="true">→</span></a></div>
          </div>
        </div>
      </section>` : ''}

      <section class="section" id="about">
        <div class="wrap">
          <div class="about">
            <div class="reveal">
              ${head('About us', `Software made for the way <span class="grad-text" style="background-image:var(--grad)">you</span> work`, '', true)}
              <p>${esc(company.name)} is a software company from ${esc(company.city)}${S.founders && S.founders.length ? `, started by ${S.founders.length === 3 ? 'three' : S.founders.length} founders who bring together software, quality and finance experience` : ''}. We started by building apps for the problems we saw around us: temples tracking poojai funds in notebooks, collection agents juggling paper registers, insurance agents chasing renewals by memory.</p>
              <p>Today we make ready-to-use products and custom software that are simple enough for anyone to use, in their own language, on the phone they already have.</p>
              <a class="btn btn-primary" href="#/contact">Talk to us <span aria-hidden="true">→</span></a>
            </div>
            <div class="ba reveal">
              <div class="ba-glow" aria-hidden="true"></div>
              <div class="ba-head"><span>Before</span><span>With ${esc(company.name)}</span></div>
              ${ABOUT_BA.map(([before, id], i) => { const p = products.find((x) => x.id === id); return p ? `
              <a class="ba-row" href="${pLink(p.id)}" style="--c:${p.accent};--k:${i}">
                <span class="ba-old">${esc(before)}</span>
                <span class="ba-arrow" aria-hidden="true">→</span>
                <span class="ba-new"><i aria-hidden="true">${p.icon}</i>${esc(p.name)}</span>
              </a>` : ''; }).join('')}
            </div>
          </div>
          <div class="values">
            ${ABOUT_VALUES.map(([t, x, d, c], i) => `
            <div class="value reveal" style="--c:${c}">
              <span class="value-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></span>
              <b>${esc(t)}</b><span>${esc(x)}</span>
            </div>`).join('')}
          </div>
          ${S.founders && S.founders.length ? `
          <div class="team reveal">
            <div class="team-head">
              <div><span class="kicker">The founders</span><h3>The people you'll talk to</h3></div>
              ${company.facts ? `<div class="team-facts">${company.facts.map((f) => `<span><b>${esc(f.value)}</b>${esc(f.label)}</span>`).join('')}</div>` : ''}
            </div>
            <div class="team-grid">${S.founders.map((f, i) => `
              <div class="founder" style="--k:${i};--fc:${FOUNDER_COLORS[i % 3][0]};--fc2:${FOUNDER_COLORS[i % 3][1]}">
                <div class="founder-band" aria-hidden="true"><i></i><i></i></div>
                <span class="founder-av" aria-hidden="true"><span>${esc(f.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join(''))}</span></span>
                <b class="founder-name">${esc(f.name)}</b>
                <span class="founder-role">${esc(f.role)}</span>
                ${f.bio ? `<p class="founder-bio">${esc(f.bio)}</p>` : ''}
                <ul>${f.exp.map((e, j) => `<li style="--j:${j}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12l4 4 8-8"/></svg>${esc(e)}</li>`).join('')}</ul>
              </div>`).join('')}
            </div>
          </div>` : ''}
        </div>
      </section>

      ${S.faqs ? `
      <section class="section soft" id="faq">
        <div class="wrap faq">
          <div class="faq-side reveal">
            ${head('FAQ', 'Questions people ask us', '', true)}
            <p>Can't find your answer? Ask us directly, we reply in Tamil or English.</p>
            ${company.whatsapp ? `<a class="btn btn-wa" href="${wa(`Hi ${company.name}, I have a question.`)}" target="_blank" rel="noopener">${waIcon} Ask on WhatsApp</a>` : `<a class="btn btn-primary" href="#/contact">Ask us</a>`}
          </div>
          <div class="faq-list reveal">${S.faqs.map((f, i) => `
            <details class="faq-item"${i === 0 ? ' open' : ''}>
              <summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary>
              <p>${esc(f.a)}${/website/i.test(f.q) ? ' <a href="#/websites">See website types →</a>' : /ERP/.test(f.q) ? ' <a href="#/software">See business software →</a>' : ''}</p>
            </details>`).join('')}
          </div>
        </div>
      </section>` : ''}

      ${ctaBand('Ready to see it working?', 'Get a free live demo of any product, or tell us what you need built.', `Hi ${company.name}, I would like a demo.`)}

      <section class="section soft" id="contact">
        <div class="wrap">
          ${head('Contact', 'Let\'s talk about your project', 'Tell us what you need. We usually reply within a few hours.')}
          <div class="cbox reveal">
            <div class="cbox-side">
              <div class="cbox-glow" aria-hidden="true"><i></i><i></i></div>
              <span class="cbox-badge"><span class="dot"></span> Free live demo available</span>
              <h3>Talk to a real person</h3>
              <p>No sales script. Tell us how your work is done today and we'll show you what fits.</p>
              <ol class="cbox-steps">
                <li style="--k:0"><span>1</span><div><b>Send your enquiry</b><small>Takes less than a minute</small></div></li>
                <li style="--k:1"><span>2</span><div><b>We call you back</b><small>To understand what you need</small></div></li>
                <li style="--k:2"><span>3</span><div><b>Free live demo</b><small>See it working on your phone</small></div></li>
              </ol>
              <div class="cbox-info">
                ${company.whatsapp ? `<a href="${wa(`Hi ${company.name}, I would like to know more.`)}" target="_blank" rel="noopener">${CI.chat}<span><small>WhatsApp</small>Chat with us</span></a>` : ''}
                ${company.phone ? `<a href="tel:${company.phone.replace(/\s/g, '')}">${CI.phone}<span><small>Phone</small>${esc(company.phone)}</span></a>` : ''}
                ${company.email ? `<a href="mailto:${company.email}">${CI.mail}<span><small>Email</small>${esc(company.email)}</span></a>` : ''}
                ${offices.length ? offices.map((o) => `<a href="${mapUrl(o)}" target="_blank" rel="noopener">${CI.pin}<span><small>${esc(o.city)} office</small>${esc(officeAddr(o))}</span></a>`).join('') : ''}
                <div>${CI.pin}<span><small>${offices.length ? 'We work across' : 'Location'}</small>${esc(company.city)}</span></div>
              </div>
            </div>
            <form class="cbox-form" id="enquiry">
              <div class="row">
                <label class="fld">Your name<span class="fld-in">${CI.user}<input name="name" required autocomplete="name" placeholder="Full name" /></span></label>
                <label class="fld">Phone<span class="fld-in">${CI.phone}<input name="phone" required inputmode="tel" autocomplete="tel" placeholder="Mobile number" /></span></label>
              </div>
              <fieldset class="topics">
                <legend>Interested in</legend>
                <div class="topic-list">
                  ${products.map((p) => p.name).concat(['Website', 'ERP, CRM or HRMS', 'Custom software', 'Something else']).map((t, i) => `<label class="topic"><input type="radio" name="topic" value="${esc(t)}"${i === 0 ? ' checked' : ''} /><span>${esc(t)}</span></label>`).join('')}
                </div>
              </fieldset>
              <label class="fld">Message<span class="fld-in fld-area">${CI.msg}<textarea name="message" placeholder="Tell us a little about your business and what you need"></textarea></span></label>
              <button class="btn btn-primary cbox-send" type="submit">Send enquiry${company.whatsapp ? ' on WhatsApp' : ''} <span aria-hidden="true">→</span></button>
              <p class="form-note">${company.whatsapp ? 'Your enquiry opens in WhatsApp so you can send it to us directly.' : 'We\'ll get back to you on the number you give.'}</p>
            </form>
          </div>
        </div>
      </section>`;

    // Facts row under 'The founders': numbers count up once, when it comes into view
    const facts = app.querySelector('.team-facts');
    if (facts && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const nums = [...facts.querySelectorAll('b')].map((b) => {
        const m = b.textContent.match(/^(\d+)(.*)$/);
        return m && { b, n: +m[1], rest: m[2] };
      }).filter(Boolean);
      nums.forEach((x) => { x.b.textContent = '0' + x.rest; });
      const io = new IntersectionObserver((en) => {
        if (!en[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t) => {
          const k = Math.min(1, (t - t0) / 1000);
          nums.forEach((x) => { x.b.textContent = Math.round(x.n * (1 - Math.pow(1 - k, 3))) + x.rest; });
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, { threshold: 0.5 });
      io.observe(facts);
    }

    document.getElementById('enquiry').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const msg = `Hi ${company.name},\n\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nInterested in: ${f.get('topic')}\n\n${f.get('message') || ''}`;
      if (company.whatsapp) window.open(wa(msg), '_blank', 'noopener');
      else if (company.email) location.href = `mailto:${company.email}?subject=${encodeURIComponent('Enquiry: ' + f.get('topic'))}&body=${encodeURIComponent(msg)}`;
      else alert('Thank you! Our contact details will be added here very soon.');
    });
  }

  function productPage(p) {
    document.title = `${p.name} | ${p.category} App | ${company.name}`; // same as the title use-design.js writes into products/<id>/
    const others = products.filter((x) => x.id !== p.id);
    const soon = statusKind(p.status) === 'soon';
    const demoMsg = soon ? `Hi ${company.name}, please let me know when ${p.name} is ready.` : `Hi ${company.name}, I would like a demo of ${p.name}.`;
    const demoLabel = soon ? 'Ask about early access' : 'Ask for a demo';
    const d = p.details || {};
    const langs = (p.languages || ['English', 'Tamil']).join(' & ');
    const features = p.highlights.concat(d.moreFeatures || []);
    app.innerHTML = `
      <section class="p-hero" style="--accent:${p.accent}">
        ${aurora}${FLOAT_ON.includes(p.id) ? floaters() : ''}
        <div class="wrap p-hero-grid">
          <div>
            <a class="crumb" href="#/products">← All products</a>
            <div class="p-icon" aria-hidden="true">${pIcon(p)}</div>
            <h1>${esc(p.name)}</h1>
            <div class="p-sub">${esc(p.category)}</div>
            <p class="lead">${esc(p.summary)}</p>
            <div class="chips" style="margin-bottom:28px">${statusTag(p)}${p.platforms.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}<span class="chip">${esc(langs)}</span></div>
            <div class="hero-actions">
              ${company.whatsapp ? `<a class="btn btn-wa" href="${wa(demoMsg)}" target="_blank" rel="noopener">${waIcon} ${demoLabel}</a>` : `<a class="btn btn-primary" href="#/contact">${demoLabel}</a>`}
              ${p.webAppUrl ? `<a class="btn btn-outline-light" href="${esc(p.webAppUrl)}" target="_blank" rel="noopener">Open web app ↗</a>` : ''}
            </div>
          </div>
          <div class="phones">${phone(p)}</div>
        </div>
      </section>

      ${d.overview ? `
      <section class="section" style="--accent:${p.accent}">
        <div class="wrap about">
          <div class="reveal">
            ${head('Overview', `What is ${esc(p.name)}?`, '', true)}
            <p>${esc(d.overview)}</p>
            ${d.custom ? `<div class="custom-note"><b>✨ ${esc(d.custom.title)}</b><span>${esc(d.custom.text)}</span></div>` : ''}
            ${d.plans ? `<div class="plans"><b>${esc(d.plans.title)}</b><div class="chips">${d.plans.items.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div></div>` : ''}
          </div>
          <div class="values reveal">
            <div class="value"><b>Category</b><span>${esc(p.category)}</span></div>
            <div class="value"><b>Platforms</b><span>${esc(p.platforms.join(', '))}</span></div>
            <div class="value"><b>Application UI language</b><span>${esc(langs)}</span></div>
            <div class="value"><b>Best for</b><span>${esc(p.whoFor)}</span></div>
          </div>
        </div>
      </section>` : ''}

      <section class="section soft" style="--accent:${p.accent}">
        <div class="wrap">
          ${head('Features', `Everything ${esc(p.name)} does`, `Made for ${p.whoFor.charAt(0).toLowerCase() + p.whoFor.slice(1)}`)}
          <div class="grid grid-3">${features.map((h, i) => `
            <div class="feature reveal"><div class="num">${i + 1}</div><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      ${window.GTPreview && p.preview ? `
      <section class="section" style="--accent:${p.accent}">
        <div class="wrap">
          ${head('Preview', `A look inside ${esc(p.name)}`, 'See how the main parts of the app work together.')}
          <div class="reveal">${GTPreview.html(p)}</div>
          <p class="pv-note">Illustration with sample figures. Ask us for a live demo to see the real app.</p>
        </div>
      </section>` : ''}

      ${d.steps ? `
      <section class="section" style="--accent:${p.accent}">
        <div class="wrap">
          ${head('How it works', 'Get started in three simple steps')}
          <div class="grid grid-3 steps steps-live">${d.steps.map((x, i) => `
            <div class="step reveal" style="--i:${i}"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('')}
          </div>
          ${d.benefits ? `
          <div class="tile benefits reveal">
            <h3>Why choose ${esc(p.name)}</h3>
            <ul class="p-list">${d.benefits.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          </div>` : ''}
        </div>
      </section>` : ''}

      ${soon ? ctaBand(`${p.name} is coming soon`, 'Tell us about your business and we\'ll let you know as soon as it is ready.', demoMsg) : ctaBand(`See ${p.name} in action`, 'We\'ll give you a live demo and set it up for you.', demoMsg)}

      <section class="section soft">
        <div class="wrap">
          ${head('More products', 'Explore our other products')}
          <div class="grid grid-3">${others.map(productCard).join('')}</div>
        </div>
      </section>`;    if (window.GTPreview) GTPreview.start(app);

  }

  // ---------- Phone illustrations ----------
  // The phone in front plays its screen animation (rows slide in, amount counts up).
  // With several phones they take turns coming to the front.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let phoneTimer = null;
  function countUp(el) {
    const m = (el.dataset.value || '').match(/^(\D*)([\d,]+)(.*)$/);
    if (!m || reducedMotion) return;
    const end = +m[2].replace(/,/g, '');
    const fmt = (n) => m[1] + (m[2].includes(',') ? Math.round(n).toLocaleString('en-IN') : Math.round(n)) + m[3];
    let t0 = null;
    const tick = (t) => {
      if (t0 === null) t0 = t;
      const k = Math.min(1, Math.max(0, (t - t0) / 900));
      el.textContent = fmt(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function play(ph) {
    ph.classList.remove('live'); void ph.offsetWidth; ph.classList.add('live');
    const b = ph.querySelector('.screen-stat b');
    if (b) countUp(b);
  }
  // ---------- Services timeline: cards open one by one and type themselves out ----------
  let svcRun = 0;
  function startServices() {
    const tl = app.querySelector('.tl');
    if (!tl) return;
    const run = ++svcRun; // a newer call stops older loops
    const rows = [...tl.querySelectorAll('.tl-row')];
    const typers = rows.map((r) => [...r.querySelectorAll('.ty')]);
    const alive = () => run === svcRun && document.contains(tl);
    const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
    let visible = false;
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.2 }).observe(tl);
    const whenVisible = async () => { while (alive() && !visible) await sleep(250); };
    const lineTo = (row) => { const d = row.querySelector('.tl-dot'); tl.style.setProperty('--line', `${d.offsetTop + d.offsetHeight / 2 + row.offsetTop}px`); };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rows.forEach((r) => r.classList.add('shown'));
      typers.flat().forEach((el) => { el.textContent = el.dataset.t; });
      tl.style.setProperty('--line', '100%');
      return;
    }
    // full text is in place from the start; it fades up (CSS) as each card opens
    typers.flat().forEach((el) => { el.textContent = el.dataset.t; });
    (async () => {
      await whenVisible();
      for (let i = 0; i < rows.length && alive(); i++) {
        lineTo(rows[i]);
        await sleep(200);
        rows[i].classList.add('shown', 'active');
        await sleep(650);
        rows[i].classList.remove('active');
      }
      if (alive()) tl.style.setProperty('--line', '100%');
    })();
  }

  function startPhones() {
    clearInterval(phoneTimer);
    const box = app.querySelector('.phones');
    if (!box) return;
    const list = [...box.querySelectorAll('.phone')];
    if (list.length < 2) { list.forEach(play); return; }
    box.classList.add('carousel');
    const SLOTS = ['front', 'right', 'back', 'left'];
    let front = Math.min(1, list.length - 1), paused = false;
    const place = () => {
      list.forEach((ph, i) => {
        ph.dataset.slot = SLOTS[(i - front + list.length) % list.length] || 'back';
        if (i !== front) ph.classList.remove('live');
      });
      play(list[front]);
    };
    place();
    if (reducedMotion) return;
    box.addEventListener('mouseenter', () => (paused = true));
    box.addEventListener('mouseleave', () => (paused = false));
    phoneTimer = setInterval(() => {
      if (!box.isConnected) return clearInterval(phoneTimer);
      if (paused || document.hidden) return;
      front = (front + 1) % list.length;
      place();
    }, 3500);
  }

  // ---------- Scroll reveal ----------
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); setTimeout(() => { en.target.style.transitionDelay = ''; }, 1400); } }), { threshold: 0.12 })
    : null;
  // Cards in the same grid appear one after another
  const observe = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    if (sibs.length > 1) el.style.transitionDelay = `${(sibs.indexOf(el) % 4) * 110}ms`;
    io ? io.observe(el) : el.classList.add('in');
  });


  // ---------- Click ripple on buttons ----------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.btn');
    if (!b) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  });

  // ---------- Router ----------
  // ---------- Privacy policy ----------
  function privacyPage() {
    document.title = `Privacy policy | ${company.name}`;
    const reach = [company.email && `email ${esc(company.email)}`, company.phone && `call or WhatsApp ${esc(company.phone)}`].filter(Boolean).join(', or ');
    app.innerHTML = `
      <section class="p-hero legal-hero">${aurora}
        <div class="wrap"><a class="crumb" href="#/">← Home</a><h1>Privacy policy</h1><p class="lead">How ${esc(company.name)} handles your information, in plain words.</p><p class="legal-date">Last updated: 11 December 2026</p></div>
      </section>
      <section class="section">
        <div class="wrap legal">
          <h2>On this website</h2>
          <ul>
            <li>This website does not use cookies, ads or tracking, and it does not ask you to log in.</li>
            <li>When you fill in the enquiry form, nothing is stored on this website. Your name, phone number and message open in WhatsApp${company.whatsapp ? '' : ' or your email app'}, and reach us only when you press Send there.</li>
            <li>The page loads its font from Google Fonts. Google may see your device's internet address when that happens, as with any website that uses Google Fonts.</li>
          </ul>
          <h2>When you contact us</h2>
          <ul>
            <li>We use your name, phone number and message only to reply to you, give you a demo, or prepare a quote.</li>
            <li>We do not sell, rent or share your details with anyone for marketing.</li>
          </ul>
          <h2>In our apps</h2>
          <ul>
            <li>The records you keep in our apps (devotees, customers, collections, accounts and so on) belong to you.</li>
            <li>We look at your data only when you ask us for help, or when we need to set up, fix or update the app for you.</li>
            <li>Each person in your team sees only what you allow them to see.</li>
            <li>When you delete your account, all of your data is deleted with it. We never keep the data of an account that is no longer with us.</li>
          </ul>
          <h2>Questions or requests</h2>
          <p>To ask what we hold about you, or to have it changed or deleted, ${reach || 'contact us through this website'}.</p>
          <p class="legal-note">We may update this page when our products or services change. The date at the top shows the latest version.</p>
        </div>
      </section>`;
  }

  function route() {
    const [page, id] = curHash().replace(/^#\/?/, '').split('/');
    const p = page === 'products' && id && products.find((x) => x.id === id);
    // old #/products/<id> links on the live homepage move to the product's own page
    if (p && STATIC && !window.GT_PAGE) { location.replace(pLink(p.id)); return; }
    if (p) { productPage(p); window.scrollTo(0, 0); }
    else if (page === 'privacy') { privacyPage(); window.scrollTo(0, 0); }
    else {
      if (!document.getElementById('products')) home();
      const target = ['products', 'services', 'software', 'websites', 'about', 'faq', 'contact'].includes(page) && document.getElementById(page);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo(0, 0);
    }
    document.querySelectorAll('.nav-links a:not(.btn)').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#/${page}`));
    startPhones();
    startServices();
    observe();
    setSolid();
  }

  window.addEventListener('hashchange', route);
  route();
})();
