
/* Jamu Ginggang Frontend Controller
   Mobile + Desktop Responsive, Rp 0 Hybrid AI
*/

const UI_TEXT = {
  id: {
    navBestSeller: 'Best Seller',
    navMenu: 'Buku Menu',
    navStory: 'Sejak 1950',
    heroGreeting: 'Sugeng rawuh! Badan sampeyan rasane piye hari ini?',
    heroSubtitle: 'Asisten Herbal Warisan 1950 Pilih keluhan Anda atau tanyakan langsung ke Mbok Jamu',
    mbokBadge: 'Tanya Mbok Jamu',
    mbokCaption: 'Panduan Jamu Tradisional Sejak 1950',
    chatPlaceholder: 'Ceritakan keluhan Anda...',
    chipPegal: 'Pegal Linu',
    chipAngin: 'Perut Kembung / Meriang',
    chipTidur: 'Susah Tidur',
    chipNafsu: 'Kurang Nafsu Makan',
    chipTourist: "I'm a Tourist",
    exitToMenu: '↓ Langsung Lihat Daftar Menu',
    bestSellerBadge: 'BEST SELLER',
    menuHeading: 'Buku Menu Jamu',
    menuSubtitle: 'Pilih produk untuk melihat bahan dan informasi tradisionalnya. Harga varian baru masih estimasi proyek dan perlu dikonfirmasi ke Jamu Ginggang.',
    storyKicker: 'WARISAN KELUARGA',
    storyHeading: 'Cerita Kami — Sejak 1950',
    storyReadMore: 'Baca Selengkapnya →',
    footerHeading: 'Kunjungi & Hubungi Kami',
    footerWaCta: 'Chat & Pesan via WhatsApp',
    branchLabel: 'Cabang aktif:',
    waQuickBtn: 'Pesan WA',
    orderBarBtn: 'Kirim ke WA →',
    warm: 'Hangat',
    iced: 'Es',
    chooseBtn: '+ Pilih',
    soldOut: 'Stok Habis Hari Ini',
    cautionPrefix: 'Catatan: ',
    tableLabel: 'Meja',
    takeAwayLabel: 'Pesan Langsung',
    readyToKitchen: 'Siap dikirim ke WhatsApp',
    itemUnit: 'Gelas',
    loadingAi: 'Mbok sedang meracik saran terbaik untuk sampeyan...',
    listeningVoice: 'Mendengarkan suara Anda... silakan bicara.',
    voiceUnsupported: 'Maaf, browser HP ini belum mendukung input suara. Silakan ketik atau tekan tombol keluhan cepat.',
    addSuccess: '+ Tambah ke Pesanan',
  },

  en: {
    navBestSeller: 'Best Seller',
    navMenu: 'Menu Book',
    navStory: 'Since 1950',
    heroGreeting: 'Welcome! How is your body feeling today?',
    heroSubtitle: 'Heritage Herbal Guide Since 1950 Pick a feeling below or ask Mbok Jamu directly',
    mbokBadge: 'Ask Mbok Jamu',
    mbokCaption: 'Traditional Herbal Guide Since 1950',
    chatPlaceholder: 'Tell Mbok Jamu how you feel...',
    chipPegal: 'Body Aches',
    chipAngin: 'Bloating / Chills',
    chipTidur: 'Trouble Sleeping',
    chipNafsu: 'Low Appetite',
    chipTourist: "I'm a Tourist",
    exitToMenu: '↓ Jump Straight to Full Menu',
    bestSellerBadge: 'BEST SELLER',
    menuHeading: 'Jamu Menu Book',
    menuSubtitle: 'Browse ingredients and traditional-use notes. Prices for newly added variants are project estimates and must be confirmed with Jamu Ginggang.',
    storyKicker: 'FAMILY HERITAGE',
    storyHeading: 'Our Story — Since 1950',
    storyReadMore: 'Read the Full Story →',
    footerHeading: 'Visit & Contact Us',
    footerWaCta: 'Chat & Order via WhatsApp',
    branchLabel: 'Active branch:',
    waQuickBtn: 'Order WA',
    orderBarBtn: 'Send to WA →',
    warm: 'Warm',
    iced: 'Iced',
    chooseBtn: '+ Choose',
    soldOut: 'Sold Out Today',
    cautionPrefix: 'Note: ',
    tableLabel: 'Table',
    takeAwayLabel: 'Direct Order',
    readyToKitchen: 'Ready to send via WhatsApp',
    itemUnit: 'Cup(s)',
    loadingAi: 'Mbok is preparing a recommendation for you...',
    listeningVoice: 'Listening... please speak now.',
    voiceUnsupported: 'Voice input is not supported on this browser. Please type or tap a quick button.',
    addSuccess: '+ Add to Order',
  },

  zh: {
    navBestSeller: '招牌热销',
    navMenu: '草本菜单',
    navStory: '始于1950',
    heroGreeting: '欢迎光临！您今天身体感觉怎么样？',
    heroSubtitle: '1950年传统草本向导 — 点击下方症状或直接向 Mbok Jamu 提问。',
    mbokBadge: '咨询 Mbok Jamu',
    mbokCaption: '始于1950年的传统草本向导',
    chatPlaceholder: '请告诉我们您的需求或身体感受...',
    chipPegal: '肌肉酸痛',
    chipAngin: '受凉腹胀',
    chipTidur: '睡眠不佳',
    chipNafsu: '食欲不振',
    chipTourist: '我是游客',
    exitToMenu: '↓ 直接查看完整菜单',
    bestSellerBadge: '招牌热销',
    menuHeading: 'Jamu 草本菜单',
    menuSubtitle: '每日清晨新鲜现煮。选择热饮或冰饮，然后点击“+ 选择”加入订单。',
    storyKicker: '家族传承',
    storyHeading: '品牌故事 — 始于 1950',
    storyReadMore: '阅读完整故事 →',
    footerHeading: '门店地址与联系',
    footerWaCta: '通过 WhatsApp 下单咨询',
    branchLabel: '当前分店：',
    waQuickBtn: 'WhatsApp 下单',
    orderBarBtn: '发送到 WA →',
    warm: '热饮',
    iced: '冰饮',
    chooseBtn: '+ 选择',
    soldOut: '今日售罄',
    cautionPrefix: '提示：',
    tableLabel: '桌号',
    takeAwayLabel: '直接点单',
    readyToKitchen: '准备发送到 WhatsApp',
    itemUnit: '杯',
    loadingAi: 'Mbok 正在为您搭配推荐...',
    listeningVoice: '正在聆听，请说话...',
    voiceUnsupported: '当前浏览器不支持语音输入，请打字或点击快捷选项。',
    addSuccess: '+ 加入订单',
  },
};

const QUICK_PROMPTS = {
  pegal: {
    id: 'Badan saya pegal dan capek setelah beraktivitas. Tolong rekomendasikan pilihan jamu dari menu.',
    en: 'I have body aches and sore muscles after activities. Please recommend a traditional drink from the menu.',
  },

  masukAngin: {
    id: 'Saya merasa perut kembung atau meriang. Tolong rekomendasikan pilihan minuman tradisional dari menu.',
    en: 'I feel bloated or have chills. Please recommend a traditional drink from the menu.',
  },

  susahTidur: {
    id: 'Saya sedang susah tidur. Tolong rekomendasikan pilihan minuman tradisional dari menu, bukan obat tidur.',
    en: 'I am having trouble sleeping. Please recommend a traditional drink from the menu, not a sleep treatment.',
  },

  nafsuMakan: {
    id: 'Saya sedang kurang nafsu makan. Tolong rekomendasikan pilihan jamu tradisional dari menu.',
    en: 'I have a low appetite. Please recommend a traditional herbal drink from the menu.',
  },

  tourist: {
    id: 'I am a tourist visiting Yogyakarta. Which traditional jamu would you recommend from the menu for a first-time visitor?',
    en: 'I am a tourist visiting Yogyakarta. Which traditional jamu would you recommend from the menu for a first-time visitor?',
  },
};

const state = {
  lang: 'id',
  branchKey: 'jogja',
  tableNo: '',
  menuData: null,
  cart: {},
  selectedVariant: {},
  sessionId: '',
  chatHistory: [],
};

let aiCardTemplate = null;
let aiCardWrapper = null;

function getOrCreateSessionId() {
  try {
    const existing = localStorage.getItem('jg_session_id');
    if (existing) return existing;

    const created = 'jg_' + Math.random().toString(36).slice(2, 11);
    localStorage.setItem('jg_session_id', created);
    return created;
  } catch {
    return 'jg_' + Math.random().toString(36).slice(2, 11);
  }
}

function detectInitialSettings() {
  const params = new URLSearchParams(window.location.search);
  state.branchKey = 'jogja';

  const meja = params.get('meja');
  state.tableNo = meja
    ? meja.replace(/[^a-zA-Z0-9-]/g, '').slice(0, 10)
    : '';

  const paramLang = (params.get('lang') || '').toLowerCase();

  let savedLang = '';
  try {
    savedLang = localStorage.getItem('jg_lang') || '';
  } catch {}

  const browserLang = (navigator.language || 'id').toLowerCase();

  if (['id', 'en'].includes(paramLang)) {
    state.lang = paramLang;
  } else if (['id', 'en'].includes(savedLang)) {
    state.lang = savedLang;
  } else if (
    !browserLang.startsWith('id') &&
    !browserLang.startsWith('ms') &&
    !browserLang.startsWith('jv')
  ) {
    state.lang = 'en';
  } else {
    state.lang = 'id';
  }

  state.sessionId = getOrCreateSessionId();
}

function t(key) {
  return (UI_TEXT[state.lang] && UI_TEXT[state.lang][key])
    || UI_TEXT.id[key]
    || key;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function getBranch() {
  const branches = (state.menuData && state.menuData.branches) || {};

  return branches.jogja || {
    id: 'jogja',
    name: {
      id: 'Yogyakarta',
      en: 'Yogyakarta',
      zh: '日惹',
    },
    address: 'Jl. Masjid PA No. 32 Yogyakarta',
    whatsapp: '6281234567890',
  };
}

function getItemById(id) {
  if (!state.menuData || !state.menuData.items) return null;

  return state.menuData.items.find((item) => item.id === id) || null;
}

function localizeField(field, fallback = '') {
  if (!field) return fallback;
  if (typeof field === 'string') return field;

  return field[state.lang] || field.id || field.en || fallback;
}

function buildWaLink(customText) {
  const branch = getBranch();
  const waNumber = String(branch.whatsapp || '6281234567890')
    .replace(/[^0-9]/g, '');

  return 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(customText);
}

function setLang(lang) {
  if (!['id', 'en'].includes(lang)) return;

  state.lang = lang;
  document.documentElement.lang = lang;

  try {
    localStorage.setItem('jg_lang', lang);
  } catch {}

  ['id', 'en'].forEach((code) => {
    const btn = document.getElementById('lang-' + code);
    if (!btn) return;

    btn.className =
      code === lang
        ? 'min-h-[44px] px-4 rounded-full bg-espresso-dark text-on-espresso-dark font-label text-label-md transition-colors'
        : 'min-h-[44px] px-4 rounded-full text-on-surface font-label text-label-md transition-colors hover:bg-surface-container-high';
  });

  renderAll();
}

function setBranch(branchKey) {
  if (!state.menuData || !state.menuData.branches || !state.menuData.branches[branchKey]) {
    return;
  }

  state.branchKey = branchKey;
  renderHeaderAndFooter();
  updateOrderBar();
}

function getSelectedVariant(itemId) {
  return state.selectedVariant[itemId] || 'Hangat';
}

function selectVariant(itemId, variant) {
  state.selectedVariant[itemId] = variant;
  renderBestSeller();
  renderMenuList();
}

function addToCart(itemId, variantOverride) {
  const item = getItemById(itemId);
  if (!item || item.available === false) return;

  const variant = variantOverride || getSelectedVariant(itemId);
  const key = itemId + '__' + variant;

  if (!state.cart[key]) {
    state.cart[key] = {
      id: itemId,
      variant,
      qty: 0,
      price: Number(item.price || 0),
    };
  }

  state.cart[key].qty += 1;

  renderBestSeller();
  renderMenuList();
  updateOrderBar();
}

function changeCartQty(itemId, variant, delta) {
  const key = itemId + '__' + variant;
  if (!state.cart[key]) return;

  state.cart[key].qty += delta;

  if (state.cart[key].qty <= 0) {
    delete state.cart[key];
  }

  renderBestSeller();
  renderMenuList();
  updateOrderBar();
}

function clearCart() {
  state.cart = {};

  renderBestSeller();
  renderMenuList();
  updateOrderBar();
}

function updateOrderBar() {
  const bar = document.getElementById('sticky-order-bar');
  const floatingWa = document.getElementById('floating-wa-btn');

  if (!bar) return;

  const entries = Object.values(state.cart);
  const totalQty = entries.reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = entries.reduce(
    (sum, entry) => sum + entry.qty * entry.price,
    0
  );

  if (totalQty === 0) {
    bar.classList.add('hidden');

    if (floatingWa) {
      floatingWa.classList.remove('bottom-24');
      floatingWa.classList.add('bottom-6');
    }

    return;
  }

  bar.classList.remove('hidden');

  if (floatingWa) {
    floatingWa.classList.remove('bottom-6');
    floatingWa.classList.add('bottom-24');
  }

  const branch = getBranch();
  const branchName = localizeField(branch.name, branch.id);

  const locationLabel = state.tableNo
    ? `${t('tableLabel')} ${state.tableNo} (${branchName})`
    : branchName;

  const summary = document.getElementById('order-summary-text');
  const detail = document.getElementById('order-detail-text');

  if (summary) {
    summary.textContent =
      `${totalQty} ${t('itemUnit')} • ${formatRupiah(totalPrice)}`;
  }

  if (detail) {
    detail.textContent =
      `${locationLabel} • ${t('readyToKitchen')}`;
  }

  const itemLines = entries.map((entry) => {
    const item = getItemById(entry.id);
    const name = item
      ? localizeField(item.name, entry.id)
      : entry.id;

    const tempLabel = entry.variant === 'Es' ? 'Es' : 'Hangat';

    return `- ${entry.qty}x ${name} (${tempLabel}) = ${formatRupiah(entry.qty * entry.price)}`;
  });

  const waMessage = [
    `Halo Jamu Ginggang (${branchName})!`,
    state.tableNo
      ? `Lokasi: Meja ${state.tableNo}`
      : 'Lokasi: Pesan Langsung',
    '',
    'Pesanan:',
    ...itemLines,
    '',
    `Total: ${formatRupiah(totalPrice)}`,
  ].join('\n');

  const waLink = document.getElementById('order-wa-link');
  if (waLink) {
    waLink.href = buildWaLink(waMessage);
  }
}

function renderVariantAndCartControls(item) {
  const currentVariant = getSelectedVariant(item.id);
  const key = item.id + '__' + currentVariant;
  const qtyInCart = state.cart[key] ? state.cart[key].qty : 0;

  if (item.available === false) {
    return `
      <div class="inline-flex items-center min-h-[48px] px-5 rounded-full bg-surface-container-high text-on-surface-variant font-label text-label-md">
        ${escapeHtml(t('soldOut'))}
      </div>
    `;
  }

  const warmActive = currentVariant === 'Hangat';

  const variantPills = `
    <div class="inline-flex items-center rounded-full bg-surface-container p-1 border border-outline-variant shrink-0" role="group" aria-label="Pilih suhu">
      <button type="button" onclick="selectVariant('${escapeHtml(item.id)}', 'Hangat')" class="min-h-[40px] px-3.5 rounded-full font-label text-label-md transition-colors ${warmActive ? 'bg-espresso-dark text-on-espresso-dark' : 'text-on-surface'}">
        ${escapeHtml(t('warm'))}
      </button>
      <button type="button" onclick="selectVariant('${escapeHtml(item.id)}', 'Es')" class="min-h-[40px] px-3.5 rounded-full font-label text-label-md transition-colors ${!warmActive ? 'bg-espresso-dark text-on-espresso-dark' : 'text-on-surface'}">
        ${escapeHtml(t('iced'))}
      </button>
    </div>
  `;

  const actionControl =
    qtyInCart > 0
      ? `
      <div class="inline-flex items-center gap-2 rounded-full bg-espresso-dark text-on-espresso-dark p-1 min-h-[48px]">
        <button type="button" onclick="changeCartQty('${escapeHtml(item.id)}', '${escapeHtml(currentVariant)}', -1)" aria-label="Kurangi" class="w-10 h-10 rounded-full hover:bg-white/10 font-label text-headline-sm flex items-center justify-center">−</button>
        <span class="font-mono text-mono-price px-2 tabular-nums">${qtyInCart}</span>
        <button type="button" onclick="changeCartQty('${escapeHtml(item.id)}', '${escapeHtml(currentVariant)}', 1)" aria-label="Tambah" class="w-10 h-10 rounded-full bg-primary text-on-primary font-label text-headline-sm flex items-center justify-center">+</button>
      </div>
    `
      : `
      <button type="button" onclick="addToCart('${escapeHtml(item.id)}')" class="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-6 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 active:scale-[0.98] transition-all">
        <span>${escapeHtml(t('chooseBtn'))}</span>
      </button>
    `;

  return `
    <div class="flex flex-wrap items-center gap-gutter-sm pt-1">
      ${variantPills}
      ${actionControl}
    </div>
  `;
}

function renderIngredients(ingredients) {
  const list = Array.isArray(ingredients)
    ? ingredients
    : localizeField(ingredients, []);

  if (!Array.isArray(list)) return '';

  return list
    .map(
      (ing) => `
        <span class="inline-flex items-center px-3 py-1 rounded-full bg-herbal-container text-on-herbal-container font-label text-label-md">
          ${escapeHtml(ing)}
        </span>
      `
    )
    .join('');
}

function renderBestSeller() {
  const container = document.getElementById('best-seller');

  if (!container || !state.menuData || !state.menuData.items) {
    return;
  }

  const best =
    state.menuData.items.find((it) => it.isBestSeller)
    || state.menuData.items[0];

  if (!best) return;

  const name = localizeField(best.name);
  const benefit = localizeField(best.benefit);
  const caution = localizeField(best.caution);
  const fallbackSvg = 'images/' + best.id.replace('-', '_') + '.svg';

  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
      <div class="md:col-span-6 relative overflow-hidden rounded-lg border border-outline-variant/60">
        <img src="${escapeHtml(best.image)}" onerror="this.onerror=null;this.src='${escapeHtml(fallbackSvg)}'" alt="${escapeHtml(name)}" class="block w-full h-auto max-h-[520px] object-contain object-center bg-surface-container">
        <span role="status" class="absolute top-8 -right-11 w-44 rotate-45 inline-flex items-center justify-center gap-1 py-1.5 bg-primary text-on-primary border-y-2 border-hero-yellow shadow-md font-label text-label-md">
          <span class="material-symbols-outlined text-[16px] text-hero-yellow" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">star</span>
          <span>${escapeHtml(t('bestSellerBadge'))}</span>
        </span>
      </div>

      <div class="md:col-span-6 flex flex-col gap-gutter-md">
        <div class="flex items-baseline justify-between gap-gutter-md">
          <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">${escapeHtml(name)}</h2>
          <span class="font-mono text-mono-price text-primary tabular-nums shrink-0">${escapeHtml(formatRupiah(best.price))}</span>
        </div>

        <div class="flex flex-wrap gap-2">${renderIngredients(best.ingredients)}</div>

        <p class="font-body text-body-lg text-on-surface text-pretty max-w-prose">${escapeHtml(benefit)}</p>

        ${caution ? `<p class="font-body text-label-md text-on-surface-variant">${escapeHtml(t('cautionPrefix') + caution)}</p>` : ''}

        ${renderVariantAndCartControls(best)}
      </div>
    </div>
  `;
}

function renderMenuList() {
  const container = document.getElementById('menu-list');

  if (!container || !state.menuData || !state.menuData.items) {
    return;
  }

  const best = state.menuData.items.find((it) => it.isBestSeller);

  const restItems = state.menuData.items.filter(
    (it) => !best || it.id !== best.id
  );

  container.innerHTML = restItems
    .map((item, idx) => {
      const name = localizeField(item.name);
      const benefit = localizeField(item.benefit);
      const caution = localizeField(item.caution);
      const fallbackSvg = 'images/' + item.id.replace('-', '_') + '.svg';
      const photoRightOnDesktop = idx % 2 === 1;

      const divider = idx > 0
        ? '<div class="border-t border-outline-variant"></div>'
        : '';

      return `
        ${divider}

        <article class="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-center">
          <div class="md:col-span-5 ${photoRightOnDesktop ? 'md:order-2' : 'md:order-1'}">
            <img src="${escapeHtml(item.image)}" onerror="this.onerror=null;this.src='${escapeHtml(fallbackSvg)}'" alt="${escapeHtml(name)}" class="block w-full h-auto max-h-[420px] object-contain object-center bg-surface-container rounded-lg border border-outline-variant/50">
          </div>

          <div class="md:col-span-7 flex flex-col gap-gutter-sm md:gap-gutter-md ${photoRightOnDesktop ? 'md:order-1' : 'md:order-2'}">
            <div class="flex items-baseline justify-between gap-gutter-md">
              <h3 class="font-headline text-headline-md text-on-surface">${escapeHtml(name)}</h3>
              <span class="font-mono text-mono-price text-primary tabular-nums shrink-0">${escapeHtml(formatRupiah(item.price))}</span>
            </div>

            <div class="flex flex-wrap gap-2">${renderIngredients(item.ingredients)}</div>

            <p class="font-body text-body-lg text-on-surface text-pretty max-w-prose">${escapeHtml(benefit)}</p>

            ${caution ? `<p class="font-body text-label-md text-on-surface-variant">${escapeHtml(t('cautionPrefix') + caution)}</p>` : ''}

            ${renderVariantAndCartControls(item)}
          </div>
        </article>
      `;
    })
    .join('');
}

function renderHeaderAndFooter() {
  const branch = getBranch();
  const branchName = localizeField(branch.name, branch.id);
  const badge = document.getElementById('table-badge');

  if (badge) {
    badge.textContent = state.tableNo
      ? `${t('tableLabel')} ${state.tableNo} • ${branchName}`
      : branchName;
  }

  const brand = (state.menuData && state.menuData.brand) || {};
  const storyBody = document.getElementById('story-body');

  if (storyBody) {
    const fullStory = localizeField(brand.story);
    storyBody.textContent = fullStory.split(/\n\s*\n/)[0] || fullStory;
  }

  const addr = document.getElementById('footer-address');
  if (addr) addr.textContent = branch.address || '';

  const hrs = document.getElementById('footer-hours');
  if (hrs) hrs.textContent = localizeField(brand.hours);

  const ig = document.getElementById('footer-ig');

  if (ig) {
    ig.textContent = brand.instagram
      ? 'Instagram: ' + brand.instagram
      : '';
  }

  const baseWaText = state.tableNo
    ? `Halo Jamu Ginggang (${branchName}), saya di Meja ${state.tableNo}`
    : `Halo Jamu Ginggang (${branchName}), saya ingin bertanya/memesan jamu`;

  const waHref = buildWaLink(baseWaText);

  const footerWaBtn = document.getElementById('footer-wa-btn');
  if (footerWaBtn) footerWaBtn.href = waHref;

  const floatingWaBtn = document.getElementById('floating-wa-btn');
  if (floatingWaBtn) floatingWaBtn.href = waHref;
}

function renderStaticTexts() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  const chatInput = document.getElementById('chat-input');

  if (chatInput) {
    chatInput.placeholder = t('chatPlaceholder');
  }
}

function renderAll() {
  renderStaticTexts();
  renderHeaderAndFooter();
  renderBestSeller();
  renderMenuList();
  updateOrderBar();
}

/* Hanya produk yang tersedia dan diizinkan oleh data menu yang boleh direkomendasikan. */
function isEligibleAiItem(item) {
  if (!item || item.available === false) return false;
  if (item.dataStatus === 'perlu_konfirmasi') return false;

  const profile = item.recommendationProfile;

  return Boolean(profile && profile.eligible === true);
}

/* Pemeriksaan tanda bahaya. */
function isHighRiskMessage(message) {
  const q = String(message || '').toLowerCase();

  return /sesak|sulit bernapas|susah bernapas|difficulty breathing|shortness of breath|nyeri dada|chest pain|pingsan|fainting|kejang|seizure|sakit kepala mendadak|sakit kepala sangat hebat|demam tinggi|high fever|darah saat batuk|batuk darah|coughing blood|lemah sebelah|gangguan penglihatan mendadak/.test(q);
}

function hasMedicalCaution(message) {
  const q = String(message || '').toLowerCase();

  return /hamil|kehamilan|pregnant|menyusui|breastfeed|diabetes|kencing manis|gula darah|blood sugar|hipertensi|darah tinggi|high blood pressure|obat dokter|obat rutin|regular medication/.test(q);
}

/* Identifikasi kebutuhan pengguna agar rekomendasi menu tidak tertukar. */
function getRecommendationIntent(message) {
  const q = String(message || '').toLowerCase();

  if (isHighRiskMessage(q) || hasMedicalCaution(q)) {
    return 'medical-caution';
  }

  if (
    /batuk|cough/.test(q) &&
    /pilek|flu|common cold|runny nose|cold symptoms/.test(q)
  ) {
    return 'cough-cold';
  }

  if (/batuk|cough/.test(q)) {
    return 'cough';
  }

  if (/pilek|flu|common cold|runny nose|i have a cold/.test(q)) {
    return 'cold';
  }

  if (
    /sakit tenggorokan|tenggorokan sakit|tenggorokan tidak nyaman|radang tenggorokan|sore throat|throat pain|throat discomfort/.test(q)
  ) {
    return 'throat';
  }

  if (/kembung|begah|bloating|bloat|meriang|chills/.test(q)) {
    return 'bloating-chills';
  }

  if (/masuk angin|wind chill/.test(q)) {
    return 'masuk-angin';
  }

  /* Nyeri haid harus diperiksa sebelum aturan nyeri tubuh umum. */
  if (
    /nyeri haid|sakit haid|kram haid|kram menstruasi|menstruasi|dismenore|menstrual cramps?|period cramps?|period pain|menstrual pain|dysmenorrhea/.test(q)
  ) {
    return 'menstrual-pain';
  }

  /* Body Aches bahasa Inggris dan Pegal Linu bahasa Indonesia. */
  if (
    /pegal linu|pegal|otot tegang|body aches?|muscle aches?|muscle pain|body pain|sore muscles|stiff muscles|body feels sore|feel sore|feeling sore/.test(q)
  ) {
    return 'pegal';
  }

  if (/nafsu makan|kurang nafsu|appetite|low appetite/.test(q)) {
    return 'appetite';
  }

  if (/susah tidur|sulit tidur|insomnia|trouble sleeping|sleep problem/.test(q)) {
    return 'sleep';
  }

  if (/pencernaan|gangguan pencernaan|perut tidak nyaman|digestion|digestive/.test(q)) {
    return 'digestion';
  }

  if (/tanpa gula|bebas gula|minuman tanpa gula|sugar.?free|no sugar|without sugar/.test(q)) {
    return 'sugar-free';
  }

  if (/kulit|perawatan kulit|metabolisme|skin care|skin health|metabolism/.test(q)) {
    return 'skin-metabolism';
  }

  if (/ingin minuman hangat|minuman hangat|warm drink|something warm/.test(q)) {
    return 'warm-drink';
  }

  if (/segar|menyegarkan|refreshing|refreshment|fresh drink/.test(q)) {
    return 'refreshing';
  }

  if (/tourist|wisatawan|first.?time|pertama kali|visiting yogyakarta|berkunjung/.test(q)) {
    return 'tourist';
  }

  if (/pusing|sakit kepala|headache|dizzy|migraine/.test(q)) {
    return 'headache';
  }

  return 'unknown';
}

/* Pemetaan ID produk sesuai data Google Sheet. */
function getFallbackRecommendationIds(message) {
  const intent = getRecommendationIntent(message);

  const recommendations = {
    'cough-cold': ['wedang-jahe', 'watukan'],
    cough: ['wedang-jahe', 'watukan'],
    cold: ['wedang-jahe', 'watukan'],
    throat: ['wedang-jahe'],
    'masuk-angin': ['cabe-puyang'],
    'bloating-chills': ['wedang-jahe'],
    'menstrual-pain': ['kunyit-asam'],
    pegal: ['cabe-puyang'],
    appetite: ['temulawak'],
    sleep: ['beras-kencur-komplit'],
    digestion: ['kunyit-asam'],
    'sugar-free': ['pahitan'],
    'skin-metabolism': ['pahitan'],
    'warm-drink': ['cabe-puyang', 'wedang-jahe'],
    refreshing: ['kunyit-asam'],
    tourist: ['kunyit-asam', 'beras-kencur'],
  };

  return recommendations[intent] || [];
}

function buildFallbackRecommendationText(ids) {
  const names = ids
    .map((id) => getItemById(id))
    .filter(isEligibleAiItem)
    .map((item) => localizeField(item.name));

  if (!names.length) return '';

  if (state.lang === 'en') {
    return `As a menu option, Mbok suggests ${names.join(' and ')}. These are traditional drink choices, not medical treatments.`;
  }

  return `Sebagai pilihan minuman dari menu Jamu Ginggang, Mbok menyarankan ${names.join(' dan ')}. Ini merupakan pilihan minuman tradisional, bukan obat atau pengganti pemeriksaan medis.`;
}

function getAiCardWrapper(card) {
  if (aiCardWrapper && aiCardWrapper.isConnected) {
    return aiCardWrapper;
  }

  aiCardTemplate = card.cloneNode(true);
  aiCardWrapper = document.createElement('div');
  aiCardWrapper.className = 'flex flex-col gap-4';
  aiCardWrapper.id = 'ai-rec-cards-wrapper';

  card.parentNode.insertBefore(aiCardWrapper, card);
  aiCardWrapper.appendChild(card);

  return aiCardWrapper;
}

function fillAiCard(card, item, variant, index) {
  const imgEl = card.querySelector('#ai-rec-img');
  const nameEl = card.querySelector('#ai-rec-name');
  const priceEl = card.querySelector('#ai-rec-price');
  const addBtn = card.querySelector('#ai-rec-add');
  const waBtn = card.querySelector('#ai-rec-wa');

  const name = localizeField(item.name);
  const chosenVariant = variant || 'Hangat';
  const fallbackSvg = 'images/' + item.id.replace('-', '_') + '.svg';

  if (imgEl) {
    imgEl.src = item.image || fallbackSvg;

    imgEl.onerror = function () {
      this.onerror = null;
      this.src = fallbackSvg;
    };

    imgEl.alt = name;
  }

  if (nameEl) {
    nameEl.textContent =
      `${name} (${chosenVariant === 'Es' ? t('iced') : t('warm')})`;
  }

  if (priceEl) {
    priceEl.textContent = formatRupiah(item.price);
  }

  if (addBtn) {
    addBtn.textContent = t('addSuccess');

    addBtn.onclick = function () {
      addToCart(item.id, chosenVariant);
    };
  }

  const branch = getBranch();
  const branchName = localizeField(branch.name, branch.id);
  const itemName = localizeField(item.name, item.id);

  const waText = state.tableNo
    ? `Halo Jamu Ginggang (${branchName}), Meja ${state.tableNo} mau pesan 1x ${itemName} (${chosenVariant})`
    : `Halo Jamu Ginggang (${branchName}), mau pesan 1x ${itemName} (${chosenVariant})`;

  if (waBtn) {
    waBtn.href = buildWaLink(waText);
  }

  card.classList.remove('hidden');

  if (index > 0) {
    card.removeAttribute('id');

    card.querySelectorAll('[id]').forEach((el) => {
      el.removeAttribute('id');
    });
  }
}

function showAiReply({ replyText, itemId, itemIds, variant, note }) {
  const box = document.getElementById('ai-reply-box');
  const textEl = document.getElementById('ai-reply-text');
  const noteEl = document.getElementById('ai-reply-note');
  const originalCard = document.getElementById('ai-rec-card');

  if (box) box.classList.remove('hidden');
  if (textEl) textEl.textContent = replyText || '';

  if (noteEl) {
    if (note) {
      noteEl.textContent = note;
      noteEl.classList.remove('hidden');
    } else {
      noteEl.textContent = '';
      noteEl.classList.add('hidden');
    }
  }

  if (!originalCard) return;

  const wrapper = getAiCardWrapper(originalCard);

  Array.from(wrapper.children)
    .slice(1)
    .forEach((child) => child.remove());

  const requestedIds = Array.isArray(itemIds)
    ? itemIds
    : itemId
      ? [itemId]
      : [];

  const uniqueIds = [...new Set(requestedIds)].slice(0, 3);

  const eligibleItems = uniqueIds
    .map((id) => getItemById(id))
    .filter(isEligibleAiItem);

  if (!eligibleItems.length) {
    originalCard.classList.add('hidden');
    return;
  }

  eligibleItems.forEach((item, index) => {
    const card = index === 0
      ? originalCard
      : aiCardTemplate.cloneNode(true);

    if (index > 0) {
      wrapper.appendChild(card);
    }

    fillAiCard(card, item, variant || 'Hangat', index);
  });
}

/* Tombol keluhan cepat tetap melewati alur chat. */
function askQuick(topicKey) {
  if (topicKey === 'tourist' && state.lang === 'id') {
    setLang('en');
  }

  const prompt = QUICK_PROMPTS[topicKey] || QUICK_PROMPTS.pegal;
  const message = prompt[state.lang] || prompt.id;

  handleChatSubmit(null, message);
}

/* Jawaban lokal jika API tidak dapat diakses. */
function localFallbackReply(message) {
  const intent = getRecommendationIntent(message);

  const noMatch = {
    replyText: state.lang === 'en'
      ? 'Mbok does not have enough verified product information to recommend a specific jamu for that concern. I can help explain the menu, but please seek medical advice if symptoms are severe or persistent.'
      : 'Mbok belum punya informasi produk yang cukup terverifikasi untuk merekomendasikan jamu khusus bagi keluhan itu. Mbok bisa bantu menjelaskan menu, tetapi keluhan berat atau menetap sebaiknya diperiksa tenaga kesehatan.',
    itemIds: [],
    variant: 'Hangat',
    note: state.lang === 'en'
      ? 'Traditional drinks are not a substitute for medical care.'
      : 'Jamu tradisional bukan pengganti pemeriksaan atau pengobatan medis.',
  };

  if (intent === 'medical-caution') {
    return {
      ...noMatch,
      replyText: state.lang === 'en'
        ? 'For pregnancy, breastfeeding, diabetes, high blood pressure, or regular medication, please consult a doctor or pharmacist before consuming herbal products. Symptoms such as breathing difficulty or chest pain need prompt medical assessment.'
        : 'Untuk kehamilan, menyusui, diabetes, tekanan darah tinggi, atau penggunaan obat rutin, sebaiknya konsultasi dengan dokter atau apoteker sebelum mengonsumsi produk herbal. Keluhan seperti sesak atau nyeri dada perlu segera diperiksa tenaga kesehatan.',
    };
  }

  if (intent === 'cough-cold') {
    return {
      replyText: state.lang === 'en'
        ? 'For a traditional drink option, Mbok suggests Wedang Jahe and Watukan. These are traditional beverages, not medicines for coughs or colds.'
        : 'Untuk pilihan minuman tradisional, Mbok menyarankan Wedang Jahe dan Watukan. Keduanya merupakan minuman tradisional, bukan obat untuk batuk atau pilek.',
      itemIds: ['wedang-jahe', 'watukan'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'If symptoms worsen, persist, or are accompanied by breathing difficulty or high fever, seek medical care.'
        : 'Jika keluhan memburuk, menetap, atau disertai sesak maupun demam tinggi, periksa ke tenaga kesehatan.',
    };
  }

  if (intent === 'cough') {
    return {
      replyText: state.lang === 'en'
        ? 'For a traditional drink option, Mbok suggests Wedang Jahe and Watukan. They are not cough medicines or substitutes for medical assessment.'
        : 'Untuk pilihan minuman tradisional, Mbok menyarankan Wedang Jahe dan Watukan. Keduanya bukan obat batuk atau pengganti pemeriksaan medis.',
      itemIds: ['wedang-jahe', 'watukan'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'Seek medical advice if the cough persists or worsens.'
        : 'Jika batuk menetap atau memburuk, periksa ke tenaga kesehatan.',
    };
  }

  if (intent === 'cold') {
    return {
      replyText: state.lang === 'en'
        ? 'For a traditional drink option, Mbok suggests Wedang Jahe and Watukan. These drinks do not cure flu or the common cold.'
        : 'Untuk pilihan minuman tradisional, Mbok menyarankan Wedang Jahe dan Watukan. Minuman ini tidak menyembuhkan flu atau pilek.',
      itemIds: ['wedang-jahe', 'watukan'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'Rest and seek medical advice if symptoms are severe or persistent.'
        : 'Istirahat yang cukup dan periksa ke tenaga kesehatan jika keluhan berat atau menetap.',
    };
  }

  if (intent === 'throat') {
    return {
      replyText: state.lang === 'en'
        ? 'Mbok suggests Wedang Jahe as a warm traditional drink option for comfort. It is not a treatment for a sore throat.'
        : 'Mbok menyarankan Wedang Jahe sebagai pilihan minuman tradisional hangat untuk kenyamanan tenggorokan. Minuman ini bukan pengobatan sakit tenggorokan.',
      itemIds: ['wedang-jahe'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'Seek medical care for difficulty swallowing or breathing, high fever, or persistent symptoms.'
        : 'Jika sulit menelan atau bernapas, demam tinggi, atau keluhan menetap, periksa ke tenaga kesehatan.',
    };
  }

  if (intent === 'masuk-angin') {
    return {
      replyText: state.lang === 'en'
        ? 'For a traditional warming drink option, Mbok suggests Cabe Puyang. This is a traditional beverage, not a medical treatment.'
        : 'Untuk pilihan minuman tradisional yang memberikan sensasi hangat, Mbok menyarankan Cabe Puyang. Ini merupakan minuman tradisional, bukan pengobatan medis.',
      itemIds: ['cabe-puyang'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'If you have severe or persistent symptoms, seek medical advice.'
        : 'Jika keluhan berat atau menetap, sebaiknya periksa ke tenaga kesehatan.',
    };
  }

  if (intent === 'bloating-chills') {
    return {
      replyText: state.lang === 'en'
        ? 'For a traditional warm drink option, Mbok suggests Wedang Jahe. It is not a treatment for bloating or chills.'
        : 'Untuk pilihan minuman tradisional hangat, Mbok menyarankan Wedang Jahe. Minuman ini bukan pengobatan untuk kembung atau meriang.',
      itemIds: ['wedang-jahe'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'Seek medical advice if symptoms are severe, persistent, or accompanied by high fever or vomiting.'
        : 'Jika keluhan berat, menetap, atau disertai demam tinggi maupun muntah, periksa ke tenaga kesehatan.',
    };
  }

  /* Rekomendasi khusus nyeri haid. */
  if (intent === 'menstrual-pain') {
    return {
      replyText: state.lang === 'en'
        ? 'For a traditional drink option, Mbok suggests Kunyit Asam (iced). It is a traditional beverage, not a proven treatment for menstrual cramps or menstrual pain.'
        : 'Untuk pilihan minuman tradisional, Mbok menyarankan Kunyit Asam (Es). Ini merupakan minuman tradisional, bukan pengobatan yang terbukti untuk nyeri haid.',
      itemIds: ['kunyit-asam'],
      variant: 'Es',
      note: state.lang === 'en'
        ? 'If menstrual pain is severe, unusual, or persistent, consult a healthcare professional.'
        : 'Jika nyeri haid terasa berat, tidak biasa, atau menetap, konsultasikan dengan tenaga kesehatan.',
    };
  }

  if (intent === 'pegal') {
    return {
      replyText: state.lang === 'en'
        ? 'For a traditional drink after activities, Mbok suggests Cabe Puyang. This traditional drink is not a treatment for muscle pain.'
        : 'Untuk pilihan minuman tradisional setelah beraktivitas, Mbok menyarankan Cabe Puyang. Minuman tradisional ini bukan pengobatan untuk nyeri otot.',
      itemIds: ['cabe-puyang'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'Check the ingredients if you have dietary restrictions.'
        : 'Perhatikan komposisinya jika memiliki pantangan konsumsi.',
    };
  }

  if (intent === 'appetite') {
    return {
      replyText: state.lang === 'en'
        ? 'Temulawak is traditionally consumed as an herbal drink. It is not a treatment for appetite problems. Seek medical advice if the problem persists.'
        : 'Temulawak dikenal sebagai minuman herbal dalam penggunaan tradisional. Ini bukan pengobatan untuk masalah nafsu makan. Jika keluhan menetap, sebaiknya periksa ke tenaga kesehatan.',
      itemIds: ['temulawak'],
      variant: 'Hangat',
      note: '',
    };
  }

  if (intent === 'sleep') {
    return {
      replyText: state.lang === 'en'
        ? 'Mbok suggests Beras Kencur Komplit as a traditional drink option. It is not a sleep aid or a treatment for insomnia. If the problem continues, consider consulting a healthcare professional.'
        : 'Mbok menyarankan Beras Kencur Komplit sebagai pilihan minuman tradisional. Minuman ini bukan obat tidur atau pengobatan insomnia. Jika keluhan berlanjut, pertimbangkan untuk berkonsultasi dengan tenaga kesehatan.',
      itemIds: ['beras-kencur-komplit'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'Traditional drinks are not a substitute for medical care.'
        : 'Minuman tradisional bukan pengganti pemeriksaan atau pengobatan medis.',
    };
  }

  if (intent === 'digestion') {
    return {
      replyText: state.lang === 'en'
        ? 'Mbok suggests Kunyit Asam as a traditional drink option. Please check its ingredients and sugar content before ordering.'
        : 'Mbok menyarankan Kunyit Asam sebagai pilihan minuman tradisional. Perhatikan bahan dan kandungan gulanya sebelum memesan.',
      itemIds: ['kunyit-asam'],
      variant: 'Es',
      note: state.lang === 'en'
        ? 'This is a traditional beverage, not a treatment for digestive disorders.'
        : 'Ini merupakan minuman tradisional, bukan pengobatan gangguan pencernaan.',
    };
  }

  if (intent === 'sugar-free') {
    return {
      replyText: state.lang === 'en'
        ? 'Mbok can show Pahitan as a traditional menu option. However, please confirm the actual ingredients and sugar content with the shop before ordering.'
        : 'Mbok bisa menunjukkan Pahitan sebagai pilihan minuman tradisional dari menu. Namun, mohon konfirmasi bahan dan kandungan gula sebenarnya kepada pihak Jamu Ginggang sebelum memesan.',
      itemIds: ['pahitan'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'Do not assume this product is sugar-free or use it to control blood sugar. It is not a diabetes treatment.'
        : 'Jangan langsung menganggap produk ini bebas gula atau menggunakannya untuk mengontrol gula darah. Pahitan bukan pengobatan diabetes.',
    };
  }

  if (intent === 'skin-metabolism') {
    return {
      replyText: state.lang === 'en'
        ? 'Pahitan has a traditional-use association with skin and metabolism. This does not establish that it treats skin conditions or metabolic disorders.'
        : 'Pahitan memiliki kaitan penggunaan tradisional dengan perawatan kulit dan metabolisme. Hal ini tidak membuktikan bahwa Pahitan dapat mengobati masalah kulit atau gangguan metabolisme.',
      itemIds: ['pahitan'],
      variant: 'Hangat',
      note: state.lang === 'en'
        ? 'Please check the ingredients and consult a healthcare professional for medical concerns.'
        : 'Periksa komposisinya dan konsultasikan dengan tenaga kesehatan jika memiliki keluhan medis.',
    };
  }

  if (intent === 'warm-drink') {
    return {
      replyText: state.lang === 'en'
        ? 'For a warm traditional drink, Mbok suggests Cabe Puyang or Wedang Jahe from the menu.'
        : 'Untuk pilihan minuman tradisional hangat, Mbok menyarankan Cabe Puyang atau Wedang Jahe dari menu.',
      itemIds: ['cabe-puyang', 'wedang-jahe'],
      variant: 'Hangat',
      note: '',
    };
  }

  if (intent === 'refreshing') {
    return {
      replyText: state.lang === 'en'
        ? 'For a refreshing traditional drink, Mbok suggests Kunyit Asam. Please note that it contains palm sugar according to the menu ingredients.'
        : 'Untuk pilihan minuman tradisional yang menyegarkan, Mbok menyarankan Kunyit Asam. Perlu diperhatikan bahwa komposisi menu mencantumkan gula aren.',
      itemIds: ['kunyit-asam'],
      variant: 'Es',
      note: '',
    };
  }

  if (intent === 'tourist') {
    return {
      replyText: state.lang === 'en'
        ? 'Welcome to Yogyakarta! For a first taste of traditional jamu, Mbok suggests Kunyit Asam and Beras Kencur from the menu.'
        : 'Sugeng rawuh di Yogyakarta! Untuk mencoba jamu tradisional, Mbok menyarankan Kunyit Asam dan Beras Kencur dari menu.',
      itemIds: ['kunyit-asam', 'beras-kencur'],
      variant: 'Es',
      note: state.lang === 'en'
        ? 'Please check the ingredients if you have allergies or dietary restrictions.'
        : 'Perhatikan komposisi jika memiliki alergi atau pantangan konsumsi.',
    };
  }

  if (intent === 'headache') {
    return {
      ...noMatch,
      replyText: state.lang === 'en'
        ? 'Dizziness or headaches can have various causes. Rest and drink enough water. If symptoms are sudden, severe, persistent, or accompanied by vision changes or weakness, seek medical care.'
        : 'Pusing atau sakit kepala dapat memiliki berbagai penyebab. Coba istirahat dan cukup minum. Jika mendadak sangat berat, menetap, atau disertai gangguan penglihatan maupun kelemahan tubuh, segera periksa.',
    };
  }

  if (/kurang enak badan|badan tidak enak|tidak enak badan|lemas|unwell|not feeling well/.test(String(message || '').toLowerCase())) {
    return {
      ...noMatch,
      replyText: state.lang === 'en'
        ? 'Sorry you are not feeling well. Could you tell Mbok which symptom is most noticeable, such as dizziness, cough, sore throat, aches, or nausea?'
        : 'Waduh, semoga lekas membaik ya. Boleh ceritakan keluhan yang paling terasa—misalnya pusing, batuk, tenggorokan tidak nyaman, pegal, mual, atau keluhan lain? Mbok bantu cek pilihan menu yang informasinya sesuai.',
    };
  }

  return noMatch;
}

/* Input chat, tombol cepat, dan input suara menggunakan alur yang sama. */
async function handleChatSubmit(event, messageOverride) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');

  const message = String(
    messageOverride !== undefined
      ? messageOverride
      : input
        ? input.value
        : ''
  ).trim();

  if (!message) return;

  if (input) input.value = '';
  if (sendBtn) sendBtn.disabled = true;

  showAiReply({
    replyText: t('loadingAi'),
    itemIds: [],
  });

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        lang: state.lang,
        branch: state.branchKey,
        tableNo: state.tableNo,
        sessionId: state.sessionId,
        history: state.chatHistory.slice(-4),
      }),
    });

    if (!res.ok) {
      throw new Error('API unavailable');
    }

    const data = await res.json();

    if (!data || !data.reply) {
      throw new Error('Invalid AI payload');
    }

    const intent = getRecommendationIntent(message);
    const deterministicFallback = localFallbackReply(message);

    const hasDeterministicRule =
      intent !== 'unknown' &&
      intent !== 'medical-caution';

    let recommendedIds;
    let replyText;
    let cautionNote;

    if (hasDeterministicRule) {
      recommendedIds = deterministicFallback.itemIds || [];
      replyText = deterministicFallback.replyText;
      cautionNote = deterministicFallback.note || '';
    } else if (intent === 'medical-caution') {
      recommendedIds = [];
      replyText = deterministicFallback.replyText;
      cautionNote = deterministicFallback.note || '';
    } else {
      const serverIds = Array.isArray(data.recommendedItemIds)
        ? data.recommendedItemIds
        : data.recommendedItemId
          ? [data.recommendedItemId]
          : [];

      recommendedIds = serverIds;
      replyText = data.reply;
      cautionNote = data.cautionNote || '';

      if (!recommendedIds.length) {
        recommendedIds = getFallbackRecommendationIds(message);

        const fallbackText =
          buildFallbackRecommendationText(recommendedIds);

        if (fallbackText) {
          replyText += '\n\n' + fallbackText;
        }
      }
    }

    recommendedIds = [...new Set(recommendedIds)]
      .filter((id) => isEligibleAiItem(getItemById(id)))
      .slice(0, 3);

    state.chatHistory.push({
      role: 'user',
      text: message,
    });

    state.chatHistory.push({
      role: 'assistant',
      text: replyText,
    });

    state.chatHistory = state.chatHistory.slice(-8);

    showAiReply({
      replyText,
      itemIds: recommendedIds,
      variant: deterministicFallback.variant || data.recommendedVariant || 'Hangat',
      note: cautionNote || (
        recommendedIds.length
          ? state.lang === 'en'
            ? 'Traditional drinks are not a substitute for medical care.'
            : 'Jamu tradisional bukan pengganti pemeriksaan atau pengobatan medis.'
          : ''
      ),
    });
  } catch {
    const fallback = localFallbackReply(message);

    let fallbackIds = fallback.itemIds || [];

    if (!fallbackIds.length) {
      fallbackIds = getFallbackRecommendationIds(message);
    }

    fallbackIds = [...new Set(fallbackIds)]
      .filter((id) => isEligibleAiItem(getItemById(id)))
      .slice(0, 3);

    let replyText = fallback.replyText || '';

    if (!fallback.itemIds && fallbackIds.length) {
      const fallbackText =
        buildFallbackRecommendationText(fallbackIds);

      if (fallbackText) {
        replyText += '\n\n' + fallbackText;
      }
    }

    showAiReply({
      replyText,
      itemIds: fallbackIds,
      variant: fallback.variant || 'Hangat',
      note: fallback.note || '',
    });
  } finally {
    if (sendBtn) {
      sendBtn.disabled = false;
    }
  }
}

function toggleVoiceInput() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    showAiReply({
      replyText: t('voiceUnsupported'),
      itemIds: [],
    });

    return;
  }

  const micBtn = document.getElementById('mic-btn');
  const input = document.getElementById('chat-input');
  const recognition = new SpeechRecognition();

  recognition.lang =
    state.lang === 'en'
      ? 'en-US'
      : state.lang === 'zh'
        ? 'zh-CN'
        : 'id-ID';

  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  if (micBtn) {
    micBtn.classList.add('bg-primary', 'text-on-primary');
  }

  if (input) {
    input.placeholder = t('listeningVoice');
  }

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;

    if (input) {
      input.value = transcript;
    }

    handleChatSubmit(null, transcript);
  };

  recognition.onerror = function () {
    if (input) {
      input.placeholder = t('chatPlaceholder');
    }
  };

  recognition.onend = function () {
    if (micBtn) {
      micBtn.classList.remove('bg-primary', 'text-on-primary');
    }

    if (input) {
      input.placeholder = t('chatPlaceholder');
    }
  };

  recognition.start();
}

async function loadMenuData() {
  try {
    const apiRes = await fetch('/api/menu');

    if (apiRes.ok) {
      state.menuData = await apiRes.json();
      return;
    }
  } catch {}

  const localRes = await fetch('data/menu.json');
  state.menuData = await localRes.json();
}

async function init() {
  detectInitialSettings();
  await loadMenuData();
  setLang(state.lang);
}

init();
