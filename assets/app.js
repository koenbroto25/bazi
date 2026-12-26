const panels = {
  intro: document.querySelector("#intro-panel"),
  questions: document.querySelector("#question-panel"),
  birth: document.querySelector("#birth-panel"),
  processing: document.querySelector("#processing-panel"),
  result: document.querySelector("#result-panel")
};
const state = {
  items: [],
  answers: {},
  page: 0,
  chartConsent: false,
  result: null
};
const PAGE_SIZE = 10;
const labels = [
  "Sangat tidak sesuai",
  "Tidak sesuai",
  "Netral",
  "Sesuai",
  "Sangat sesuai"
];

function showPanel(name) {
  for (const [key, panel] of Object.entries(panels)) panel.classList.toggle("hidden", key !== name);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function toast(message) {
  const element = document.querySelector("#toast");
  element.textContent = message;
  element.classList.add("show");
  window.setTimeout(() => element.classList.remove("show"), 2600);
}
function setQuestionProgress() {
  const completed = Object.keys(state.answers).length;
  document.querySelector("#progress-bar").style.width = `${(completed / 50) * 100}%`;
  const start = state.page * PAGE_SIZE + 1;
  const end = Math.min(start + PAGE_SIZE - 1, 50);
  document.querySelector("#question-count").textContent =
    `${String(start).padStart(2, "0")}–${String(end).padStart(2, "0")} / 50`;
}
function renderQuestionPage() {
  const container = document.querySelector("#question-list");
  container.innerHTML = "";
  const start = state.page * PAGE_SIZE;
  const pageItems = state.items.slice(start, start + PAGE_SIZE);

  for (const item of pageItems) {
    const card = document.createElement("fieldset");
    card.className = "question-card";
    const legend = document.createElement("legend");
    legend.className = "question-card-legend";
    const title = document.createElement("h3");
    title.textContent = `${item.id}. ${item.text}`;
    legend.append(title);
    card.append(legend);

    const options = document.createElement("div");
    options.className = "question-options";
    options.setAttribute("role", "radiogroup");
    options.setAttribute("aria-label", `Jawaban untuk pernyataan ${item.id}`);
    for (let value = 1; value <= 5; value += 1) {
      const label = document.createElement("label");
      label.className = "option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q-${item.id}`;
      input.value = String(value);
      input.checked = Number(state.answers[item.id]) === value;
      input.addEventListener("change", () => {
        state.answers[item.id] = value;
        setQuestionProgress();
      });
      const text = document.createElement("span");
      text.textContent = labels[value - 1];
      label.append(input, text);
      options.append(label);
    }
    card.append(options);
    container.append(card);
  }

  document.querySelector("#previous-button").disabled = state.page === 0;
  document.querySelector("#next-button").textContent = state.page === 4 ? "Lanjutkan →" : "Berikutnya →";
  setQuestionProgress();
}
function pageComplete() {
  const start = state.page * PAGE_SIZE + 1;
  const end = Math.min(start + PAGE_SIZE - 1, 50);
  for (let id = start; id <= end; id += 1) {
    if (!state.answers[id]) return false;
  }
  return true;
}
function renderResults(data) {
  state.result = data;
  const container = document.querySelector("#scores-container");
  container.innerHTML = "";
  for (const score of Object.values(data.personality.scores)) {
    const card = document.createElement("article");
    card.className = "score-card";
    const header = document.createElement("div");
    header.className = "score-title";
    const title = document.createElement("strong");
    title.textContent = score.label;
    const number = document.createElement("span");
    number.className = "score-number";
    number.textContent = `${score.rawScore} / 50`;
    header.append(title, number);
    const track = document.createElement("div");
    track.className = "score-track";
    const fill = document.createElement("div");
    fill.className = "score-fill";
    fill.style.width = `${((score.rawScore - 10) / 40) * 100}%`;
    track.append(fill);
    const description = document.createElement("p");
    description.textContent = `${score.description} Rata-rata jawaban: ${score.meanScore.toFixed(2)} dari 5.`;
    card.append(header, track, description);
    container.append(card);
  }

  const chartStatus = document.querySelector("#chart-status");
  chartStatus.classList.remove("warning");
  if (data.chartStatus === "calculated") {
    chartStatus.textContent = "Chart BaZi dan Zi Wei berhasil dihitung secara terpisah di backend. Detail chart tidak ditampilkan pada versi beta ini; tidak ada skor kecocokan chart–kepribadian yang dibuat.";
    if (data.timeBoundarySensitive) {
      chartStatus.classList.add("warning");
      chartStatus.textContent += " Catatan: jam lahir berada dekat batas shichen sehingga hasil chart sensitif terhadap ketepatan menit kelahiran.";
    }
  } else if (data.chartStatus === "failed") {
    chartStatus.classList.add("warning");
    chartStatus.textContent = "Skor Big Five berhasil dihitung, tetapi salah satu proses chart mengalami kendala. Data chart tidak diberi status berhasil.";
  } else {
    chartStatus.textContent = "Anda memilih tes Big Five saja. Data kelahiran tidak dikirim dan chart tradisional tidak dihitung.";
  }

  document.querySelector("#deletion-token").textContent = data.deletionToken;
  document.querySelector("#delete-token-input").value = "";
  document.querySelector("#delete-message").textContent = "";
  showPanel("result");
}

async function submitAssessment(birthData = null) {
  showPanel("processing");
  const payload = {
    adultConfirmed: true,
    personalityConsent: true,
    birthChartConsent: Boolean(birthData),
    instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers: state.answers,
    birthData
  };
  try {
    const response = await fetch("/api/assessment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Permintaan belum dapat diproses.");
    renderResults(data);
  } catch (error) {
    showPanel(birthData ? "birth" : "questions");
    if (birthData) {
      document.querySelector("#birth-error").textContent = error.message;
    } else {
      toast(error.message);
    }
  }
}

async function init() {
  const response = await fetch("/items.json", { cache: "no-store" });
  if (!response.ok) throw new Error("Instrumen tidak dapat dimuat.");
  state.items = await response.json();
  if (state.items.length !== 50) throw new Error("Jumlah item instrumen tidak sesuai.");
}

document.querySelector("#adult-confirm").addEventListener("change", updateStartButton);
document.querySelector("#personality-consent").addEventListener("change", updateStartButton);
function updateStartButton() {
  document.querySelector("#start-button").disabled =
    !document.querySelector("#adult-confirm").checked ||
    !document.querySelector("#personality-consent").checked;
}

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
  }
});
document.querySelector("#next-button").addEventListener("click", () => {
  if (!pageComplete()) {
    toast("Jawab semua pernyataan pada halaman ini terlebih dahulu.");
    return;
  }
  if (state.page < 4) {
    state.page += 1;
    renderQuestionPage();
    return;
  }
  if (state.chartConsent) {
    document.querySelector("#birth-error").textContent = "";
    showPanel("birth");
  } else {
    submitAssessment(null);
  }
});
document.querySelector("#back-to-questions").addEventListener("click", () => {
  showPanel("questions");
});
document.querySelector("#birth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const birthData = {
    date: document.querySelector("#birth-date").value,
    time: document.querySelector("#birth-time").value,
    timezone: document.querySelector("#birth-timezone").value,
    gender: document.querySelector("#birth-gender").value,
    timeConfidence: document.querySelector("#time-confidence").value
  };
  submitAssessment(birthData);
});
document.querySelector("#copy-token").addEventListener("click", async () => {
  const token = document.querySelector("#deletion-token").textContent;
  try {
    await navigator.clipboard.writeText(token);
    toast("Token penghapusan disalin.");
  } catch {
    toast("Salin token secara manual dari kotak di atas.");
  }
});
document.querySelector("#delete-button").addEventListener("click", async () => {
  const token = document.querySelector("#delete-token-input").value.trim();
  const message = document.querySelector("#delete-message");
  if (!token) {
    message.textContent = "Masukkan token penghapusan.";
    return;
  }
  if (!window.confirm("Hapus permanen data beta yang terkait dengan token ini?")) return;
  try {
    const response = await fetch("/api/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Penghapusan gagal.");
    message.textContent = data.deleted
      ? "Data beta berhasil dihapus."
      : "Token tidak ditemukan atau data telah dihapus.";
  } catch (error) {
    message.textContent = error.message;
  }
});
document.querySelector("#restart-button").addEventListener("click", () => {
  state.answers = {};
  state.result = null;
  state.page = 0;
  document.querySelector("#consent-form").reset();
  updateStartButton();
  showPanel("intro");
});

init().catch((error) => {
  showPanel("intro");
  toast(error.message);
  document.querySelector("#start-button").disabled = true;
});
