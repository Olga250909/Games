/**
 * Магия Роз — конструктор букета
 * Игровая логика, визуальная сборка SVG, шаги и финальный экран
 */

(function () {
  "use strict";

  // --- Конфигурация шагов (6 этапов) ---
  const STEPS = [
    {
      id: "primary",
      title: "Основные цветы",
      hint: "Сорт, количество и оттенок — сразу видно, как меняется букет.",
      options: [
        { id: "rose", label: "Розы", sub: "классика и глубина" },
        { id: "peony", label: "Пионы", sub: "нежный объём" },
        { id: "tulip", label: "Тюльпаны", sub: "современная графика" },
        { id: "chrysanthemum", label: "Хризантемы", sub: "воздушная текстура" },
      ],
    },
    {
      id: "secondary",
      title: "Дополнительные цветы",
      hint: "Выбери вид цветка, оттенок и сколько штук добавить в букет.",
      options: [
        { id: "eustoma", label: "Эустома", sub: "лёгкие колокольчики" },
        { id: "ranunculus", label: "Ранункулюсы", sub: "многослойные лепестки" },
        { id: "gerbera", label: "Герберы", sub: "яркое солнце" },
      ],
    },
    {
      id: "decor",
      title: "Декор",
      hint: "Зелень и фактуры свяжут композицию воедино.",
      options: [
        { id: "eucalyptus", label: "Эвкалипт", sub: "серебристый контраст" },
        { id: "gypsophila", label: "Гипсофила", sub: "облако мелких цветов" },
        { id: "greenery", label: "Зелень", sub: "свежесть и объём" },
      ],
    },
    {
      id: "shape",
      title: "Форма букета",
      hint: "Форма меняет силуэт — попробуй разные варианты.",
      options: [
        { id: "round", label: "Круглая", sub: "симметрия и баланс" },
        { id: "airy", label: "Воздушная", sub: "лёгкость и движение" },
        { id: "dense", label: "Плотная", sub: "насыщенный букет" },
      ],
    },
    {
      id: "wrap",
      title: "Упаковка",
      hint: "Упаковка — последний штрих перед лентой.",
      options: [
        { id: "kraft", label: "Крафт", sub: "тёплая натуральность" },
        { id: "pastel", label: "Пастельная", sub: "мягкие тона" },
        { id: "provence", label: "Французский стиль", sub: "Прованс и лён" },
      ],
    },
    {
      id: "ribbon",
      title: "Лента",
      hint: "Лента завершает историю букета.",
      options: [
        { id: "dustyRose", label: "Пудрово-розовая", sub: "романтика" },
        { id: "cream", label: "Кремовая", sub: "универсальная нежность" },
        { id: "sage", label: "Шалфейная", sub: "спокойная элегантность" },
        { id: "milk", label: "Молочная", sub: "чистый акцент" },
      ],
    },
  ];

  /** Палитры и параметры визуала по id опций */
  const VISUAL = {
    primary: {
      rose: { main: "#c75b6e", light: "#e8a4b0", petalCount: 12 },
      peony: { main: "#d89aab", light: "#f5dde4", petalCount: 8 },
      tulip: { main: "#e07a6e", light: "#f4c9a8", petalCount: 6 },
      chrysanthemum: { main: "#f0c675", light: "#fff3d4", petalCount: 24 },
    },
    secondary: {
      eustoma: { main: "#c9b8dc", light: "#f0eaf8", r: 11 },
      ranunculus: { main: "#f5a07a", light: "#ffd8c4", r: 13 },
      gerbera: { main: "#f2b93a", light: "#fff6d9", r: 14 },
    },
    wrap: {
      kraft: { fill: "#c4a57a", stroke: "#a08055" },
      pastel: { fill: "#ead4de", stroke: "#c9a8b8" },
      provence: { fill: "#ebe4d8", stroke: "#9cb4c4", stripe: "#b8d0e0" },
    },
    ribbon: {
      dustyRose: "#d4a5ad",
      cream: "#f0e6d4",
      sage: "#a8b5a0",
      milk: "#faf8f5",
    },
  };

  /** Лимиты количества (игровые границы) */
  const QTY = {
    primary: { min: 3, max: 12, default: 5 },
    secondary: { min: 0, max: 10, default: 4 },
    decor: { min: 1, max: 3, default: 2 },
  };

  /** Пресеты оттенка: null main = оставить цвета сорта из VISUAL */
  const FLORAL_TONES = {
    primary: [
      { id: "natural", label: "Как у сорта", main: null, light: null },
      { id: "blush", label: "Румянец", main: "#d48492", light: "#f5c9cf" },
      { id: "ruby", label: "Рубин", main: "#9e2338", light: "#f0b8c4" },
      { id: "cream", label: "Крем", main: "#e8ddd0", light: "#fffaf5" },
      { id: "sun", label: "Солнечная", main: "#e8b84a", light: "#fff3d9" },
      { id: "lilac", label: "Сирень", main: "#a894c9", light: "#ebe4f5" },
      { id: "coral", label: "Коралл", main: "#e07a6e", light: "#ffd4cc" },
    ],
    secondary: [
      { id: "natural", label: "Как у сорта", main: null, light: null },
      { id: "blush", label: "Пудра", main: "#d4a5b8", light: "#fceaf1" },
      { id: "mint", label: "Мята", main: "#7eb8a8", light: "#d5efe6" },
      { id: "cream", label: "Крем", main: "#e5d4bc", light: "#fff9f0" },
      { id: "lilac", label: "Лаванда", main: "#b39bcf", light: "#f2ecf8" },
      { id: "peach", label: "Персик", main: "#f0a080", light: "#ffe5da" },
    ],
    decor: [
      { id: "natural", label: "Живой сад", sw1: "#8aa898", sw2: "#6d9b6d" },
      { id: "silver", label: "Серебро", sw1: "#9aaaa8", sw2: "#7a9a96" },
      { id: "deep", label: "Глубина", sw1: "#5d7a68", sw2: "#3d6b45" },
    ],
  };

  const DECOR_LEVEL_WORDS = ["", "мало", "средне", "много"];

  /** Готовые букеты на главном фото: картинка, описание (цветы + кол-во), набор для конструктора */
  const HERO_PRESETS = [
    {
      id: "provence-roses",
      short: "Розы Прованс",
      image: "assets/ref-bouquet-roses.png",
      title: "Нежные розы · стиль Прованс",
      lines: [
        "Розы кремово-розовые — 22 шт.",
        "Эустома и зелень — 8 шт.",
        "Упаковка «Французский стиль», лента кремовая",
      ],
      imgAlt: "Букет из роз в бумаге с лавандой и бантом",
      apply: {
        primary: "rose",
        secondary: "eustoma",
        decor: "eucalyptus",
        shape: "round",
        wrap: "provence",
        ribbon: "cream",
        quantities: { primary: 9, secondary: 4, decor: 2 },
        tones: { primary: "blush", secondary: "natural", decor: "natural" },
      },
    },
    {
      id: "golden-air",
      short: "Золотой зефир",
      image: "assets/ref-bouquet-dried.png",
      title: "Тёплый букет с сухоцветами",
      lines: [
        "Хризантемы жёлтые — 11 шт.",
        "Гипсофила и декоративная зелень",
        "Упаковка крафт, лента шалфейная, форма воздушная",
      ],
      imgAlt: "Букет из жёлтых сухоцветов и пышной гипсофилы",
      apply: {
        primary: "chrysanthemum",
        secondary: "eustoma",
        decor: "gypsophila",
        shape: "airy",
        wrap: "kraft",
        ribbon: "sage",
        quantities: { primary: 10, secondary: 2, decor: 3 },
        tones: { primary: "sun", secondary: "cream", decor: "silver" },
      },
    },
    {
      id: "romance-pink",
      short: "Романтика",
      image: "assets/ref-bouquet-roses.png",
      title: "Плотный круг роз",
      lines: [
        "Розы пудровые — 18 шт.",
        "Ранункулюсы — 5 шт.",
        "Пастельная упаковка, лента пудрово-розовая",
      ],
      imgAlt: "Плотный круглый букет из розовых роз",
      apply: {
        primary: "rose",
        secondary: "ranunculus",
        decor: "greenery",
        shape: "dense",
        wrap: "pastel",
        ribbon: "dustyRose",
        quantities: { primary: 10, secondary: 5, decor: 2 },
        tones: { primary: "blush", secondary: "blush", decor: "natural" },
      },
    },
  ];

  /** Базовая цена и надбавки (игровая оценка) */
  const PRICE = {
    base: 3200,
    perChoice: 450,
    perPrimaryStem: 95,
    perSecondaryStem: 75,
    perDecorLevel: 120,
    shapeBonus: { dense: 300, airy: 150, round: 0 },
  };

  // --- Состояние ---
  const state = {
    currentStep: 0,
    selections: {
      primary: null,
      secondary: null,
      decor: null,
      shape: null,
      wrap: null,
      ribbon: null,
    },
    quantities: {
      primary: QTY.primary.default,
      secondary: QTY.secondary.default,
      decor: QTY.decor.default,
    },
    tones: {
      primary: "natural",
      secondary: "natural",
      decor: "natural",
    },
    heroPresetId: HERO_PRESETS[0].id,
  };

  /** Простой PRNG от строки — стабильные «случайные» углы без прыжков при перерисовке */
  let rngState = 1234567;
  function seedFromString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    rngState = (h >>> 0) || 1;
  }
  function rnd() {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  }

  function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(hi, n));
  }

  function getMergedPrimaryPal(type) {
    const base = Object.assign({}, VISUAL.primary[type] || VISUAL.primary.rose);
    const tone = FLORAL_TONES.primary.find(function (t) {
      return t.id === state.tones.primary;
    });
    if (tone && tone.main) {
      base.main = tone.main;
      if (tone.light) base.light = tone.light;
    }
    return base;
  }

  function getMergedSecondaryPal(type) {
    const base = Object.assign({}, VISUAL.secondary[type] || VISUAL.secondary.eustoma);
    const tone = FLORAL_TONES.secondary.find(function (t) {
      return t.id === state.tones.secondary;
    });
    if (tone && tone.main) {
      base.main = tone.main;
      if (tone.light) base.light = tone.light;
    }
    return base;
  }

  function getDecorColors() {
    const t = FLORAL_TONES.decor.find(function (x) {
      return x.id === state.tones.decor;
    });
    return {
      euca: t ? t.sw1 : "#8aa898",
      green: t ? t.sw2 : "#6d9b6d",
      gyps: "#fff",
      gypsInner: "#f5f0fa",
    };
  }

  const els = {
    screenGame: document.getElementById("screenGame"),
    screenFinal: document.getElementById("screenFinal"),
    bouquetStage: document.getElementById("bouquetStage"),
    stageWrap: document.getElementById("stageWrap"),
    finalBouquetStage: document.getElementById("finalBouquetStage"),
    progressStep: document.getElementById("progressStep"),
    progressPct: document.getElementById("progressPct"),
    progressBar: document.getElementById("progressBar"),
    progressBarFill: document.getElementById("progressBarFill"),
    stepTitle: document.getElementById("stepTitle"),
    stepHint: document.getElementById("stepHint"),
    optionsGrid: document.getElementById("optionsGrid"),
    stepControls: document.getElementById("stepControls"),
    btnPrev: document.getElementById("btnPrev"),
    btnNext: document.getElementById("btnNext"),
    btnAuto: document.getElementById("btnAuto"),
    btnClear: document.getElementById("btnClear"),
    btnAgain: document.getElementById("btnAgain"),
    btnOrder: document.getElementById("btnOrder"),
    btnSave: document.getElementById("btnSave"),
    summaryList: document.getElementById("summaryList"),
    finalPrice: document.getElementById("finalPrice"),
    toast: document.getElementById("toast"),
    heroBouquetImg: document.getElementById("heroBouquetImg"),
    heroTitle: document.getElementById("heroTitle"),
    heroBouquetDesc: document.getElementById("heroBouquetDesc"),
    heroPresets: document.getElementById("heroPresets"),
    btnApplyHero: document.getElementById("btnApplyHero"),
    assemblySteps: document.getElementById("assemblySteps"),
    layers: {
      wrap: document.getElementById("layerWrap"),
      stems: document.getElementById("layerStems"),
      decor: document.getElementById("layerDecor"),
      secondary: document.getElementById("layerSecondary"),
      primary: document.getElementById("layerPrimary"),
      ribbon: document.getElementById("layerRibbon"),
    },
  };

  // --- Утилиты ---
  function formatPrice(n) {
    return new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 }).format(n);
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      els.toast.classList.remove("show");
    }, 2200);
  }

  /** Сколько шагов имеют выбор */
  function filledCount() {
    return STEPS.reduce(function (acc, s) {
      return acc + (state.selections[s.id] ? 1 : 0);
    }, 0);
  }

  function completionPercent() {
    return Math.round((filledCount() / STEPS.length) * 100);
  }

  /** Параметры силуэта по форме букета */
  function shapeParams() {
    const sh = state.selections.shape || "round";
    if (sh === "airy") {
      return { spread: 1.35, scale: 0.92, opacity: 0.9, yShift: -6 };
    }
    if (sh === "dense") {
      return { spread: 0.82, scale: 1.08, opacity: 1, yShift: 4 };
    }
    return { spread: 1, scale: 1, opacity: 1, yShift: 0 };
  }

  // --- Отрисовка SVG: цветы с объёмом и градиентами (более «живой» вид) ---

  let flowerGradSeq = 0;
  function nextFlowerBaseId() {
    return "fl" + (flowerGradSeq++).toString(36);
  }

  function hexToRgb(hex) {
    const h = (hex || "#888888").replace("#", "").trim();
    if (h.length === 3) {
      return {
        r: parseInt(h[0] + h[0], 16),
        g: parseInt(h[1] + h[1], 16),
        b: parseInt(h[2] + h[2], 16),
      };
    }
    if (h.length >= 6) {
      return {
        r: parseInt(h.slice(0, 2), 16) || 0,
        g: parseInt(h.slice(2, 4), 16) || 0,
        b: parseInt(h.slice(4, 6), 16) || 0,
      };
    }
    return { r: 136, g: 136, b: 136 };
  }

  function rgbToHex(r, g, b) {
    return (
      "#" +
      [r, g, b]
        .map(function (x) {
          x = Math.max(0, Math.min(255, Math.round(x)));
          return (x < 16 ? "0" : "") + x.toString(16);
        })
        .join("")
    );
  }

  function mixHex(a, b, t) {
    const A = hexToRgb(a);
    const B = hexToRgb(b);
    return rgbToHex(A.r + (B.r - A.r) * t, A.g + (B.g - A.g) * t, A.b + (B.b - A.b) * t);
  }

  function darkenHex(hex, t) {
    return mixHex(hex, "#120a0e", Math.min(1, Math.max(0, t)));
  }

  function lightenHex(hex, t) {
    return mixHex(hex, "#ffffff", Math.min(1, Math.max(0, t)));
  }

  function seededUnit(seed) {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  }

  /** Микро-текстура: пыльца/светлые точки для более «живых» лепестков */
  function pollenDotsSvg(cx, cy, r, color, count, seedShift) {
    let out = "";
    for (let i = 0; i < count; i++) {
      const u = seededUnit(seedShift + i * 1.37);
      const v = seededUnit(seedShift + i * 2.11 + 33);
      const a = u * Math.PI * 2;
      const d = Math.sqrt(v) * r * 0.62;
      const x = cx + Math.cos(a) * d;
      const y = cy + Math.sin(a) * d;
      const rr = 0.35 + seededUnit(seedShift + i * 3.17) * 0.95;
      const op = 0.08 + seededUnit(seedShift + i * 4.61) * 0.2;
      out += '<circle cx="' + x + '" cy="' + y + '" r="' + rr + '" fill="' + color + '" opacity="' + op + '"/>';
    }
    return out;
  }

  /** Прожилки лепестков: тонкие линии от центра к краю */
  function petalVeinsSvg(cx, cy, r, color, count, seedShift, opacity) {
    let out = "";
    for (let i = 0; i < count; i++) {
      const u = seededUnit(seedShift + i * 0.91);
      const a = u * Math.PI * 2;
      const len = r * (0.45 + seededUnit(seedShift + i * 2.03) * 0.4);
      const x2 = cx + Math.cos(a) * len;
      const y2 = cy + Math.sin(a) * len;
      const x1 = cx + Math.cos(a) * (r * 0.08);
      const y1 = cy + Math.sin(a) * (r * 0.08);
      const w = 0.16 + seededUnit(seedShift + i * 1.71) * 0.28;
      out +=
        '<path d="M ' +
        x1 +
        " " +
        y1 +
        " Q " +
        (x1 + (x2 - x1) * 0.55 + (seededUnit(seedShift + i * 4.1) - 0.5) * r * 0.08) +
        " " +
        (y1 + (y2 - y1) * 0.55 + (seededUnit(seedShift + i * 5.2) - 0.5) * r * 0.08) +
        " " +
        x2 +
        " " +
        y2 +
        '" fill="none" stroke="' +
        color +
        '" stroke-width="' +
        w +
        '" stroke-linecap="round" opacity="' +
        opacity +
        '"/>';
    }
    return out;
  }

  function roseSvg(cx, cy, r, rot, pal) {
    const base = nextFlowerBaseId();
    const edge = darkenHex(pal.main, 0.38);
    const mid = pal.main;
    const blo = pal.light;
    const tip = lightenHex(pal.light, 0.22);
    const coreIn = lightenHex(pal.main, 0.1);
    const coreOut = darkenHex(pal.main, 0.42);
    const n = pal.petalCount;
    let defs = "<defs>";
    defs +=
      '<radialGradient id="' +
      base +
      'core" cx="42%" cy="38%" r="68%"><stop offset="0%" stop-color="' +
      coreIn +
      '"/><stop offset="65%" stop-color="' +
      mid +
      '"/><stop offset="100%" stop-color="' +
      coreOut +
      '"/></radialGradient>';
    for (let i = 0; i < n; i++) {
      const gid = base + "p" + i;
      defs +=
        '<radialGradient id="' +
        gid +
        '" cx="26%" cy="16%" r="94%"><stop offset="0%" stop-color="' +
        tip +
        '" stop-opacity="0.98"/><stop offset="36%" stop-color="' +
        blo +
        '"/><stop offset="68%" stop-color="' +
        mid +
        '"/><stop offset="100%" stop-color="' +
        edge +
        '"/></radialGradient>';
    }
    defs += "</defs>";
    let petals = "";
    for (let i = 0; i < n; i++) {
      const angle = (i * 360) / n + (rot * 180) / Math.PI;
      const w = 0.97 + (i % 3) * 0.02;
      petals +=
        '<ellipse rx="' +
        r * 0.52 * w +
        '" ry="' +
        r * (0.37 + (i % 2) * 0.035) +
        '" fill="url(#' +
        base +
        "p" +
        i +
        ')" opacity="0.97" stroke="' +
        edge +
        '" stroke-width="' +
        (r * 0.016) +
        '" stroke-opacity="0.11" transform="rotate(' +
        angle +
        " " +
        cx +
        " " +
        cy +
        ')" cx="' +
        cx +
        '" cy="' +
        (cy - r * 0.1) +
        '"/>';
    }
    return (
      '<g filter="url(#petalDepth)">' +
      defs +
      petals +
      pollenDotsSvg(cx, cy, r, lightenHex(blo, 0.24), 18, cx + cy + r) +
      '<circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="' +
      r * 0.17 +
      '" fill="url(#' +
      base +
      'core)"/>' +
      '<ellipse cx="' +
      (cx - r * 0.09) +
      '" cy="' +
      (cy - r * 0.2) +
      '" rx="' +
      (r * 0.11) +
      '" ry="' +
      (r * 0.06) +
      '" fill="#fff" opacity="0.18"/></g>'
    );
  }

  function peonySvg(cx, cy, r, rot, pal) {
    const base = nextFlowerBaseId();
    const edge = darkenHex(pal.main, 0.34);
    const blo = lightenHex(pal.light, 0.05);
    let defs = "<defs>";
    for (let ring = 0; ring < 3; ring++) {
      const cnt = 6 + ring * 2;
      for (let i = 0; i < cnt; i++) {
        const gid = base + "k" + ring + "_" + i;
        const hi = ring % 2 ? lightenHex(blo, 0.12) : blo;
        defs +=
          '<radialGradient id="' +
          gid +
          '" cx="32%" cy="22%" r="90%"><stop offset="0%" stop-color="' +
          lightenHex(hi, 0.08) +
          '" stop-opacity="0.96"/><stop offset="48%" stop-color="' +
          hi +
          '"/><stop offset="100%" stop-color="' +
          mixHex(edge, pal.main, 0.5) +
          '"/></radialGradient>';
      }
    }
    defs += "</defs>";
    let s = defs;
    for (let ring = 0; ring < 3; ring++) {
      const rr = r * (0.96 - ring * 0.2);
      const n = 6 + ring * 2;
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2 + rot + ring * 0.38;
        const px = cx + Math.cos(ang) * rr * 0.36;
        const py = cy + Math.sin(ang) * rr * 0.36;
        const gid = base + "k" + ring + "_" + i;
        s +=
          '<ellipse rx="' +
          rr * 0.5 +
          '" ry="' +
          rr * 0.34 +
          '" fill="url(#' +
          gid +
          ')" opacity="' +
          (0.93 - ring * 0.1) +
          '" stroke="' +
          edge +
          '" stroke-width="' +
          (rr * 0.018) +
          '" stroke-opacity="0.09" transform="rotate(' +
          ((ang * 180) / Math.PI) +
          " " +
          px +
          " " +
          py +
          ')" cx="' +
          px +
          '" cy="' +
          py +
          '"/>';
      }
    }
    return (
      '<g filter="url(#petalDepth)">' +
      s +
      pollenDotsSvg(cx, cy, r * 0.86, lightenHex(blo, 0.18), 12, cx * 0.7 + cy) +
      '<ellipse cx="' +
      (cx - r * 0.06) +
      '" cy="' +
      (cy - r * 0.18) +
      '" rx="' +
      (r * 0.16) +
      '" ry="' +
      (r * 0.07) +
      '" fill="#fff" opacity="0.12"/></g>'
    );
  }

  function tulipSvg(cx, cy, r, rot, pal) {
    const base = nextFlowerBaseId();
    const deep = darkenHex(pal.main, 0.28);
    const soft = pal.light;
    let defs = "<defs>";
    for (let i = 0; i < 3; i++) {
      defs +=
        '<linearGradient id="' +
        base +
        "t" +
        i +
        '" x1="8%" y1="100%" x2="88%" y2="4%"><stop offset="0%" stop-color="' +
        deep +
        '"/><stop offset="48%" stop-color="' +
        pal.main +
        '"/><stop offset="100%" stop-color="' +
        soft +
        '"/></linearGradient>';
    }
    defs += "</defs>";
    let p = defs;
    for (let i = 0; i < 3; i++) {
      const ang = rot + (i - 1) * 0.55;
      p +=
        '<path d="M ' +
        cx +
        " " +
        cy +
        " Q " +
        (cx + Math.cos(ang) * r * 0.86) +
        " " +
        (cy - r * 0.8 + Math.sin(ang) * r * 0.16) +
        " " +
        (cx + Math.cos(ang + 0.26) * r * 0.34) +
        " " +
        (cy - r * 0.46) +
        ' Z" fill="url(#' +
        base +
        "t" +
        i +
        ')" stroke="' +
        deep +
        '" stroke-width="' +
        (r * 0.038) +
        '" stroke-opacity="0.14" opacity="0.99"/>';
    }
    return (
      '<g filter="url(#petalDepth)">' +
      p +
      petalVeinsSvg(cx, cy - r * 0.18, r * 0.95, lightenHex(pal.light, 0.25), 8, cx + cy + r * 3, 0.22) +
      pollenDotsSvg(cx, cy - r * 0.05, r * 0.55, lightenHex(pal.light, 0.34), 8, cx * 1.9 + cy) +
      '<ellipse cx="' +
      (cx - r * 0.08) +
      '" cy="' +
      (cy - r * 0.35) +
      '" rx="' +
      (r * 0.12) +
      '" ry="' +
      (r * 0.06) +
      '" fill="#fff" opacity="0.16"/></g>'
    );
  }

  function chrysanthemumSvg(cx, cy, r, rot, pal) {
    const base = nextFlowerBaseId();
    const n = pal.petalCount;
    const tip = lightenHex(pal.light, 0.28);
    const edge = darkenHex(pal.main, 0.18);
    const heart = mixHex(pal.main, pal.light, 0.45);
    let defs = "<defs>";
    for (let i = 0; i < n; i++) {
      defs +=
        '<radialGradient id="' +
        base +
        "y" +
        i +
        '" cx="52%" cy="4%" r="98%"><stop offset="0%" stop-color="' +
        tip +
        '"/><stop offset="42%" stop-color="' +
        pal.main +
        '"/><stop offset="100%" stop-color="' +
        edge +
        '"/></radialGradient>';
    }
    defs +=
      '<radialGradient id="' +
      base +
      "h" +
      '" cx="45%" cy="45%" r="55%"><stop offset="0%" stop-color="' +
      lightenHex(heart, 0.06) +
      '"/><stop offset="100%" stop-color="' +
      darkenHex(pal.main, 0.06) +
      '"/></radialGradient></defs>';
    let s = defs;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rot;
      const len = r * (0.5 + (i % 3) * 0.055);
      const px = cx + Math.cos(a) * len * 0.46;
      const py = cy + Math.sin(a) * len * 0.46;
      const angDeg = (a * 180) / Math.PI;
      s +=
        '<ellipse rx="' +
        r * 0.095 +
        '" ry="' +
        len * 0.48 +
        '" fill="url(#' +
        base +
        "y" +
        i +
        ')" opacity="0.93" stroke="' +
        edge +
        '" stroke-width="' +
        (r * 0.014) +
        '" stroke-opacity="0.1" transform="rotate(' +
        angDeg +
        " " +
        px +
        " " +
        py +
        ')" cx="' +
        px +
        '" cy="' +
        py +
        '"/>';
    }
    s +=
      '<circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="' +
      r * 0.17 +
      '" fill="url(#' +
      base +
      "h" +
      '"/>';
    return (
      '<g filter="url(#petalDepth)">' +
      s +
      pollenDotsSvg(cx, cy, r * 0.58, lightenHex(heart, 0.34), 16, cx + cy * 0.71) +
      '<ellipse cx="' +
      (cx - r * 0.07) +
      '" cy="' +
      (cy - r * 0.08) +
      '" rx="' +
      (r * 0.09) +
      '" ry="' +
      (r * 0.05) +
      '" fill="#fff" opacity="0.14"/></g>'
    );
  }

  function drawPrimaryFlower(type, cx, cy, r, rot) {
    const pal = getMergedPrimaryPal(type);
    if (type === "peony") return peonySvg(cx, cy, r, rot, pal);
    if (type === "tulip") return tulipSvg(cx, cy, r, rot, pal);
    if (type === "chrysanthemum") return chrysanthemumSvg(cx, cy, r, rot, pal);
    return roseSvg(cx, cy, r, rot, pal);
  }

  function drawSecondaryFlower(type, cx, cy, r, rot) {
    const pal = getMergedSecondaryPal(type);
    const rr = pal.r || 12;
    if (type === "gerbera") {
      const base = nextFlowerBaseId();
      const edge = darkenHex(pal.main, 0.22);
      const tip = lightenHex(pal.light, 0.12);
      const disc = mixHex("#4a3518", pal.main, 0.35);
      let defs = "<defs>";
      for (let i = 0; i < 14; i++) {
        defs +=
          '<radialGradient id="' +
          base +
          "g" +
          i +
          '" cx="58%" cy="22%" r="78%"><stop offset="0%" stop-color="' +
          tip +
          '"/><stop offset="0.52" stop-color="' +
          pal.main +
          '"/><stop offset="1" stop-color="' +
          edge +
          '"/></radialGradient>';
      }
      defs += "</defs>";
      let disk = defs + '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr * 0.36 + '" fill="' + disc + '"/>';
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + rot;
        disk +=
          '<ellipse rx="' +
          rr * 0.52 +
          '" ry="' +
          rr * 0.17 +
          '" fill="url(#' +
          base +
          "g" +
          i +
          ')" stroke="' +
          edge +
          '" stroke-width="0.45" stroke-opacity="0.18" transform="rotate(' +
          (a * 180) / Math.PI +
          " " +
          cx +
          " " +
          cy +
          ')" cx="' +
          cx +
          '" cy="' +
          (cy - rr * 0.34) +
          '"/>';
      }
      return (
        '<g filter="url(#petalDepth)">' +
        disk +
        pollenDotsSvg(cx, cy, rr * 0.5, lightenHex(pal.light, 0.2), 10, cx + cy + rr) +
        "</g>"
      );
    }
    if (type === "ranunculus") {
      const base = nextFlowerBaseId();
      const edge = darkenHex(pal.main, 0.24);
      let defs = "<defs>";
      for (let k = 0; k < 5; k++) {
        const c0 = k % 2 ? pal.light : pal.main;
        defs +=
          '<radialGradient id="' +
          base +
          "c" +
          k +
          '" cx="36%" cy="30%" r="78%"><stop offset="0%" stop-color="' +
          lightenHex(c0, 0.14) +
          '"/><stop offset="0.55" stop-color="' +
          c0 +
          '"/><stop offset="1" stop-color="' +
          mixHex(edge, c0, 0.55) +
          '"/></radialGradient>';
      }
      defs += "</defs>";
      let s = defs;
      for (let k = 0; k < 5; k++) {
        s +=
          '<circle cx="' +
          cx +
          '" cy="' +
          cy +
          '" r="' +
          rr * (0.95 - k * 0.15) +
          '" fill="url(#' +
          base +
          "c" +
          k +
          ')" opacity="' +
          (0.94 - k * 0.1) +
          '" stroke="' +
          edge +
          '" stroke-width="0.55" stroke-opacity="' +
          (0.18 - k * 0.025) +
          '"/>';
      }
      return (
        '<g filter="url(#petalDepth)">' +
        s +
        petalVeinsSvg(cx, cy, rr * 0.9, lightenHex(pal.light, 0.3), 7, cx * 0.4 + cy + rr, 0.16) +
        "</g>"
      );
    }
    /* eustoma — колокольчики */
    const base = nextFlowerBaseId();
    const edge = darkenHex(pal.main, 0.26);
    let defs = "<defs>";
    for (let j = 0; j < 3; j++) {
      const c0 = j % 2 ? pal.light : pal.main;
      defs +=
        '<radialGradient id="' +
        base +
        "e" +
        j +
        '" cx="38%" cy="8%" r="92%"><stop offset="0%" stop-color="' +
        lightenHex(c0, 0.1) +
        '"/><stop offset="0.55" stop-color="' +
        c0 +
        '"/><stop offset="1" stop-color="' +
        edge +
        '"/></radialGradient>';
    }
    defs += "</defs>";
    let out = defs;
    for (let j = 0; j < 3; j++) {
      const ox = cx + (j - 1) * rr * 0.35;
      const oy = cy + j * 2;
      out +=
        '<path d="M ' +
        ox +
        " " +
        (oy - rr) +
        " Q " +
        (ox + rr * 0.5) +
        " " +
        oy +
        " " +
        ox +
        " " +
        (oy + rr * 0.4) +
        " Q " +
        (ox - rr * 0.5) +
        " " +
        oy +
        " " +
        ox +
        " " +
        (oy - rr) +
        '" fill="url(#' +
        base +
        "e" +
        j +
        ')" opacity="0.95" stroke="' +
        edge +
        '" stroke-width="0.4" stroke-opacity="0.12" transform="rotate(' +
        (j * 15 - 15) +
        " " +
        ox +
        " " +
        oy +
        ')"/>';
    }
    return (
      '<g filter="url(#petalDepth)">' +
      out +
      pollenDotsSvg(cx, cy, rr * 0.6, lightenHex(pal.light, 0.25), 8, cx + cy * 1.3) +
      "</g>"
    );
  }

  function stemsSvg() {
    const cx = 160;
    const baseY = 310;
    const pq = state.selections.primary ? state.quantities.primary : 0;
    const sq = state.selections.secondary ? state.quantities.secondary : 0;
    const stemCount = clamp(Math.round(5 + pq * 0.5 + sq * 0.4), 5, 13);
    let paths = "";
    for (let i = 0; i < stemCount; i++) {
      const k = i - (stemCount - 1) / 2;
      const x = cx + k * 8.5 + (i % 2) * 3;
      paths +=
        '<path d="M ' +
        x +
        " " +
        baseY +
        " Q " +
        (cx + k * 5) +
        " 220 " +
        (cx + k * 12) +
        ' 130" stroke="url(#stemGrad)" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85"/>';
    }
    return paths;
  }

  function decorSvg(kind, level) {
    if (!kind) return "";
    const lev = clamp(level || QTY.decor.default, QTY.decor.min, QTY.decor.max);
    const mul = 0.55 + lev * 0.28;
    const sp = shapeParams();
    const col = getDecorColors();
    let s = "";
    if (kind === "eucalyptus") {
      const n = Math.round(8 * mul);
      for (let i = 0; i < n; i++) {
        const side = i % 2 ? 1 : -1;
        const x = 160 + side * (38 + (i >> 1) * 11) * sp.spread;
        const y = 158 + (i % 3) * 16 + sp.yShift;
        s +=
          '<ellipse rx="22" ry="8" fill="' +
          col.euca +
          '" opacity="0.78" transform="rotate(' +
          (side * 55 + i * 8) +
          " " +
          x +
          " " +
          y +
          ')" cx="' +
          x +
          '" cy="' +
          y +
          '"/>';
      }
    } else if (kind === "gypsophila") {
      const rndLocal = function (seed) {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
      };
      const total = Math.round(42 * mul);
      for (let i = 0; i < total; i++) {
        const a = rndLocal(i) * Math.PI * 2;
        const dist = 40 + rndLocal(i + 17) * 95 * sp.spread;
        const x = 160 + Math.cos(a) * dist * 0.55;
        const y = 120 + Math.sin(a) * dist * 0.45 + sp.yShift;
        const rr = 2 + rndLocal(i + 3) * 2.5;
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + rr + '" fill="' + col.gyps + '" opacity="' + (0.5 * sp.opacity) + '"/>';
        s +=
          '<circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="' +
          rr * 0.45 +
          '" fill="' +
          col.gypsInner +
          '" opacity="0.9"/>';
      }
    } else {
      /* greenery */
      const n = Math.round(12 * mul);
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2;
        const x = 160 + Math.cos(ang) * (55 + (i % 3) * 8) * sp.spread;
        const y = 200 + Math.sin(ang) * 35 + sp.yShift;
        s +=
          '<path d="M ' +
          x +
          " " +
          y +
          " l 6 -28 -12 8 z" +
          '" fill="' +
          col.green +
          '" opacity="0.72" transform="rotate(' +
          ((ang * 180) / Math.PI) +
          " " +
          x +
          " " +
          y +
          ')"/>';
      }
    }
    return s;
  }

  function wrapSvg(kind) {
    const w = VISUAL.wrap[kind] || VISUAL.wrap.kraft;
    const path =
      '<path d="M 70 380 L 160 300 L 250 380 L 235 410 L 85 410 Z" fill="' +
      w.fill +
      '" stroke="' +
      w.stroke +
      '" stroke-width="1.2" opacity="0.96"/>';
    let extra = "";
    if (kind === "provence" && w.stripe) {
      extra +=
        '<path d="M 95 395 L 160 318 L 225 395" fill="none" stroke="' +
        w.stripe +
        '" stroke-width="4" opacity="0.5" stroke-linecap="round"/>';
    }
    if (kind === "pastel") {
      extra += '<ellipse cx="160" cy="355" rx="45" ry="12" fill="#fff" opacity="0.25"/>';
    }
    return path + extra;
  }

  function ribbonSvg(color) {
    const c = color || VISUAL.ribbon.dustyRose;
    const bow =
      '<path d="M 120 292 Q 160 268 200 292 Q 160 308 120 292" fill="' +
      c +
      '" opacity="0.95" filter="url(#softShadow)"/>' +
      '<path d="M 200 292 Q 160 315 120 292" fill="' +
      c +
      '" opacity="0.75"/>' +
      '<ellipse cx="160" cy="292" rx="10" ry="8" fill="' +
      c +
      '" opacity="1"/>';
    return bow;
  }

  function selectionKey() {
    return (
      STEPS.map(function (s) {
        return state.selections[s.id] || "";
      }).join("|") +
      "|q" +
      state.quantities.primary +
      "." +
      state.quantities.secondary +
      "." +
      state.quantities.decor +
      "|t" +
      state.tones.primary +
      "." +
      state.tones.secondary +
      "." +
      state.tones.decor
    );
  }

  /** Раскладка основных цветов: количество + форма букета */
  function primaryLayout() {
    seedFromString(selectionKey() + "|primaryLayout");
    const sp = shapeParams();
    const n = clamp(state.quantities.primary, QTY.primary.min, QTY.primary.max);
    const positions = [];
    const golden = 2.39996322972865332;
    const cx0 = 160;
    const cy0 = 128 + sp.yShift * 0.25;
    for (let i = 0; i < n; i++) {
      let cx;
      let cy;
      let r;
      if (i === 0) {
        cx = cx0;
        /* Та же схема, что у остальных: (смещение от cy0) * scale + yShift */
        cy = (cy0 - 8) * sp.scale + sp.yShift;
        r = 30 * sp.scale * (state.selections.shape === "dense" ? 1.06 : state.selections.shape === "airy" ? 0.9 : 1);
      } else {
        const angle = i * golden + rnd() * 0.18;
        const rad = Math.sqrt(i + 1) * (13 + (state.selections.shape === "dense" ? 3.5 : 0)) * sp.spread;
        cx = cx0 + Math.cos(angle) * rad * 0.95;
        cy = cy0 + Math.sin(angle) * rad * 0.72;
        cx = 160 + (cx - 160) * Math.min(1.12, sp.spread);
        cy = cy * sp.scale + sp.yShift;
        const baseR = Math.max(14, 25 - i * 1.05);
        r =
          baseR *
          sp.scale *
          (state.selections.shape === "dense" ? 1.04 : state.selections.shape === "airy" ? 0.9 : 1);
      }
      if (state.selections.shape === "airy") {
        cx += (rnd() - 0.5) * 10;
        cy += (rnd() - 0.5) * 8;
      }
      positions.push({ cx: cx, cy: cy, r: r, rot: rnd() * 0.85 });
    }
    return positions;
  }

  /** Дополнительные цветы: количество может быть 0 */
  function secondaryLayout() {
    seedFromString(selectionKey() + "|secondaryLayout");
    const sp = shapeParams();
    const n = clamp(state.quantities.secondary, QTY.secondary.min, QTY.secondary.max);
    if (n === 0) return [];
    const positions = [];
    const golden = 2.39996322972865332;
    const cx0 = 160;
    const cy0 = 168 + sp.yShift * 0.2;
    for (let i = 0; i < n; i++) {
      const angle = i * golden + 1.15 + rnd() * 0.2;
      const rad = 26 + Math.sqrt(i + 1) * 10 * sp.spread;
      let cx = cx0 + Math.cos(angle) * rad * 0.88;
      let cy = cy0 + Math.sin(angle) * rad * 0.55;
      cx = 160 + (cx - 160) * sp.spread;
      cy = cy + sp.yShift;
      const r = Math.max(8.5, 12.5 - i * 0.32) * sp.scale;
      positions.push({ cx: cx, cy: cy, r: r, rot: rnd() });
    }
    return positions;
  }

  /** Перерисовка всех слоёв */
  function renderBouquet(triggerBump) {
    const L = els.layers;
    if (!L || !L.primary || !L.stems) return;

    const p = state.selections.primary;
    /* Референсный фон сцены: розы/пионы → пастельный реф., тюльпан/хризантема → тёплый «сухоцвет» */
    if (els.stageWrap) {
      if (!p) els.stageWrap.removeAttribute("data-ref");
      else if (p === "tulip" || p === "chrysanthemum") els.stageWrap.setAttribute("data-ref", "warm");
      else els.stageWrap.setAttribute("data-ref", "roses");
    }
    const sec = state.selections.secondary;
    const dec = state.selections.decor;
    const wr = state.selections.wrap;
    const rib = state.selections.ribbon;

    L.stems.innerHTML = stemsSvg();

    L.wrap.innerHTML = wr ? wrapSvg(wr) : "";

    L.decor.innerHTML = dec ? decorSvg(dec, state.quantities.decor) : "";
    if (dec) {
      L.decor.setAttribute("opacity", String(shapeParams().opacity));
    } else {
      L.decor.removeAttribute("opacity");
    }

    let primaryHtml = "";
    if (p) {
      primaryLayout().forEach(function (pos, idx) {
        primaryHtml += drawPrimaryFlower(p, pos.cx, pos.cy, pos.r, pos.rot + idx * 0.3);
      });
    }
    L.primary.innerHTML = primaryHtml;

    let secHtml = "";
    if (sec) {
      secondaryLayout().forEach(function (pos, idx) {
        secHtml += drawSecondaryFlower(sec, pos.cx, pos.cy, pos.r, pos.rot + idx * 0.5);
      });
    }
    L.secondary.innerHTML = secHtml;

    L.ribbon.innerHTML = rib ? ribbonSvg(VISUAL.ribbon[rib]) : "";

    if (triggerBump) {
      els.bouquetStage.classList.remove("bump");
      void els.bouquetStage.offsetWidth;
      els.bouquetStage.classList.add("bump");
    }

    [L.wrap, L.stems, L.decor, L.secondary, L.primary, L.ribbon].forEach(function (layer) {
      if (!layer) return;
      if (layer.innerHTML.trim()) {
        layer.classList.remove("layer-appear");
        void layer.offsetWidth;
        layer.classList.add("layer-appear");
      }
    });

    updateAssemblyTrack();
  }

  /** Переименование всех id и ссылок url(#...) для клона финального SVG */
  function remapSvgIdsForClone(html, suffix) {
    const ids = [];
    const re = /\bid="([^"]+)"/g;
    let m;
    while ((m = re.exec(html)) !== null) {
      if (ids.indexOf(m[1]) === -1) ids.push(m[1]);
    }
    ids.sort(function (a, b) {
      return b.length - a.length;
    });
    ids.forEach(function (id) {
      const nu = id + suffix;
      html = html.split('id="' + id + '"').join('id="' + nu + '"');
      html = html.split("url(#" + id + ")").join("url(#" + nu + ")");
    });
    return html;
  }

  /** Клон SVG: уникальные id у градиентов лепестков, фильтров и стеблей */
  function cloneSvgForFinal() {
    const svg = els.bouquetStage.querySelector(".bouquet-svg");
    if (!svg) return;
    els.finalBouquetStage.innerHTML = remapSvgIdsForClone(svg.outerHTML, "Final");
  }

  function computePrice() {
    let total = PRICE.base + filledCount() * PRICE.perChoice;
    const sh = state.selections.shape;
    if (sh && PRICE.shapeBonus[sh]) total += PRICE.shapeBonus[sh];
    total +=
      state.quantities.primary * PRICE.perPrimaryStem +
      state.quantities.secondary * PRICE.perSecondaryStem +
      state.quantities.decor * PRICE.perDecorLevel;
    return total;
  }

  function labelFor(stepId, optionId) {
    const step = STEPS.find(function (s) {
      return s.id === stepId;
    });
    if (!step) return optionId;
    const o = step.options.find(function (x) {
      return x.id === optionId;
    });
    return o ? o.label : optionId;
  }

  function toneLabel(toneKey) {
    const list = FLORAL_TONES[toneKey];
    if (!list) return "";
    const id = state.tones[toneKey];
    const t = list.find(function (x) {
      return x.id === id;
    });
    return t ? t.label : "";
  }

  /** Текст выбора по шагу (для итога и блока «сборка по шагам») */
  function stepSelectionSummary(s) {
    const v = state.selections[s.id];
    if (!v) return null;
    let text = labelFor(s.id, v);
    if (s.id === "primary") {
      text += " — " + state.quantities.primary + " шт.";
      if (state.tones.primary !== "natural") text += ", цвет: " + toneLabel("primary");
    }
    if (s.id === "secondary") {
      text += " — " + state.quantities.secondary + " шт.";
      if (state.tones.secondary !== "natural") text += ", цвет: " + toneLabel("secondary");
    }
    if (s.id === "decor") {
      text += " — объём: " + DECOR_LEVEL_WORDS[state.quantities.decor];
      if (state.tones.decor !== "natural") text += ", тон: " + toneLabel("decor");
    }
    return text;
  }

  function buildSummary() {
    const items = [];
    STEPS.forEach(function (s) {
      const text = stepSelectionSummary(s);
      if (text) items.push({ label: s.title, value: text });
    });
    return items;
  }

  /** Наглядная лента шагов под конструктором */
  function updateAssemblyTrack() {
    if (!els.assemblySteps) return;
    els.assemblySteps.innerHTML = "";
    STEPS.forEach(function (s, idx) {
      const summary = stepSelectionSummary(s);
      const isDone = !!summary;
      const isCurrent = idx === state.currentStep;

      const card = document.createElement("div");
      card.className = "assembly__card";
      card.setAttribute("role", "listitem");
      if (isDone) card.classList.add("assembly__card--done");
      if (isCurrent) card.classList.add("assembly__card--current");
      if (!isDone && !isCurrent) card.classList.add("assembly__card--empty");

      const top = document.createElement("div");
      top.className = "assembly__card-top";
      const num = document.createElement("span");
      num.className = "assembly__num";
      num.textContent = String(idx + 1);
      const name = document.createElement("span");
      name.className = "assembly__name";
      name.textContent = s.title;
      top.appendChild(num);
      top.appendChild(name);
      if (isDone) {
        const check = document.createElement("span");
        check.className = "assembly__check";
        check.setAttribute("aria-hidden", "true");
        check.textContent = "✓";
        top.appendChild(check);
      }

      const val = document.createElement("p");
      val.className = "assembly__value";
      if (summary) {
        val.textContent = summary;
      } else {
        const ph = document.createElement("span");
        ph.className = "assembly__placeholder";
        if (isCurrent) {
          ph.textContent =
            "Выбери вариант в панели выбора — превью букета обновится выше, состав — здесь.";
        } else if (idx < state.currentStep) {
          ph.textContent = "Этот шаг ещё не заполнен. Можно вернуться кнопкой «Назад».";
        } else {
          ph.textContent = "Откроется, когда дойдёшь до этого шага.";
        }
        val.appendChild(ph);
      }

      card.appendChild(top);
      card.appendChild(val);
      els.assemblySteps.appendChild(card);
    });
  }

  function refreshStepControls() {
    renderStepControls(STEPS[state.currentStep]);
  }

  /** Блок «минус / плюс» для количества */
  function buildQtyBlock(title, qtyKey, min, max, decorMode) {
    const wrap = document.createElement("div");
    wrap.className = "ctrl-block";
    const lab = document.createElement("span");
    lab.className = "ctrl-label";
    const v = state.quantities[qtyKey];
    const extra = decorMode && DECOR_LEVEL_WORDS[v] ? " (" + DECOR_LEVEL_WORDS[v] + ")" : "";
    lab.textContent = title + extra;

    const row = document.createElement("div");
    row.className = "ctrl-row";
    const qEl = document.createElement("div");
    qEl.className = "qty";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.className = "qty-btn";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Уменьшить количество");
    const val = document.createElement("span");
    val.className = "qty-val";
    val.textContent = String(v);
    const plus = document.createElement("button");
    plus.type = "button";
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Увеличить количество");
    minus.disabled = v <= min;
    plus.disabled = v >= max;
    minus.addEventListener("click", function () {
      if (state.quantities[qtyKey] > min) {
        state.quantities[qtyKey]--;
        refreshStepControls();
        renderBouquet(true);
      }
    });
    plus.addEventListener("click", function () {
      if (state.quantities[qtyKey] < max) {
        state.quantities[qtyKey]++;
        refreshStepControls();
        renderBouquet(true);
      }
    });
    qEl.appendChild(minus);
    qEl.appendChild(val);
    qEl.appendChild(plus);
    row.appendChild(qEl);
    wrap.appendChild(lab);
    wrap.appendChild(row);
    return wrap;
  }

  /** Кнопки-«капсулы» для выбора оттенка */
  function buildToneBlock(title, toneKey, list) {
    const wrap = document.createElement("div");
    wrap.className = "ctrl-block";
    const lab = document.createElement("span");
    lab.className = "ctrl-label";
    lab.textContent = title;
    wrap.appendChild(lab);
    const grid = document.createElement("div");
    grid.className = "tone-grid";
    list.forEach(function (tone) {
      const btn = document.createElement("button");
      btn.type = "button";
      const selected = state.tones[toneKey] === tone.id;
      btn.className = "tone-chip" + (selected ? " selected" : "");
      btn.setAttribute("aria-pressed", selected ? "true" : "false");
      const sw = document.createElement("span");
      sw.className = "tone-swatch tone-swatch--dual";
      if (tone.main) {
        sw.style.setProperty("--c1", tone.main);
        sw.style.setProperty("--c2", tone.light || tone.main);
      } else if (tone.sw1) {
        sw.style.setProperty("--c1", tone.sw1);
        sw.style.setProperty("--c2", tone.sw2 || tone.sw1);
      } else {
        sw.style.setProperty("--c1", "#d8d4d2");
        sw.style.setProperty("--c2", "#faf7f5");
      }
      btn.appendChild(sw);
      const span = document.createElement("span");
      span.textContent = tone.label;
      btn.appendChild(span);
      btn.addEventListener("click", function () {
        state.tones[toneKey] = tone.id;
        refreshStepControls();
        renderBouquet(true);
      });
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);
    return wrap;
  }

  function renderStepControls(step) {
    const sc = els.stepControls;
    if (!sc) return;
    sc.innerHTML = "";
    if (step.id !== "primary" && step.id !== "secondary" && step.id !== "decor") {
      sc.hidden = true;
      sc.setAttribute("hidden", "hidden");
      return;
    }
    sc.hidden = false;
    sc.removeAttribute("hidden");
    if (step.id === "primary") {
      sc.appendChild(buildQtyBlock("Количество основных цветов", "primary", QTY.primary.min, QTY.primary.max, false));
      sc.appendChild(buildToneBlock("Оттенок цветов", "primary", FLORAL_TONES.primary));
    } else if (step.id === "secondary") {
      sc.appendChild(buildQtyBlock("Количество акцентов", "secondary", QTY.secondary.min, QTY.secondary.max, false));
      sc.appendChild(buildToneBlock("Оттенок акцентов", "secondary", FLORAL_TONES.secondary));
    } else {
      sc.appendChild(buildQtyBlock("Объём декора", "decor", QTY.decor.min, QTY.decor.max, true));
      sc.appendChild(buildToneBlock("Тон зелени и фактуры", "decor", FLORAL_TONES.decor));
    }
  }

  function renderHero() {
    const preset = HERO_PRESETS.find(function (x) {
      return x.id === state.heroPresetId;
    });
    if (!preset) return;
    if (els.heroBouquetImg) {
      els.heroBouquetImg.classList.add("is-switching");
      els.heroBouquetImg.src = preset.image;
      els.heroBouquetImg.alt = preset.imgAlt || preset.title;
      requestAnimationFrame(function () {
        if (els.heroBouquetImg) els.heroBouquetImg.classList.remove("is-switching");
      });
    }
    if (els.heroTitle) els.heroTitle.textContent = preset.title;
    if (els.heroBouquetDesc) {
      els.heroBouquetDesc.innerHTML = preset.lines
        .map(function (line) {
          return "<li>" + line + "</li>";
        })
        .join("");
    }
    if (els.heroPresets) {
      els.heroPresets.querySelectorAll(".hero__preset-btn").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.dataset.preset === state.heroPresetId);
      });
    }
  }

  function initHeroPresets() {
    if (!els.heroPresets) return;
    els.heroPresets.innerHTML = "";
    HERO_PRESETS.forEach(function (preset) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hero__preset-btn" + (preset.id === state.heroPresetId ? " is-active" : "");
      b.dataset.preset = preset.id;
      b.textContent = preset.short;
      b.addEventListener("click", function () {
        state.heroPresetId = preset.id;
        renderHero();
      });
      els.heroPresets.appendChild(b);
    });
    renderHero();
  }

  /** Подставить в конструктор набор, соответствующий выбранному главному фото */
  function applyHeroToGame() {
    const preset = HERO_PRESETS.find(function (x) {
      return x.id === state.heroPresetId;
    });
    if (!preset || !preset.apply) return;
    const a = preset.apply;
    state.selections.primary = a.primary;
    state.selections.secondary = a.secondary;
    state.selections.decor = a.decor;
    state.selections.shape = a.shape;
    state.selections.wrap = a.wrap;
    state.selections.ribbon = a.ribbon;
    if (a.quantities) {
      state.quantities.primary = clamp(a.quantities.primary, QTY.primary.min, QTY.primary.max);
      state.quantities.secondary = clamp(a.quantities.secondary, QTY.secondary.min, QTY.secondary.max);
      state.quantities.decor = clamp(a.quantities.decor, QTY.decor.min, QTY.decor.max);
    }
    if (a.tones) {
      state.tones.primary = a.tones.primary;
      state.tones.secondary = a.tones.secondary;
      state.tones.decor = a.tones.decor;
    }
    state.currentStep = 0;
    renderStep();
    renderBouquet(true);
    updateProgressUI();
    showToast("Состав с главного фото перенесён в конструктор");
  }

  // --- UI шагов ---
  function updateProgressUI() {
    const stepNum = state.currentStep + 1;
    const pct = completionPercent();
    els.progressStep.textContent = "Шаг " + stepNum + " из " + STEPS.length;
    els.progressPct.textContent = pct + "%";
    els.progressBarFill.style.width = pct + "%";
    els.progressBar.setAttribute("aria-valuenow", String(pct));
  }

  function renderStep() {
    const step = STEPS[state.currentStep];
    els.stepTitle.textContent = step.title;
    els.stepHint.textContent = step.hint;
    els.optionsGrid.innerHTML = "";
    const currentId = state.selections[step.id];

    step.options.forEach(function (opt) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card" + (currentId === opt.id ? " selected" : "");
      btn.dataset.id = opt.id;
      btn.innerHTML = "<span>" + opt.label + '</span><span class="opt-sub">' + opt.sub + "</span>";
      btn.addEventListener("click", function () {
        state.selections[step.id] = opt.id;
        renderStep();
        renderBouquet(true);
        updateProgressUI();
      });
      els.optionsGrid.appendChild(btn);
    });

    els.btnPrev.disabled = state.currentStep === 0;
    const last = state.currentStep === STEPS.length - 1;
    els.btnNext.textContent = last ? "Готово" : "Далее";
    renderStepControls(step);
    updateProgressUI();
    updateAssemblyTrack();
  }

  function goNext() {
    const step = STEPS[state.currentStep];
    if (!state.selections[step.id]) {
      showToast("Сначала выбери вариант на этом шаге");
      return;
    }
    if (state.currentStep < STEPS.length - 1) {
      state.currentStep++;
      renderStep();
    } else {
      showFinal();
    }
  }

  function goPrev() {
    if (state.currentStep > 0) {
      state.currentStep--;
      renderStep();
    }
  }

  function showFinal() {
    renderBouquet(false);
    cloneSvgForFinal();
    const items = buildSummary();
    els.summaryList.innerHTML = items
      .map(function (it) {
        return "<li><span class=\"label\">" + it.label + '</span><span>' + it.value + "</span></li>";
      })
      .join("");
    els.finalPrice.textContent = formatPrice(computePrice());
    els.screenGame.classList.add("hidden");
    els.screenGame.setAttribute("hidden", "hidden");
    els.screenFinal.classList.remove("hidden");
    els.screenFinal.removeAttribute("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showGame() {
    els.screenFinal.classList.add("hidden");
    els.screenFinal.setAttribute("hidden", "hidden");
    els.screenGame.classList.remove("hidden");
    els.screenGame.removeAttribute("hidden");
  }

  function resetGame(full) {
    if (full) {
      state.currentStep = 0;
      STEPS.forEach(function (s) {
        state.selections[s.id] = null;
      });
      state.quantities.primary = QTY.primary.default;
      state.quantities.secondary = QTY.secondary.default;
      state.quantities.decor = QTY.decor.default;
      state.tones.primary = "natural";
      state.tones.secondary = "natural";
      state.tones.decor = "natural";
    }
    renderStep();
    renderBouquet(false);
    updateProgressUI();
  }

  /** Случайная сборка по всем шагам */
  function autoBuild() {
    function pickTone(list) {
      return list[Math.floor(Math.random() * list.length)].id;
    }
    STEPS.forEach(function (s) {
      const opts = s.options;
      const pick = opts[Math.floor(Math.random() * opts.length)];
      state.selections[s.id] = pick.id;
    });
    state.quantities.primary =
      QTY.primary.min + Math.floor(Math.random() * (QTY.primary.max - QTY.primary.min + 1));
    state.quantities.secondary =
      QTY.secondary.min + Math.floor(Math.random() * (QTY.secondary.max - QTY.secondary.min + 1));
    state.quantities.decor =
      QTY.decor.min + Math.floor(Math.random() * (QTY.decor.max - QTY.decor.min + 1));
    state.tones.primary = pickTone(FLORAL_TONES.primary);
    state.tones.secondary = pickTone(FLORAL_TONES.secondary);
    state.tones.decor = pickTone(FLORAL_TONES.decor);
    renderStep();
    renderBouquet(true);
    updateProgressUI();
    showToast("Готово — можно подправить вручную");
  }

  function clearAll() {
    STEPS.forEach(function (s) {
      state.selections[s.id] = null;
    });
    state.currentStep = 0;
    state.quantities.primary = QTY.primary.default;
    state.quantities.secondary = QTY.secondary.default;
    state.quantities.decor = QTY.decor.default;
    state.tones.primary = "natural";
    state.tones.secondary = "natural";
    state.tones.decor = "natural";
    renderStep();
    renderBouquet(false);
    showToast("Букет очищен");
  }

  function restartFromFinal() {
    showGame();
    resetGame(true);
  }

  // --- События ---
  els.btnNext.addEventListener("click", goNext);
  els.btnPrev.addEventListener("click", goPrev);
  els.btnAuto.addEventListener("click", autoBuild);
  els.btnClear.addEventListener("click", clearAll);
  els.btnAgain.addEventListener("click", restartFromFinal);
  els.btnOrder.addEventListener("click", function () {
    showToast("Заказ: свяжитесь с «Магия Роз» — это демо-игра");
  });
  els.btnSave.addEventListener("click", function () {
    showToast("Сохранено в заметках — сделай скриншот букета");
  });

  if (els.btnApplyHero) {
    els.btnApplyHero.addEventListener("click", applyHeroToGame);
  }

  // Старт
  initHeroPresets();
  renderStep();
  renderBouquet(false);
})();
