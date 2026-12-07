/* ==========================================================================
   EDITABLE ENGINEERING & ECONOMICS CONFIG
   ========================================================================== */
const ECONOMICS_CONFIG = {
  capexPerUnitUsd: 250000,
  annualOutputPerUnitMwh: 3680,
  tariffPerKwhUsd: 0.075
};

const WAVE_MODES = {
  calm: {
    amp: 0.24,
    freq: 0.16,
    speed: 0.85,
    foamIntensity: 0.12,
    powerKw: 95,
    annualMwh: 830,
    eff: '84.5%',
    delta: '0%',
    ampTextRu: '0.6 м',
    ampTextEn: '0.6 m',
    loadPct: 22,
    hudRu: 'РЕЖИМ: ШТИЛЬ (ДО 1 М)',
    hudEn: 'MODE: CALM SEA (UP TO 1 M)',
    noteKey: 'teleNoteCalm'
  },
  medium: {
    amp: 0.78,
    freq: 0.18,
    speed: 1.35,
    foamIntensity: 0.55,
    powerKw: 420,
    annualMwh: 3680,
    eff: '89.2%',
    delta: '+342%',
    ampTextRu: '2.5 м',
    ampTextEn: '2.5 m',
    loadPct: 74,
    hudRu: 'РЕЖИМ: СРЕДНЯЯ ВОЛНА (2–3 М)',
    hudEn: 'MODE: MEDIUM WAVE (2–3 M)',
    noteKey: 'teleNoteMed'
  },
  storm: {
    amp: 1.68,
    freq: 0.21,
    speed: 2.05,
    foamIntensity: 1.0,
    powerKw: 680,
    annualMwh: 5950,
    eff: '91.4%',
    delta: '+615%',
    ampTextRu: '5.8 м',
    ampTextEn: '5.8 m',
    loadPct: 96,
    hudRu: 'РЕЖИМ: ВЫСОКАЯ ВОЛНА (4–8 М)',
    hudEn: 'MODE: HIGH WAVE (4–8 M)',
    noteKey: 'teleNoteStorm'
  }
};

const CAMERA_PRESETS = {
  overview: { pos: [10.4, 3.8, 12.6], target: [0, 2.55, 0] },
  closeup: { pos: [4.2, 2.55, 4.9], target: [0, 2.1, 0] },
  horizon: { pos: [11.2, 1.5, 10.6], target: [0, 2.4, 0] }
};

const MARKETS_DATA = {
  europe: {
    titleRu: 'Северная Европа и Атлантика',
    titleEn: 'Northern Europe & Atlantic',
    statusKey: 'statusOpen',
    countriesRu: 'Великобритания, Норвегия, Ирландия, Португалия, Испания, Франция',
    countriesEn: 'United Kingdom, Norway, Ireland, Portugal, Spain, France',
    summaryRu:
      'Высокая среднегодовая плотность волнового потока в Северном море и Атлантике. Программы декарбонизации и промышленные тарифы обеспечивают быструю окупаемость.',
    summaryEn:
      'High year-round wave energy density across the North Sea and Atlantic. Decarbonization mandates and industrial power tariffs support rapid capital recovery.'
  },
  mena: {
    titleRu: 'Ближний Восток (MENA)',
    titleEn: 'Middle East & North Africa (MENA)',
    statusKey: 'statusOpen',
    countriesRu: 'ОАЭ, Саудовская Аравия, Оман, Марокко, Египет',
    countriesEn: 'UAE, Saudi Arabia, Oman, Morocco, Egypt',
    summaryRu:
      'Оптимальное решение для прибрежных инфраструктурных проектов, опреснительных комплексов и автономных энергетических кластеров.',
    summaryEn:
      'Built for coastal infrastructure developments, desalination complexes, and off-grid energy clusters requiring continuous 24/7 power.'
  },
  apac: {
    titleRu: 'Азиатско-Тихоокеанский регион',
    titleEn: 'Asia-Pacific (APAC)',
    statusKey: 'statusPriority',
    countriesRu: 'Япония, Южная Корея, Австралия, Новая Зеландия, Индонезия',
    countriesEn: 'Japan, South Korea, Australia, New Zealand, Indonesia',
    summaryRu:
      'Островные и прибрежные энергосистемы с высокой стоимостью импортного топлива. Устойчивый спрос на модульную морскую генерацию.',
    summaryEn:
      'Island and coastal grids with high imported fuel costs and strong institutional demand for modular marine generation.'
  },
  americas: {
    titleRu: 'Северная и Южная Америка',
    titleEn: 'North & South America',
    statusKey: 'statusOpen',
    countriesRu: 'США (Тихоокеанское побережье), Канада, Чили, Бразилия',
    countriesEn: 'USA (Pacific Coast), Canada, Chile, Brazil',
    summaryRu:
      'Протяжённая береговая линия с мощными океанскими течениями и развитым рынком частного инфраструктурного капитала.',
    summaryEn:
      'Extensive coastline with high-energy Pacific swells and deep private infrastructure capital markets.'
  }
};

const I18N = {
  ru: {
    demoNotice: 'Концепция для Совета директоров · Логотип, домен и расчётные коэффициенты калибруются на этапе интеграции',
    navTech: 'Технология',
    navProto: 'Цифровой прототип',
    navEcon: 'Экономика',
    navSpecs: 'ТТХ',
    navMarkets: 'Рынки',
    navCta: 'Связаться',
    heroTitle: 'Волновая энергия со средним КПД 89%',
    heroLead:
      'Непрерывная промышленная генерация 24/7. Запатентованная система прямого преобразования энергии океана с окупаемостью вложений за 12 месяцев.',
    heroBtnProto: 'Запустить 3D-прототип',
    heroBtnEcon: 'Инвестиционная модель',
    techStatement: 'Плотность энергии океана в 800 раз выше воздуха — без простоев от погоды.',
    techLead:
      'Ветрогенераторы и солнечные панели ограничены прерывистостью и теряют до 70–80% потенциала. Наша запатентованная кинематическая схема захватывает вертикальный подъём и горизонтальный сдвиг волны одновременно, обеспечивая средний КПД 89%.',
    techShortNote: 'Без топливных затрат и сезонных простоев — генерация идёт круглосуточно.',
    techBtn: 'Проверить в 3D-симуляторе',
    techMoreBtn: 'Паспорт узла',
    compTitle: 'Сравнение эффективности генерации',
    compDesc: 'Реальный коэффициент преобразования первичного потока в сетевую электроэнергию при круглогодичной эксплуатации.',
    compWave: 'Волновой генератор AQUAPULSE',
    compWaveNote: 'Работа 24/7, двухосевой захват волны, штормовое демпфирование до 8 м.',
    compWind: 'Промышленный ветрогенератор',
    compWindNote: 'Зависимость от скорости ветра, остановка при штиле и критических порывах.',
    compSolar: 'Солнечные электростанции (PV)',
    compSolarNote: 'Только дневная генерация, потери на облачность, огромная площадь отчуждения.',
    protoTitle: 'Цифровой прототип: погружение в реальную физику волны',
    protoLead:
      'Переключайте три состояния моря и свободно вращайте 3D-сцену, чтобы оценить динамику установки и разницу выработки энергии в реальном времени.',
    protoDrag: 'ЛКМ — вращать · кнопки — ракурс',
    camOverview: 'Обзор 3/4',
    camCloseup: 'Гидроузел',
    camHorizon: 'Уровень воды',
    modeCalm: 'Штиль',
    modeCalmSub: 'волна до 1 м',
    modeMed: 'Средняя волна',
    modeMedSub: 'волна 2–3 м',
    modeStorm: 'Высокая волна',
    modeStormSub: 'волна 4–8 м',
    teleTitle: 'Инженерный расчёт',
    teleUnit: '1 модуль',
    telePower: 'Мгновенная мощность',
    teleAnnual: 'Годовая выработка',
    teleEff: 'КПД преобразования',
    teleDelta: 'Прирост энергии к штилю',
    teleAmp: 'Вертикальный ход',
    teleLoad: 'Загрузка турбины',
    teleSubHead: 'Характер режима',
    teleNoteCalm: 'Режим малых колебаний: система поддерживает стабильную базовую генерацию при минимальной зыби.',
    teleNoteMed: 'Оптимальный крейсерский режим: стабильная синусоида волны 2–3 м даёт максимальный крутящий момент.',
    teleNoteStorm: 'Штормовой режим: активное демпфирование защищает узел и удерживает турбину на пиковой отдаче.',
    teleSlotNote: '* Готовый 3D-контейнер поддерживает прямую подмену на видео-рендер заказчика (.mp4) и CAD/GLB-модель от инженера.',
    econTitle: 'Экономика проекта и окупаемость за 12 месяцев',
    econLead:
      'Высокий КПД 89% при нулевой топливной составляющей кратно снижает себестоимость киловатт-часа и обеспечивает возврат капитала в течение первого года эксплуатации.',
    m1Label: 'Средний КПД преобразования волновой энергии в сетевой ток',
    m2Label: 'Расчётная себестоимость 1 кВт·ч (LCOE) при промышленной серии',
    m3Unit: 'мес',
    m3Label: 'Прогнозируемый срок полной окупаемости вложений',
    calcScale: 'Масштаб прибрежной станции (количество модулей)',
    calcDisclaimer:
      '* Ориентировочные значения — все финансовые коэффициенты вынесены в единый конфиг для детальной подстановки цифр инженером и финансовым отделом.',
    calcCapex: 'Ориентир CAPEX',
    calcOutput: 'Годовая выработка',
    calcRev: 'Годовой денежный поток',
    calcPayback: 'Окупаемость',
    patTitle: 'Международная патентная защита PCT',
    patLead:
      'Ключевые конструктивные и кинематические решения защищены международной патентной заявкой по договору PCT (Patent Cooperation Treaty), гарантирующей правовой приоритет более чем в 150 государствах.',
    patStatusK: 'Статус охраны',
    patStatusV: 'Международная фаза PCT',
    patScopeK: 'Территориальный охват',
    patScopeV: '150+ юрисдикций WIPO',
    patObjectK: 'Защищённые узлы',
    patObjectV: 'Кинематика захвата волны + блок преобразования',
    patAuditK: 'Due Diligence',
    patAuditV: 'Полный пакет документов под NDA',
    mktTitle: 'Международные рынки и доступные территории',
    mktLead: 'Масштабируемая морская архитектура готова к развёртыванию в ключевых прибрежных регионах с высокой плотностью волнового потока.',
    regEu: 'Северная Европа и Атлантика',
    regMena: 'Ближний Восток (MENA)',
    regApac: 'Азиатско-Тихоокеанский регион',
    regAm: 'Северная и Южная Америка',
    regGlobal: 'Глобальное партнёрство',
    statusOpen: 'Открыта к партнёрству',
    statusPriority: 'Приоритетный рынок',
    holdTitle: 'Правообладатель и стратегическое партнёрство',
    holdText:
      'Инженерная концепция, патентная база PCT и результаты испытаний принадлежат автору технологии и команде R&D. Мы открыты к диалогу с институциональными инвесторами, энергетическими компаниями и государственными фондами по вопросам внедрения и территориального лицензирования.',
    holdNameK: 'Правообладатель',
    holdNameV: 'Wave Energy R&D Group',
    holdFormatK: 'Формат взаимодействия',
    holdFormatV: 'Инвестиции / Территориальные лицензии',
    formTitle: 'Запрос презентации и переговоров',
    formName: 'Имя и организация',
    formEmail: 'Корпоративный Email',
    formRegion: 'Интересующая территория',
    formMsg: 'Комментарий',
    formSubmit: 'Направить запрос',
    formSent: 'Запрос зафиксирован (в демонстрационной версии серверная отправка отключена).',
    footNav: 'Разделы',
    footLegal: 'Правовая база',
    footerNote: 'Investor Presentation · PCT Protected'
  },
  en: {
    demoNotice: 'Board of Directors concept preview · Logo, domain, and coefficients are calibrated upon integration',
    navTech: 'Technology',
    navProto: 'Digital Prototype',
    navEcon: 'Economics',
    navSpecs: 'Specs',
    navMarkets: 'Markets',
    navCta: 'Contact',
    heroTitle: 'Wave Energy at 89% Average Efficiency',
    heroLead:
      'Continuous 24/7 utility-scale clean power. Patented direct ocean-impulse conversion engineered for 12-month capital payback.',
    heroBtnProto: 'Launch 3D Prototype',
    heroBtnEcon: 'Investment Model',
    techStatement: 'Ocean energy density is 800× higher than air — with zero weather downtime.',
    techLead:
      'Wind turbines and solar arrays suffer from intermittency, losing 70–80% of theoretical capacity. Our patented dual-axis kinematics capture vertical heave and horizontal surge simultaneously at 89% average efficiency.',
    techShortNote: 'Zero fuel cost and zero seasonal downtime — baseload power runs 24/7.',
    techBtn: 'Inspect 3D Simulator',
    techMoreBtn: 'Engineering Specs',
    compTitle: 'Generation Efficiency Benchmark',
    compDesc: 'Real-world conversion ratio from primary energy flow to grid electricity across year-round operation.',
    compWave: 'AQUAPULSE Wave Generator',
    compWaveNote: 'Continuous 24/7 operation, dual-axis wave capture, storm damping up to 8 m.',
    compWind: 'Utility Wind Turbine',
    compWindNote: 'Dependent on wind speed; idle during calm periods and extreme gusts.',
    compSolar: 'Utility Solar PV',
    compSolarNote: 'Daylight-only generation, cloud degradation, large land footprint.',
    protoTitle: 'Digital Prototype: Real-Time Wave Physics',
    protoLead:
      'Switch between three sea-state regimes and orbit the 3D marine scene freely to inspect unit dynamics and real-time yield differences.',
    protoDrag: 'Drag to orbit · Presets for angle',
    camOverview: '3/4 Exterior',
    camCloseup: 'PTO Core',
    camHorizon: 'Sea Level',
    modeCalm: 'Calm Sea',
    modeCalmSub: 'up to 1 m swell',
    modeMed: 'Medium Wave',
    modeMedSub: '2–3 m swell',
    modeStorm: 'High Wave',
    modeStormSub: '4–8 m swell',
    teleTitle: 'Engineering Readout',
    teleUnit: '1 module',
    telePower: 'Instantaneous Power',
    teleAnnual: 'Annual Output',
    teleEff: 'Conversion Efficiency',
    teleDelta: 'Gain vs Calm Baseline',
    teleAmp: 'Vertical Stroke',
    teleLoad: 'Turbine Load',
    teleSubHead: 'Regime Behavior',
    teleNoteCalm: 'Low-swell mode: sustains steady baseload output even under minimal surface movement.',
    teleNoteMed: 'Optimal cruising regime: consistent 2–3 m wave period delivers peak mechanical torque.',
    teleNoteStorm: 'Storm regime: active hydraulic damping keeps the turbine within safe limits at peak yield.',
    teleSlotNote: '* Ready for direct swap to your compressed AI video (.mp4) and engineer CAD/GLB model.',
    econTitle: 'Project Economics & 12-Month Payback',
    econLead:
      'An 89% conversion ratio with zero fuel cost undercuts fossil generation and achieves capital recovery within the first year.',
    m1Label: 'Average conversion efficiency from wave motion to grid power',
    m2Label: 'Projected levelized cost of electricity (LCOE) at industrial scale',
    m3Unit: 'mo',
    m3Label: 'Projected full capital payback period',
    calcScale: 'Offshore Station Scale (Number of Modules)',
    calcDisclaimer:
      '* Preliminary benchmark figures — all coefficients are centralized in config for rapid calibration by engineering and finance.',
    calcCapex: 'Estimated CAPEX',
    calcOutput: 'Annual Generation',
    calcRev: 'Annual Cash Flow',
    calcPayback: 'Payback Period',
    patTitle: 'PCT International Patent Protection',
    patLead:
      'Core structural and kinematic mechanisms are protected under an international PCT (Patent Cooperation Treaty) filing across 150+ member states.',
    patStatusK: 'Protection Status',
    patStatusV: 'PCT International Phase',
    patScopeK: 'Jurisdictions',
    patScopeV: '150+ WIPO Member States',
    patObjectK: 'Protected Claims',
    patObjectV: 'Wave-capture kinematics & power-take-off unit',
    patAuditK: 'Due Diligence',
    patAuditV: 'Full technical & IP dossier under NDA',
    mktTitle: 'International Markets & Available Territories',
    mktLead: 'Modular offshore architecture ready for deployment in high-density coastal energy corridors.',
    regEu: 'Northern Europe & Atlantic',
    regMena: 'Middle East & North Africa (MENA)',
    regApac: 'Asia-Pacific (APAC)',
    regAm: 'North & South America',
    regGlobal: 'Global Partnership',
    statusOpen: 'Open for Partnership',
    statusPriority: 'Priority Market',
    holdTitle: 'Rights Holder & Strategic Partnership',
    holdText:
      'Engineering architecture, PCT IP portfolio, and test data are held by the technology creator and R&D team. We welcome strategic dialogue with institutional investors, energy utilities, and sovereign funds regarding deployment and territorial licensing.',
    holdNameK: 'Rights Holder',
    holdNameV: 'Wave Energy R&D Group',
    holdFormatK: 'Collaboration Format',
    holdFormatV: 'Investment / Territorial Licensing',
    formTitle: 'Request Investor Briefing',
    formName: 'Name & Organization',
    formEmail: 'Corporate Email',
    formRegion: 'Target Territory',
    formMsg: 'Notes',
    formSubmit: 'Submit Inquiry',
    formSent: 'Inquiry recorded (server submission disabled in demo preview).',
    footNav: 'Sections',
    footLegal: 'IP & Legal',
    footerNote: 'Investor Presentation · PCT Protected'
  }
};

let currentLang = 'ru';
window.currentMode = 'medium';
let currentRegion = 'europe';
window.__cameraTransition = null;
window.__clearCameraTransition = () => {
  window.__cameraTransition = null;
};

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });

  updateTelemetryUI();
  updateMarketDetail(currentRegion);
  updateEconomics();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

function updateTelemetryUI() {
  const m = WAVE_MODES[window.currentMode];
  const isRu = currentLang === 'ru';

  document.getElementById('hudModeLabel').textContent = isRu ? m.hudRu : m.hudEn;
  document.getElementById('telePower').textContent = `${m.powerKw} ${isRu ? 'кВт' : 'kW'}`;
  document.getElementById('teleAnnual').textContent = `${m.annualMwh.toLocaleString('ru-RU')} ${isRu ? 'МВт·ч' : 'MWh'}`;
  document.getElementById('teleEff').textContent = m.eff;
  document.getElementById('teleDelta').textContent = m.delta;
  document.getElementById('teleAmp').textContent = isRu ? m.ampTextRu : m.ampTextEn;
  document.getElementById('teleLoadPct').textContent = `${m.loadPct}%`;
  document.getElementById('teleLoadBar').style.width = `${m.loadPct}%`;
  document.getElementById('teleNote').textContent = I18N[currentLang][m.noteKey];
}

document.querySelectorAll('.sea-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.currentMode = btn.dataset.mode;
    document.querySelectorAll('.sea-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    updateTelemetryUI();
  });
});

document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = CAMERA_PRESETS[btn.dataset.cam];
    if (!preset) return;
    document.querySelectorAll('.cam-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    window.__cameraTransition = {
      pos: preset.pos,
      target: preset.target
    };
  });
});

function updateEconomics() {
  const units = Number(document.getElementById('unitSlider').value);
  const capex = units * ECONOMICS_CONFIG.capexPerUnitUsd;
  const outputMwh = units * ECONOMICS_CONFIG.annualOutputPerUnitMwh;
  const revenue = Math.round(outputMwh * 1000 * ECONOMICS_CONFIG.tariffPerKwhUsd);
  const paybackMonths = ((capex / revenue) * 12).toFixed(1);
  const isRu = currentLang === 'ru';

  document.getElementById('unitCountDisplay').textContent = units;
  document.getElementById('calcCapex').textContent = `$${capex.toLocaleString('ru-RU')}`;
  document.getElementById('calcOutput').textContent = `${outputMwh.toLocaleString('ru-RU')} ${isRu ? 'МВт·ч' : 'MWh'}`;
  document.getElementById('calcRev').textContent = `$${revenue.toLocaleString('ru-RU')}`;
  document.getElementById('calcPayback').textContent = `${paybackMonths} ${isRu ? 'мес' : 'mo'}`;
}

document.getElementById('unitSlider').addEventListener('input', updateEconomics);

function updateMarketDetail(region) {
  currentRegion = region;
  const data = MARKETS_DATA[region];
  const isRu = currentLang === 'ru';

  document.getElementById('marketRegionTitle').textContent = isRu ? data.titleRu : data.titleEn;
  document.getElementById('marketStatusBadge').textContent = I18N[currentLang][data.statusKey];
  document.getElementById('marketCountries').textContent = isRu ? data.countriesRu : data.countriesEn;
  document.getElementById('marketSummary').textContent = isRu ? data.summaryRu : data.summaryEn;
}

document.querySelectorAll('.region-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.region-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
    updateMarketDetail(tab.dataset.region);
  });
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formStatus').textContent = I18N[currentLang].formSent;
});

applyLanguage('ru');
