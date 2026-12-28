(() => {
  "use strict";

  const STORAGE_KEY = "gridlineSolar.savedBuilds.v1";
  const UTILITY_RATE = 0.16;
  const PERFORMANCE_RATIO = 0.82;
  const TAX_CREDIT_RATE = 0.30;
  const MAX_SAVED = 3;

  const panels = [
    { kw: 6.4, watts: "16 × 400W", technology: "Monocrystalline", price: 7200, key: "standardArray" },
    { kw: 10.4, watts: "24 × 435W", technology: "N-Type", price: 11400, key: "performanceArray" },
    { kw: 14.8, watts: "32 × 460W", technology: "Bifacial", price: 15900, key: "maxArray" }
  ];
  const inverters = [
    { kw: 7.6, price: 2400, key: "singlePhase", maxArray: 8 },
    { kw: 11.4, price: 3600, key: "hybridInverter", maxArray: 10.4 },
    { kw: 15, price: 4900, key: "dualMppt", maxArray: Infinity }
  ];
  const batteries = [
    { kwh: 0, price: 0, key: "noBattery" },
    { kwh: 13.5, price: 6500, key: "batteryModule" },
    { kwh: 27, price: 12200, key: "dualStack" }
  ];

  const translations = {
    en: {
      brandSub:"System Configurator",toolBadge:"Engineering Spec Tool",saveBuild:"Save Build",exportCsv:"Export Spec CSV",
      eyebrow:"RESIDENTIAL ENERGY DESIGN",pageTitle:"Solar + storage system planner",pageIntro:"Configure your equipment, review electrical compatibility, and model the economics of your home energy system.",localCalc:"Local calculation · No account required",
      stepOne:"STEP 1",energyProfile:"Home energy profile",monthlyBill:"Monthly electric bill",perMonth:"/ mo",billHelp:"Used to estimate monthly household energy consumption at an assumed utility rate of $0.16/kWh.",
      sunExposure:"Roof sun exposure",peakSun:"Peak sun hours / day",fullSun:"Full Sun",partialShade:"Partial Shade",lowSun:"Low Sun",backupPriority:"Backup priority",essential:"Essential Loads Only",essentialDesc:"Critical circuits and essentials",wholeHome:"Whole-Home Backup",wholeDesc:"Designed for broader household coverage",
      stepTwo:"STEP 2",hardware:"Hardware selection",solarArray:"Solar panel array",solarArrayDesc:"Select a module configuration for your roof.",required:"REQUIRED",standardArray:"Standard Array",mono:"Monocrystalline",performanceArray:"Performance Array",maxArray:"Max Output Array",bifacial:"Bifacial",
      inverter:"Hybrid inverter",inverterDesc:"Inverter limits are checked against the selected array.",singlePhase:"Single-Phase Inverter",inverter76Desc:"For arrays up to 8 kW",hybridInverter:"Hybrid Inverter",inverter114Desc:"For arrays up to 10.4 kW",dualMppt:"Dual-MPPT Pro Inverter",inverter15Desc:"Compatible with all listed arrays",
      battery:"Battery storage",batteryDesc:"Choose storage capacity for backup and self-consumption.",optional:"OPTIONAL",noBattery:"None — Grid-Tied Only",noBatteryDesc:"No on-site energy storage",batteryModule:"LFP Battery Module",batteryOneDesc:"Single storage module",dualStack:"Dual-Stack LFP Storage",batteryTwoDesc:"Two storage modules",
      liveTelemetry:"LIVE TELEMETRY",systemOutput:"System output",live:"LIVE",billOffset:"Monthly bill offset",monthlyProduction:"Estimated monthly production",monthlyUse:"Estimated monthly use",productionAssumption:"Production estimate uses 30 days/month and an 82% system performance ratio. Actual output varies by site, orientation, weather, and shading.",
      projectEconomics:"PROJECT ECONOMICS",financialSummary:"Financial summary",grossCost:"Gross system cost",taxCredit:"Estimated 30% federal tax credit",netCost:"Net out-of-pocket cost",payback:"Estimated payback",paybackCaption:"Based on estimated monthly bill savings",taxDisclaimer:"Illustrative estimate only. Tax-credit eligibility, applicable law, utility rates, installation, permitting, and financing are not verified. Consult a qualified tax professional and installer.",
      systemSpec:"SYSTEM SPECIFICATION",selectedEquipment:"Selected equipment",localLibrary:"LOCAL LIBRARY",savedBuilds:"Saved builds",savedIntro:"Store up to three configurations on this device and compare their estimates.",noSaved:"No saved configurations yet.",comparison:"Quick comparison",build:"Build",net:"Net cost",offset:"Offset",footerNote:"Planning estimates are not an engineering design or installation quote.",
      lock76:"Requires array ≤ 8 kW",lock114:"Requires array ≤ 10.4 kW",autoChanged:"Inverter updated to {name} to match the selected {kw} kW array.",batteryWarning:"Whole-home backup is selected, but no battery storage is configured. Add a battery for backup capability.",
      rowArray:"Solar array",rowInverter:"Hybrid inverter",rowBattery:"Battery storage",rowCapacity:"Storage capacity",rowSun:"Peak sun hours",rowBackup:"Backup priority",rowBill:"Monthly electric bill",rowArrayRating:"Array rating",rowInverterRating:"Inverter rating",none:"None",gridOnly:"Grid-tied only",essentialShort:"Essential loads",wholeShort:"Whole home",
      saved:"Build saved.",limit:"You can save up to three builds. Delete one to save another.",loaded:"Configuration loaded.",deleted:"Saved build deleted.",exported:"CSV specification exported.",saveFailed:"Could not save this configuration.",buildName:"Build #{n}",load:"Load",delete:"Delete",years:"years",lessYear:"Under 1 year",noPayback:"Not reached",csvArray:"Solar panel array",csvInverter:"Hybrid inverter",csvBattery:"Battery storage",csvCapacity:"Battery capacity",csvPanelPrice:"Panel array price",csvInverterPrice:"Inverter price",csvBatteryPrice:"Battery price",csvGross:"Gross system cost",csvCredit:"Estimated federal tax credit (30%)",csvNet:"Net out-of-pocket cost",csvOffset:"Estimated monthly bill offset",csvProduction:"Estimated monthly production (kWh)",csvBill:"Monthly electric bill",csvSun:"Peak sun hours per day",csvBackup:"Backup priority"
    },
    ru: {
      brandSub:"Конфигуратор системы",toolBadge:"Инженерный подбор",saveBuild:"Сохранить сборку",exportCsv:"Экспорт спецификации CSV",
      eyebrow:"ЭНЕРГОСИСТЕМЫ ДЛЯ ДОМА",pageTitle:"Подбор солнечной системы и накопителя",pageIntro:"Выберите оборудование, проверьте совместимость компонентов и оцените экономику домашней энергосистемы.",localCalc:"Локальный расчёт · Без регистрации",
      stepOne:"ШАГ 1",energyProfile:"Профиль энергопотребления",monthlyBill:"Ежемесячный счёт за электричество",perMonth:"/ мес.",billHelp:"Расход энергии оценивается по условному тарифу $0,16 за кВт·ч.",
      sunExposure:"Освещённость крыши",peakSun:"Пиковые солнечные часы в день",fullSun:"Полное солнце",partialShade:"Частичное затенение",lowSun:"Низкая освещённость",backupPriority:"Приоритет резервного питания",essential:"Только критичные нагрузки",essentialDesc:"Основные цепи и необходимые приборы",wholeHome:"Резерв всего дома",wholeDesc:"Резервное питание для большей части дома",
      stepTwo:"ШАГ 2",hardware:"Выбор оборудования",solarArray:"Солнечные панели",solarArrayDesc:"Выберите конфигурацию панелей для вашей крыши.",required:"ОБЯЗАТЕЛЬНО",standardArray:"Стандартный массив",mono:"Монокристаллические",performanceArray:"Производительный массив",maxArray:"Максимальная мощность",bifacial:"Двусторонние",
      inverter:"Гибридный инвертор",inverterDesc:"Ограничения инвертора проверяются с учётом выбранного массива панелей.",singlePhase:"Однофазный инвертор",inverter76Desc:"Для массивов до 8 кВт",hybridInverter:"Гибридный инвертор",inverter114Desc:"Для массивов до 10,4 кВт",dualMppt:"Инвертор Pro с двумя MPPT",inverter15Desc:"Совместим со всеми указанными массивами",
      battery:"Аккумуляторное хранение",batteryDesc:"Выберите ёмкость для резерва и собственного потребления.",optional:"ОПЦИОНАЛЬНО",noBattery:"Нет — только сеть",noBatteryDesc:"Без локального накопителя энергии",batteryModule:"Аккумулятор LFP",batteryOneDesc:"Один модуль хранения",dualStack:"Двойной накопитель LFP",batteryTwoDesc:"Два модуля хранения",
      liveTelemetry:"ТЕКУЩИЕ ПОКАЗАТЕЛИ",systemOutput:"Выработка системы",live:"РАСЧЁТ",billOffset:"Покрытие счёта",monthlyProduction:"Оценка выработки в месяц",monthlyUse:"Оценка потребления в месяц",productionAssumption:"Расчёт: 30 дней в месяце и коэффициент эффективности системы 82%. Реальная выработка зависит от расположения, ориентации, погоды и затенения.",
      projectEconomics:"ЭКОНОМИКА ПРОЕКТА",financialSummary:"Финансовая сводка",grossCost:"Полная стоимость системы",taxCredit:"Оценка федерального налогового вычета 30%",netCost:"Стоимость после вычета",payback:"Ориентировочная окупаемость",paybackCaption:"По расчётной ежемесячной экономии на электричестве",taxDisclaimer:"Только предварительная оценка. Право на налоговый вычет, применимое законодательство, тарифы, монтаж, разрешения и финансирование не проверяются. Уточните условия у налогового специалиста и установщика.",
      systemSpec:"СПЕЦИФИКАЦИЯ СИСТЕМЫ",selectedEquipment:"Выбранное оборудование",localLibrary:"ЛОКАЛЬНАЯ БИБЛИОТЕКА",savedBuilds:"Сохранённые сборки",savedIntro:"Сохраняйте до трёх конфигураций на этом устройстве и сравнивайте расчёты.",noSaved:"Пока нет сохранённых конфигураций.",comparison:"Сравнение сборок",build:"Сборка",net:"Итоговая цена",offset:"Покрытие",footerNote:"Расчёт для планирования не является инженерным проектом или сметой на монтаж.",
      lock76:"Требуется массив ≤ 8 кВт",lock114:"Требуется массив ≤ 10,4 кВт",autoChanged:"Инвертор автоматически изменён на «{name}» для совместимости с массивом {kw} кВт.",batteryWarning:"Выбрано резервное питание всего дома, но аккумулятор не установлен. Для резерва добавьте накопитель.",
      rowArray:"Солнечные панели",rowInverter:"Гибридный инвертор",rowBattery:"Аккумулятор",rowCapacity:"Ёмкость накопителя",rowSun:"Пиковые солнечные часы",rowBackup:"Режим резерва",rowBill:"Счёт за электричество",rowArrayRating:"Мощность массива",rowInverterRating:"Мощность инвертора",none:"Нет",gridOnly:"Только сеть",essentialShort:"Критичные нагрузки",wholeShort:"Весь дом",
      saved:"Сборка сохранена.",limit:"Можно сохранить не более трёх сборок. Удалите одну, чтобы сохранить новую.",loaded:"Конфигурация загружена.",deleted:"Сохранённая сборка удалена.",exported:"Спецификация CSV экспортирована.",saveFailed:"Не удалось сохранить конфигурацию.",buildName:"Сборка №{n}",load:"Загрузить",delete:"Удалить",years:"лет",lessYear:"Менее 1 года",noPayback:"Не достигается",csvArray:"Солнечные панели",csvInverter:"Инвертор",csvBattery:"Аккумулятор",csvCapacity:"Ёмкость аккумулятора",csvPanelPrice:"Стоимость панелей",csvInverterPrice:"Стоимость инвертора",csvBatteryPrice:"Стоимость аккумулятора",csvGross:"Полная стоимость системы",csvCredit:"Оценка федерального налогового вычета (30%)",csvNet:"Стоимость после вычета",csvOffset:"Оценка покрытия ежемесячного счёта",csvProduction:"Оценка выработки в месяц (кВт·ч)",csvBill:"Счёт за электричество в месяц",csvSun:"Пиковые солнечные часы в день",csvBackup:"Режим резервного питания"
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  let language = "en";
  let noticeTimer;

  const readState = () => ({
    bill: Number($("#monthlyBill").value),
    sun: Number($('input[name="sun"]:checked').value),
    backup: $('input[name="backup"]:checked').value,
    panel: Number($('input[name="panel"]:checked').value),
    inverter: Number($('input[name="inverter"]:checked').value),
    battery: Number($('input[name="battery"]:checked').value)
  });

  const calculate = state => {
    const panel = panels[state.panel];
    const inverter = inverters[state.inverter];
    const battery = batteries[state.battery];
    const monthlyUse = state.bill / UTILITY_RATE;
    const monthlyProduction = panel.kw * state.sun * 30 * PERFORMANCE_RATIO;
    const offset = monthlyUse > 0 ? Math.min(100, monthlyProduction / monthlyUse * 100) : 0;
    const savings = state.bill * offset / 100;
    const gross = panel.price + inverter.price + battery.price;
    const credit = gross * TAX_CREDIT_RATE;
    const net = gross - credit;
    const payback = savings > 0 ? net / savings / 12 : Infinity;
    return { panel, inverter, battery, monthlyUse, monthlyProduction, offset, savings, gross, credit, net, payback };
  };

  const money = value => new Intl.NumberFormat(language === "ru" ? "ru-RU" : "en-US", { style:"currency", currency:"USD", maximumFractionDigits:0 }).format(value);
  const number = (value, digits = 0) => new Intl.NumberFormat(language === "ru" ? "ru-RU" : "en-US", { maximumFractionDigits:digits, minimumFractionDigits:digits }).format(value);
  const t = key => translations[language][key] || key;
  const panelName = (item) => `${number(item.kw,1)} kW ${t(item.key)}`;
  const inverterName = item => `${number(item.kw,1)} kW ${t(item.key)}`;
  const batteryName = item => item.kwh === 0 ? t("noBattery") : `${number(item.kwh,1)} kWh ${t(item.key)}`;

  function applyLanguage() {
    document.documentElement.lang = language;
    $$("[data-i18n]").forEach(el => { const key = el.dataset.i18n; if (translations[language][key]) el.textContent = t(key); });
    $$(".lang-btn").forEach(btn => {
      const active = btn.dataset.lang === language;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    render();
  }

  function enforceCompatibility(showNotice = false) {
    const state = readState();
    const selectedPanel = panels[state.panel];
    const currentInverter = inverters[state.inverter];
    let notice = "";
    if (selectedPanel.kw > currentInverter.maxArray) {
      let nextIndex = inverters.findIndex(inv => inv.maxArray >= selectedPanel.kw);
      if (nextIndex < 0) nextIndex = 2;
      $('.input[name="inverter"][value="' + nextIndex + '"]').checked = true;
      const next = inverters[nextIndex];
      notice = t("autoChanged").replace("{name}", inverterName(next)).replace("{kw}", number(selectedPanel.kw,1));
    }
    inverters.forEach((inv, index) => {
      const input = $('input[name="inverter"][value="' + index + '"]');
      const label = input.closest(".product-option");
      const incompatible = selectedPanel.kw > inv.maxArray;
      input.disabled = incompatible;
      label.classList.toggle("is-disabled", incompatible);
      label.setAttribute("aria-disabled", String(incompatible));
      label.querySelector(".product-copy").dataset.lock = incompatible ? (index === 0 ? t("lock76") : t("lock114")) : "";
      if (!incompatible) label.querySelector(".product-copy").removeAttribute("data-lock");
    });
    const noticeEl = $("#compatNotice");
    noticeEl.hidden = !notice;
    noticeEl.textContent = notice;
    if (notice && showNotice) showToast(notice);
  }

  function render() {
    const state = readState();
    const result = calculate(state);
    $("#billValue").innerHTML = money(state.bill) + ' <span>' + t("perMonth") + '</span>';
    $("#offsetValue").textContent = number(result.offset) + "%";
    $("#productionValue").textContent = number(result.monthlyProduction) + " kWh";
    $("#consumptionValue").textContent = number(result.monthlyUse) + " kWh";
    $("#offsetBar").style.width = result.offset + "%";
    $("#offsetProgress").setAttribute("aria-valuenow", String(Math.round(result.offset)));
    $("#grossCost").textContent = money(result.gross);
    $("#taxCredit").textContent = "−" + money(result.credit);
    $("#netCost").textContent = money(result.net);
    $("#paybackValue").textContent = !Number.isFinite(result.payback) ? t("noPayback") : result.payback < 1 ? t("lessYear") : number(result.payback,1) + " " + t("years");

    const backupText = state.backup === "whole" ? t("wholeShort") : t("essentialShort");
    const rows = [
      [t("rowArray"), panelName(result.panel)],
      [t("rowArrayRating"), number(result.panel.kw,1) + " kW"],
      [t("rowInverter"), inverterName(result.inverter)],
      [t("rowInverterRating"), number(result.inverter.kw,1) + " kW"],
      [t("rowBattery"), batteryName(result.battery)],
      [t("rowCapacity"), number(result.battery.kwh,1) + " kWh"],
      [t("rowSun"), number(state.sun,1) + " h"],
      [t("rowBackup"), backupText],
      [t("rowBill"), money(state.bill) + " / mo"]
    ];
    $("#specRows").innerHTML = rows.map(([label,value]) => '<tr><td>' + escapeHtml(label) + '</td><td>' + escapeHtml(value) + '</td></tr>').join("");

    const batteryNotice = $("#batteryNotice");
    const showBatteryWarning = state.backup === "whole" && state.battery === 0;
    batteryNotice.hidden = !showBatteryWarning;
    batteryNotice.textContent = showBatteryWarning ? t("batteryWarning") : "";
    renderSaved();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[char]));
  }

  function getSaved() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed.slice(0, MAX_SAVED) : [];
    } catch { return []; }
  }

  function setSaved(items) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_SAVED))); return true; }
    catch { showToast(t("saveFailed")); return false; }
  }

  function renderSaved() {
    const saved = getSaved();
    $("#savedCount").textContent = saved.length + " / " + MAX_SAVED;
    const list = $("#savedBuildList");
    if (!saved.length) {
      list.innerHTML = '<p class="empty-state">' + escapeHtml(t("noSaved")) + '</p>';
      $("#compareWrap").hidden = true;
      return;
    }
    list.innerHTML = saved.map((item,index) => {
      const data = item.snapshot;
      return '<article class="saved-item"><div class="saved-item-head"><strong>' + escapeHtml(t("buildName").replace("{n}", index + 1)) + '</strong><div class="saved-actions"><button type="button" class="text-action" data-load="' + index + '">' + escapeHtml(t("load")) + '</button><button type="button" class="text-action delete" data-delete="' + index + '">' + escapeHtml(t("delete")) + '</button></div></div><div class="saved-meta"><span>' + escapeHtml(money(data.net)) + '</span><span>' + escapeHtml(number(data.offset) + "% " + t("offset").toLowerCase()) + '</span></div></article>';
    }).join("");
    $("#compareRows").innerHTML = saved.map((item,index) => '<tr><td>' + escapeHtml(t("buildName").replace("{n}", index + 1)) + '</td><td>' + escapeHtml(money(item.snapshot.net)) + '</td><td>' + escapeHtml(number(item.snapshot.offset) + "%") + '</td></tr>').join("");
    $("#compareWrap").hidden = saved.length === 0;
  }

  function saveBuild() {
    const saved = getSaved();
    if (saved.length >= MAX_SAVED) { showToast(t("limit")); return; }
    const state = readState();
    const result = calculate(state);
    saved.push({ state, snapshot: { gross:result.gross, credit:result.credit, net:result.net, offset:result.offset, monthlyProduction:result.monthlyProduction }, savedAt:new Date().toISOString() });
    if (setSaved(saved)) { renderSaved(); showToast(t("saved")); }
  }

  function loadBuild(index) {
    const item = getSaved()[index];
    if (!item || !item.state) return;
    const s = item.state;
    $("#monthlyBill").value = s.bill;
    $$('input[name="sun"][value="' + s.sun + '"]').checked = true;
    $$('input[name="backup"][value="' + s.backup + '"]').checked = true;
    $$('input[name="panel"][value="' + s.panel + '"]').checked = true;
    $$('input[name="inverter"][value="' + s.inverter + '"]').checked = true;
    $$('input[name="battery"][value="' + s.battery + '"]').checked = true;
    enforceCompatibility(false);
    render();
    showToast(t("loaded"));
    window.scrollTo({ top:0, behavior:"smooth" });
  }

  function deleteBuild(index) {
    const saved = getSaved();
    saved.splice(index,1);
    if (setSaved(saved)) { renderSaved(); showToast(t("deleted")); }
  }

  function csvCell(value) {
    const str = String(value ?? "");
    return '"' + str.replace(/"/g, '""') + '"';
  }

  function exportCsv() {
    const state = readState();
    const r = calculate(state);
    const lines = [
      ["Gridline Solar — System Specification", ""],
      [t("csvArray"), panelName(r.panel)],
      [t("csvInverter"), inverterName(r.inverter)],
      [t("csvBattery"), batteryName(r.battery)],
      [t("csvCapacity"), r.battery.kwh + " kWh"],
      [t("csvPanelPrice"), r.panel.price],
      [t("csvInverterPrice"), r.inverter.price],
      [t("csvBatteryPrice"), r.battery.price],
      [t("csvGross"), r.gross],
      [t("csvCredit"), r.credit],
      [t("csvNet"), r.net],
      [t("csvOffset"), number(r.offset,1) + "%"],
      [t("csvProduction"), number(r.monthlyProduction,1)],
      [t("csvBill"), state.bill],
      [t("csvSun"), state.sun],
      [t("csvBackup"), state.backup === "whole" ? t("wholeHome") : t("essential")]
    ];
    const csv = "\uFEFF" + lines.map(row => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csv], { type:"text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "solar-system-spec.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast(t("exported"));
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function onInputChange(event) {
    if (event.target.name === "panel" || event.target.name === "inverter") enforceCompatibility(true);
    render();
  }

  function initialize() {
    // All DOM access is deferred until the document has been parsed, even if
    // this file is later moved or its script tag loses the defer attribute.
    const requiredSelectors = [
      "#monthlyBill", "#billValue", "#offsetValue", "#productionValue",
      "#consumptionValue", "#offsetBar", "#offsetProgress", "#grossCost",
      "#taxCredit", "#netCost", "#paybackValue", "#specRows",
      "#savedCount", "#savedBuildList", "#compareWrap", "#compareRows",
      "#compatNotice", "#batteryNotice", "#saveBuild", "#exportCsv", "#toast"
    ];
    const missing = requiredSelectors.filter(selector => !$(selector));
    if (missing.length) {
      console.error("Gridline Solar initialization aborted. Missing elements:", missing);
      return;
    }

    $("#monthlyBill").addEventListener("input", render);
    $$('input[name="sun"],input[name="backup"],input[name="panel"],input[name="inverter"],input[name="battery"]').forEach(input => {
      input.addEventListener("change", onInputChange);
    });
    $$(".lang-btn").forEach(button => {
      button.addEventListener("click", () => {
        language = button.dataset.lang === "ru" ? "ru" : "en";
        applyLanguage();
      });
    });
    $("#saveBuild").addEventListener("click", saveBuild);
    $("#exportCsv").addEventListener("click", exportCsv);
    $("#savedBuildList").addEventListener("click", event => {
      const load = event.target.closest("[data-load]");
      const remove = event.target.closest("[data-delete]");
      if (load) loadBuild(Number(load.dataset.load));
      if (remove) deleteBuild(Number(remove.dataset.delete));
    });

    // Normalize the default (or restored browser) selection before first render.
    // The initial render is intentionally explicit and runs exactly once here.
    enforceCompatibility(false);
    applyLanguage();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();