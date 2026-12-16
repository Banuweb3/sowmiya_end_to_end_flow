const VENDORS = [
  { name: "Shreeji", broker: "BALDEV", lots: 9, span: "31.17 mm", mic: "4.32", sfc: "8.2%", verdicts: "3 Favourable · 3 One short bale · 1 Okay · 1 Low length · 1 High SFC" },
  { name: "Shivdhara", broker: "BALDEV", lots: 9, span: "31.21 mm", mic: "3.93", sfc: "8.5%", verdicts: "5 Okay · 3 Favourable · 1 One short bale" },
  { name: "Tirupati Ginning and Agro Industries", broker: "BALDEV", lots: 8, span: "31.00 mm", mic: "4.14", sfc: "8.7%", verdicts: "4 Awaiting reports · 2 Okay · 1 One short bale · 1 Low length" },
  { name: "Rishi Fibers", broker: "BALDEV", lots: 8, span: "31.60 mm", mic: "4.31", sfc: "8.0%", verdicts: "5 Okay · 2 Favourable · 1 Partial profile" },
  { name: "Mahavir", broker: "BALDEV", lots: 6, span: "30.60 mm", mic: "4.51", sfc: "8.5%", verdicts: "2 High mic · 2 Low length · 1 One short bale · 1 Awaiting" },
  { name: "Hari Om", broker: "BALDEV", lots: 3, span: "31.86 mm", mic: "4.24", sfc: "7.4%", verdicts: "3 Favourable" },
  { name: "R.K. Cottex", broker: "BALDEV", lots: 3, span: "31.05 mm", mic: "4.25", sfc: "7.9%", verdicts: "2 Favourable · 1 One short bale" },
  { name: "Hariom Ginning and Pressing", broker: "BALDEV", lots: 3, span: "31.60 mm", mic: "4.34", sfc: "7.1%", verdicts: "2 Awaiting reports · 1 Favourable" },
  { name: "Sree Guru Ragavendra Ginning and Pressing", broker: "BALDEV", lots: 2, span: "30.10 mm", mic: "3.98", sfc: "10.2%", verdicts: "2 Low length" },
  { name: "Tirupati", broker: "BALDEV", lots: 2, span: "31.72 mm", mic: "4.32", sfc: "7.6%", verdicts: "1 Favourable · 1 Okay" },
  { name: "Riddhi Siddhi", broker: "BALDEV", lots: 2, span: "30.64 mm", mic: "4.27", sfc: "7.9%", verdicts: "2 Low length" },
  { name: "G.S. Cotton", broker: "BALDEV", lots: 2, span: "31.08 mm", mic: "4.50", sfc: "7.4%", verdicts: "1 Favourable · 1 High mic" },
  { name: "Navin Cotton Fibers", broker: "BALDEV", lots: 2, span: "—", mic: "—", sfc: "—", verdicts: "2 Awaiting reports" },
  { name: "M.B. COTTEX", broker: "BHARATH", lots: 2, span: "30.13 mm", mic: "4.24", sfc: "8.6%", verdicts: "2 Low length" },
  { name: "Sachin Fine Cot Fibers", broker: "BHARATH", lots: 2, span: "31.02 mm", mic: "4.12", sfc: "8.4%", verdicts: "1 Okay · 1 Low length" },
  { name: "PCK", broker: "KUNAL", lots: 2, span: "31.22 mm", mic: "4.21", sfc: "8.6%", verdicts: "1 Favourable · 1 One short bale" },
  { name: "Om Shankar", broker: "KUNAL", lots: 2, span: "30.46 mm", mic: "4.16", sfc: "9.2%", verdicts: "1 Okay · 1 One short bale" },
  { name: "Rajdip", broker: "BALDEV", lots: 1, span: "31.24 mm", mic: "4.17", sfc: "8.7%", verdicts: "1 One short bale" },
  { name: "Manjeet", broker: "RAJMOHAN", lots: 1, span: "31.07 mm", mic: "4.06", sfc: "9.1%", verdicts: "1 One short bale" },
  { name: "Jogeshwari Ginning and Pressing", broker: "BALDEV", lots: 1, span: "31.17 mm", mic: "4.21", sfc: "8.0%", verdicts: "1 Favourable" },
  { name: "Naman Cotton", broker: "BALDEV", lots: 1, span: "31.35 mm", mic: "4.04", sfc: "10.7%", verdicts: "1 High SFC" },
  { name: "Sree Parimala Cotton Ginning & Pressing", broker: "BALDEV", lots: 1, span: "30.43 mm", mic: "3.89", sfc: "9.7%", verdicts: "1 One short bale" },
  { name: "Vyankatesh Seeds Processing Plant", broker: "BALDEV", lots: 1, span: "31.69 mm", mic: "4.10", sfc: "8.7%", verdicts: "1 Okay" },
  { name: "Anuradha Enterprises", broker: "KUNAL", lots: 1, span: "29.90 mm", mic: "3.89", sfc: "9.8%", verdicts: "1 Low length" },
  { name: "Agrasen", broker: "BHARATH", lots: 1, span: "31.75 mm", mic: "4.18", sfc: "8.1%", verdicts: "1 Okay" },
  { name: "Vallabh", broker: "BALDEV", lots: 1, span: "30.35 mm", mic: "4.13", sfc: "8.1%", verdicts: "1 Low length" }
];

let curBroker = "ALL";
let curStep = 1;
let mergeAliases = true;
const STORAGE_KEY = "sowmiya_erp_flow_v1";

function toggleMergeAliases() {
  mergeAliases = !mergeAliases;
  const btn = document.getElementById("alias-toggle");
  btn.classList.toggle("active", mergeAliases);
  btn.textContent = "Merge Duplicate Names: " + (mergeAliases ? "ON" : "OFF");
  renderVendorRows();
}

function getVendorList() {
  if (!mergeAliases) return VENDORS;
  const aliasMap = {
    "Tirupati": "Tirupati Ginning and Agro Industries",
    "Hari Om": "Hariom Ginning and Pressing"
  };
  const grouped = {};
  VENDORS.forEach(v => {
    const key = aliasMap[v.name] || v.name;
    if (!grouped[key]) {
      grouped[key] = { ...v, name: key, _spans: [], _mics: [], _sfcs: [], _vList: [v.verdicts] };
      if (v.span !== "—") grouped[key]._spans.push({ w: v.lots, val: parseFloat(v.span) });
      if (v.mic !== "—") grouped[key]._mics.push({ w: v.lots, val: parseFloat(v.mic) });
      if (v.sfc !== "—") grouped[key]._sfcs.push({ w: v.lots, val: parseFloat(v.sfc) });
    } else {
      grouped[key].lots += v.lots;
      grouped[key]._vList.push(v.verdicts);
      if (v.span !== "—") grouped[key]._spans.push({ w: v.lots, val: parseFloat(v.span) });
      if (v.mic !== "—") grouped[key]._mics.push({ w: v.lots, val: parseFloat(v.mic) });
      if (v.sfc !== "—") grouped[key]._sfcs.push({ w: v.lots, val: parseFloat(v.sfc) });
    }
  });
  const wAvg = arr => {
    if (!arr.length) return "—";
    const tw = arr.reduce((a, b) => a + b.w, 0);
    return (arr.reduce((a, b) => a + b.w * b.val, 0) / tw).toFixed(2);
  };
  return Object.values(grouped).map(g => {
    const s = wAvg(g._spans);
    const m = wAvg(g._mics);
    const sf = g._sfcs.length ? (g._sfcs.reduce((a, b) => a + b.w * b.val, 0) / g._sfcs.reduce((a, b) => a + b.w, 0)).toFixed(1) + "%" : "—";
    return {
      name: g.name + (g._vList.length > 1 ? " (Merged)" : ""),
      broker: g.broker,
      lots: g.lots,
      span: s === "—" ? "—" : s + " mm",
      mic: m,
      sfc: sf,
      verdicts: g._vList.join(" + ")
    };
  }).sort((a, b) => b.lots - a.lots);
}

function getVendorStatusBadge(v) {
  if (v.span === "—") return `<span class="stage-pill sp-wait">PENDING</span>`;
  const lowOrHighRisk = /Low length|High mic|High SFC/i.test(v.verdicts);
  const favOnly = /^\d+\s+Favourable/i.test(v.verdicts) && !lowOrHighRisk && !/One short bale/i.test(v.verdicts);
  if (favOnly || (parseFloat(v.span) >= 31.5 && !lowOrHighRisk)) return `<span class="stage-pill sp-done">PREFERRED</span>`;
  if (lowOrHighRisk && !/Favourable/i.test(v.verdicts)) return `<span class="stage-pill" style="background:#fee2e2;color:#991b1b;border:1px solid #fecaca;">AVOID / REVIEW</span>`;
  return `<span class="stage-pill" style="background:#fef3c7;color:#92400e;border:1px solid #fde68a;">WATCH</span>`;
}

function goStep(n) {
  curStep = n;
  document.querySelectorAll(".step-tab").forEach(t => t.classList.toggle("active", Number(t.dataset.step) === n));
  document.querySelectorAll(".stage-panel").forEach(p => p.classList.toggle("active", p.id === "step-" + n));
  document.getElementById("m-label").textContent = "Step " + n + " / 5";
  document.getElementById("m-prev").disabled = (n === 1);
  document.getElementById("m-next").textContent = (n === 5) ? "↻ Step 1" : "Next →";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function stepDelta(d) {
  if (d === 1 && curStep === 5) return goStep(1);
  const next = Math.max(1, Math.min(5, curStep + d));
  goStep(next);
}

function setBroker(broker, btn) {
  curBroker = broker;
  document.querySelectorAll("#step-1 .pill-btn:not(#alias-toggle)").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderVendorRows();
}

function renderVendorRows() {
  const q = (document.getElementById("ginner-search").value || "").trim().toLowerCase();
  const rows = getVendorList().filter(v =>
    (curBroker === "ALL" || v.broker === curBroker) &&
    (!q || v.name.toLowerCase().includes(q) || v.broker.toLowerCase().includes(q))
  );
  document.getElementById("vendor-rows").innerHTML = rows.map(v => `
    <tr>
      <td data-label="Ginner"><strong>${v.name}</strong></td>
      <td data-label="Broker">${v.broker}</td>
      <td data-label="Lots"><strong>${v.lots}</strong></td>
      <td data-label="Avg Length">${v.span}</td>
      <td data-label="Avg Mic">${v.mic}</td>
      <td data-label="Avg SFC(w)">${v.sfc}</td>
      <td data-label="Repeat Buy">${getVendorStatusBadge(v)}</td>
      <td data-label="Quality">${v.verdicts}</td>
    </tr>
  `).join("") || `<tr><td colspan="8" style="color:var(--muted);">No matching vendors.</td></tr>`;
}

function checkShortBale() {
  const min = parseFloat(document.getElementById("sb-min").value) || 30.8;
  const vals = (document.getElementById("sb-draws").value || "").split(",").map(x => parseFloat(x.trim())).filter(n => !isNaN(n));
  const out = document.getElementById("sb-result");
  if (!vals.length) { out.innerHTML = "Enter bale lengths separated by commas."; return; }
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  const short = vals.filter(v => v < min);
  if (short.length === 0) {
    out.style.background = "#ecfdf5"; out.style.borderColor = "#a7f3d0";
    out.innerHTML = `<strong>✓ PASS:</strong> Average is <strong>${avg.toFixed(2)} mm</strong> and all ${vals.length} bales clear the ${min.toFixed(2)} mm contract minimum.`;
  } else {
    out.style.background = "#fef2f2"; out.style.borderColor = "#fecaca";
    out.innerHTML = `<strong>⚠ SHORT BALE ALERT:</strong> Mean is <strong>${avg.toFixed(2)} mm</strong> (looks passing!), BUT <strong>${short.length} of ${vals.length} bales</strong> fell below ${min.toFixed(2)} mm (${short.join(", ")} mm). Flag supplier before paying premium!`;
  }
}

renderVendorRows();
checkShortBale();

// Live 8-Machine Process-to-Process Tracker
const PROD_STAGES = [
  { machineKey: "Blowroom #1", name: "1. Blowroom", time: "06:15–10:30", worker: "Murugan (Shift A) · 10m idle", qty: "17,160 kg → 16,645 kg", qual: "Clean tufts · Moisture checked", wasteQty: "515 kg (3.0%)", wasteHow: "Dropping & Microdust", wasteQual: "Waste: Leaf, seed coat & dust · Out: Clean tufts (8.6% moist)", power: "3,350 kWh (7%)" },
  { machineKey: "Carding #01–06", name: "2. Carding", time: "07:00–13:45", worker: "Senthil (Shift A) · 15m idle", qty: "16,645 kg → 15,896 kg", qual: "Sliver CVm 3.4% · 82% neps out", wasteQty: "749 kg (4.5%)", wasteHow: "Flat Strips & Lickerin", wasteQual: "Waste: Neps, immature & short fibre · Out: Sliver CVm 3.4%", power: "4,310 kWh (9%)" },
  { machineKey: "Breaker Draw Frame", name: "3. Breaker Draw Frame", time: "09:30–14:15", worker: "Karthik (Shift A/B) · 5m idle", qty: "15,896 kg → 15,816 kg", qual: "Sliver Hank 0.12 · CVm 2.9%", wasteQty: "80 kg (0.5%)", wasteHow: "Soft Sliver Waste (Reusable)", wasteQual: "Waste: Clean sliver ends (reusable) · Out: Hank 0.12, CVm 2.9%", power: "1,440 kWh (3%)" },
  { machineKey: "Lap & Comber #01–04", name: "4. Lap & Comber", time: "11:00–19:30", worker: "Anitha (Shift B) · 25m idle", qty: "15,816 kg → 13,522 kg (14.5% Noil)", qual: "Combed SFC(w) 4.1%", wasteQty: "2,294 kg (14.5%)", wasteHow: "Comber Noil (By-product)", wasteQual: "Waste: Short fibres <14mm & neps (saleable noil) · Out: SFC(w) 4.1%", power: "3,830 kWh (8%)" },
  { machineKey: "Finisher Draw Frame", name: "5. Finisher Draw Frame", time: "14:30–20:45", worker: "Anitha (Shift B) · 8m idle", qty: "13,522 kg → 13,454 kg", qual: "1m CVm 2.4%", wasteQty: "68 kg (0.5%)", wasteHow: "Soft Sliver Waste (Reusable)", wasteQual: "Waste: Clean combed sliver · Out: 1m CVm 2.4%", power: "1,440 kWh (3%)" },
  { machineKey: "Simplex #01–02", name: "6. Simplex (Speed Frame)", time: "16:00–01:30", worker: "Vignesh (Shift B/C) · 20m idle", qty: "13,454 kg → 13,320 kg", qual: "Roving CVm 3.8%", wasteQty: "134 kg (1.0%)", wasteHow: "Roving / Bobbin End Waste", wasteQual: "Waste: Soft roving (reusable) · Out: Roving CVm 3.8%", power: "3,355 kWh (7%)" },
  { machineKey: "Ring Frame #04–08", name: "7. Ring Frame Compact", time: "19:00–03:30", worker: "Priya & Mani (Shift C) · 35m idle", qty: "13,320 kg → 12,854 kg cops", qual: "Actual CSP 2910 · Breaks 14/100", wasteQty: "466 kg (3.5%)", wasteHow: "Pneumafil (soft) + Hard Waste", wasteQual: "Waste: Pneumafil reusable + hard twisted · Out: Ne 60s CSP 2910", power: "26,840 kWh (56% — HIGHEST)", peak: true },
  { machineKey: "Autoconer #02", name: "8. Autoconer & Yarn Lab", time: "02:30–06:00", worker: "Deepa (Shift C) · 10m idle", qty: "12,854 kg → 12,612 kg cones", qual: "Final CSP, IPI & 73.5% Recovery", wasteQty: "242 kg (1.9%)", wasteHow: "Clearer Cuts (Hard Waste)", wasteQual: "Waste: Thick/thin clearer yarn cuts · Out: Saleable Cones CSP 2910", power: "3,360 kWh (7%)" }
];

let activeStageIdx = 0; // Starts at Process 1 (index 0)

function loadMixPreset(name, span, str, mic, sfc, moist, target, btn) {
  document.querySelectorAll("#step-3 .pill-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.getElementById("mix-name").value = name;
  document.getElementById("mix-span").value = span;
  document.getElementById("mix-str").value = str;
  document.getElementById("mix-mic").value = mic;
  document.getElementById("mix-sfc").value = sfc;
  document.getElementById("mix-moist").value = moist;
  document.getElementById("mix-target").value = target;
  syncMixToTracker();
}

function syncMixToTracker() {
  const name = (document.getElementById("mix-name").value || "MIX-BATCH").trim();
  const span = document.getElementById("mix-span").value || "—";
  const str = document.getElementById("mix-str").value || "—";
  const mic = document.getElementById("mix-mic").value || "—";
  const sfc = document.getElementById("mix-sfc").value || "—";
  const moist = document.getElementById("mix-moist").value || "—";
  const target = document.getElementById("mix-target").value || "Ne 60s Compact";
  const whLot = (document.getElementById("wh-lot").value || "Lot 107").trim();
  const whDtRaw = document.getElementById("wh-dt").value || "";
  const whDt = whDtRaw ? whDtRaw.replace("T", " ") : "—";
  const whBay = (document.getElementById("wh-bay").value || "Spinners").trim();

  const L = parseFloat(span) || 0, S = parseFloat(str) || 0, M = parseFloat(mic) || 0, sfcNum = parseFloat(sfc) || 0;
  const estCsp = (L > 0 && S > 0 && M > 0) ? Math.round((285 * Math.sqrt((L / 2.1) * S / M) + 593 - 13 * 61) * 1.145) : 0;
  let bucket = "Regular Daily Supply";
  if (M > 0 && (M < 3.8 || M > 4.5 || sfcNum >= 10)) bucket = "Small Issue (Cap ≤ 2 bales/day)";
  else if (L >= 31.3 && S >= 24 && sfcNum <= 8.0) bucket = "Season Reserve (Pace over 120 days)";
  const gateEl = document.getElementById("mix-gate-out");
  if (gateEl) {
    gateEl.innerHTML = `<strong>Quality Gate &amp; Fibre CSP Check (Ne 61 · 14.5% Noil):</strong> Bucket = <strong>${bucket}</strong> · Estimated Fibre CSP = <strong>${estCsp}</strong>`;
  }

  document.getElementById("trk-title").textContent = "Batch: " + name + " (" + target + ")";
  document.getElementById("trk-quality").innerHTML =
    `<strong>Warehouse Inward (${whLot}):</strong> ${whDt} (${whBay})<br>` +
    `Cotton Quality After 104-Bale Mix: <strong>${span} mm</strong> span · <strong>${str} g/tex</strong> · Mic <strong>${mic}</strong> · SFC(w) <strong>${sfc}%</strong> · Moisture <strong>${moist}%</strong>`;
  saveState();
  renderLiveTracker();
}

function startBatchInProduction() {
  activeStageIdx = 0;
  syncMixToTracker();
  goStep(4);
}

function completeCurrentStage() {
  if (activeStageIdx < PROD_STAGES.length) {
    activeStageIdx++;
    saveState();
    renderLiveTracker();
  }
}

function resetTracker() {
  activeStageIdx = 0;
  saveState();
  renderLiveTracker();
}

function renderLiveTracker() {
  const name = (document.getElementById("mix-name").value || "MIX-BATCH").trim();
  const btn = document.getElementById("btn-next-proc");
  const nowEl = document.getElementById("trk-now");

  if (activeStageIdx >= PROD_STAGES.length) {
    nowEl.textContent = "✓ ALL 8 PROCESSES COMPLETED — Ready for Buyer Dispatch (Step 5)!";
    btn.disabled = true;
    btn.textContent = "✓ All 8 Processes Complete";
  } else {
    const cur = PROD_STAGES[activeStageIdx];
    nowEl.textContent = "● RUNNING NOW: " + cur.name + " (Batch: " + name + ")";
    btn.disabled = false;
    btn.textContent = (activeStageIdx === PROD_STAGES.length - 1)
      ? "✓ Finish Process 8 (Ready for Buyer) →"
      : "✓ Complete " + cur.name + " & Move to Process " + (activeStageIdx + 2) + " →";
  }

  document.getElementById("live-machine-grid").innerHTML = PROD_STAGES.map((s, idx) => {
    const isDone = idx < activeStageIdx;
    const isRun = idx === activeStageIdx;
    const pillCls = isDone ? "sp-done" : (isRun ? "sp-run" : "sp-wait");
    const pillTxt = isDone ? "✓ Completed" : (isRun ? "● Running Now (" + name + ")" : "○ Waiting");
    const boxCls = "m-box" + (isRun ? " active-run" : "") + (s.peak ? " peak-box" : "");
    return `
      <div class="${boxCls}">
        <span class="stage-pill ${pillCls}">${pillTxt}</span>
        <h4>${s.name}</h4>
        <p><strong>Batch:</strong> ${name}</p>
        <p><strong>Time:</strong> ${s.time}</p>
        <p><strong>Worker:</strong> ${s.worker}</p>
        <p><strong>Qty:</strong> ${s.qty}</p>
        <p><strong>Quality Out:</strong> ${s.qual}</p>
        <p style="${s.peak ? 'color:#b91c1c;font-weight:700;' : ''}"><strong>Power:</strong> ${s.power}</p>
      </div>
    `;
  }).join("");
  renderLiveFloorBoard();
}

function renderLiveFloorBoard() {
  const boardEl = document.getElementById("live-floor-board");
  const wasteEl = document.getElementById("waste-totals");
  if (!boardEl || !wasteEl) return;
  const batch = (document.getElementById("mix-name").value || "MIX-BATCH").trim();
  const target = (document.getElementById("mix-target").value || "Ne 60s Compact").trim();
  const roster = (typeof empRoster !== "undefined" && Array.isArray(empRoster)) ? empRoster : [];

  wasteEl.innerHTML = `
    <div class="info-card" style="background:#eff6ff;border-color:#bfdbfe;">
      <h4>Cotton Fed (104 Bales)</h4>
      <p style="font-size:18px;font-weight:800;color:#1d4ed8;">17,160 kg (Batch: ${batch})</p>
    </div>
    <div class="info-card" style="background:#fef2f2;border-color:#fecaca;">
      <h4>Total Waste Across 8 Stages</h4>
      <p style="font-size:18px;font-weight:800;color:#b91c1c;">4,548 kg (26.5% · incl. 14.5% Noil)</p>
    </div>
    <div class="info-card" style="background:#ecfdf5;border-color:#a7f3d0;">
      <h4>Final Saleable Yarn &amp; Recovery</h4>
      <p style="font-size:18px;font-weight:800;color:#166534;">12,612 kg (73.5% Recovery)</p>
    </div>
  `;

  boardEl.innerHTML = PROD_STAGES.map((s, idx) => {
    const isDone = idx < activeStageIdx;
    const isRun = idx === activeStageIdx;
    const stBadge = isDone
      ? `<span class="stage-pill sp-done">✓ Done</span>`
      : (isRun ? `<span class="stage-pill sp-run">● RUNNING NOW</span>` : `<span class="stage-pill sp-wait">○ Queued</span>`);
    const emps = roster.filter(e => e.machine === s.machineKey);
    const empTxt = emps.length
      ? emps.map(e => `<strong>${e.name}</strong> (${e.type} · ${e.role} · ${e.shift})`).join("<br>")
      : s.worker;
    return `
      <tr>
        <td data-label="Machine"><strong>${s.machineKey}</strong><br>${stBadge}</td>
        <td data-label="Running Batch"><strong>${batch}</strong><br><small style="color:var(--muted);">${target}</small></td>
        <td data-label="Employee">${empTxt}</td>
        <td data-label="Cotton Waste"><strong>${s.wasteQty}</strong><br><small style="color:var(--muted);">${s.wasteHow}</small></td>
        <td data-label="Waste &amp; Out Quality">${s.wasteQual}</td>
      </tr>
    `;
  }).join("");
}

// Machine Entry + Hourly Energy + Total 1-Day Result
const MACHINE_DEFAULTS = {
  "Ring Frame #04–08": { func: "Spinning Ne 60s Compact (TM 3.69)", kwhHr: 1118, qty: 4280, waste: "155 kg · Pneumafil + Hard (3.5%)", qual: "Ne 60s · CSP 2910 · 14 breaks" },
  "Blowroom #1": { func: "Opening & Contamination Cleaning", kwhHr: 140, qty: 5550, waste: "170 kg · Dropping & Dust (3.0%)", qual: "Moisture 8.6% · Clean tufts" },
  "Carding #01–06": { func: "Card Sliver Production", kwhHr: 180, qty: 5300, waste: "250 kg · Flat Strips (4.5%)", qual: "Sliver CVm 3.4% · 82% neps out" },
  "Breaker Draw Frame": { func: "1st Passage Sliver Drawing", kwhHr: 60, qty: 5270, waste: "26 kg · Soft Sliver (0.5%)", qual: "Hank 0.12 · CVm 2.9%" },
  "Lap & Comber #01–04": { func: "Combing (14.5% Noil Removal)", kwhHr: 160, qty: 4510, waste: "765 kg · Comber Noil (14.5%)", qual: "Combed SFC(w) 4.1%" },
  "Finisher Draw Frame": { func: "Autoleveler Finisher Drawing", kwhHr: 60, qty: 4480, waste: "22 kg · Soft Sliver (0.5%)", qual: "1m CVm 2.4%" },
  "Simplex #01–02": { func: "Roving Bobbin Formation", kwhHr: 140, qty: 4440, waste: "45 kg · Roving Waste (1.0%)", qual: "Roving CVm 3.8%" },
  "Autoconer #02": { func: "Winding & Clearer Cuts", kwhHr: 140, qty: 4200, waste: "80 kg · Clearer Cuts (1.9%)", qual: "Final CSP 2910 · IPI OK" }
};

const DEFAULT_DAY_LOGS = [
  { machine: "Blowroom #1", status: "Running", func: "MIX-16DEC-01 · Opening 104 Bales", worker: "Murugan (Shift A)", idleReason: "LOT_CHANGEOVER", idleMin: 10, runHrs: 7.8, kwhHr: 140, qty: 5550, waste: "170 kg · Dropping & Dust (3.0%)", qual: "Moisture 8.6% · Clean tufts" },
  { machine: "Carding #01–06", status: "Running", func: "MIX-16DEC-01 · Card Sliver", worker: "Senthil (Shift A)", idleReason: "DOFFING", idleMin: 15, runHrs: 7.7, kwhHr: 180, qty: 5300, waste: "250 kg · Flat Strips (4.5%)", qual: "Sliver CVm 3.4%" },
  { machine: "Lap & Comber #01–04", status: "Running", func: "MIX-16DEC-01 · 14.5% Noil Combing", worker: "Anitha (Shift B)", idleReason: "LOT_CHANGEOVER", idleMin: 25, runHrs: 7.6, kwhHr: 160, qty: 4510, waste: "765 kg · Comber Noil (14.5%)", qual: "Combed SFC(w) 4.1%" },
  { machine: "Ring Frame #04–08", status: "Idle", func: "MIX-16DEC-01 · Spinning Ne 60s (TM 3.69)", worker: "Priya & Mani (Shift C)", idleReason: "HIGH_END_BREAKS", idleMin: 35, runHrs: 7.4, kwhHr: 1118, qty: 4280, waste: "155 kg · Pneumafil + Hard (3.5%)", qual: "Ne 60s · CSP 2910" }
];

let dayLogs = DEFAULT_DAY_LOGS.map(x => ({ ...x }));

function prefillMachineDefaults() {
  const m = document.getElementById("log-machine").value;
  const batch = (document.getElementById("mix-name").value || "MIX-16DEC-01").trim();
  const d = MACHINE_DEFAULTS[m];
  if (d) {
    document.getElementById("log-func").value = batch + " · " + d.func;
    document.getElementById("log-kwh-hr").value = d.kwhHr;
    document.getElementById("log-qty").value = d.qty;
    document.getElementById("log-waste").value = d.waste;
    document.getElementById("log-qual").value = d.qual;
  }
}

function toggleIdlePrompt() {
  const st = document.getElementById("log-status").value;
  if (st === "Idle" && document.getElementById("log-idle-reason").value === "None (Full Run)") {
    document.getElementById("log-idle-reason").value = "DOFFING";
    if (Number(document.getElementById("log-idle-min").value) === 0) {
      document.getElementById("log-idle-min").value = 20;
    }
  }
}

function addMachineLog() {
  dayLogs.unshift({
    machine: document.getElementById("log-machine").value,
    status: document.getElementById("log-status").value,
    func: (document.getElementById("log-func").value || "Running Batch").trim(),
    worker: (document.getElementById("log-worker").value || "Operator").trim(),
    idleReason: document.getElementById("log-idle-reason").value,
    idleMin: parseFloat(document.getElementById("log-idle-min").value) || 0,
    runHrs: parseFloat(document.getElementById("log-run-hrs").value) || 0,
    kwhHr: parseFloat(document.getElementById("log-kwh-hr").value) || 0,
    qty: parseFloat(document.getElementById("log-qty").value) || 0,
    waste: (document.getElementById("log-waste").value || "—").trim(),
    qual: (document.getElementById("log-qual").value || "—").trim()
  });
  saveState();
  renderMachineLogs();
}

function deleteMachineLog(idx) {
  dayLogs.splice(idx, 1);
  saveState();
  renderMachineLogs();
}

function resetMachineLogs() {
  dayLogs = DEFAULT_DAY_LOGS.map(x => ({ ...x }));
  saveState();
  renderMachineLogs();
}

let latestDayUkg = 3.80;

function renderMachineLogs() {
  let totRunHrs = 0, totIdleMin = 0, totKwh = 0, totQty = 0;
  const alerts = [];

  document.getElementById("machine-log-rows").innerHTML = dayLogs.map((r, idx) => {
    const entryKwh = Math.round(r.runHrs * r.kwhHr);
    totRunHrs += r.runHrs;
    totIdleMin += r.idleMin;
    totKwh += entryKwh;
    totQty += r.qty;

    const util = (r.runHrs + r.idleMin / 60) > 0 ? (r.runHrs / (r.runHrs + r.idleMin / 60)) * 100 : 100;
    if (r.idleReason === "HIGH_END_BREAKS") alerts.push(`<strong>${r.machine}:</strong> Idle due to <code>HIGH_END_BREAKS</code> (${r.idleMin} min) — check SFC(w)/short bales in active cotton batch.`);
    if (util < 92 && r.idleMin >= 30) alerts.push(`<strong>${r.machine}:</strong> Utilization dropped to ${util.toFixed(1)}% (${r.idleMin} min idle on ${r.worker}).`);

    const stBadge = r.status === "Running"
      ? `<span class="stage-pill sp-run">● Running</span>`
      : `<span class="stage-pill" style="background:#fee2e2;color:#991b1b;border:1px solid #fecaca;">⏸ Idle</span>`;
    return `
      <tr>
        <td data-label="Machine"><strong>${r.machine}</strong><br>${stBadge}</td>
        <td data-label="Batch Function">${r.func}</td>
        <td data-label="Worker">${r.worker}</td>
        <td data-label="Idle / Why">${r.idleMin} min · <code>${r.idleReason}</code><br><small style="color:var(--muted);">Util: <strong>${util.toFixed(1)}%</strong></small></td>
        <td data-label="Hourly Energy"><strong>${r.kwhHr} kWh/hr</strong> × ${r.runHrs} hrs</td>
        <td data-label="Shift Total"><strong>${entryKwh.toLocaleString()} kWh</strong><br>${r.qty.toLocaleString()} kg out</td>
        <td data-label="Waste &amp; Quality"><strong>${r.waste || "—"}</strong><br><small style="color:var(--muted);">${r.qual || "—"}</small></td>
        <td data-label="Action"><button class="btn-reset" style="padding:5px 10px;font-size:12px;" onclick="deleteMachineLog(${idx})">Delete</button></td>
      </tr>
    `;
  }).join("") || `<tr><td colspan="8" style="color:var(--muted);">No machine entries yet. Add one above.</td></tr>`;

  const ukg = totQty > 0 ? (totKwh / totQty) : 0;
  latestDayUkg = ukg > 0 ? ukg : 3.80;

  if (ukg > 0.7 && totKwh > 10000) alerts.push(`<strong>Power Focus:</strong> Ring Frame energy dominates total kWh — test lowering TM if Buyer Min CSP permits.`);

  document.getElementById("factory-alerts").innerHTML = alerts.length
    ? `<div class="callout" style="background:#fef2f2;border:1px solid #fecaca;margin-bottom:0;"><strong>⚠ Live Factory Alerts:</strong><ul style="margin:6px 0 0;padding-left:18px;">${alerts.map(a => `<li>${a}</li>`).join("")}</ul></div>`
    : `<div class="callout c5" style="margin-bottom:0;"><strong>✓ All logged machines running smoothly.</strong></div>`;

  const dayUtil = (totRunHrs + totIdleMin / 60) > 0 ? ((totRunHrs / (totRunHrs + totIdleMin / 60)) * 100).toFixed(1) : "100.0";

  document.getElementById("day-totals").innerHTML = `
    <div class="info-card" style="background:#f0fdf4;border-color:#bbf7d0;">
      <h4>Total 1-Day Run vs Idle Time</h4>
      <p style="font-size:18px;font-weight:800;color:#166534;">${totRunHrs.toFixed(1)} hrs Run · ${totIdleMin} min Idle (${dayUtil}% Util)</p>
    </div>
    <div class="info-card" style="background:#fffbeb;border-color:#fde68a;">
      <h4>Total 1-Day Energy Taken</h4>
      <p style="font-size:18px;font-weight:800;color:#b45309;">${totKwh.toLocaleString()} kWh (${ukg.toFixed(2)} kWh/kg)</p>
    </div>
    <div class="info-card" style="background:#eff6ff;border-color:#bfdbfe;">
      <h4>Total 1-Day Output Logged</h4>
      <p style="font-size:18px;font-weight:800;color:#1d4ed8;">${totQty.toLocaleString()} kg across ${dayLogs.length} entries</p>
    </div>
  `;
  calcBuyerMargin();
}

function exportDayLogCsv() {
  const headers = ["Machine", "Status", "BatchFunction", "Worker", "IdleMin", "IdleReason", "RunHrs", "HourlyKwh", "TotalKwh", "OutputKg", "CottonWaste", "OutputQuality"];
  const lines = [headers.join(",")].concat(dayLogs.map(r => [
    `"${r.machine}"`, r.status, `"${r.func.replace(/"/g, '""')}"`, `"${r.worker.replace(/"/g, '""')}"`,
    r.idleMin, r.idleReason, r.runHrs, r.kwhHr, Math.round(r.runHrs * r.kwhHr), r.qty,
    `"${(r.waste || "").replace(/"/g, '""')}"`, `"${(r.qual || "").replace(/"/g, '""')}"`
  ].join(",")));
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "sowmiya_1day_machine_energy_log.csv";
  a.click();
}

function calcBuyerMargin() {
  const minCsp = parseFloat(document.getElementById("buy-min-csp").value) || 2800;
  const actCsp = parseFloat(document.getElementById("buy-act-csp").value) || 2910;
  const sell = parseFloat(document.getElementById("buy-sell").value) || 0;
  const cot = parseFloat(document.getElementById("buy-cot").value) || 0;
  const rate = parseFloat(document.getElementById("buy-rate").value) || 0;
  const conv = parseFloat(document.getElementById("buy-conv").value) || 0;
  const powerCostPerKg = latestDayUkg * rate;
  const margin = sell - cot - powerCostPerKg - conv;
  const surplus = actCsp - minCsp;
  const twistMsg = surplus >= 80
    ? `Surplus +${surplus} CSP above Buyer spec — candidate for controlled lower-TM trial to boost Ring Frame speed & save power.`
    : (surplus >= 0 ? `Meets Buyer CSP (+${surplus}). Keep current TM.` : `Below Buyer CSP by ${Math.abs(surplus)} — increase TM or upgrade cotton mix!`);
  document.getElementById("buyer-margin-out").innerHTML =
    `<strong>Power Cost/kg:</strong> ₹${powerCostPerKg.toFixed(2)}/kg (${latestDayUkg.toFixed(2)} kWh/kg × ₹${rate}) · ` +
    `<strong>Net Margin:</strong> <span style="font-size:17px;">₹${margin.toFixed(2)}/kg</span><br>` +
    `<strong>Twist &amp; Quality Decision:</strong> ${twistMsg}`;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      activeStageIdx,
      dayLogs,
      empRoster,
      whLot: document.getElementById("wh-lot").value,
      whDt: document.getElementById("wh-dt").value,
      whBay: document.getElementById("wh-bay").value,
      whVeh: document.getElementById("wh-veh").value,
      mixName: document.getElementById("mix-name").value,
      mixSpan: document.getElementById("mix-span").value,
      mixStr: document.getElementById("mix-str").value,
      mixMic: document.getElementById("mix-mic").value,
      mixSfc: document.getElementById("mix-sfc").value,
      mixMoist: document.getElementById("mix-moist").value,
      mixTarget: document.getElementById("mix-target").value
    }));
  } catch (e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    if (typeof s.activeStageIdx === "number") activeStageIdx = s.activeStageIdx;
    if (Array.isArray(s.dayLogs)) dayLogs = s.dayLogs;
    if (Array.isArray(s.empRoster)) empRoster = s.empRoster;
    if (s.whLot) document.getElementById("wh-lot").value = s.whLot;
    if (s.whDt) document.getElementById("wh-dt").value = s.whDt;
    if (s.whBay) document.getElementById("wh-bay").value = s.whBay;
    if (s.whVeh) document.getElementById("wh-veh").value = s.whVeh;
    if (s.mixName) document.getElementById("mix-name").value = s.mixName;
    if (s.mixSpan) document.getElementById("mix-span").value = s.mixSpan;
    if (s.mixStr) document.getElementById("mix-str").value = s.mixStr;
    if (s.mixMic) document.getElementById("mix-mic").value = s.mixMic;
    if (s.mixSfc) document.getElementById("mix-sfc").value = s.mixSfc;
    if (s.mixMoist) document.getElementById("mix-moist").value = s.mixMoist;
    if (s.mixTarget) document.getElementById("mix-target").value = s.mixTarget;
  } catch (e) {}
}

const DEFAULT_EMPLOYEES = [
  { name: "EMP-101 · Murugan", dept: "Blowroom & Carding", role: "Senior Operator", type: "Full-Time", machine: "Blowroom #1", shift: "Shift A · 06:00–14:00" },
  { name: "EMP-102 · Senthil", dept: "Blowroom & Carding", role: "Machine Operator", type: "Full-Time", machine: "Carding #01–06", shift: "Shift A · 06:00–14:00" },
  { name: "EMP-103 · Karthik", dept: "Draw Frame & Comber", role: "Machine Operator", type: "Full-Time", machine: "Breaker Draw Frame", shift: "Shift A · 06:00–14:00" },
  { name: "EMP-104 · Anitha", dept: "Draw Frame & Comber", role: "Senior Operator", type: "Full-Time", machine: "Lap & Comber #01–04", shift: "Shift B · 14:00–22:00" },
  { name: "EMP-105 · Vignesh", dept: "Simplex", role: "Machine Operator", type: "Full-Time", machine: "Simplex #01–02", shift: "Shift B · 14:00–22:00" },
  { name: "EMP-106 · Priya", dept: "Ring Frame Compact", role: "Senior Operator", type: "Full-Time", machine: "Ring Frame #04–08", shift: "Shift C · 22:00–06:00" },
  { name: "EMP-107 · Mani", dept: "Ring Frame Compact", role: "Helper / Doffer", type: "Training", machine: "Ring Frame #04–08", shift: "Shift C · 22:00–06:00" },
  { name: "EMP-108 · Deepa", dept: "Autoconer & Winding", role: "Machine Operator", type: "Full-Time", machine: "Autoconer #02", shift: "Shift C · 22:00–06:00" },
  { name: "EMP-109 · Prakash", dept: "Draw Frame & Comber", role: "Trainee / Apprentice", type: "Training", machine: "Finisher Draw Frame", shift: "Shift B · 14:00–22:00" },
  { name: "EMP-110 · Rajesh", dept: "Maintenance / Electrical", role: "Shift Supervisor", type: "Full-Time", machine: "Ring Frame #04–08", shift: "General · 09:00–18:00" }
];

let empRoster = DEFAULT_EMPLOYEES.map(x => ({ ...x }));
let curEmpFilter = "ALL";

function setEmpFilter(f, btn) {
  curEmpFilter = f;
  document.querySelectorAll("#step-4 .filter-row .pill-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderEmployees();
  renderLiveFloorBoard();
}

function addEmployee() {
  empRoster.unshift({
    name: (document.getElementById("emp-name").value || "New Employee").trim(),
    dept: document.getElementById("emp-dept").value,
    role: document.getElementById("emp-role").value,
    type: document.getElementById("emp-type").value,
    machine: document.getElementById("emp-machine").value,
    shift: document.getElementById("emp-shift").value
  });
  saveState();
  renderEmployees();
  renderLiveFloorBoard();
}

function deleteEmployee(idx) {
  empRoster.splice(idx, 1);
  saveState();
  renderEmployees();
  renderLiveFloorBoard();
}

function resetEmployees() {
  empRoster = DEFAULT_EMPLOYEES.map(x => ({ ...x }));
  saveState();
  renderEmployees();
  renderLiveFloorBoard();
}

function assignEmployeeToLog(idx) {
  const e = empRoster[idx];
  if (!e) return;
  document.getElementById("log-machine").value = e.machine;
  prefillMachineDefaults();
  const shortName = e.name.includes("·") ? e.name.split("·")[1].trim() : e.name;
  const shiftTag = e.shift.split("·")[0].trim();
  document.getElementById("log-worker").value = `${shortName} (${shiftTag} · ${e.type})`;
  document.getElementById("log-machine").scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderEmployees() {
  const ftCount = empRoster.filter(e => e.type === "Full-Time").length;
  const trCount = empRoster.filter(e => e.type === "Training").length;
  document.getElementById("emp-summary").textContent = `${ftCount} Full-Time · ${trCount} Training`;

  const filtered = empRoster.map((e, idx) => ({ ...e, _idx: idx })).filter(e => {
    if (curEmpFilter === "ALL") return true;
    if (curEmpFilter === "Full-Time" || curEmpFilter === "Training") return e.type === curEmpFilter;
    return e.shift.startsWith(curEmpFilter);
  });

  document.getElementById("emp-rows").innerHTML = filtered.map(e => {
    const badge = e.type === "Full-Time"
      ? `<span class="stage-pill sp-done">Full-Time</span>`
      : `<span class="stage-pill" style="background:#fef3c7;color:#92400e;border:1px solid #fde68a;">Training</span>`;
    return `
      <tr>
        <td data-label="Employee"><strong>${e.name}</strong></td>
        <td data-label="Dept &amp; Role">${e.dept}<br><small style="color:var(--muted);">${e.role}</small></td>
        <td data-label="Type">${badge}</td>
        <td data-label="Machine"><strong>${e.machine}</strong></td>
        <td data-label="Shift &amp; Time">${e.shift}</td>
        <td data-label="Actions">
          <button class="btn-reset" style="padding:5px 9px;font-size:12px;margin-right:4px;" onclick="assignEmployeeToLog(${e._idx})">Assign</button>
          <button class="btn-reset" style="padding:5px 9px;font-size:12px;" onclick="deleteEmployee(${e._idx})">Delete</button>
        </td>
      </tr>
    `;
  }).join("") || `<tr><td colspan="6" style="color:var(--muted);">No matching employees.</td></tr>`;
}

loadState();
syncMixToTracker();
renderMachineLogs();
renderEmployees();
renderLiveFloorBoard();
calcBuyerMargin();
