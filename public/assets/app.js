const panels = {
  intro: document.querySelector("#intro-panel"),
  questions: document.querySelector("#question-panel"),
  review: document.querySelector("#review-panel"),
  birth: document.querySelector("#birth-panel"),
  processing: document.querySelector("#processing-panel"),
  result: document.querySelector("#result-panel")
};

const state = {
  items: [],
  answers: {},
  page: 0,
  chartConsent: false,
  result: null,
  submitting: false,
  initialized: false
};

const PAGE_SIZE = 5;
const PAGE_COUNT = 10;
const labels = [
  "Sangat tidak sesuai",
  "Tidak sesuai",
  "Netral",
  "Sesuai",
  "Sangat sesuai"
];

function showPanel(name) {
  for (const [key, panel] of Object.entries(panels)) {
    panel.classList.toggle("hidden", key !== name);
  }
  const panel = panels[name];
  const heading = panel ? panel.querySelector("h1, h2") : null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    window.requestAnimationFrame(() => heading.focus({ preventScroll: true }));
  }
}

function toast(message) {
  const element = document.querySelector("#toast");
  element.textContent = message;
  element.classList.add("show");
  window.setTimeout(() => element.classList.remove("show"), 2800);
}

function getCurrentPageItems() {
  const start = state.page * PAGE_SIZE;
  return state.items.slice(start, start + PAGE_SIZE);
}

function getAnsweredCount() {
  return Object.keys(state.answers).length;
}

function setQuestionProgress() {
  const completed = getAnsweredCount();
  const pageItems = getCurrentPageItems();
  const pageCompleted = pageItems.filter((item) => Boolean(state.answers[item.id])).length;
  const start = state.page * PAGE_SIZE + 1;
  const end = Math.min(start + PAGE_SIZE - 1, state.items.length);

  document.querySelector("#progress-bar").style.width = ((completed / 50) * 100) + "%";
  document.querySelector("#overall-progress").setAttribute("aria-valuenow", String(completed));
  document.querySelector("#answered-total").textContent = completed + " / 50 terjawab";
  document.querySelector("#section-step").textContent =
    "BAGIAN " + String(state.page + 1).padStart(2, "0") + " / " + PAGE_COUNT;
  document.querySelector("#question-count").textContent =
    String(start).padStart(2, "0") + "–" + String(end).padStart(2, "0") + " / 50";
  document.querySelector("#page-feedback").textContent =
    pageCompleted + " dari " + pageItems.length + " pernyataan terjawab pada bagian ini.";
}

function renderQuestionPage() {
  const container = document.querySelector("#question-list");
  const pageItems = getCurrentPageItems();
  container.replaceChildren();

  for (const item of pageItems) {
    const card = document.createElement("fieldset");
    card.className = "question-card";
    card.classList.toggle("answered", Boolean(state.answers[item.id]));

    const legend = document.createElement("legend");
    legend.textContent = String(item.id).padStart(2, "0") + ". " + item.text;
    card.append(legend);

    const options = document.createElement("div");
    options.className = "question-options";

    for (let value = 1; value <= 5; value += 1) {
      const label = document.createElement("label");
      label.className = "response-option";
      label.title = value + " · " + labels[value - 1];

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "q-" + item.id;
      input.value = String(value);
      input.checked = Number(state.answers[item.id]) === value;
      input.setAttribute("aria-label", value + " · " + labels[value - 1]);

      input.addEventListener("change", () => {
        state.answers[item.id] = value;
        card.classList.add("answered");
        setQuestionProgress();
      });

      const number = document.createElement("span");
      number.className = "option-number";
      number.textContent = String(value);
      label.append(input, number);
      options.append(label);
    }

    card.append(options);
    container.append(card);
  }

  document.querySelector("#previous-button").disabled = state.page === 0;
  document.querySelector("#next-button").innerHTML =
    state.page === PAGE_COUNT - 1
      ? 'Tinjau jawaban <span aria-hidden="true">→</span>'
      : 'Lanjutkan <span aria-hidden="true">→</span>';
  setQuestionProgress();
}

function pageComplete() {
  return getCurrentPageItems().every((item) => Number.isInteger(state.answers[item.id]));
}

function renderReview() {
  const container = document.querySelector("#review-sections");
  container.replaceChildren();

  const complete = getAnsweredCount();
  document.querySelector("#review-count").textContent = complete + " / 50";
  document.querySelector("#review-status").textContent =
    complete === 50
      ? "Semua jawaban telah terisi. Buka salah satu bagian bila ingin memeriksa atau mengubah pilihan."
      : "Masih ada jawaban yang belum lengkap. Pilih bagian untuk melanjutkan tes.";

  for (let page = 0; page < PAGE_COUNT; page += 1) {
    const pageItems = state.items.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    const answered = pageItems.filter((item) => Number.isInteger(state.answers[item.id])).length;

    const details = document.createElement("details");
    details.className = "review-group";
    if (page === state.page) details.open = true;

    const summary = document.createElement("summary");
    const title = document.createElement("strong");
    title.textContent = "Bagian " + String(page + 1).padStart(2, "0");
    const count = document.createElement("span");
    count.textContent = answered + " / " + pageItems.length + " terjawab";
    summary.append(title, count);
    details.append(summary);

    const list = document.createElement("ul");
    list.className = "review-list";
    for (const item of pageItems) {
      const row = document.createElement("li");
      const question = document.createElement("span");
      question.textContent = String(item.id).padStart(2, "0") + ". " + item.text;
      const answer = document.createElement("strong");
      answer.textContent = Number.isInteger(state.answers[item.id])
        ? state.answers[item.id] + " · " + labels[state.answers[item.id] - 1]
        : "Belum dijawab";
      row.append(question, answer);
      list.append(row);
    }
    details.append(list);

    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "button secondary button-small review-edit";
    edit.textContent = "Ubah bagian ini";
    edit.addEventListener("click", () => {
      state.page = page;
      renderQuestionPage();
      showPanel("questions");
    });
    details.append(edit);
    container.append(details);
  }

  document.querySelector("#review-chart-choice").textContent = state.chartConsent
    ? "Anda menyetujui pemrosesan data kelahiran untuk perhitungan chart BaZi dan Zi Wei Dou Shu. Formulir data kelahiran muncul setelah tahap tinjauan ini."
    : "Tes Big Five saja. Tidak ada data kelahiran yang akan dikirim.";
  const submit = document.querySelector("#review-submit");
  submit.disabled = complete !== 50 || state.submitting;
  submit.innerHTML = state.chartConsent
    ? 'Lanjut ke data kelahiran <span aria-hidden="true">→</span>'
    : 'Kirim tes Big Five <span aria-hidden="true">→</span>';
}

function renderResults(data) {
  state.result = data;
  const container = document.querySelector("#scores-container");
  container.replaceChildren();

  for (const score of Object.values(data.personality.scores)) {
    const card = document.createElement("article");
    card.className = "score-card";

    const header = document.createElement("div");
    header.className = "score-title";
    const title = document.createElement("strong");
    title.textContent = score.label;
    const number = document.createElement("span");
    number.className = "score-number";
    number.textContent = score.rawScore + " / 50";
    header.append(title, number);

    const track = document.createElement("div");
    track.className = "score-track";
    track.setAttribute("aria-hidden", "true");
    const fill = document.createElement("div");
    fill.className = "score-fill";
    fill.style.width = (((score.rawScore - 10) / 40) * 100) + "%";
    track.append(fill);

    const description = document.createElement("p");
    description.textContent =
      score.description + " Rata-rata jawaban: " + score.meanScore.toFixed(2) + " dari 5.";
    card.append(header, track, description);
    container.append(card);
  }

  const chartStatus = document.querySelector("#chart-status");
  chartStatus.classList.remove("warning");
  if (data.chartStatus === "calculated") {
    chartStatus.textContent =
      "Chart BaZi dan Zi Wei berhasil dihitung secara terpisah di backend. Detail chart tidak ditampilkan pada beta ini; tidak ada skor kecocokan chart–kepribadian yang dibuat.";
    if (data.timeBoundarySensitive) {
      chartStatus.classList.add("warning");
      chartStatus.textContent +=
        " Catatan: jam lahir berada dekat batas shichen sehingga hasil chart sensitif terhadap ketepatan menit kelahiran.";
    }
  } else if (data.chartStatus === "failed") {
    chartStatus.classList.add("warning");
    const engineLabels = { calculated: "berhasil", failed: "gagal", not_requested: "tidak diminta" };
    const engineStatus = data.chartEngineStatus || {};
    const baziStatus = engineLabels[engineStatus.bazi] || "tidak diketahui";
    const ziweiStatus = engineLabels[engineStatus.ziwei] || "tidak diketahui";
    chartStatus.textContent =
      "Skor Big Five berhasil dihitung. Status chart: BaZi " + baziStatus + "; Zi Wei Dou Shu " + ziweiStatus + ". Hasil dari engine yang berhasil tetap disimpan secara terenkripsi.";
  } else {
    chartStatus.textContent =
      "Anda memilih tes Big Five saja. Data kelahiran tidak dikirim dan chart tradisional tidak dihitung.";
  }

  document.querySelector("#deletion-token").textContent = data.deletionToken;
  document.querySelector("#delete-token-input").value = "";
  document.querySelector("#delete-message").textContent = "";
  document.querySelector("#copy-token-status").textContent = "";
  showPanel("result");
}

function isAtLeast18(dateString) {
  if (!dateString) return false;
  const parts = dateString.split("-").map(Number);
  if (parts.length !== 3 || parts.some((value) => !Number.isInteger(value))) return false;
  const now = new Date();
  let age = now.getFullYear() - parts[0];
  if (now.getMonth() + 1 < parts[1] ||
      (now.getMonth() + 1 === parts[1] && now.getDate() < parts[2])) {
    age -= 1;
  }
  return age >= 18;
}

async function submitAssessment(birthData) {
  if (state.submitting) return;
  state.submitting = true;
  document.querySelector("#review-submit").disabled = true;
  document.querySelector("#submit-with-chart").disabled = true;
  showPanel("processing");

  const payload = {
    adultConfirmed: true,
    personalityConsent: true,
    birthChartConsent: Boolean(birthData),
    instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers: state.answers,
    birthData: birthData || null
  };

  try {
    const response = await fetch("/api/assessment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Permintaan belum dapat diproses. Silakan coba kembali.");
    if (!data.personality || !data.personality.scores || !data.deletionToken) {
      throw new Error("Respons hasil belum lengkap. Silakan coba kembali.");
    }
    renderResults(data);
  } catch (error) {
    state.submitting = false;
    if (birthData) {
      document.querySelector("#birth-error").textContent = error.message;
      showPanel("birth");
    } else {
      toast(error.message);
      showPanel("review");
      renderReview();
    }
  } finally {
    state.submitting = false;
    document.querySelector("#submit-with-chart").disabled = false;
    if (panels.review.classList.contains("hidden") === false) {
      document.querySelector("#review-submit").disabled = getAnsweredCount() !== 50;
    }
  }
}

async function init() {
  const response = await fetch("/items.json", { cache: "no-store" });
  if (!response.ok) throw new Error("Instrumen tidak dapat dimuat.");
  const items = await response.json();
  const validItems = Array.isArray(items) &&
    items.length === 50 &&
    new Set(items.map((item) => item.id)).size === 50 &&
    items.every((item) => Number.isInteger(item.id) && item.id >= 1 && item.id <= 50 && typeof item.text === "string");
  if (!validItems) throw new Error("Struktur instrumen tidak sesuai. Silakan hubungi pengelola beta.");
  state.items = items.slice().sort((a, b) => a.id - b.id);
  state.initialized = true;
  updateStartButton();
}

function updateStartButton() {
  document.querySelector("#start-button").disabled =
    !state.initialized ||
    !document.querySelector("#adult-confirm").checked ||
    !document.querySelector("#personality-consent").checked;
}

document.querySelector("#adult-confirm").addEventListener("change", updateStartButton);
document.querySelector("#personality-consent").addEventListener("change", updateStartButton);

document.querySelector("#consent-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!document.querySelector("#adult-confirm").checked ||
      !document.querySelector("#personality-consent").checked) return;
  state.chartConsent = document.querySelector("#chart-consent").checked;
  state.page = 0;
  state.answers = {};
  renderQuestionPage();
  showPanel("questions");
});

document.querySelector("#previous-button").addEventListener("click", () => {
  if (state.page > 0) {
    state.page -= 1;
    renderQuestionPage();
    showPanel("questions");
  }
});

document.querySelector("#next-button").addEventListener("click", () => {
  if (!pageComplete()) {
    const missing = getCurrentPageItems().filter((item) => !Number.isInteger(state.answers[item.id]));
    toast("Masih ada " + missing.length + " pernyataan yang belum dijawab pada bagian ini.");
    const firstMissingId = missing[0] && missing[0].id;
    const firstMissing = firstMissingId
      ? document.querySelector('input[name="q-' + firstMissingId + '"]')
      : null;
    if (firstMissing) firstMissing.focus();
    return;
  }

  if (state.page < PAGE_COUNT - 1) {
    state.page += 1;
    renderQuestionPage();
    showPanel("questions");
    return;
  }

  renderReview();
  showPanel("review");
});

document.querySelector("#review-back").addEventListener("click", () => {
  state.page = PAGE_COUNT - 1;
  renderQuestionPage();
  showPanel("questions");
});

document.querySelector("#review-submit").addEventListener("click", () => {
  if (getAnsweredCount() !== 50) {
    toast("Lengkapi semua jawaban sebelum mengirim.");
    return;
  }
  if (state.chartConsent) {
    document.querySelector("#birth-error").textContent = "";
    showPanel("birth");
  } else {
    submitAssessment(null);
  }
});

document.querySelector("#back-to-review").addEventListener("click", () => {
  showPanel("review");
});

document.querySelector("#birth-date").max = (function localDateString() {
  const today = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate());
})();

document.querySelector("#birth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const birthData = {
    date: document.querySelector("#birth-date").value,
    time: document.querySelector("#birth-time").value,
    timezone: document.querySelector("#birth-timezone").value,
    gender: document.querySelector("#birth-gender").value,
    timeConfidence: document.querySelector("#time-confidence").value
  };

  if (!isAtLeast18(birthData.date)) {
    document.querySelector("#birth-error").textContent =
      "Data kelahiran chart hanya dapat diproses untuk peserta dewasa berusia 18 tahun ke atas.";
    document.querySelector("#birth-date").focus();
    return;
  }

  document.querySelector("#birth-error").textContent = "";
  submitAssessment(birthData);
});

document.querySelector("#copy-token").addEventListener("click", async () => {
  const token = document.querySelector("#deletion-token").textContent;
  const status = document.querySelector("#copy-token-status");
  if (!token) {
    status.textContent = "Token belum tersedia.";
    return;
  }
  try {
    await navigator.clipboard.writeText(token);
    status.textContent = "Token berhasil disalin.";
  } catch {
    status.textContent = "Penyalinan otomatis tidak tersedia. Salin token dari kotak di atas.";
  }
});

document.querySelector("#delete-button").addEventListener("click", async () => {
  const button = document.querySelector("#delete-button");
  const token = document.querySelector("#delete-token-input").value.trim();
  const message = document.querySelector("#delete-message");
  if (!token) {
    message.textContent = "Masukkan token penghapusan terlebih dahulu.";
    document.querySelector("#delete-token-input").focus();
    return;
  }
  if (!window.confirm("Hapus permanen data beta yang terkait dengan token ini? Tindakan ini tidak dapat dibatalkan.")) return;

  button.disabled = true;
  message.textContent = "Memproses permintaan penghapusan...";
  try {
    const response = await fetch("/api/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Penghapusan gagal. Silakan coba kembali.");
    message.textContent = data.deleted
      ? "Data beta berhasil dihapus."
      : "Token tidak ditemukan atau data telah dihapus.";
    if (data.deleted) document.querySelector("#delete-token-input").value = "";
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

document.querySelector("#restart-button").addEventListener("click", () => {
  state.answers = {};
  state.result = null;
  state.page = 0;
  state.chartConsent = false;
  state.submitting = false;
  document.querySelector("#consent-form").reset();
  document.querySelector("#birth-form").reset();
  document.querySelector("#birth-error").textContent = "";
  updateStartButton();
  showPanel("intro");
});

init().catch((error) => {
  showPanel("intro");
  toast(error.message);
  document.querySelector("#start-button").disabled = true;
  document.querySelector("#start-button").textContent = "Tes belum dapat dimuat";
});