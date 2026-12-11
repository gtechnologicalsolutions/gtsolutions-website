// Animated app preview shown on each product page (all designs use it).
// It is an illustration with sample numbers, not a real screenshot of the app.
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  const num = (n) => Math.round(n).toLocaleString('en-IN');

  // Sample menu and figures for each product's preview
  const MOCK = {
    'poojai-tracker-pro': {
      nav: ['Dashboard', 'Devotees', 'Poojais', 'Collections', 'Reports'],
      stats: [{ label: 'Collected today', value: 12450, money: true }, { label: 'Devotees', value: 1240 }, { label: 'Upcoming poojais', value: 8 }],
    },
    'vasool-pro': {
      nav: ['Dashboard', 'Customers', 'Loans', 'Collections', 'Reports'],
      stats: [{ label: 'Collected today', value: 18400, money: true }, { label: 'Due today', value: 32 }, { label: 'Active loans', value: 214 }],
    },
    'finance-pro': {
      nav: ['Dashboard', 'Transactions', 'Accounts', 'Categories', 'Reports'],
      stats: [{ label: 'Income', value: 182000, money: true }, { label: 'Expenses', value: 96500, money: true }, { label: 'Net balance', value: 245000, money: true }],
    },
    'insurance-agent-pro': {
      nav: ['Dashboard', 'Clients', 'Policies', 'Renewals', 'Reports'],
      stats: [{ label: 'Clients', value: 860 }, { label: 'Renewals due', value: 24 }, { label: 'Premium collected', value: 310000, money: true }],
    },
  };

  function html(p) {
    const m = MOCK[p.id] || { nav: ['Dashboard', 'Records', 'Reports'], stats: [{ label: 'Total', value: 120 }] };
    const feats = p.highlights.slice(0, 4);
    return `
      <div class="pv" style="--accent:${p.accent}">
        <div class="pv-mock" aria-hidden="true">
          <div class="pv-top"><i></i><i></i><i></i><span>${esc(p.name)}</span></div>
          <div class="pv-app">
            <div class="pv-side">
              <div class="pv-logo"><span>${p.icon}</span>${esc(p.name)}</div>
              ${m.nav.map((n, i) => `<div class="pv-nav${i === 1 ? ' on' : ''}"><i></i>${esc(n)}</div>`).join('')}
            </div>
            <div class="pv-main">
              <div class="pv-title">${esc(feats[0] ? feats[0].title : m.nav[0])}</div>
              <div class="pv-stats">${m.stats.map((s) => `
                <div class="pv-stat"><small>${esc(s.label)}</small><b data-to="${s.value}"${s.money ? ' data-money' : ''}>0</b></div>`).join('')}
              </div>
              <div class="pv-chart">${Array.from({ length: 12 }, () => '<span></span>').join('')}</div>
              <div class="pv-rows">${Array.from({ length: 4 }, () => '<div class="pv-row"><i></i><span></span><em></em></div>').join('')}</div>
            </div>
          </div>
        </div>
        <div class="pv-feats">${feats.map((f, i) => `
          <button type="button" class="pv-feat${i === 0 ? ' on' : ''}" data-i="${i}">
            <b>${esc(f.title)}</b><span>${esc(f.text)}</span><em class="pv-prog"></em>
          </button>`).join('')}
        </div>
      </div>`;
  }

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function start(root) {
    const box = root.querySelector('.pv');
    if (!box) return;
    const feats = [...box.querySelectorAll('.pv-feat')];
    const navs = [...box.querySelectorAll('.pv-nav')];
    const title = box.querySelector('.pv-title');
    const bars = [...box.querySelectorAll('.pv-chart span')];
    const nums = [...box.querySelectorAll('.pv-stat b')];
    let i = 0, timer = null, paused = false;

    // Show screen number k: highlight the feature, refresh numbers, chart and rows
    function show(k) {
      i = k;
      feats.forEach((f, j) => f.classList.toggle('on', j === k));
      navs.forEach((n, j) => n.classList.toggle('on', j === Math.min(k + 1, navs.length - 1)));
      title.textContent = feats[k].querySelector('b').textContent;
      box.classList.remove('run'); void box.offsetWidth; box.classList.add('run');
      bars.forEach((b) => b.style.setProperty('--h', `${25 + Math.random() * 70}%`));
      nums.forEach((el) => {
        const end = +el.dataset.to * (0.85 + Math.random() * 0.3);
        const fmt = el.hasAttribute('data-money') ? money : num;
        if (reduced) { el.textContent = fmt(end); return; }
        let t0 = null;
        const tick = (t) => {
          if (t0 === null) t0 = t;
          const x = Math.min(1, Math.max(0, (t - t0) / 1100));
          el.textContent = fmt(end * (1 - Math.pow(1 - x, 3)));
          if (x < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }

    function loop() {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!box.isConnected) return; // page changed
        if (!paused) show((i + 1) % feats.length);
        loop();
      }, 4000);
    }

    feats.forEach((f, k) => f.addEventListener('click', () => { show(k); loop(); }));
    box.addEventListener('mouseenter', () => { paused = true; box.classList.add('paused'); });
    box.addEventListener('mouseleave', () => { paused = false; box.classList.remove('paused'); });

    // Start when the preview scrolls into view
    const go = () => { show(0); if (!reduced) loop(); };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); go(); } }, { threshold: 0.3 });
      io.observe(box);
    } else go();
  }

  window.GTPreview = { html, start };
})();
