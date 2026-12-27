import { INSTRUMENT_VERSION } from "./personality.js";

export const CONSENT_VERSION = "BZI-BETA-2026-12-27-v2";
export const DEFAULT_TIMEZONES = Object.freeze(["Asia/Jakarta", "Asia/Makassar", "Asia/Jayapura"]);
const GENDERS = new Set(["male", "female"]);
const TIME_CONFIDENCE = new Set(["exact_record", "family_memory", "approximate"]);

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function ageAtLeast18(dateString, now = new Date()) {
  const [year, month, day] = dateString.split("-").map(Number);
  let age = now.getUTCFullYear() - year;
  const beforeBirthday = now.getUTCMonth() + 1 < month ||
    (now.getUTCMonth() + 1 === month && now.getUTCDate() < day);
  if (beforeBirthday) age -= 1;
  return age >= 18;
}


function offsetSecondsAt(instantMs, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone, timeZoneName: "longOffset", hour: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date(instantMs));
  const zone = parts.find((part) => part.type === "timeZoneName")?.value || "GMT";
  if (zone === "GMT" || zone === "UTC") return 0;
  const match = zone.match(/^GMT([+-])(\\d{1,2})(?::(\\d{2}))?(?::(\\d{2}))?$/);
  if (!match) throw new RangeError("Offset zona waktu tidak dapat dinormalisasi oleh runtime.");
  const seconds = Number(match[2]) * 3600 + Number(match[3] || 0) * 60 + Number(match[4] || 0);
  return match[1] === "-" ? -seconds : seconds;
}

function matchesWallClock(instantMs, timeZone, expected) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date(instantMs));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return Number(values.year) === expected.year &&
    Number(values.month) === expected.month &&
    Number(values.day) === expected.day &&
    Number(values.hour) === expected.hour &&
    Number(values.minute) === expected.minute;
}

export function normalizeBirthTime(date, time, timeZone) {
  if (typeof timeZone !== "string" || timeZone.length > 80) {
    throw new RangeError("Zona waktu harus berupa identitas IANA yang valid, misalnya Asia/Jakarta.");
  }
  try { new Intl.DateTimeFormat("en-US", { timeZone }).format(new Date(0)); }
  catch { throw new RangeError("Zona waktu IANA tidak dikenal. Pilih zona waktu kota kelahiran yang benar."); }

  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const expected = { year, month, day, hour, minute };
  const wallClockMs = Date.UTC(year, month - 1, day, hour, minute, 0);
  const offsets = new Set();
  for (let delta = -48; delta <= 48; delta += 6) {
    offsets.add(offsetSecondsAt(wallClockMs + delta * 3600000, timeZone));
  }
  const candidates = [];
  for (const offsetSeconds of offsets) {
    const instantMs = wallClockMs - offsetSeconds * 1000;
    if (matchesWallClock(instantMs, timeZone, expected)) {
      candidates.push({ instantMs, offsetSeconds });
    }
  }
  const unique = [...new Map(candidates.map((item) => [item.instantMs, item])).values()];
  if (!unique.length) {
    throw new RangeError("Waktu lokal tersebut tidak ada pada zona waktu yang dipilih karena perubahan jam historis. Periksa tanggal, jam, dan zona waktu.");
  }
  if (unique.length > 1) {
    throw new RangeError("Waktu lokal tersebut ambigu akibat perubahan jam historis. Gunakan catatan waktu resmi dan minta peninjauan sebelum menghitung chart.");
  }
  const selected = unique[0];
  return {
    timezone: timeZone,
    utcInstant: new Date(selected.instantMs).toISOString(),
    utcOffsetMinutes: selected.offsetSeconds / 60,
    utcOffsetSeconds: selected.offsetSeconds,
    normalizationVersion: "IANA_WALLCLOCK_V1",
    timezoneDatabase: "ECMAScript-Intl-runtime"
  };
}

export function getIztroTimeIndex(time) {
  if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new RangeError("Waktu lahir harus menggunakan format HH:MM.");
  }
  const [hour] = time.split(":").map(Number);
  if (hour === 0) return 0;   // early Zi
  if (hour === 23) return 12; // late Zi
  return Math.floor((hour + 1) / 2);
}

export function getBoundaryWarning(time) {
  const [hour, minute] = time.split(":").map(Number);
  const minutes = hour * 60 + minute;
  const boundaries = [60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140, 1260, 1380, 1440];
  const distances = boundaries.map((boundary) => Math.min(
    Math.abs(minutes - boundary),
    Math.abs(minutes - boundary + 1440),
    Math.abs(minutes - boundary - 1440)
  ));
  const distance = Math.min(...distances);
  return { boundarySensitive: distance <= 5, nearestBoundaryDistanceMinutes: distance };
}

export function validateAssessmentBody(body, now = new Date()) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new TypeError("Format pengiriman tidak valid.");
  }
  if (body.adultConfirmed !== true) throw new Error("Layanan beta ini hanya untuk peserta berusia 18 tahun ke atas.");
  if (body.personalityConsent !== true) throw new Error("Persetujuan penggunaan jawaban tes diperlukan.");
  if (body.instrumentVersion !== INSTRUMENT_VERSION) throw new Error("Versi instrumen tidak sesuai.");

  const answers = body.answers;
  if (!answers || typeof answers !== "object" || Array.isArray(answers) || Object.keys(answers).length !== 50) {
    throw new RangeError("Semua 50 jawaban harus dikirim.");
  }
  for (let id = 1; id <= 50; id += 1) {
    const value = answers[id];
    if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 5) {
      throw new RangeError(`Jawaban nomor ${id} tidak valid.`);
    }
  }

  const chartConsent = body.birthChartConsent === true;
  let birthData = null;
  let boundary = null;

  if (chartConsent) {
    const birth = body.birthData;
    if (!birth || typeof birth !== "object") throw new Error("Data kelahiran diperlukan setelah persetujuan chart diberikan.");
    if (!isValidDate(birth.date)) throw new RangeError("Tanggal lahir tidak valid.");
    const location = typeof birth.location === "string" ? birth.location.trim().replace(/\s+/g, " ").replace(/\s+,/g, ",") : "";
    if (location.length < 2 || location.length > 120 || /[\u0000-\u001f\u007f]/.test(location)) {
      throw new RangeError("Kota/lokasi kelahiran harus diisi (2–120 karakter); jangan masukkan alamat lengkap.");
    }
    if (new Date(`${birth.date}T00:00:00.000Z`) > now) throw new RangeError("Tanggal lahir tidak boleh berada di masa depan.");
    if (!ageAtLeast18(birth.date, now)) throw new Error("Chart beta hanya dapat diproses untuk peserta dewasa berusia 18 tahun ke atas.");
    getIztroTimeIndex(birth.time);
    const timeNormalization = normalizeBirthTime(birth.date, birth.time, birth.timezone);
    if (!GENDERS.has(birth.gender)) throw new RangeError("Kategori jenis kelamin yang dibutuhkan oleh metode Zi Wei belum dipilih.");
    if (!TIME_CONFIDENCE.has(birth.timeConfidence)) throw new RangeError("Sumber atau tingkat kepastian jam lahir belum dipilih.");
    const [year, month, day] = birth.date.split("-").map(Number);
    if (year < 1900) throw new RangeError("Tanggal lahir sebelum 1900 belum didukung oleh profil engine MVP.");
    boundary = getBoundaryWarning(birth.time);
    birthData = {
      date: birth.date,
      location,
      time: birth.time,
      ...timeNormalization,
      gender: birth.gender,
      timeConfidence: birth.timeConfidence,
      ...boundary
    };
  }

  return {
    consentVersion: CONSENT_VERSION,
    instrumentVersion: INSTRUMENT_VERSION,
    answers: Object.fromEntries(Object.entries(answers).map(([id, value]) => [id, value])),
    birthChartConsent: chartConsent,
    birthData
  };
}
