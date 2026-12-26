import items from "../public/items.json" with { type: "json" };

export const INSTRUMENT_VERSION = "IPIP-BFM-50-ID-v1";
export const SCORING_ENGINE_VERSION = "BZI-IPIP-BFM50-SUM-1";
export const INSTRUMENT_SOURCE = "https://ipip.ori.org/IndonesianBFM.htm";
export const INSTRUMENT_CITATION = "50-item IPIP representation of Goldberg's (1992) lexical markers for the Big-Five factor structure; Bahasa Indonesia translation credited to Hanif Akhtar.";
export const RESPONSE_SCALE = [
  "Sangat tidak sesuai",
  "Tidak sesuai",
  "Netral",
  "Sesuai",
  "Sangat sesuai"
];
export const TRAIT_META = {
  extraversion: { label: "Ekstraversi", description: "Kecenderungan mencari interaksi sosial, berbicara, dan merasa nyaman dalam situasi sosial." },
  agreeableness: { label: "Keramahan", description: "Kecenderungan memperhatikan orang lain, bersimpati, dan bekerja sama." },
  conscientiousness: { label: "Kehati-hatian", description: "Kecenderungan teratur, teliti, menyiapkan tugas, dan menepati tanggung jawab." },
  emotionalStability: { label: "Stabilitas Emosi", description: "Kecenderungan tetap tenang dan tidak mudah terganggu oleh kekhawatiran atau tekanan." },
  intellect: { label: "Intelek dan Imajinasi", description: "Keterbukaan terhadap ide, kosakata, refleksi, pemahaman, dan imajinasi." }
};

export function scorePersonality(answers) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    throw new TypeError("Jawaban harus berupa objek dengan 50 nomor item.");
  }
  const expectedIds = new Set(items.map((item) => String(item.id)));
  const ids = Object.keys(answers);
  if (ids.length !== 50 || ids.some((id) => !expectedIds.has(id))) {
    throw new RangeError("Semua 50 item harus dijawab tepat satu kali; ID tambahan tidak diizinkan.");
  }

  const totals = Object.fromEntries(Object.keys(TRAIT_META).map((key) => [key, 0]));
  const counts = Object.fromEntries(Object.keys(TRAIT_META).map((key) => [key, 0]));

  for (const item of items) {
    const value = answers[item.id];
    if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 5) {
      throw new RangeError(`Jawaban item ${item.id} harus bernilai 1 sampai 5.`);
    }
    const scored = item.reverse ? 6 - value : value;
    totals[item.trait] += scored;
    counts[item.trait] += 1;
  }

  const scores = {};
  for (const [trait, total] of Object.entries(totals)) {
    if (counts[trait] !== 10) throw new Error(`Konfigurasi item ${trait} bukan 10 item.`);
    scores[trait] = {
      key: trait,
      label: TRAIT_META[trait].label,
      description: TRAIT_META[trait].description,
      rawScore: total,
      meanScore: Number((total / 10).toFixed(2)),
      minScore: 10,
      maxScore: 50,
      answeredItems: counts[trait]
    };
  }

  return {
    instrumentVersion: INSTRUMENT_VERSION,
    scoringVersion: "IPIP-BFM-50-SUM-1",
    scoringEngineVersion: SCORING_ENGINE_VERSION,
    instrumentCitation: INSTRUMENT_CITATION,
    instrumentSource: INSTRUMENT_SOURCE,
    responseScale: RESPONSE_SCALE,
    scoreRange: "10-50 per trait; raw self-report score; no population percentile",
    scores
  };
}

export function getQuestionnaireItems() {
  return items.map(({ id, text, trait }) => ({ id, text, trait }));
}
