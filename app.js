/* ============================================================
   فرم ارزیابی آمادگی واحد برای اتوماسیون هوشمند
   ------------------------------------------------------------
   برای اتصال به دیتابیس، مقدار CONFIG.SUBMIT_ENDPOINT را در پایین
   همین فایل تنظیم کنید. توضیحات کامل در README.md آمده است.
   ============================================================ */

const CONFIG = {
  // آدرس Web App گوگل‌شیت یا هر endpoint دیگری که پاسخ‌ها را دریافت می‌کند.
  // مثال: "https://script.google.com/macros/s/XXXXXXXX/exec"
  // اگر خالی بماند، پاسخ‌ها فقط در همان مرورگر (localStorage) ذخیره و قابل دانلود می‌شوند.
  SUBMIT_ENDPOINT: "",
  STORAGE_KEY: "aiReadinessSubmissions_v1"
};

/* ---------------- helpers ---------------- */
const FA_DIGITS = ["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];
function toFa(n){
  return String(n).replace(/[0-9]/g, d => FA_DIGITS[d]);
}
function pad2(n){ return n < 10 ? "0" + n : "" + n; }

/* ---------------- section labels (rail ticks) ---------------- */
const SECTIONS = [
  "بخش ۱ · حجم و ماهیت کارها",
  "بخش ۲ · وابستگی به تصمیم انسان",
  "بخش ۳ · فرایندها و داده‌ها",
  "بخش ۴ · محدودیت‌ها و ریسک‌ها",
  "بخش ۵ · اهمیت و اولویت واحد",
  "بخش ۶ · ارزش بالقوه هوش مصنوعی",
  "بخش ۷ · مهم‌ترین فرصت",
  "بخش ۸ · نگاه سرپرست واحد"
];

/* ---------------- scale option presets ---------------- */
function scale(labels){
  return labels.map((l, i) => ({ value: i + 1, label: `${toFa(i + 1)} — ${l}` }));
}

/* ---------------- question data ---------------- */
const STEPS = [
  // ---- مقدمه ----
  {
    id: "tenure", kind: "intro", type: "choice", required: true,
    section: "پیش از شروع",
    title: "سابقه کار شما در این شرکت چقدر است؟",
    options: [
      { value: "کمتر از ۱ سال", label: "کمتر از ۱ سال" },
      { value: "۱ تا ۳ سال", label: "۱ تا ۳ سال" },
      { value: "۳ تا ۷ سال", label: "۳ تا ۷ سال" },
      { value: "بیشتر از ۷ سال", label: "بیشتر از ۷ سال" }
    ]
  },
  {
    id: "role", kind: "intro", type: "choice", required: true,
    section: "پیش از شروع",
    title: "در این جلسه، شما به‌عنوان چه کسی شرکت کرده‌اید؟",
    help: "این پاسخ مشخص می‌کند کدام سؤال‌های بعدی به شما نشان داده شود.",
    options: [
      { value: "staff", label: "پرسنل واحد" },
      { value: "supervisor", label: "سرپرست واحد" }
    ]
  },
  {
    id: "unit", kind: "intro", type: "text", required: true,
    section: "پیش از شروع",
    title: "نام واحد شما چیست؟",
    help: "مثلاً: منابع انسانی، کنترل کیفیت، مالی، فروش و ..."
  },
  {
    id: "name", kind: "intro", type: "text", required: false,
    section: "پیش از شروع",
    title: "نام و نام خانوادگی شما",
    help: "اختیاری — برای تحلیل نهایی لازم نیست."
  },

  // ---- بخش ۱ ----
  {
    id: "q1", type: "scale", required: true, section: SECTIONS[0],
    title: "بخش قابل توجهی از فعالیت‌های واحد شما به کارهای تکراری اختصاص دارد؟",
    help: "منظور از کار تکراری: کاری که با الگوی تقریباً مشابه بارها انجام می‌شود؛ مثل ورود اطلاعات، تهیه گزارش، کنترل مدارک، جست‌وجوی اطلاعات، دسته‌بندی، محاسبات مشخص، مکاتبات مشابه و...",
    options: scale(["تقریباً هیچ‌کدام", "کم", "متوسط", "زیاد", "بسیار زیاد"])
  },
  {
    id: "q2", type: "scale", required: true, section: SECTIONS[0],
    title: "چه مقدار از فعالیت‌های واحد بر اساس دستورالعمل یا قواعد مشخص انجام می‌شود؟",
    help: "هرچه انجام کار بیشتر به «اگر این اتفاق افتاد ← این کار را انجام بده» شبیه باشد، امتیاز بالاتری بدهید.",
    options: scale(["تقریباً هیچ‌کدام", "کم", "متوسط", "زیاد", "تقریباً همه"])
  },
  {
    id: "q3", type: "scale", required: true, section: SECTIONS[0],
    title: "چه مقدار از زمان کارکنان صرف جست‌وجو، جمع‌آوری، انتقال یا پردازش اطلاعات می‌شود؟",
    options: scale(["بسیار کم", "کم", "متوسط", "زیاد", "بسیار زیاد"])
  },

  // ---- بخش ۲ ----
  {
    id: "q4", type: "scale", required: true, section: SECTIONS[1],
    title: "در فعالیت‌های اصلی واحد، چقدر نیاز به قضاوت و تصمیم‌گیری انسانی وجود دارد؟",
    help: "منظور تصمیم‌هایی است که به تجربه، قضاوت، مذاکره، خلاقیت یا تشخیص شرایط خاص نیاز دارند.",
    options: scale(["بسیار کم", "کم", "متوسط", "زیاد", "بسیار زیاد"])
  },
  {
    id: "q5", type: "scale", required: true, section: SECTIONS[1],
    title: "اگر یک سیستم هوشمند پیشنهاد انجام کار را بدهد، چه مقدار از کار را می‌توان بدون دخالت مستقیم انسان انجام داد؟",
    options: scale(["تقریباً هیچ", "بخش کمی", "حدود نصف", "بخش زیادی", "تقریباً همه"])
  },

  // ---- بخش ۳ ----
  {
    id: "q6", type: "scale", required: true, section: SECTIONS[2],
    title: "فرایندهای اصلی واحد چقدر مشخص و قابل توضیح هستند؟",
    help: "اگر بتوانید فرایند را به‌صورت «مرحله ۱ ← مرحله ۲ ← مرحله ۳ ← نتیجه» توضیح دهید، امتیاز بالاتری بدهید.",
    options: scale(["بسیار نامشخص", "نسبتاً نامشخص", "تا حدی مشخص", "مشخص", "کاملاً مشخص و مستند"])
  },
  {
    id: "q7", type: "scale", required: true, section: SECTIONS[2],
    title: "اطلاعات موردنیاز واحد شما تا چه حد به‌صورت دیجیتال و قابل‌دسترسی وجود دارد؟",
    options: scale(["تقریباً همه کاغذی / پراکنده", "بیشتر غیر دیجیتال", "ترکیبی", "بیشتر دیجیتال", "کاملاً دیجیتال و منظم"])
  },
  {
    id: "q8", type: "scale", required: true, section: SECTIONS[2],
    title: "کیفیت و نظم اطلاعاتی که واحد تولید یا دریافت می‌کند چگونه است؟",
    options: scale(["بسیار ضعیف", "ضعیف", "متوسط", "خوب", "بسیار خوب"])
  },

  // ---- بخش ۴ ----
  {
    id: "q9", type: "scale", required: true, section: SECTIONS[3],
    title: "چه مقدار محدودیت جدی برای اتوماسیون این فعالیت‌ها وجود دارد؟",
    help: "محدودیت می‌تواند شامل این موارد باشد: الزامات قانونی یا قراردادی، محرمانگی اطلاعات، مسائل ایمنی، نیاز به تأیید انسانی، نبود زیرساخت یا نرم‌افزار مناسب، مقاومت کارکنان، وابستگی به واحدهای دیگر، غیرقابل‌پیش‌بینی بودن شرایط کار.",
    options: scale(["تقریباً هیچ محدودیتی", "محدودیت کم", "محدودیت متوسط", "محدودیت زیاد", "محدودیت بسیار زیاد"])
  },
  {
    id: "q10", type: "scale", required: true, section: SECTIONS[3],
    title: "اگر بخشی از این فعالیت‌ها توسط هوش مصنوعی انجام شود، شدت پیامد یک خطای احتمالی چقدر است؟",
    help: "منظور شدت پیامد خطاست، نه احتمال اینکه هوش مصنوعی اشتباه کند.",
    options: scale(["بسیار پایین", "پایین", "متوسط", "بالا", "بسیار بالا"])
  },

  // ---- بخش ۵ ----
  {
    id: "q11", type: "scale", required: true, section: SECTIONS[4],
    title: "فعالیت‌های این واحد چقدر بر عملکرد سایر واحدها تأثیر می‌گذارد؟",
    options: scale(["تقریباً مستقل", "وابستگی کم", "وابستگی متوسط", "وابستگی زیاد", "وابستگی بسیار زیاد"])
  },
  {
    id: "q12", type: "scale", required: true, section: SECTIONS[4],
    title: "اگر فعالیت‌های اصلی این واحد متوقف یا کند شوند، چقدر فعالیت کل شرکت تحت تأثیر قرار می‌گیرد؟",
    options: scale(["تأثیر ناچیز", "کم", "متوسط", "زیاد", "بسیار زیاد"])
  },
  {
    id: "q13", type: "scale", required: true, section: SECTIONS[4],
    title: "از نظر شما، اتوماسیون این واحد چقدر باید در اولویت شرکت قرار گیرد؟",
    options: scale(["اولویت بسیار پایین", "پایین", "متوسط", "بالا", "بسیار بالا"])
  },

  // ---- بخش ۶ ----
  {
    id: "q14", type: "matrix", required: true, section: SECTIONS[5],
    title: "اگر بخشی از کارهای این واحد هوشمند شود، انتظار دارید چه میزان صرفه‌جویی یا بهبود ایجاد شود؟",
    cols: ["کم", "متوسط", "زیاد", "بسیار زیاد"],
    rows: [
      { key: "time", label: "⏱ کاهش زمان انجام کار" },
      { key: "cost", label: "💰 کاهش هزینه" },
      { key: "error", label: "❌ کاهش خطا" },
      { key: "quality", label: "📊 افزایش کیفیت" },
      { key: "workload", label: "👥 کاهش بار کاری کارکنان" },
      { key: "speed", label: "⚡ افزایش سرعت پاسخگویی" }
    ]
  },

  // ---- بخش ۷ ----
  {
    id: "q15_task", type: "text", required: true, section: SECTIONS[6],
    title: "اگر قرار باشد فقط یک کار از واحد شما توسط هوش مصنوعی یا اتوماسیون انجام شود، به نظر شما کدام کار بهترین گزینه است؟",
    help: "نام کار یا فرایند را بنویسید."
  },
  {
    id: "q15_reason", type: "checkbox-other", required: true, section: SECTIONS[6],
    title: "چرا همین کار را انتخاب کردید؟",
    help: "می‌توانید بیش از یک گزینه انتخاب کنید.",
    otherLabel: "دلیل دیگر",
    options: [
      "زمان زیادی می‌گیرد",
      "بسیار تکراری است",
      "خطای زیادی دارد",
      "حجم اطلاعات زیادی دارد",
      "وابستگی زیادی به افراد دارد",
      "کارکنان زمان زیادی برای آن صرف می‌کنند"
    ]
  },

  // ---- بخش ۸ — فقط سرپرست ----
  {
    id: "q16", type: "single-other", required: true, supervisorOnly: true, section: SECTIONS[7],
    title: "مهم‌ترین مانع اجرای هوش مصنوعی در واحد شما چیست؟",
    otherLabel: "سایر",
    options: [
      "نبود داده مناسب",
      "نبود زیرساخت / نرم‌افزار",
      "مسائل امنیتی و محرمانگی",
      "مقاومت کارکنان",
      "پیچیدگی فرایند",
      "نیاز به تصمیم انسانی",
      "هزینه اجرا",
      "وابستگی به سیستم‌های دیگر"
    ]
  },
  {
    id: "q17", type: "scale", required: true, supervisorOnly: true, section: SECTIONS[7],
    title: "اگر یک نمونه آزمایشی کوچک برای واحد شما ساخته شود، چقدر آمادگی همکاری دارید؟",
    options: scale(["بسیار کم", "کم", "متوسط", "زیاد", "بسیار زیاد"])
  },
  {
    id: "summary", type: "choice", required: true, supervisorOnly: true, section: SECTIONS[7],
    title: "جمع‌بندی شما درباره وضعیت واحدتان چیست؟",
    options: [
      { value: "الف", label: "الف) فعلاً آمادگی اجرای هوش مصنوعی نداریم." },
      { value: "ب", label: "ب) چند فرایند مناسب برای شروع داریم، ولی نیاز به آماده‌سازی داریم." },
      { value: "ج", label: "ج) آمادگی اجرای یک پروژه آزمایشی را داریم." },
      { value: "د", label: "د) واحد ما آماده اجرای اتوماسیون هوشمند است." }
    ]
  },
  {
    id: "finalWish", type: "textarea", required: false, supervisorOnly: true, section: SECTIONS[7],
    title: "اگر هوش مصنوعی بتواند فقط یک مشکل واحد شما را حل کند، دوست دارید کدام مشکل باشد؟",
    help: "در یک یا دو جمله بنویسید. (اختیاری)"
  }
];

/* ---------------- state ---------------- */
const state = {
  index: 0,
  answers: {},
  startedAt: null
};

function isSupervisor(){ return state.answers.role === "supervisor"; }

function visibleSteps(){
  return STEPS.filter(s => !s.supervisorOnly || isSupervisor());
}

/* ---------------- DOM refs ---------------- */
const el = id => document.getElementById(id);
const screens = {
  landing: el("screen-landing"),
  question: el("screen-question"),
  finish: el("screen-finish")
};

/* ---------------- rail ---------------- */
function buildRailTicks(){
  const wrap = el("railTicks");
  wrap.innerHTML = "";
  SECTIONS.forEach((_, i) => {
    const d = document.createElement("div");
    d.className = "rail-tick";
    d.style.right = `${(i / (SECTIONS.length - 1)) * 100}%`;
    d.dataset.index = i;
    wrap.appendChild(d);
  });
}
buildRailTicks();

function updateRail(step){
  const fill = el("railFill");
  const ticks = document.querySelectorAll(".rail-tick");
  if (!step || step.kind === "intro"){
    fill.style.width = "0%";
    ticks.forEach(t => { t.dataset.done = "false"; t.dataset.current = "false"; });
    return;
  }
  const sIdx = SECTIONS.indexOf(step.section);
  fill.style.width = `${(sIdx / (SECTIONS.length - 1)) * 100}%`;
  ticks.forEach((t, i) => {
    t.dataset.done = i < sIdx ? "true" : "false";
    t.dataset.current = i === sIdx ? "true" : "false";
  });
}

/* ---------------- screen switching ---------------- */
function showScreen(name){
  Object.values(screens).forEach(s => s.removeAttribute("data-active"));
  screens[name].setAttribute("data-active", "true");
}

/* ---------------- rendering a question ---------------- */
function renderStep(){
  const steps = visibleSteps();
  const step = steps[state.index];
  showScreen("question");

  el("qSection").textContent = step.section;
  el("qCount").textContent = `${toFa(pad2(state.index + 1))} / ${toFa(pad2(steps.length))}`;
  el("qSupervisorBadge").hidden = !step.supervisorOnly;
  el("qTitle").textContent = step.title;
  el("qHelp").textContent = step.help || "";
  el("qHelp").style.display = step.help ? "block" : "none";
  el("qError").hidden = true;

  const body = el("qBody");
  body.innerHTML = "";

  const current = state.answers[step.id];

  if (step.type === "choice" || step.type === "scale"){
    step.options.forEach(opt => {
      const label = document.createElement("label");
      label.className = "opt";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = step.id;
      input.value = opt.value;
      if (current === opt.value) input.checked = true;
      input.addEventListener("change", () => {
        state.answers[step.id] = opt.value;
        el("qError").hidden = true;
      });
      const span = document.createElement("span");
      span.className = "opt-label";
      span.textContent = opt.label;
      label.appendChild(input);
      label.appendChild(span);
      body.appendChild(label);
    });
  }

  else if (step.type === "text" || step.type === "textarea"){
    const input = document.createElement(step.type === "textarea" ? "textarea" : "input");
    input.className = "text-input";
    if (step.type === "text") input.type = "text";
    input.placeholder = "پاسخ خود را بنویسید...";
    input.value = current || "";
    input.addEventListener("input", () => {
      state.answers[step.id] = input.value;
      el("qError").hidden = true;
    });
    body.appendChild(input);
  }

  else if (step.type === "checkbox-other"){
    const saved = current || { selected: [], other: "" };
    const list = document.createElement("div");
    list.className = "check-list";
    step.options.forEach(opt => {
      const label = document.createElement("label");
      label.className = "check";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = opt;
      input.checked = saved.selected.includes(opt);
      input.addEventListener("change", () => {
        const data = state.answers[step.id] || { selected: [], other: "" };
        if (input.checked){ if(!data.selected.includes(opt)) data.selected.push(opt); }
        else { data.selected = data.selected.filter(v => v !== opt); }
        state.answers[step.id] = data;
        el("qError").hidden = true;
      });
      const span = document.createElement("span");
      span.className = "opt-label";
      span.textContent = opt;
      label.appendChild(input);
      label.appendChild(span);
      list.appendChild(label);
    });
    body.appendChild(list);

    if (step.otherLabel){
      const otherLabel = document.createElement("span");
      otherLabel.className = "field-label";
      otherLabel.textContent = step.otherLabel + " (اختیاری)";
      const otherInput = document.createElement("input");
      otherInput.className = "text-input";
      otherInput.type = "text";
      otherInput.value = saved.other || "";
      otherInput.addEventListener("input", () => {
        const data = state.answers[step.id] || { selected: [], other: "" };
        data.other = otherInput.value;
        state.answers[step.id] = data;
      });
      body.appendChild(otherLabel);
      body.appendChild(otherInput);
    }
  }

  else if (step.type === "single-other"){
    const saved = current || { selected: "", other: "" };
    step.options.forEach(opt => {
      const label = document.createElement("label");
      label.className = "opt";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = step.id;
      input.value = opt;
      input.checked = saved.selected === opt;
      input.addEventListener("change", () => {
        const data = state.answers[step.id] || { selected: "", other: "" };
        data.selected = opt;
        state.answers[step.id] = data;
        el("qError").hidden = true;
      });
      const span = document.createElement("span");
      span.className = "opt-label";
      span.textContent = opt;
      label.appendChild(input);
      label.appendChild(span);
      body.appendChild(label);
    });

    if (step.otherLabel){
      const label = document.createElement("label");
      label.className = "opt";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = step.id;
      input.value = "__other__";
      input.checked = saved.selected === "__other__";
      input.addEventListener("change", () => {
        const data = state.answers[step.id] || { selected: "", other: "" };
        data.selected = "__other__";
        state.answers[step.id] = data;
        el("qError").hidden = true;
        otherInput.focus();
      });
      const span = document.createElement("span");
      span.className = "opt-label";
      span.textContent = step.otherLabel + ":";
      label.appendChild(input);
      label.appendChild(span);
      body.appendChild(label);

      const otherInput = document.createElement("input");
      otherInput.className = "text-input";
      otherInput.type = "text";
      otherInput.placeholder = step.otherLabel;
      otherInput.value = saved.other || "";
      otherInput.style.marginTop = "-2px";
      otherInput.addEventListener("input", () => {
        const data = state.answers[step.id] || { selected: "", other: "" };
        data.other = otherInput.value;
        state.answers[step.id] = data;
      });
      body.appendChild(otherInput);
    }
  }

  else if (step.type === "matrix"){
    const saved = current || {};
    const wrap = document.createElement("div");
    wrap.className = "matrix";
    step.rows.forEach(row => {
      const rowEl = document.createElement("div");
      rowEl.className = "matrix-row";
      const label = document.createElement("div");
      label.className = "matrix-row-label";
      label.textContent = row.label;
      rowEl.appendChild(label);

      const opts = document.createElement("div");
      opts.className = "matrix-options";
      step.cols.forEach(col => {
        const chip = document.createElement("label");
        chip.className = "chip";
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `${step.id}_${row.key}`;
        input.value = col;
        input.checked = saved[row.key] === col;
        input.addEventListener("change", () => {
          const data = state.answers[step.id] || {};
          data[row.key] = col;
          state.answers[step.id] = data;
          el("qError").hidden = true;
        });
        chip.appendChild(input);
        chip.appendChild(document.createTextNode(col));
        opts.appendChild(chip);
      });
      rowEl.appendChild(opts);
      wrap.appendChild(rowEl);
    });
    body.appendChild(wrap);
  }

  el("btnPrev").disabled = state.index === 0;
  el("btnPrev").style.visibility = state.index === 0 ? "hidden" : "visible";
  el("btnNext").textContent = state.index === steps.length - 1 ? "پایان و ثبت" : "سؤال بعدی";

  updateRail(step);
}

/* ---------------- validation ---------------- */
function isAnswered(step){
  const v = state.answers[step.id];
  if (!step.required) return true;
  if (v === undefined || v === null) return false;

  switch (step.type){
    case "choice":
    case "scale":
      return v !== "";
    case "text":
    case "textarea":
      return String(v).trim().length > 0;
    case "checkbox-other":
      return Array.isArray(v.selected) && v.selected.length > 0;
    case "single-other":
      return !!v.selected && (v.selected !== "__other__" || (v.other || "").trim().length > 0);
    case "matrix":
      return step.rows.every(r => v[r.key]);
    default:
      return true;
  }
}

/* ---------------- navigation ---------------- */
function goNext(){
  const steps = visibleSteps();
  const step = steps[state.index];
  if (!isAnswered(step)){
    el("qError").hidden = false;
    return;
  }
  if (state.index === steps.length - 1){
    finish();
    return;
  }
  state.index++;
  renderStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goPrev(){
  if (state.index === 0) return;
  state.index--;
  renderStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------------- scoring (matches the paper form's back-office mapping) ---------------- */
function avgScore(ids){
  const vals = ids.map(id => Number(state.answers[id])).filter(n => !isNaN(n));
  if (!vals.length) return null;
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.round((avg / 5) * 100);
}

function computeScores(){
  return [
    { label: "پتانسیل اتوماسیون", value: avgScore(["q1", "q2", "q3", "q5"]) },
    { label: "آمادگی فرایند و داده", value: avgScore(["q6", "q7", "q8"]) },
    { label: "وابستگی به تصمیم انسانی", value: avgScore(["q4", "q5"]) },
    { label: "محدودیت و ریسک", value: avgScore(["q9", "q10"]) },
    { label: "اولویت سازمانی", value: avgScore(["q11", "q12", "q13"]) }
  ].filter(s => s.value !== null);
}

/* ---------------- finish / submit ---------------- */
async function finish(){
  const scores = computeScores();
  const payload = {
    submittedAt: new Date().toISOString(),
    startedAt: state.startedAt,
    role: state.answers.role,
    tenure: state.answers.tenure,
    unit: state.answers.unit,
    name: state.answers.name || null,
    answers: state.answers,
    scores
  };

  // ذخیره محلی (همیشه انجام می‌شود، حتی اگر endpoint هم تنظیم شده باشد)
  const existing = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY) || "[]");
  existing.push(payload);
  localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(existing));
  window.__lastSubmission = payload;

  showScreen("finish");
  updateRail(null);

  el("finishSummaryText").textContent =
    `پاسخ‌های واحد «${payload.unit || "—"}» ثبت شد. خلاصه امتیازها (از ۱۰۰) در زیر آمده — ` +
    `تحلیل نهایی و مقایسه بین واحدها بعد از جمع‌آوری همه فرم‌ها انجام می‌شود.`;

  const grid = el("scoreGrid");
  grid.innerHTML = "";
  scores.forEach(s => {
    const row = document.createElement("div");
    row.className = "score-row";
    row.innerHTML = `
      <div class="score-row-head"><span>${s.label}</span><span>${toFa(s.value)}/۱۰۰</span></div>
      <div class="score-bar"><div class="score-bar-fill" style="width:${s.value}%"></div></div>
    `;
    grid.appendChild(row);
  });

  const statusEl = el("submitStatus");
  if (CONFIG.SUBMIT_ENDPOINT){
    statusEl.textContent = "در حال ارسال پاسخ‌ها به پایگاه داده...";
    try{
      await fetch(CONFIG.SUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" }, // ساده‌ترین حالت برای Google Apps Script
        body: JSON.stringify(payload)
      });
      statusEl.textContent = "پاسخ‌ها با موفقیت در پایگاه داده ثبت شد. یک نسخه هم روی همین دستگاه ذخیره شد.";
    } catch (err){
      statusEl.textContent = "ارسال به پایگاه داده ناموفق بود؛ پاسخ‌ها روی همین دستگاه ذخیره شد. لطفاً فایل JSON را دانلود و جداگانه ارسال کنید.";
    }
  } else {
    statusEl.textContent = "پاسخ‌ها روی همین دستگاه ذخیره شد. فایل JSON را دانلود و برای جمع‌بندی ارسال کنید.";
  }
}

function downloadJSON(){
  const data = window.__lastSubmission;
  if (!data) return;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safeUnit = (data.unit || "unit").replace(/[^a-zA-Z0-9آ-ی_-]+/g, "_");
  a.href = url;
  a.download = `ai-readiness_${safeUnit}_${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function resetAll(){
  state.index = 0;
  state.answers = {};
  state.startedAt = new Date().toISOString();
  showScreen("landing");
  updateRail(null);
}

/* ---------------- wire up ---------------- */
el("btnStart").addEventListener("click", () => {
  state.startedAt = new Date().toISOString();
  state.index = 0;
  renderStep();
});
el("btnNext").addEventListener("click", goNext);
el("btnPrev").addEventListener("click", goPrev);
el("btnDownload").addEventListener("click", downloadJSON);
el("btnAgain").addEventListener("click", resetAll);

showScreen("landing");
