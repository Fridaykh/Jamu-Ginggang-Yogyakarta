/* Jamu Ginggang Frontend Controller (Mobile + Desktop Responsive, Rp 0 Hybrid AI) */

const UI_TEXT = {
  id: {
    navBestSeller: 'Best Seller',
    navMenu: 'Buku Menu',
    navStory: 'Sejak 1950',
    heroGreeting: 'Sugeng rawuh! Badan sampeyan rasane piye hari ini?',
    heroSubtitle: 'Asisten Herbal Warisan 1950 — Pilih keluhan Anda atau tanyakan langsung ke Mbok Jamu.',
    mbokBadge: 'Tanya Mbok Jamu',
    mbokCaption: 'Panduan Jamu Tradisional Sejak 1950',
    chatPlaceholder: 'Ceritakan keluhan Anda...',
    chipPegal: 'Pegal Linu',
    chipAngin: 'Masuk Angin',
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
    heroSubtitle: 'Heritage Herbal Guide Since 1950 — Pick a feeling below or ask Mbok Jamu directly.',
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

const QUICK_RECOMMENDATIONS = {
  pegal: {
    itemId: 'beras-kencur',
    variant: 'Hangat',
    reply: {
      id: 'Untuk badan pegal tanpa rasa pedas, Mbok sarankan Beras Kencur hangat. Rasanya lembut, manis hangat, dan nyaman di perut.',
      en: 'For body aches without spiciness, Mbok recommends warm Beras Kencur. Smooth, mildly sweet, and gentle on the stomach.',
      zh: '若身体酸痛且不喜欢辛辣，建议选择温热的 Beras Kencur，口感柔和微甜。',
    },
  },
  masukAngin: {
    itemId: null,
    variant: 'Hangat',
    reply: {
      id: 'Untuk kembung atau badan terasa tidak enak, Mbok perlu tahu gejala lain yang dirasakan. Menu saat ini belum memiliki informasi produk yang cukup untuk rekomendasi khusus. Ceritakan keluhan yang paling terasa ya.',
      en: 'For bloating or feeling unwell, Mbok needs to know more about your symptoms. The current menu does not have enough verified information for a specific recommendation.',
      zh: '若感到腹胀或身体不适，Mbok 需要了解更多症状。目前菜单没有足够可靠的信息来提供针对性推荐。',
    },
  },
  susahTidur: {
    itemId: null,
    variant: 'Hangat',
    reply: {
      id: 'Untuk membantu tubuh lebih nyaman sebelum tidur, Mbok belum menemukan produk dalam menu yang informasinya cukup terverifikasi untuk direkomendasikan khusus. Bila sulit tidur terus berulang, cari tahu penyebabnya dan konsultasikan dengan tenaga kesehatan.',
      en: 'For comfort before sleep, the current menu does not have enough verified information for a specific jamu recommendation.',
      zh: '若想在睡前放松，目前菜单尚无足够可靠的信息可作针对性草本饮品推荐。',
    },
  },
  nafsuMakan: {
    itemId: 'temulawak',
    variant: 'Hangat',
    reply: {
      id: 'Untuk membantu menjaga daya tahan tubuh dan menambah nafsu makan secara alami, paling pas minum Temulawak.',
      en: 'To naturally support appetite and daily vitality, Temulawak (Javanese curcuma) is our classic choice.',
      zh: '若想增进食欲并保持精力，经典的爪哇姜黄饮 Temulawak 是很好的选择。',
    },
  },
  tourist: {
    itemId: 'kunyit-asam',
    variant: 'Es',
    reply: {
      id: 'Sugeng rawuh! Untuk pertama kali mencoba jamu, Kunyit Asam paling ramah di lidah—segar, manis-asam alami, dan jadi favorit pengunjung.',
      en: 'Welcome! For first-time visitors, Kunyit Asam (Turmeric Tamarind) is our #1 Best Seller—refreshing, tangy-sweet, and never bitter!',
      zh: '欢迎！初次体验传统草本饮品，最推荐我们的招牌热销 Kunyit Asam（姜黄罗望子），酸甜爽口不苦涩！',
    },
  },
};

const state = {
  lang: 'id',
  branchKey: 'jogja',
  tableNo: '',
  menuData: null,
  cart: {}, // key: `${itemId}__${variant}`, value: { id, variant, qty, price }
  selectedVariant: {}, // per item id: 'Hangat' | 'Es'
  sessionId: '',
  chatHistory: [],
};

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
  // Jamu Ginggang has one location only: Yogyakarta.
  state.branchKey = 'jogja';

  const meja = params.get('meja');
  state.tableNo = meja ? meja.replace(/[^a-zA-Z0-9-]/g, '').slice(0, 10) : '';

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
  } else if (!browserLang.startsWith('id') && !browserLang.startsWith('ms') && !browserLang.startsWith('jv')) {
    state.lang = 'en';
  } else {
    state.lang = 'id';
  }

  state.sessionId = getOrCreateSessionId();
}

function t(key) {
  return (UI_TEXT[state.lang] && UI_TEXT[state.lang][key]) || UI_TEXT.id[key] || key;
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
    name: { id: 'Yogyakarta', en: 'Yogyakarta', zh: '日惹' },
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
  const waNumber = String(branch.whatsapp || '6281234567890').replace(/[^0-9]/g, '');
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
  if (!state.menuData || !state.menuData.branches || !state.menuData.branches[branchKey]) return;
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
    state.cart[key] = { id: itemId, variant, qty: 0, price: Number(item.price || 0) };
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
  const entries = Object.values(state.cart);
  const totalQty = entries.reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = entries.reduce((sum, entry) => sum + entry.qty * entry.price, 0);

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
  const locationLabel = state.tableNo ? `${t('tableLabel')} ${state.tableNo} (${branchName})` : branchName;

  document.getElementById('order-summary-text').textContent = `${totalQty} ${t('itemUnit')} • ${formatRupiah(totalPrice)}`;
  document.getElementById('order-detail-text').textContent = `${locationLabel} • ${t('readyToKitchen')}`;

  const itemLines = entries.map((entry) => {
    const item = getItemById(entry.id);
    const name = item ? item.name.id : entry.id;
    const tempLabel = entry.variant === 'Es' ? 'Es' : 'Hangat';
    return `- ${entry.qty}x ${name} (${tempLabel}) = ${formatRupiah(entry.qty * entry.price)}`;
  });

  const waMessage = [
    `Halo Jamu Ginggang (${branchName})!`,
    state.tableNo ? `Lokasi: Meja ${state.tableNo}` : 'Lokasi: Pesan Langsung',
    '',
    'Pesanan:',
    ...itemLines,
    '',
    `Total: ${formatRupiah(totalPrice)}`,
  ].join('\n');

  document.getElementById('order-wa-link').href = buildWaLink(waMessage);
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

  return `<div class="flex flex-wrap items-center gap-gutter-sm pt-1">${variantPills}${actionControl}</div>`;
}

function renderIngredients(ingredients) {
  const list = Array.isArray(ingredients) ? ingredients : localizeField(ingredients, []);
  if (!Array.isArray(list)) return '';
  return list
    .map(
      (ing) =>
        `<span class="inline-flex items-center px-3 py-1 rounded-full bg-herbal-container text-on-herbal-container font-label text-label-md">${escapeHtml(ing)}</span>`
    )
    .join('');
}

function renderBestSeller() {
  const container = document.getElementById('best-seller');
  if (!container || !state.menuData || !state.menuData.items) return;

  const best = state.menuData.items.find((it) => it.isBestSeller) || state.menuData.items[0];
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
  if (!container || !state.menuData || !state.menuData.items) return;

  const best = state.menuData.items.find((it) => it.isBestSeller);
  const restItems = state.menuData.items.filter((it) => !best || it.id !== best.id);

  container.innerHTML = restItems
    .map((item, idx) => {
      const name = localizeField(item.name);
      const benefit = localizeField(item.benefit);
      const caution = localizeField(item.caution);
      const fallbackSvg = 'images/' + item.id.replace('-', '_') + '.svg';
      const photoRightOnDesktop = idx % 2 === 1;

      const divider = idx > 0 ? '<div class="border-t border-outline-variant"></div>' : '';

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
    badge.textContent = state.tableNo ? `${t('tableLabel')} ${state.tableNo} • ${branchName}` : branchName;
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
  if (ig) ig.textContent = brand.instagram ? 'Instagram: ' + brand.instagram : '';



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
  if (chatInput) chatInput.placeholder = t('chatPlaceholder');
}

function renderAll() {
  renderStaticTexts();
  renderHeaderAndFooter();
  renderBestSeller();
  renderMenuList();
  updateOrderBar();
}

function showAiReply({ replyText, itemId, variant, note }) {
  const box = document.getElementById('ai-reply-box');
  const textEl = document.getElementById('ai-reply-text');
  const noteEl = document.getElementById('ai-reply-note');
  const card = document.getElementById('ai-rec-card');

  box.classList.remove('hidden');
  textEl.textContent = replyText;

  if (note) {
    noteEl.textContent = note;
    noteEl.classList.remove('hidden');
  } else {
    noteEl.classList.add('hidden');
  }

  const item = itemId ? getItemById(itemId) : null;
  if (item) {
    const name = localizeField(item.name);
    const chosenVariant = variant || 'Hangat';
    const fallbackSvg = 'images/' + item.id.replace('-', '_') + '.svg';
    const imgEl = document.getElementById('ai-rec-img');
    imgEl.src = item.image;
    imgEl.onerror = function () {
      this.onerror = null;
      this.src = fallbackSvg;
    };
    imgEl.alt = name;

    document.getElementById('ai-rec-name').textContent = `${name} (${chosenVariant === 'Es' ? t('iced') : t('warm')})`;
    document.getElementById('ai-rec-price').textContent = formatRupiah(item.price);

    const addBtn = document.getElementById('ai-rec-add');
    addBtn.textContent = t('addSuccess');
    addBtn.onclick = function () {
      addToCart(item.id, chosenVariant);
    };

    const branch = getBranch();
    const branchName = localizeField(branch.name, branch.id);
    const waText = state.tableNo
      ? `Halo Jamu Ginggang (${branchName}), Meja ${state.tableNo} mau pesan 1x ${item.name.id} (${chosenVariant})`
      : `Halo Jamu Ginggang (${branchName}), mau pesan 1x ${item.name.id} (${chosenVariant})`;
    document.getElementById('ai-rec-wa').href = buildWaLink(waText);

    card.classList.remove('hidden');
  } else {
    card.classList.add('hidden');
  }
}

function askQuick(topicKey) {
  if (topicKey === 'tourist' && state.lang === 'id') {
    setLang('en');
  }
  const rec = QUICK_RECOMMENDATIONS[topicKey] || QUICK_RECOMMENDATIONS.pegal;
  const replyText = rec.reply[state.lang] || rec.reply.id;
  const item = getItemById(rec.itemId);
  const caution = item ? localizeField(item.caution) : '';
  showAiReply({
    replyText,
    itemId: rec.itemId,
    variant: rec.variant,
    note: caution ? t('cautionPrefix') + caution : '',
  });
}

function localFallbackReply(message) {
  const q = message.toLowerCase();
  const noMatch = {
    replyText: state.lang === 'en'
      ? 'Mbok does not have enough verified product information to recommend a specific jamu for that concern. I can help explain the menu, but please seek medical advice if symptoms are severe or persistent.'
      : 'Mbok belum punya informasi produk yang cukup terverifikasi untuk merekomendasikan jamu khusus bagi keluhan itu. Mbok bisa bantu jelaskan menu, tetapi keluhan berat atau menetap sebaiknya diperiksa tenaga kesehatan.',
    itemId: null,
    variant: 'Hangat',
    note: state.lang === 'en' ? 'Traditional drinks are not a substitute for medical care.' : 'Jamu tradisional bukan pengganti pemeriksaan atau pengobatan medis.',
  };

  if (/hamil|pregnant|menyusui|breastfeed|diabetes|kencing manis|gula darah|hipertensi|darah tinggi|obat dokter|obat rutin/.test(q)) {
    return {
      ...noMatch,
      replyText: state.lang === 'en'
        ? 'For pregnancy, breastfeeding, diabetes, high blood pressure, or regular medication, please consult a doctor or pharmacist before consuming herbal products.'
        : 'Untuk kehamilan, menyusui, diabetes, tekanan darah tinggi, atau penggunaan obat rutin, sebaiknya konsultasi dengan dokter atau apoteker sebelum mengonsumsi produk herbal.',
    };
  }
  if (/sesak|sulit bernapas|nyeri dada|pingsan|kejang|sakit kepala mendadak|demam tinggi|darah saat batuk/.test(q)) {
    return { ...noMatch, replyText: 'Keluhan yang Anda sebutkan perlu segera diperiksa tenaga kesehatan. Jangan mengandalkan jamu untuk menangani kondisi tersebut.' };
  }
  if (/pusing|sakit kepala|headache|dizzy|migraine/.test(q)) {
    return { ...noMatch, replyText: 'Untuk pusing atau sakit kepala, Mbok belum bisa menentukan jamu yang tepat karena penyebabnya beragam. Coba istirahat dan cukup minum; bila mendadak sangat berat, disertai gangguan penglihatan, lemah sebelah, muntah hebat, atau tidak membaik, segera periksa.' };
  }
  if (/batuk|cough/.test(q)) {
    if (/sesak|darah|nyeri dada|demam tinggi/.test(q)) return { ...noMatch, replyText: 'Batuk disertai sesak, darah, nyeri dada, atau demam tinggi perlu segera diperiksa tenaga kesehatan. Jangan mengandalkan jamu untuk menanganinya.' };
    return { replyText: 'Beras Kencur mengandung kencur yang dikenal dalam penggunaan tradisional untuk keluhan batuk ringan. Ini hanya minuman tradisional pendamping, bukan obat batuk atau pengganti pemeriksaan.', itemId: 'beras-kencur', variant: 'Hangat', note: 'Jika batuk menetap, memburuk, atau disertai tanda bahaya, periksa ke tenaga kesehatan.' };
  }
  if (/nyeri haid berat|haid parah|kram haid berat/.test(q)) return { ...noMatch, replyText: 'Nyeri haid yang berat sebaiknya diperiksa tenaga kesehatan. Jamu bukan pengganti pemeriksaan atau obat yang diperlukan.' };
  if (/nyeri haid|kram haid|menstruasi|period cramps|menstrual pain/.test(q)) {
    return {
      replyText: 'Untuk keluhan ringan saat menstruasi, Kunyit Asam dikenal sebagai minuman tradisional yang menyegarkan. Minuman ini bukan obat pereda nyeri; jika nyeri berat atau berulang, periksakan diri ya.',
      itemId: 'kunyit-asam',
      variant: 'Es',
      note: 'Mengandung gula aren; komposisi dan kecocokan perlu diperhatikan.',
    };
  }
  if (/pegal|pegal linu|otot tegang|capek|cape|lelah|kecapekan|tired|fatigue|body ache|stiff|酸痛/.test(q)) {
    return {
      replyText: 'Beras Kencur secara tradisional dikonsumsi setelah beraktivitas. Ini minuman tradisional, bukan pengobatan untuk nyeri otot.',
      itemId: 'beras-kencur',
      variant: 'Hangat',
      note: 'Mengandung gula aren.',
    };
  }
  if (/masuk angin|angin|kembung|mual|cold|bloat|chill|受凉|腹胀/.test(q)) {
    return { ...noMatch, replyText: 'Untuk kembung, mual, atau masuk angin, Mbok perlu tahu gejala yang paling terasa. Belum ada produk dengan informasi yang cukup untuk Mbok rekomendasikan secara khusus. Apakah Anda juga merasa mual, perut begah, atau badan terasa dingin?' };
  }
  if (/tenggorokan|throat|sore throat/.test(q)) {
    return { ...noMatch, replyText: 'Untuk sakit tenggorokan, Mbok belum menemukan produk dalam menu yang komposisi dan kecocokannya cukup terverifikasi untuk direkomendasikan khusus. Minuman hangat dan cukup cairan dapat membantu kenyamanan; bila sulit menelan atau bernapas, demam tinggi, atau keluhan menetap, periksa ke tenaga kesehatan.' };
  }
  if (/nafsu makan|appetite/.test(q)) {
    return {
      replyText: 'Temulawak secara tradisional digunakan sebagai minuman herbal untuk membantu menjaga selera makan. Jika keluhan menetap, sebaiknya periksa ke tenaga kesehatan.',
      itemId: 'temulawak',
      variant: 'Hangat',
    };
  }
  if (/kurang enak badan|badan tidak enak|tidak enak badan|meriang|lemas|unwell|not feeling well/.test(q)) {
    return { ...noMatch, replyText: 'Waduh, semoga lekas membaik ya. Boleh ceritakan keluhan yang paling terasa—misalnya pusing, batuk, tenggorokan tidak nyaman, pegal, mual, atau keluhan lain? Mbok bantu cek pilihan menu yang informasinya sesuai.' };
  }
  return noMatch;
}

async function handleChatSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  const message = input.value.trim();
  if (!message) return;

  input.value = '';
  sendBtn.disabled = true;
  showAiReply({ replyText: t('loadingAi'), itemId: null });

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        lang: state.lang,
        branch: state.branchKey,
        tableNo: state.tableNo,
        sessionId: state.sessionId,
        history: state.chatHistory.slice(-4),
      }),
    });

    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    if (!data || !data.reply) throw new Error('Invalid AI payload');

    state.chatHistory.push({ role: 'user', text: message });
    state.chatHistory.push({ role: 'assistant', text: data.reply });

    showAiReply({
      replyText: data.reply,
      itemId: data.recommendedItemId || null,
      variant: data.recommendedVariant || 'Hangat',
      note: data.cautionNote || '',
    });
  } catch {
    const fb = localFallbackReply(message);
    showAiReply(fb);
  } finally {
    sendBtn.disabled = false;
  }
}

function toggleVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showAiReply({ replyText: t('voiceUnsupported'), itemId: null });
    return;
  }

  const micBtn = document.getElementById('mic-btn');
  const input = document.getElementById('chat-input');
  const recognition = new SpeechRecognition();
  recognition.lang = state.lang === 'en' ? 'en-US' : state.lang === 'zh' ? 'zh-CN' : 'id-ID';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  micBtn.classList.add('bg-primary', 'text-on-primary');
  input.placeholder = t('listeningVoice');

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    input.value = transcript;
    handleChatSubmit(new Event('submit'));
  };

  recognition.onerror = function () {
    input.placeholder = t('chatPlaceholder');
  };

  recognition.onend = function () {
    micBtn.classList.remove('bg-primary', 'text-on-primary');
    input.placeholder = t('chatPlaceholder');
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
