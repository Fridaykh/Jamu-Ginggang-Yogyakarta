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
      ingredients: it.ingredients && Array.isArray(it.ingredients.id) ? it.ingredients.id : [],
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
    '5. Untuk keluhan, rekomendasikan produk hanya jika recommendationProfile.eligible bernilai true DAN keluhan cocok dengan salah satu symptoms pada profil produk. Gunakan traditionalUse dengan bahasa hati-hati. Jangan memilih produk hanya karena namanya terdengar cocok.',
    '6. Untuk batuk ringan, Beras Kencur hanya boleh dipertimbangkan sebagai minuman tradisional pendamping jika profilnya cocok; jangan menyebutnya obat batuk. Untuk pusing/sakit kepala, jangan memilih jamu sebagai pengobatan karena penyebabnya beragam. Jika tidak ada produk eligible yang cocok, tetap beri jawaban yang membantu dan set recommendedItemId null.',
    '7. Produk dengan dataStatus "perlu_konfirmasi" atau komposisi belum terverifikasi tidak boleh direkomendasikan untuk keluhan. Pelanggan boleh diarahkan bertanya kepada staf untuk informasi produk.',
    '8. Jika pelanggan menyebut hamil, menyusui, diabetes, hipertensi, penyakit kronis, alergi, atau obat dokter, jangan memberi rekomendasi otomatis; sarankan konsultasi dokter/apoteker dan sampaikan caution yang relevan.',
    '9. Untuk gejala darurat atau tanda bahaya seperti sesak napas, nyeri dada, pingsan, kejang, sakit kepala mendadak sangat berat, demam tinggi, perdarahan banyak, atau gejala memburuk/menetap, arahkan mencari pertolongan medis.',
    '10. Jika keluhan ringan, boleh menawarkan minuman hangat untuk kenyamanan saja, tetapi jangan menyebutnya sebagai terapi.',
    '11. Keluarkan HANYA JSON valid dengan format persis:',
    '{"reply":"jawaban singkat maksimal 2-3 kalimat","recommendedItemId":"id-jamu-atau-null","recommendedVariant":"Hangat atau Es","cautionNote":"catatan singkat atau string kosong"}',
    '',
    'MENU TERSEDIA:',
    JSON.stringify(availableItems),
  ].join('\n');
}

function extractJsonPayload(text) {
  if (!text) return null;
  const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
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
  if (/pegal|pegal linu|capek|cape|lelah|fatigue|body ache|stiff/.test(q)) {
    symptoms.push('pegal-ringan', 'lelah-setelah-aktivitas', 'pegal-linu-ringan');
  }
  if (/nyeri haid|kram haid|sakit saat haid|period cramp|menstrual pain/.test(q)) {
    symptoms.push('nyeri-haid-ringan');
  }
  if (/masuk angin|kembung|badan terasa dingin|menggigil|chills|bloating/.test(q)) {
    symptoms.push('badan-terasa-dingin');
  }
  if (/nafsu makan|appetite/.test(q)) {
    symptoms.push('nafsu-makan-rendah');
  }
  if (/batuk ringan|batuk|cough/.test(q)) {
    symptoms.push('batuk-ringan');
  }
  if (/tenggorokan tidak nyaman|tenggorokan gatal|sakit tenggorokan|radang tenggorokan|throat irritation|sore throat/.test(q)) {
    symptoms.push('tenggorokan-tidak-nyaman-ringan');
  }
  return symptoms;
}

function canRecommend(item, message) {
  if (!item || item.available === false) return false;
  const q = String(message || '').toLowerCase();
  if (/hamil|pregnant|menyusui|breastfeed|diabetes|kencing manis|gula darah|hipertensi|darah tinggi|obat dokter|obat rutin|alergi/.test(q)) return false;
  if (/pusing|sakit kepala|headache|dizziness|sesak|sulit bernapas|nyeri dada|pingsan|kejang|demam tinggi|perdarahan banyak|batuk berdarah/.test(q)) return false;
  if (item.dataStatus === 'perlu_konfirmasi') return false;
  const profile = item.recommendationProfile || {};
  if (profile.eligible !== true || !Array.isArray(profile.symptoms)) return false;
  const recognized = getRecognizedSymptoms(q);
  return recognized.length > 0 && profile.symptoms.some((tag) => recognized.includes(tag));
}

function getRuleBasedRecommendation(menu, message) {
  const q = String(message || '').toLowerCase();
  if (/pusing|sakit kepala|headache|dizziness|migraine|sesak|sulit bernapas|nyeri dada|pingsan|kejang|demam tinggi|perdarahan banyak|batuk berdarah/.test(q)) return null;
  let id = null;
  if (/batuk ringan|batuk|cough/.test(q)) id = 'beras-kencur';
  else if (/nyeri haid|kram haid|sakit saat haid|menstruasi|period cramp|menstrual pain/.test(q)) id = 'kunyit-asam';
  else if (/pegal|pegal linu|capek|cape|lelah|fatigue|body ache|stiff/.test(q)) id = 'beras-kencur';
  else if (/nafsu makan|appetite/.test(q)) id = 'temulawak';
  if (!id) return null;
  const item = (menu.items || []).find((it) => it.id === id && it.available !== false);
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
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const message = String(body.message || '').trim().slice(0, 300);
    const lang = ['id', 'en', 'zh'].includes(body.lang) ? body.lang : 'id';
    const sessionId = String(body.sessionId || 'anon');
    const history = Array.isArray(body.history) ? body.history.slice(-4) : [];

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
        recommendedItemId: null,
        recommendedVariant: 'Hangat',
        cautionNote: '',
      });
      return;
    }

    const menu = await loadMenu();
    const availableById = new Map((menu.items || []).filter((i) => i.available !== false).map((i) => [i.id, i]));
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

    const contents = [
      ...history.map((h) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(h.text || '').slice(0, 300) }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const aiRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: buildSystemInstruction(menu, lang) }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 320,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!aiRes.ok) {
      res.status(502).json({ error: 'Upstream AI error', status: aiRes.status });
      return;
    }

    const aiJson = await aiRes.json();
    const rawText = aiJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = extractJsonPayload(rawText);

    if (!parsed || !parsed.reply) {
      res.status(502).json({ error: 'Invalid AI response' });
      return;
    }

    const proposedItem = availableById.get(parsed.recommendedItemId);
    const safeFallbackItem = getRuleBasedRecommendation(menu, message);
    const acceptedItem = canRecommend(proposedItem, message) ? proposedItem : safeFallbackItem;
    const recommendedItemId = acceptedItem ? acceptedItem.id : null;
    const recommendedVariant = parsed.recommendedVariant === 'Es' ? 'Es' : 'Hangat';

    res.status(200).json({
      reply: String(parsed.reply),
      recommendedItemId,
      recommendedVariant,
      cautionNote: parsed.cautionNote ? String(parsed.cautionNote) : '',
    });
  } catch {
    res.status(500).json({ error: 'Failed to process AI chat' });
  }
};
