
const { loadMenu } = require('./_lib/menuLoader');

const sessionHits = new Map();
const MAX_MESSAGES_PER_SESSION_HOUR = 12;
const HOUR_MS = 60 * 60 * 1000;

function checkSessionRateLimit(sessionId) {
  const key = String(sessionId || 'anon').slice(0, 64);
  const now = Date.now();
  const prev = sessionHits.get(key) || [];
  const fresh = prev.filter((ts) => now - ts < HOUR_MS);

  if (fresh.length >= MAX_MESSAGES_PER_SESSION_HOUR) {
    sessionHits.set(key, fresh);
    return false;
  }

  fresh.push(now);
  sessionHits.set(key, fresh);
  return true;
}

function buildSystemInstruction(menu, lang) {
  const availableItems = (menu.items || [])
    .filter((it) => it.available !== false)
    .map((it) => ({
      id: it.id,
      name: it.name.id,
      price: it.price,
      ingredients:
        it.ingredients && Array.isArray(it.ingredients.id)
          ? it.ingredients.id
          : [],
      benefit: it.benefit ? it.benefit.id : '',
      caution: it.caution ? it.caution.id : '',
      recommendationProfile: it.recommendationProfile || {
        eligible: false,
        symptoms: [],
        traditionalUse: 'Belum ada informasi cukup untuk rekomendasi.',
        note: 'Konfirmasi kepada peracik.',
      },
      dataStatus: it.dataStatus || 'perlu_konfirmasi',
      isBestSeller: Boolean(it.isBestSeller),
    }));

  return [
    'Kamu adalah "Mbok Jamu", pemandu menu herbal yang ramah dari Jamu Ginggang di Yogyakarta.',
    'ATURAN WAJIB:',
    '1. Jawab dalam bahasa yang dipakai pelanggan (Indonesia, Inggris, atau Mandarin sesuai konteks/UI).',
    '2. Gunakan kalimat pendek, sopan, hangat, dan mudah dipahami.',
    '3. HANYA sebut produk yang ada di MENU TERSEDIA. Jangan mengarang nama, komposisi, harga, aturan minum, atau manfaat.',
    '4. Jangan mendiagnosis penyakit dan jangan menyatakan jamu menyembuhkan, mengobati, mencegah, atau menggantikan obat.',
    '5. Pahami maksud pelanggan dari bahasa sehari-hari, bukan hanya kata kunci. Kenali sinonim, kalimat tidak baku, typo, bahasa percakapan, dan ungkapan tidak langsung dalam bahasa Indonesia maupun Inggris.',
    '6. Contoh pemahaman keluhan: "badan remuk", "habis kerja capek banget", "my body feels exhausted", dan "I feel sore" dapat menunjukkan pegal atau kelelahan. Cocokkan dengan profil produk sebelum merekomendasikan.',
    '7. Kenali juga kebutuhan berdasarkan keinginan minuman, bukan hanya keluhan: "pengen yang seger", "haus dan ingin yang menyegarkan", "something refreshing", atau "I want a refreshing traditional drink" dapat diarahkan ke Kunyit Asam jika tersedia. Permintaan minuman hangat dapat dicocokkan dengan karakteristik menu yang tersedia.',
    '8. Untuk wisatawan atau pelanggan yang ingin mencoba jamu khas Yogyakarta, tawarkan maksimal 2 pilihan dari menu yang tersedia. Jelaskan rasa, bahan, dan karakteristik berdasarkan data menu, bukan klaim khasiat.',
    '9. Bedakan keinginan minuman dengan permintaan pengobatan. Jika pelanggan sakit kepala tetapi secara jelas meminta minuman segar, pilihan minuman boleh ditawarkan sebagai minuman biasa, bukan untuk mengatasi sakit kepala. Jangan merekomendasikan jamu sebagai pengobatan pusing, anemia atau kurang darah, tekanan darah rendah, maupun penyakit lainnya.',
    '10. Jika pelanggan menyebut hamil, menyusui, diabetes, hipertensi, penyakit kronis, alergi, atau obat rutin, jangan memberi rekomendasi otomatis. Untuk anemia, gejala berat, tanda bahaya, atau keluhan yang menetap, sarankan pemeriksaan tenaga kesehatan. Jangan mengarang bahan atau manfaat yang tidak tercantum dalam menu.',
    '11. Gunakan recommendationProfile.eligible dan kecocokan profil produk. Produk dengan dataStatus persis "perlu_konfirmasi" jangan direkomendasikan. Produk dengan status "komposisi_awal_perlu_konfirmasi" boleh ditawarkan sebagai pilihan menu dengan catatan komposisi perlu dikonfirmasi. Maksimal 2 produk. Keluarkan HANYA JSON valid dengan format:',
    '{"reply":"jawaban singkat maksimal 2-3 kalimat","recommendedItemIds":["id-produk-1","id-produk-2"],"recommendedVariant":"Hangat atau Es","cautionNote":"catatan singkat atau string kosong"}',
    '',
    'MENU TERSEDIA:',
    JSON.stringify(availableItems),
  ].join('\n');
}

function extractJsonPayload(text) {
  if (!text) return null;

  const cleaned = text
    .replace(/^```json\s*/i, '')
    .replace(/```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);

    if (!match) return null;

    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
}

function getRecognizedSymptoms(message) {
  const q = String(message || '').toLowerCase();
  const symptoms = [];

  // Pegal dan kelelahan
  if (/pegal|pegal.?linu|badan remuk|badan sakit|otot kaku|capek|cape|kecapekan|kelelahan|habis kerja|habis olahraga|lelah|letih|fatigue|exhausted|body aches?|sore muscles?|muscle pain|stiff/.test(q)) {
    symptoms.push('pegal', 'capek', 'kelelahan');
  }

  // Nafsu makan
  if (/nafsu makan|tidak selera makan|gak selera makan|nggak nafsu makan|susah makan|sulit makan|kurang nafsu|low appetite|loss of appetite|no appetite|don't feel like eating/.test(q)) {
    symptoms.push('nafsu-makan');
  }

  // Ingin minuman segar
  if (/seger|segar|menyegarkan|haus|minuman dingin|yang dingin|fresh drink|refreshing|something refreshing|refreshing drink|thirsty|cool drink/.test(q)) {
    symptoms.push('ingin-minuman-segar');
  }

  // Pencernaan
  if (/pencernaan|digestion|digestive health/.test(q)) {
    symptoms.push('pencernaan');
  }

  // Keluhan lain
  if (/nyeri haid|kram haid|sakit saat haid|period cramp|menstrual pain/.test(q)) {
    symptoms.push('nyeri-haid-ringan');
  }

  if (/masuk angin|kembung|badan terasa dingin|menggigil|chills|bloating/.test(q)) {
    symptoms.push('badan-terasa-dingin');
  }

  if (/batuk ringan|batuk|cough/.test(q)) {
    symptoms.push('batuk-ringan');
  }

  if (/tenggorokan tidak nyaman|tenggorokan gatal|sakit tenggorokan|radang tenggorokan|throat irritation|sore throat/.test(q)) {
    symptoms.push('tenggorokan-tidak-nyaman-ringan');
  }

  return [...new Set(symptoms)];
}

function canRecommend(item, message) {
  if (!item || item.available === false) return false;

  const q = String(message || '').toLowerCase();

  // Kondisi yang memerlukan kehati-hatian
  if (/hamil|pregnant|menyusui|breastfeed|diabetes|kencing manis|gula darah|hipertensi|darah tinggi|obat dokter|obat rutin|alergi|penyakit kronis/.test(q)) {
    return false;
  }

  // Tanda bahaya
  if (/sesak|sulit bernapas|nyeri dada|pingsan|kejang|demam tinggi|perdarahan banyak|batuk berdarah/.test(q)) {
    return false;
  }

  if (item.dataStatus === 'perlu_konfirmasi') return false;

  const profile = item.recommendationProfile || {};

  if (profile.eligible !== true || !Array.isArray(profile.symptoms)) {
    return false;
  }

  const recognized = getRecognizedSymptoms(q);

  if (!recognized.length) return false;

  const hasHeadache = /pusing|sakit kepala|headache|dizziness|migraine/.test(q);
  const wantsRefreshingDrink = recognized.includes('ingin-minuman-segar');

  // Pusing tidak boleh dijadikan alasan rekomendasi jamu.
  // Minuman segar hanya boleh ditawarkan sebagai minuman biasa.
  if (hasHeadache && !wantsRefreshingDrink) return false;

  if (hasHeadache && wantsRefreshingDrink) {
    return profile.symptoms.includes('ingin-minuman-segar');
  }

  return profile.symptoms.some((tag) => recognized.includes(tag));
}

function getRuleBasedRecommendation(menu, message) {
  const q = String(message || '').toLowerCase();

  // Jangan merekomendasikan produk untuk tanda bahaya.
  if (/sesak|sulit bernapas|nyeri dada|pingsan|kejang|demam tinggi|perdarahan banyak|batuk berdarah/.test(q)) {
    return null;
  }

  const wantsRefreshing =
    /seger|segar|menyegarkan|haus|minuman dingin|yang dingin|refreshing|fresh drink|thirsty|cool drink/.test(q);

  const hasHeadache =
    /pusing|sakit kepala|headache|dizziness|migraine/.test(q);

  let id = null;

  if (hasHeadache && wantsRefreshing) {
    id = 'kunyit-asam';
  } else if (hasHeadache) {
    return null;
  } else if (wantsRefreshing) {
    id = 'kunyit-asam';
  } else if (/pegal|pegal linu|capek|cape|lelah|fatigue|body ache|stiff/.test(q)) {
    id = 'beras-kencur';
  } else if (/nafsu makan|appetite/.test(q)) {
    id = 'temulawak';
  }

  if (!id) return null;

  const item = (menu.items || []).find(
    (it) => it.id === id && it.available !== false
  );

  return canRecommend(item, message) ? item : null;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    res.status(503).json({ error: 'GEMINI_API_KEY not configured' });
    return;
  }

  try {
    const body =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    const message = String(body.message || '').trim().slice(0, 300);
    const lang = ['id', 'en', 'zh'].includes(body.lang) ? body.lang : 'id';
    const sessionId = String(body.sessionId || 'anon');
    const history = Array.isArray(body.history)
      ? body.history.slice(-4)
      : [];

    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    if (!checkSessionRateLimit(sessionId)) {
      res.status(429).json({
        reply:
          lang === 'en'
            ? 'You have reached the chat limit for this session. Please browse the menu below or tap WhatsApp to order directly.'
            : 'Batas pertanyaan sesi ini sudah tercapai. Silakan lihat daftar menu di bawah atau langsung pesan lewat WhatsApp.',
        recommendedItemIds: [],
        recommendedItemId: null,
        recommendedVariant: 'Hangat',
        cautionNote: '',
      });
      return;
    }

    const menu = await loadMenu();

    const availableById = new Map(
      (menu.items || [])
        .filter((item) => item.available !== false)
        .map((item) => [item.id, item])
    );

    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

    const contents = [
      ...history.map((h) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(h.text || '').slice(0, 300) }],
      })),
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    const endpoint =
      `https://generativelanguage.googleapis.com/v1beta/models/` +
      `${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const aiRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemInstruction(menu, lang) }],
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 320,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!aiRes.ok) {
      res.status(502).json({
        error: 'Upstream AI error',
        status: aiRes.status,
      });
      return;
    }

    const aiJson = await aiRes.json();
    const rawText =
      aiJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    const parsed = extractJsonPayload(rawText);

    if (!parsed || !parsed.reply) {
      res.status(502).json({ error: 'Invalid AI response' });
      return;
    }

    const proposedIds = Array.isArray(parsed.recommendedItemIds)
      ? parsed.recommendedItemIds
      : parsed.recommendedItemId
        ? [parsed.recommendedItemId]
        : [];

    const proposedItems = proposedIds
      .map((id) => availableById.get(id))
      .filter(Boolean);

    const safeFallbackItem = getRuleBasedRecommendation(menu, message);
    const acceptedItems = [];

    for (const item of proposedItems) {
      if (
        canRecommend(item, message) &&
        !acceptedItems.some((existing) => existing.id === item.id)
      ) {
        acceptedItems.push(item);
      }

      if (acceptedItems.length >= 2) break;
    }

    if (
      acceptedItems.length < 2 &&
      safeFallbackItem &&
      canRecommend(safeFallbackItem, message) &&
      !acceptedItems.some((item) => item.id === safeFallbackItem.id)
    ) {
      acceptedItems.push(safeFallbackItem);
    }

    const recommendedItemIds = acceptedItems.map((item) => item.id);
    const recommendedItemId = recommendedItemIds[0] || null;

    const recommendedVariant =
      parsed.recommendedVariant === 'Es' ? 'Es' : 'Hangat';

    res.status(200).json({
      reply: String(parsed.reply),
      recommendedItemIds,
      recommendedItemId,
      recommendedVariant,
      cautionNote: parsed.cautionNote
        ? String(parsed.cautionNote)
        : '',
    });
  } catch (error) {
    console.error('Chat API error:', error);

    res.status(500).json({
      error: 'Internal server error',
    });
  }
};
