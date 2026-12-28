const I18N = {
  ar: {
    "page.title": "توقع المعدل الجامعي / University GPA Predictor",
    "brand": "توقع المعدل الجامعي",
    "lang.toggle": "English",
    "hero.pill": "توقع مبني على التعلم الآلي",
    "hero.title": "تعرّف على معدلك المتوقع في الفصل الأول",
    "hero.subtitle": "أدخل معدل الثانوية العامة وتخصصك الجامعي، واحصل على تقدير فوري لمتوسط الفصل الأول.",
    "form.title": "أدخل بياناتك",
    "form.subtitle": "بياناتك تبقى على جهازك وتُستخدم للحساب فقط.",
    "form.mark": "معدل الثانوية العامة (0–100)",
    "form.hint": "اسحب المؤشر أو اكتب المعدل مباشرة.",
    "form.branch": "الفرع الثانوي",
    "form.branch_placeholder": "اختر الفرع",
    "form.major": "التخصص الجامعي",
    "form.submit": "احسب المعدل المتوقع",
    "form.submitting": "جارٍ الحساب...",
    "form.major_search": "ابحث عن التخصص...",
    "form.no_match": "لا توجد تخصصات مطابقة",
    "result.title": "النتيجة المتوقعة",
    "result.of": "من 100",
    "result.disclaimer": "هذا تقدير إحصائي وليس ضماناً للنتيجة الفعلية.",
    "result.chip_mark": "الثانوية",
    "result.chip_prediction": "المتوقع",
    "error.required": "يرجى إدخال المعدل واختيار الفرع والتخصص.",
    "error.mark_range": "يجب أن يكون المعدل بين 0 و 100.",
    "error.invalid_mark": "يجب أن يكون المعدل رقماً.",
    "error.invalid_branch": "الفرع الثانوي غير معروف.",
    "error.invalid_major": "التخصص الجامعي غير معروف.",
    "error.invalid_json": "تعذّر قراءة البيانات المرسلة.",
    "error.model_missing": "النموذج غير متاح حالياً.",
    "error.prediction_error": "تعذّر حساب التوقع، حاول مرة أخرى.",
    "error.generic": "حدث خطأ غير متوقع، حاول مرة أخرى.",
    "error.data": "تعذّر تحميل بيانات الرسوم البيانية.",
    "info.students": "طالباً",
    "info.branches": "فروع ثانوية",
    "info.majors": "تخصصاً جامعياً",
    "info.avg_senior": "متوسط الثانوية",
    "info.avg_university": "متوسط الجامعة",
    "charts.title": "استكشف البيانات",
    "charts.source": "بيانات حقيقية من سجلات الطلبة",
    "charts.compare.title": "مقارنة الدرجات",
    "charts.compare.tawjihi": "الثانوية",
    "charts.compare.predicted": "المتوقع",
    "charts.compare.avg": "متوسط الجامعة",
    "charts.compare.empty": "أدخل بياناتك لعرض التوقع",
    "charts.branches.title": "الطلبة حسب الفرع الثانوي",
    "charts.majors.title": "أعلى التخصصات من حيث المعدل",
    "charts.scatter.title": "معدل الثانوية مقابل المعدل الجامعي",
    "charts.scatter.you": "توقعك",
    "how.title": "كيف تعمل الأداة؟",
    "how.step1.title": "أدخل بياناتك",
    "how.step1.body": "معدل الثانوية، الفرع الثانوي، والتخصص الجامعي.",
    "how.step2.title": "انحدار ريدج مع ترميز واحد",
    "how.step2.body": "يحوّل النموذج الفئات إلى أعمدة رقمية عبر One-Hot Encoding ثم يقدّر المعدل باستخدام Ridge Regression.",
    "how.step3.title": "شاهد توقعك",
    "how.step3.body": "تقدير لمتوسط الفصل الأول مع مقارنة ببيانات الطلبة الحقيقية.",
    "footer.disclaimer": "يجب التحقق من أداء النموذج على سجلات طلبة حقيقية قبل استخدامه في الواقع."
  },
  en: {
    "page.title": "University GPA Predictor / توقع المعدل الجامعي",
    "brand": "University GPA Predictor",
    "lang.toggle": "العربية",
    "hero.pill": "Machine-learning estimate",
    "hero.title": "Estimate your first-semester university average",
    "hero.subtitle": "Enter your Tawjihi average and university major to get an instant first-semester estimate.",
    "form.title": "Your details",
    "form.subtitle": "Your inputs stay on your device and are used only for calculation.",
    "form.mark": "Tawjihi average (0–100)",
    "form.hint": "Drag the slider or type the average directly.",
    "form.branch": "Secondary branch",
    "form.branch_placeholder": "Select branch",
    "form.major": "University major",
    "form.submit": "Predict my average",
    "form.submitting": "Calculating...",
    "form.major_search": "Search majors...",
    "form.no_match": "No matching majors",
    "result.title": "Predicted average",
    "result.of": "out of 100",
    "result.disclaimer": "This is a statistical estimate, not a guarantee of your actual result.",
    "result.chip_mark": "Tawjihi",
    "result.chip_prediction": "Predicted",
    "error.required": "Please enter your average and select a branch and major.",
    "error.mark_range": "Average must be between 0 and 100.",
    "error.invalid_mark": "Average must be a number.",
    "error.invalid_branch": "Unknown secondary branch.",
    "error.invalid_major": "Unknown university major.",
    "error.invalid_json": "Could not read the submitted data.",
    "error.model_missing": "The prediction model is currently unavailable.",
    "error.prediction_error": "Prediction failed. Please try again.",
    "error.generic": "Something went wrong. Please try again.",
    "error.data": "Could not load chart data.",
    "info.students": "students",
    "info.branches": "branches",
    "info.majors": "majors",
    "info.avg_senior": "Tawjihi average",
    "info.avg_university": "University average",
    "charts.title": "Explore the data",
    "charts.source": "Real data from student records",
    "charts.compare.title": "Score comparison",
    "charts.compare.tawjihi": "Tawjihi",
    "charts.compare.predicted": "Predicted",
    "charts.compare.avg": "University avg",
    "charts.compare.empty": "Submit your details to see your estimate",
    "charts.branches.title": "Students by secondary branch",
    "charts.majors.title": "Top majors by average GPA",
    "charts.scatter.title": "Tawjihi vs university GPA",
    "charts.scatter.you": "Your estimate",
    "how.title": "How it works",
    "how.step1.title": "Enter your details",
    "how.step1.body": "Tawjihi average, secondary branch, and university major.",
    "how.step2.title": "Ridge regression with one-hot encoding",
    "how.step2.body": "The model one-hot encodes categories and estimates your average with Ridge Regression.",
    "how.step3.title": "See your estimate",
    "how.step3.body": "A first-semester estimate compared against real student records.",
    "footer.disclaimer": "Model performance must be validated on real student records before real-world use."
  }
};

const PALETTE = ["#6C3BFF", "#FF5D73", "#00C2B8", "#FFC53D", "#8B5CF6", "#FF8A65", "#26A69A", "#F9A825", "#5C6BC0", "#EC407A", "#4DB6AC"];
const CIRCUMFERENCE = 2 * Math.PI * 88;
const state = {
  lang: localStorage.getItem("gpa-lang") === "en" ? "en" : "ar",
  phase: "empty",
  data: null,
  result: null,
  activeIndex: -1,
  filteredMajors: [],
  majors: []
};
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const t = (key) => I18N[state.lang][key] || key;
const $ = (id) => document.getElementById(id);

function applyLanguage() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.title = dict["page.title"];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = dict[el.dataset.i18n] || el.dataset.i18n;
  });
  $("branch-select").querySelector("option:first-child").textContent = dict["form.branch_placeholder"];
  $("major-input").placeholder = dict["form.major_search"];
  $("data-error").textContent = dict["error.data"];
  if (state.phase !== "loading") $("submit-btn").querySelector("span").textContent = dict["form.submit"];
  if (state.phase === "validation") showError($("form-error").dataset.errorKey || "error.generic");
  if (state.data) renderCharts(state.data);
  if (state.result) renderResult(state.result);
}

function setState(phase, errorKey) {
  state.phase = phase;
  $("predict-form").classList.toggle("is-loading", phase === "loading");
  $("submit-btn").disabled = phase === "loading";
  $("submit-btn").querySelector("span").textContent =
    phase === "loading" ? t("form.submitting") : t("form.submit");
  if (phase === "validation") showError(errorKey);
  if (phase === "result") clearError();
}

function showError(key) {
  $("form-error").dataset.errorKey = key;
  $("form-error").textContent = t(key);
  state.phase = "validation";
  $("predict-form").classList.remove("is-loading");
  $("submit-btn").disabled = false;
  $("submit-btn").querySelector("span").textContent = t("form.submit");
}

function clearError() {
  $("form-error").textContent = "";
  delete $("form-error").dataset.errorKey;
}

function animateCount(el, target, decimals) {
  if (reducedMotion()) {
    el.textContent = Number(target).toFixed(decimals);
    return;
  }
  const from = 0;
  const duration = 900;
  const start = performance.now();
  function frame(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (from + (target - from) * eased).toFixed(decimals);
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function renderStats(stats) {
  const decimals = { avg_senior: 1, avg_university: 1 };
  document.querySelectorAll("[data-stat]").forEach((el) => {
    const key = el.dataset.stat;
    animateCount(el, stats[key], decimals[key] || 0);
  });
}

function svgEl(tag, attrs, text) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, String(v)));
  if (text !== undefined) el.textContent = text;
  return el;
}

function addChart(host, svg) {
  host.innerHTML = "";
  svg.classList.add("chart-grow");
  host.appendChild(svg);
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    svg.classList.add("visible");
  }
}

function renderCompare(result) {
  const avg = state.data ? state.data.stats.avg_university : 75.7;
  const items = [
    { label: t("charts.compare.tawjihi"), value: result ? result.senior_mark : 0, color: "#6C3BFF", active: !!result },
    { label: t("charts.compare.predicted"), value: result ? result.prediction : 0, color: "#FF5D73", active: !!result },
    { label: t("charts.compare.avg"), value: avg, color: "#00C2B8", active: true }
  ];
  const svg = svgEl("svg", { viewBox: "0 0 420 230", role: "img", "aria-label": t("charts.compare.title") });
  svg.appendChild(svgEl("line", { x1: 20, y1: 190, x2: 400, y2: 190, stroke: "#DCD5F0", "stroke-width": 1 }));
  items.forEach((item, i) => {
    const x = 48 + i * 125;
    const h = Math.max(2, (item.value / 100) * 155);
    const rect = svgEl("rect", {
      x, y: 190 - h, width: 62, height: h, rx: 10, fill: item.color,
      opacity: item.active ? 1 : 0.18
    });
    svg.appendChild(rect);
    svg.appendChild(svgEl("text", { x: x + 31, y: 182 - h, "text-anchor": "middle", class: "chart-value" },
      item.value ? item.value.toFixed(1) : "—"));
    svg.appendChild(svgEl("text", { x: x + 31, y: 210, "text-anchor": "middle", class: "chart-label" }, item.label));
  });
  if (!result) {
    svg.appendChild(svgEl("text", { x: 210, y: 226, "text-anchor": "middle", class: "chart-label" }, t("charts.compare.empty")));
  }
  addChart($("chart-compare"), svg);
}

function renderDonut(branches) {
  const svg = svgEl("svg", { viewBox: "0 0 420 230", role: "img", "aria-label": t("charts.branches.title") });
  const total = branches.reduce((sum, item) => sum + item.count, 0);
  const r = 72, cx = 110, cy = 115, circumference = 2 * Math.PI * r;
  let offset = 0;
  branches.forEach((item, i) => {
    const len = (item.count / total) * circumference;
    svg.appendChild(svgEl("circle", {
      cx, cy, r, fill: "none", stroke: PALETTE[i % PALETTE.length],
      "stroke-width": 22, "stroke-dasharray": `${len} ${circumference - len}`,
      "stroke-dashoffset": -offset, transform: `rotate(-90 ${cx} ${cy})`
    }));
    offset += len;
  });
  svg.appendChild(svgEl("text", { x: cx, y: cy + 4, "text-anchor": "middle", class: "chart-value" }, String(total)));
  svg.appendChild(svgEl("text", { x: cx, y: cy + 20, "text-anchor": "middle", class: "chart-label" }, t("info.students")));
  branches.slice(0, 6).forEach((item, i) => {
    const y = 36 + i * 28;
    svg.appendChild(svgEl("rect", { x: 225, y: y - 10, width: 10, height: 10, rx: 3, fill: PALETTE[i % PALETTE.length] }));
    const short = item.name.length > 12 ? item.name.slice(0, 12) + "…" : item.name;
    svg.appendChild(svgEl("text", { x: 242, y, class: "chart-label" }, `${short} (${item.count})`));
  });
  addChart($("chart-donut"), svg);
}

function renderTopMajors(majors) {
  const svg = svgEl("svg", { viewBox: "0 0 420 250", role: "img", "aria-label": t("charts.majors.title") });
  majors.forEach((item, i) => {
    const y = 14 + i * 30;
    const short = item.name.length > 20 ? item.name.slice(0, 20) + "…" : item.name;
    const label = svgEl("text", { x: 0, y: y + 11, class: "chart-label" }, short);
    label.appendChild(svgEl("title", {}, `${item.name}: ${item.avg_gpa}`));
    svg.appendChild(label);
    svg.appendChild(svgEl("rect", { x: 0, y: y + 16, width: 340, height: 8, rx: 4, fill: "#EFEAFF" }));
    svg.appendChild(svgEl("rect", {
      x: 0, y: y + 16, width: (item.avg_gpa / 100) * 340, height: 8, rx: 4,
      fill: PALETTE[i % PALETTE.length]
    }));
    svg.appendChild(svgEl("text", { x: 415, y: y + 11, "text-anchor": "end", class: "chart-value" }, item.avg_gpa.toFixed(1)));
  });
  addChart($("chart-majors"), svg);
}

function renderScatter(points, result) {
  const svg = svgEl("svg", { viewBox: "0 0 420 230", role: "img", "aria-label": t("charts.scatter.title") });
  const xOf = (v) => 40 + ((v - 50) / 50) * 355;
  const yOf = (v) => 195 - ((v - 50) / 50) * 170;
  [50, 65, 80, 95, 100].forEach((tick) => {
    svg.appendChild(svgEl("line", { x1: xOf(tick), y1: 25, x2: xOf(tick), y2: 195, stroke: "#EFEAFF" }));
    svg.appendChild(svgEl("line", { x1: 40, y1: yOf(tick), x2: 395, y2: yOf(tick), stroke: "#EFEAFF" }));
    svg.appendChild(svgEl("text", { x: xOf(tick), y: 212, "text-anchor": "middle", class: "chart-label" }, String(tick)));
    svg.appendChild(svgEl("text", { x: 34, y: yOf(tick) + 4, "text-anchor": "end", class: "chart-label" }, String(tick)));
  });
  points.forEach((p) => {
    if (p.senior_mark < 50 || p.university_average < 50) return;
    svg.appendChild(svgEl("circle", {
      cx: xOf(p.senior_mark), cy: yOf(p.university_average), r: 2.8,
      fill: "#6C3BFF", opacity: 0.35
    }));
  });
  if (result && result.senior_mark >= 50 && result.prediction >= 50) {
    const cx = xOf(result.senior_mark), cy = yOf(result.prediction);
    svg.appendChild(svgEl("circle", { cx, cy, r: 10, fill: "#FF5D73", opacity: 0.25 }));
    svg.appendChild(svgEl("circle", { cx, cy, r: 5.5, fill: "#FF5D73", stroke: "#fff", "stroke-width": 2 }));
    svg.appendChild(svgEl("text", { x: Math.min(cx + 10, 350), y: Math.max(cy - 12, 20), class: "chart-value" }, t("charts.scatter.you")));
  }
  addChart($("chart-scatter"), svg);
}

function renderCharts(data) {
  state.data = data;
  renderCompare(state.result);
  renderDonut(data.branches);
  renderTopMajors(data.top_majors);
  renderScatter(data.scatter, state.result);
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".chart-grow:not(.visible)").forEach((el) => observer.observe(el));
}

function renderResult(result) {
  state.result = result;
  const ratio = Math.max(0, Math.min(100, result.prediction)) / 100;
  $("gauge-arc").style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));
  animateCount($("gauge-value"), result.prediction, 2);
  const chips = [
    `${t("result.chip_mark")}: ${result.senior_mark}`,
    result.secondary_branch,
    result.major
  ];
  $("result-chips").innerHTML = "";
  chips.forEach((text) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = text;
    $("result-chips").appendChild(chip);
  });
  renderCompare(result);
  renderScatter(state.data ? state.data.scatter : [], result);
  if (!reducedMotion()) confetti();
  setState("result");
}

function confetti() {
  const host = $("confetti");
  host.innerHTML = "";
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = "50%";
    piece.style.top = "45%";
    piece.style.background = PALETTE[i % PALETTE.length];
    piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 420}px`);
    piece.style.setProperty("--dy", `${(Math.random() - 0.2) * 320}px`);
    host.appendChild(piece);
  }
  setTimeout(() => { host.innerHTML = ""; }, 1300);
}

function renderMajorList(query) {
  const list = $("major-list");
  const q = query.trim().toLowerCase();
  state.filteredMajors = state.majors.filter((m) => m.toLowerCase().includes(q));
  state.activeIndex = -1;
  list.innerHTML = "";
  if (!state.filteredMajors.length) {
    const empty = document.createElement("li");
    empty.className = "combobox-empty";
    empty.textContent = t("form.no_match");
    list.appendChild(empty);
    return;
  }
  state.filteredMajors.forEach((name, i) => {
    const li = document.createElement("li");
    li.id = `major-option-${i}`;
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", "false");
    li.textContent = name;
    li.addEventListener("mousedown", (event) => {
      event.preventDefault();
      selectMajor(name);
    });
    list.appendChild(li);
  });
}

function openMajorList() {
  const list = $("major-list");
  renderMajorList($("major-input").value);
  list.hidden = false;
  $("major-input").setAttribute("aria-expanded", "true");
}

function closeMajorList() {
  $("major-list").hidden = true;
  $("major-input").setAttribute("aria-expanded", "false");
}

function selectMajor(name) {
  $("major-input").value = name;
  $("major-hidden").value = name;
  closeMajorList();
  clearError();
}

function highlightMajor(index) {
  const items = $("major-list").querySelectorAll('li[role="option"]');
  if (!items.length) return;
  state.activeIndex = (index + items.length) % items.length;
  items.forEach((li, i) => li.setAttribute("aria-selected", String(i === state.activeIndex)));
  $("major-input").setAttribute("aria-activedescendant", items[state.activeIndex].id);
}

async function loadData() {
  try {
    const response = await fetch("/data");
    if (!response.ok) throw new Error("data failed");
    const data = await response.json();
    renderStats(data.stats);
    renderCharts(data);
    $("data-error").hidden = true;
  } catch (error) {
    $("data-error").textContent = t("error.data");
    $("data-error").hidden = false;
  }
}

function setupEvents() {
  const range = $("tawjihi-range");
  const number = $("tawjihi-number");
  range.addEventListener("input", () => { number.value = range.value; clearError(); });
  number.addEventListener("input", () => {
    const value = Number(number.value);
    if (Number.isFinite(value) && value >= 0 && value <= 100) range.value = value;
    clearError();
  });

  const majorInput = $("major-input");
  majorInput.addEventListener("focus", openMajorList);
  majorInput.addEventListener("input", () => {
    $("major-hidden").value = "";
    openMajorList();
  });
  majorInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") { event.preventDefault(); highlightMajor(state.activeIndex + 1); }
    else if (event.key === "ArrowUp") { event.preventDefault(); highlightMajor(state.activeIndex - 1); }
    else if (event.key === "Enter" && !$("major-list").hidden && state.activeIndex >= 0) {
      event.preventDefault();
      selectMajor(state.filteredMajors[state.activeIndex]);
    } else if (event.key === "Escape") closeMajorList();
  });
  document.addEventListener("click", (event) => {
    if (!$("major-combobox").contains(event.target)) closeMajorList();
  });

  $("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("gpa-lang", state.lang);
    applyLanguage();
  });

  $("submit-btn").addEventListener("pointerdown", (event) => {
    if (reducedMotion()) return;
    const btn = $("submit-btn");
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });

  $("predict-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    clearError();
    const mark = Number(number.value);
    const branch = $("branch-select").value;
    const major = $("major-hidden").value;
    if (number.value === "" || !branch || !major) return showError("error.required");
    if (!Number.isFinite(mark)) return showError("error.invalid_mark");
    if (mark < 0 || mark > 100) return showError("error.mark_range");

    setState("loading");
    try {
      const response = await fetch("/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senior_mark: mark,
          secondary_branch: branch,
          major: major
        })
      });
      const data = await response.json();
      if (!response.ok) {
        const key = `error.${data.code || "generic"}`;
        return showError(I18N[state.lang][key] ? key : "error.generic");
      }
      renderResult(data);
    } catch (error) {
      showError("error.generic");
    }
  });
}

function setupObservers() {
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal, .chart-grow").forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function init() {
  state.majors = Array.from(document.querySelectorAll("#major-options-source option"))
    .map((o) => o.value);
  applyLanguage();
  setupEvents();
  setupObservers();
  loadData();
}

window.gpaApp = { applyLanguage, loadData, renderCharts, renderResult, setState, state };
document.addEventListener("DOMContentLoaded", init);
