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
  initialized: false,
  draftConsent: false,
  draftToken: null,
  draftQueue: Promise.resolve()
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

function readBirthDataIfComplete() {
  if (!state.chartConsent) return null;
  const fields = {
    date: document.querySelector("#birth-date").value,
    time: document.querySelector("#birth-time").value,
    location: document.querySelector("#birth-location").value,
    timezone: document.querySelector("#birth-timezone").value,
    gender: document.querySelector("#birth-gender").value,
    timeConfidence: document.querySelector("#time-confidence").value
  };
  return Object.values(fields).every(Boolean) ? fields : null;
}

function setDraftStatus(message) {
  const status = document.querySelector("#draft-status");
  if (status) status.textContent = message;
}

function updateDraftCode() {
  const panel = document.querySelector("#draft-tools");
  const input = document.querySelector("#draft-code");
  if (!panel || !input) return;
  panel.classList.toggle("hidden", !state.draftConsent);
  input.value = state.draftToken || "";
}

async function createDraft() {
  const response = await fetch("/api/draft", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action: "create", draftConsent: true, adultConfirmed: true, personalityConsent: true,
      answers: state.answers, page: state.page, chartConsent: state.chartConsent
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Draft belum dapat disimpan.");
  state.draftToken = data.resumeToken;
  sessionStorage.setItem("bzi-draft-resume", state.draftToken);
  updateDraftCode();
  setDraftStatus("Draft tersimpan terenkripsi sampai " + new Date(data.expiresAt).toLocaleString("id-ID") + ". Kode pemulihan ditampilkan satu kali dan telah disimpan di session tab ini.");
}

function queueDraftSave(extra = {}) {
  if (!state.draftConsent || !state.draftToken) return;
  state.draftQueue = state.draftQueue.catch(() => {}).then(async () => {
    const currentToken = state.draftToken;
    const response = await fetch("/api/draft", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "save", resumeToken: currentToken, answers: state.answers,
        page: state.page, chartConsent: state.chartConsent,
        birthData: extra.birthData || readBirthDataIfComplete()
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Penyimpanan draft gagal.");
    state.draftToken = data.resumeToken;
    sessionStorage.setItem("bzi-draft-resume", state.draftToken);
    updateDraftCode();
    setDraftStatus("Draft terakhir disimpan. Masa simpan diperbarui sampai " + new Date(data.expiresAt).toLocaleString("id-ID") + ".");
  }).catch((error) => {
    setDraftStatus(error.message + " Jawaban saat ini masih ada di memori tab, tetapi belum tersimpan sebagai draft.");
  });
  return state.draftQueue;
}

async function removeDraft({ strict = false } = {}) {
  if (state.draftToken) {
    try {
      const response = await fetch("/api/draft", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", resumeToken: state.draftToken })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Server belum mengonfirmasi penghapusan draft.");
      if (typeof data.deleted !== "boolean") throw new Error("Respons penghapusan draft tidak valid.");
    } catch (error) {
      setDraftStatus("Penghapusan draft belum terkonfirmasi. Kode pemulihan tetap disimpan agar Anda masih dapat mengelola draft. " + error.message);
      if (strict) throw error;
      return false;
    }
  }
  state.draftToken = null;
  state.draftConsent = false;
  sessionStorage.removeItem("bzi-draft-resume");
  updateDraftCode();
  return true;
}

async function recoverDraft() {
  const input = document.querySelector("#resume-code");
  const status = document.querySelector("#resume-status");
  const resumeToken = input.value.trim();
  if (!resumeToken) { status.textContent = "Masukkan kode pemulihan terlebih dahulu."; return; }
  const response = await fetch("/api/draft", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "recover", resumeToken })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) { status.textContent = data.error || "Draft tidak dapat dipulihkan."; return; }
  state.answers = data.draft.answers || {};
  state.page = Number.isInteger(data.draft.page) ? data.draft.page : 0;
  state.chartConsent = data.draft.chartConsent === true;
  if (data.draft.birthData) {
    document.querySelector("#birth-date").value = data.draft.birthData.date || "";
    document.querySelector("#birth-time").value = data.draft.birthData.time || "";
    document.querySelector("#birth-location").value = data.draft.birthData.location || "";
    document.querySelector("#birth-timezone").value = data.draft.birthData.timezone || "";
    document.querySelector("#birth-gender").value = data.draft.birthData.gender || "";
    document.querySelector("#time-confidence").value = data.draft.birthData.timeConfidence || "";
  }
  state.draftConsent = true;
  state.draftToken = data.resumeToken;
  sessionStorage.setItem("bzi-draft-resume", state.draftToken);
  updateDraftCode();
  setDraftStatus("Draft dipulihkan. Kode lama telah dirotasi; gunakan kode baru jika ingin memulihkan kembali.");
  renderQuestionPage();
  if (data.draft.birthData) { renderReview(); showPanel("birth"); }
  else showPanel("questions");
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
        queueDraftSave();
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

function addChartText(parent, tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value === null || value === undefined || value === "" ? "—" : String(value);
  parent.append(element);
  return element;
}

function renderFactGrid(parent, facts) {
  const grid = document.createElement("dl");
  grid.className = "chart-fact-grid";
  for (const [label, value] of facts) {
    if (value === null || value === undefined || value === "") continue;
    const item = document.createElement("div");
    item.className = "chart-fact";
    addChartText(item, "dt", "", label);
    addChartText(item, "dd", "", value);
    grid.append(item);
  }
  parent.append(grid);
}

function renderCountGroup(parent, title, counts) {
  if (!counts || typeof counts !== "object") return;
  const entries = Object.entries(counts);
  if (!entries.length) return;
  const section = document.createElement("section");
  section.className = "chart-subsection";
  addChartText(section, "h5", "chart-subheading", title);
  const list = document.createElement("div");
  list.className = "chart-count-grid";
  for (const [label, value] of entries) {
    const item = document.createElement("div");
    item.className = "chart-count-item";
    addChartText(item, "span", "chart-count-label", label);
    addChartText(item, "strong", "chart-count-value", value);
    list.append(item);
  }
  section.append(list);
  parent.append(section);
}

function renderBaziFeatures(features) {
  const container = document.querySelector("#bazi-result-content");
  container.replaceChildren();

  const dayMaster = features.dayMaster || {};
  const intro = document.createElement("section");
  intro.className = "chart-subsection";
  addChartText(intro, "h5", "chart-subheading", "Day Master");
  renderFactGrid(intro, [
    ["Batang", dayMaster.stem],
    ["Elemen", dayMaster.element],
    ["Polaritas", dayMaster.polarity]
  ]);
  container.append(intro);

  const pillarsSection = document.createElement("section");
  pillarsSection.className = "chart-subsection";
  addChartText(pillarsSection, "h5", "chart-subheading", "Empat pilar");
  const pillarGrid = document.createElement("div");
  pillarGrid.className = "chart-pillar-grid";
  for (const [key, label] of [["year", "Tahun"], ["month", "Bulan"], ["day", "Hari"], ["hour", "Jam"]]) {
    const pillar = features.pillars?.[key];
    const card = document.createElement("article");
    card.className = "chart-pillar-card";
    addChartText(card, "span", "chart-pillar-label", label);
    addChartText(card, "strong", "chart-pillar-ganzhi", pillar?.ganZhi || "Tidak tersedia");
    renderFactGrid(card, [
      ["Batang", pillar?.stem],
      ["Cabang", pillar?.branch],
      ["Elemen batang", pillar?.stemElement],
      ["Elemen cabang", pillar?.branchElement],
      ["Ten God batang", pillar?.stemTenGod]
    ]);
    if (Array.isArray(pillar?.hiddenStems) && pillar.hiddenStems.length) {
      addChartText(card, "span", "chart-pillar-label", "Hidden stems");
      addChartText(card, "p", "chart-pillar-hidden", pillar.hiddenStems.map((item) =>
        [item.stem, item.element, item.tenGod].filter(Boolean).join(" · ")
      ).join(" | "));
    }
    pillarGrid.append(card);
  }
  pillarsSection.append(pillarGrid);
  container.append(pillarsSection);

  renderCountGroup(container, "Elemen terlihat", features.visibleElementCounts);
  renderCountGroup(container, "Elemen tersembunyi", features.hiddenElementCounts);
  renderCountGroup(container, "Sepuluh dewa (Ten Gods)", features.tenGodCounts);

  if (Array.isArray(features.branchInteractions) && features.branchInteractions.length) {
    const section = document.createElement("section");
    section.className = "chart-subsection";
    addChartText(section, "h5", "chart-subheading", "Interaksi cabang");
    const list = document.createElement("ul");
    list.className = "chart-detail-list";
    for (const interaction of features.branchInteractions) {
      const item = document.createElement("li");
      const summary = [interaction.type, interaction.branches?.join(" · "), interaction.pillars?.join(" · ")]
        .filter(Boolean).join(" — ");
      addChartText(item, "strong", "", summary || interaction.id || "Interaksi");
      if (interaction.transformationStatus) addChartText(item, "span", "chart-detail-meta", interaction.transformationStatus);
      list.append(item);
    }
    section.append(list);
    container.append(section);
  }

  const cycles = features.daYun?.cycles;
  if (Array.isArray(cycles) && cycles.length) {
    const section = document.createElement("section");
    section.className = "chart-subsection";
    addChartText(section, "h5", "chart-subheading", "Da Yun · Siklus sepuluh tahunan");
    const list = document.createElement("div");
    list.className = "chart-cycle-grid";
    for (const cycle of cycles) {
      const card = document.createElement("article");
      card.className = "chart-cycle-card";
      addChartText(card, "strong", "", cycle.ganZhi || [cycle.stem, cycle.branch].filter(Boolean).join(" "));
      addChartText(card, "span", "chart-detail-meta",
        [cycle.startYear !== undefined && cycle.endYear !== undefined ? cycle.startYear + "–" + cycle.endYear : null,
          cycle.startAge !== undefined && cycle.endAge !== undefined ? "Usia " + cycle.startAge + "–" + cycle.endAge : null]
          .filter(Boolean).join(" · "));
      list.append(card);
    }
    section.append(list);
    container.append(section);
  }
}

function renderStarList(parent, title, stars) {
  if (!Array.isArray(stars) || !stars.length) return;
  const section = document.createElement("section");
  section.className = "chart-star-group";
  addChartText(section, "h6", "chart-star-heading", title);
  const list = document.createElement("ul");
  list.className = "chart-star-list";
  for (const star of stars) {
    const item = document.createElement("li");
    const details = [star.type, star.brightness, star.mutagen].filter((value) =>
      value !== null && value !== undefined && value !== ""
    ).join(" · ");
    addChartText(item, "strong", "", star.name || "Bintang");
    if (details) addChartText(item, "span", "chart-detail-meta", details);
    list.append(item);
  }
  section.append(list);
  parent.append(section);
}

function renderZiweiFeatures(features) {
  const container = document.querySelector("#ziwei-result-content");
  container.replaceChildren();
  const meta = document.createElement("section");
  meta.className = "chart-subsection";
  addChartText(meta, "h5", "chart-subheading", "Informasi dasar chart");
  renderFactGrid(meta, [
    ["Tanggal solar", features.solarDate],
    ["Tanggal lunar", features.lunarDate],
    ["Waktu indeks", features.time],
    ["Rentang waktu", features.timeRange],
    ["Cabang istana Ming", features.mingGongBranch],
    ["Cabang istana Shen", features.shenGongBranch],
    ["Bintang Ming", features.soulStar],
    ["Bintang Shen", features.bodyStar],
    ["Biro lima elemen", features.fiveElementsBureau]
  ]);
  container.append(meta);

  if (Array.isArray(features.palaces) && features.palaces.length) {
    const section = document.createElement("section");
    section.className = "chart-subsection";
    addChartText(section, "h5", "chart-subheading", "Dua belas istana");
    const grid = document.createElement("div");
    grid.className = "chart-palace-grid";
    for (const palace of features.palaces) {
      const card = document.createElement("article");
      card.className = "chart-palace-card";
      const heading = document.createElement("div");
      heading.className = "chart-palace-heading";
      addChartText(heading, "strong", "", palace.name || "Istana");
      if (palace.isBodyPalace) addChartText(heading, "span", "chart-result-tag", "Istana tubuh");
      card.append(heading);
      renderFactGrid(card, [
        ["Cabang bumi", palace.earthlyBranch],
        ["Batang langit", palace.heavenlyStem],
        ["Dekade", palace.decadal]
      ]);
      renderStarList(card, "Bintang utama", palace.majorStars);
      renderStarList(card, "Bintang minor", palace.minorStars);
      renderStarList(card, "Bintang sifat", palace.adjectiveStars);
      grid.append(card);
    }
    section.append(grid);
    container.append(section);
  }

  if (Array.isArray(features.birthTransformations) && features.birthTransformations.length) {
    const section = document.createElement("section");
    section.className = "chart-subsection";
    addChartText(section, "h5", "chart-subheading", "Transformasi kelahiran");
    const list = document.createElement("ul");
    list.className = "chart-detail-list";
    for (const item of features.birthTransformations) {
      const row = document.createElement("li");
      addChartText(row, "strong", "", [item.star, item.transformation].filter(Boolean).join(" — "));
      addChartText(row, "span", "chart-detail-meta", [item.palace, item.starType].filter(Boolean).join(" · "));
      list.append(row);
    }
    section.append(list);
    container.append(section);
  }
}

function renderChartResults(chartResults) {
  const root = document.querySelector("#chart-results");
  const baziSection = document.querySelector("#bazi-result");
  const ziweiSection = document.querySelector("#ziwei-result");
  const baziFeatures = chartResults?.bazi;
  const ziweiFeatures = chartResults?.ziwei;
  const provenance = document.querySelector("#chart-provenance-content");
  provenance.replaceChildren();

  if (chartResults) {
    renderFactGrid(provenance, [
      ["Skema fitur", chartResults.featureSchemaVersion],
      ["Engine BaZi", chartResults.engineVersions?.bazi],
      ["Engine Zi Wei", chartResults.engineVersions?.ziwei],
      ["Konvensi BaZi", chartResults.conventionProfiles?.bazi],
      ["Konvensi Zi Wei", chartResults.conventionProfiles?.ziwei],
      ["Sumber pemetaan zona", chartResults.timeQuality?.locationTimezoneSource],\n      ["Zona waktu IANA", chartResults.timeQuality?.timezone],
      ["Waktu UTC ternormalisasi", chartResults.timeQuality?.utcInstant],
      ["Offset historis (menit)", chartResults.timeQuality?.utcOffsetMinutes],
      ["Normalisasi waktu", chartResults.timeQuality?.normalizationVersion],
      ["Dekat batas waktu", chartResults.timeQuality?.boundarySensitive ? "Ya" : "Tidak"],
      ["Jarak ke batas (menit)", chartResults.timeQuality?.nearestBoundaryDistanceMinutes]
    ]);
  }

  root.classList.toggle("hidden", !chartResults);
  baziSection.classList.toggle("hidden", !baziFeatures);
  ziweiSection.classList.toggle("hidden", !ziweiFeatures);

  if (baziFeatures) renderBaziFeatures(baziFeatures);
  else document.querySelector("#bazi-result-content").replaceChildren();
  if (ziweiFeatures) renderZiweiFeatures(ziweiFeatures);
  else document.querySelector("#ziwei-result-content").replaceChildren();

  if (chartResults) {
    const previousWarning = root.querySelector(".chart-warning");
    if (previousWarning) previousWarning.remove();
    const missing = [];
    if (!baziFeatures) missing.push("BaZi");
    if (!ziweiFeatures) missing.push("Zi Wei Dou Shu");
    if (missing.length) {
      const notice = document.createElement("p");
      notice.className = "chart-warning";
      notice.textContent = "Hasil " + missing.join(" dan ") + " tidak tersedia pada pengiriman ini; status engine ditampilkan di atas.";
      root.append(notice);
    }
  }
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

  renderChartResults(data.chartResults || null);
  const chartStatus = document.querySelector("#chart-status");
  chartStatus.classList.remove("warning");
  if (data.chartStatus === "calculated" || data.chartStatus === "failed") {
    const engineLabels = { calculated: "berhasil dihitung", failed: "gagal", not_requested: "tidak diminta" };
    const engineStatus = data.chartEngineStatus || {};
    const baziStatus = engineLabels[engineStatus.bazi] || "status tidak diketahui";
    const ziweiStatus = engineLabels[engineStatus.ziwei] || "status tidak diketahui";
    chartStatus.textContent =
      "Status chart: BaZi " + baziStatus + "; Zi Wei Dou Shu " + ziweiStatus +
      ". Data chart yang tersedia ditampilkan sebagai keluaran teknis engine, bukan tafsir psikologis atau ramalan.";
    if (data.chartStatus === "failed") chartStatus.classList.add("warning");
    if (data.timeBoundarySensitive) {
      chartStatus.classList.add("warning");
      chartStatus.textContent +=
        " Jam lahir berada dekat batas shichen; hasil sensitif terhadap ketepatan menit.";
    }
  } else {
    chartStatus.textContent =
      "Anda memilih tes Big Five saja. Data kelahiran tidak dikirim dan chart tradisional tidak dihitung.";
  }

  document.querySelector("#deletion-token").textContent = data.deletionToken;
  document.querySelector("#participant-access-token").textContent = data.accessToken || "";
  document.querySelector("#delete-token-input").value = "";
  document.querySelector("#delete-message").textContent = "";
  document.querySelector("#copy-token-status").textContent = "";
  showPanel("result");
}

function downloadResultSummary() {
  const data = state.result;
  const status = document.querySelector("#export-result-status");
  if (!data?.personality?.scores) {
    status.textContent = "Hasil belum tersedia untuk diunduh.";
    return;
  }

  // Explicit allowlist: never export raw answers, birth details, participant IDs, or deletion credentials.
  const summary = {
    format: "bazi-intelligence-result-v1",
    exportedAt: new Date().toISOString(),
    personality: data.personality,
    chartStatus: data.chartStatus,
    chartEngineStatus: data.chartEngineStatus || null,
    timeBoundarySensitive: Boolean(data.timeBoundarySensitive),
    chartResults: data.chartResults || null
  };
  const blob = new Blob([JSON.stringify(summary, null, 2)], {
    type: "application/json;charset=utf-8"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "bazi-intelligence-result.json";
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Ringkasan hasil berhasil disiapkan. Periksa folder unduhan perangkat Anda.";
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

function clearLocalResultsAfterDeletion() {
  state.result = null;
  state.answers = {};
  state.chartConsent = false;
  state.draftConsent = false;
  state.draftToken = null;
  sessionStorage.removeItem("bzi-draft-resume");
  document.querySelector("#birth-form").reset();
  document.querySelector("#scores-container").replaceChildren();
  document.querySelector("#chart-results").classList.add("hidden");
  document.querySelector("#bazi-result-content").replaceChildren();
  document.querySelector("#ziwei-result-content").replaceChildren();
  document.querySelector("#chart-provenance-content").replaceChildren();
  document.querySelector("#chart-status").textContent =
    "Catatan beta telah dihapus dari penyimpanan dan hasil yang tampil telah dibersihkan dari halaman ini.";
  document.querySelector(".participant-record").classList.add("hidden");
  document.querySelector(".participant-access-panel").classList.add("hidden");
  document.querySelector("#participant-access-token").textContent = "";
  document.querySelector("#rights-access-token").value = "";
  document.querySelector("#rights-message").textContent = "";
  document.querySelector("#deletion-token").textContent = "";
  document.querySelector("#delete-token-input").value = "";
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
    if (!data.personality || !data.personality.scores || !data.deletionToken ||
        (data.chartStatus !== "not_requested" && !data.chartResults)) {
      throw new Error("Respons hasil belum lengkap. Silakan coba kembali.");
    }
    const draftRemoved = await removeDraft();
    renderResults(data);
    if (!draftRemoved) toast("Hasil berhasil disimpan, tetapi penghapusan draft belum terkonfirmasi. Draft terenkripsi akan kedaluwarsa otomatis.");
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

document.querySelector("#consent-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!document.querySelector("#adult-confirm").checked ||
      !document.querySelector("#personality-consent").checked) return;
  state.chartConsent = document.querySelector("#chart-consent").checked;
  state.draftConsent = document.querySelector("#draft-consent").checked;
  state.page = 0;
  state.answers = {};
  state.draftToken = null;
  if (state.draftConsent) {
    try { await createDraft(); }
    catch (error) {
      state.draftConsent = false;
      sessionStorage.removeItem("bzi-draft-resume");
      toast("Draft tidak aktif: " + error.message + " Tes tetap dapat dilanjutkan tanpa penyimpanan draft.");
    }
  } else {
    sessionStorage.removeItem("bzi-draft-resume");
  }
  renderQuestionPage();
  showPanel("questions");
});

document.querySelector("#previous-button").addEventListener("click", () => {
  if (state.page > 0) {
    state.page -= 1;
    queueDraftSave();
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
    queueDraftSave();
    renderQuestionPage();
    showPanel("questions");
    return;
  }

  renderReview();
  showPanel("review");
});

document.querySelector("#review-back").addEventListener("click", () => {
  state.page = PAGE_COUNT - 1;
  queueDraftSave();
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

for (const selector of ["#birth-date", "#birth-time", "#birth-location", "#birth-timezone", "#birth-gender", "#time-confidence"]) {
  document.querySelector(selector).addEventListener("change", () => queueDraftSave());
}

document.querySelector("#birth-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const birthData = {
    date: document.querySelector("#birth-date").value,
    time: document.querySelector("#birth-time").value,
    location: document.querySelector("#birth-location").value,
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
  await queueDraftSave({ birthData });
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
    if (data.deleted) clearLocalResultsAfterDeletion();
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

document.querySelector("#export-result").addEventListener("click", downloadResultSummary);

async function copyValue(value, status) {
  try { await navigator.clipboard.writeText(value); status.textContent = "Kode berhasil disalin."; }
  catch { status.textContent = "Penyalinan otomatis tidak tersedia. Salin teks yang ditampilkan secara manual."; }
}

async function participantRights(action, extra = {}) {
  const token = document.querySelector("#rights-access-token").value.trim() ||
    document.querySelector("#participant-access-token").textContent.trim();
  const message = document.querySelector("#rights-message");
  if (!token) { message.textContent = "Masukkan kode akses peserta."; return null; }
  const response = await fetch("/api/participant", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, accessToken: token, ...extra })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Permintaan hak data gagal.");
  return data;
}

async function downloadFullExport() {
  const message = document.querySelector("#rights-message");
  try {
    message.textContent = "Mengambil ekspor lengkap terenkripsi di server...";
    const data = await participantRights("export");
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "bazi-intelligence-full-participant-export.json";
    document.body.append(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    message.textContent = "Ekspor lengkap disiapkan. File berisi jawaban dan, bila diberikan, data kelahiran. Simpan secara aman.";
  } catch (error) { message.textContent = error.message; }
}

async function applyParticipantCorrection() {
  const message = document.querySelector("#rights-message");
  const file = document.querySelector("#correction-file").files[0];
  if (!file) { message.textContent = "Pilih file ekspor JSON yang telah dikoreksi."; return; }
  try {
    const imported = JSON.parse(await file.text());
    const record = imported.record || imported;
    if (!record || !record.answers) throw new Error("File tidak memuat struktur jawaban yang dapat dikoreksi.");
    if (!window.confirm("Kirim koreksi jawaban dan data chart pada file ini? Versi sebelumnya akan dipertahankan sebagai arsip terenkripsi.")) return;
    const data = await participantRights("correct", {
      correction: { answers: record.answers, birthData: record.birthData ?? null }
    });
    if (data) message.textContent = "Koreksi tersimpan sebagai versi " + data.correctionVersion + ".";
  } catch (error) { message.textContent = error.message || "File koreksi tidak valid."; }
}

async function withdrawParticipantConsent() {
  if (!window.confirm("Tarik persetujuan pemrosesan dan hapus seluruh catatan beta terkait kode akses ini? Tindakan tidak dapat dibatalkan.")) return;
  try {
    const data = await participantRights("withdraw");
    if (data?.deleted) clearLocalResultsAfterDeletion();
    document.querySelector("#rights-message").textContent = data?.deleted
      ? "Persetujuan ditarik dan catatan beta dihapus."
      : "Catatan tidak ditemukan atau sudah dihapus.";
  } catch (error) { document.querySelector("#rights-message").textContent = error.message; }
}

document.querySelector("#resume-button").addEventListener("click", () => {
  recoverDraft().catch((error) => { document.querySelector("#resume-status").textContent = error.message; });
});
document.querySelector("#resume-code").value = sessionStorage.getItem("bzi-draft-resume") || "";
document.querySelector("#copy-draft-code").addEventListener("click", () =>
  copyValue(document.querySelector("#draft-code").value, document.querySelector("#draft-status")));
document.querySelector("#delete-draft").addEventListener("click", async () => {
  try {
    await removeDraft({ strict: true });
    setDraftStatus("Server telah mengonfirmasi draft tidak lagi tersedia.");
  } catch (error) {
    setDraftStatus("Draft belum berhasil dihapus. Kode pemulihan tetap tersedia. " + error.message);
  }
});
document.querySelector("#copy-access-token").addEventListener("click", () =>
  copyValue(document.querySelector("#participant-access-token").textContent, document.querySelector("#access-token-status")));
document.querySelector("#full-export-button").addEventListener("click", downloadFullExport);
document.querySelector("#apply-correction-button").addEventListener("click", applyParticipantCorrection);
document.querySelector("#withdraw-button").addEventListener("click", withdrawParticipantConsent);

document.querySelector("#restart-button").addEventListener("click", async () => {
  try {
    await removeDraft({ strict: true });
  } catch (error) {
    toast("Tes belum direset karena penghapusan draft belum terkonfirmasi: " + error.message);
    return;
  }
  state.answers = {};
  state.result = null;
  state.page = 0;
  state.chartConsent = false;
  state.draftConsent = false;
  state.draftToken = null;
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