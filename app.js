// Odisha SafeHorti — Prototype Logic (ResidueSafe Odisha / TX-AGR-02)

const FARMERS = [
  {
    id: 'OD-AGRI-752014-882',
    name: 'Ramesh Nayak',
    fpo: 'Puri Coastal Mango & Veg FPO',
    district: 'Puri · Pipili',
    defaultCrop: 'Mango'
  },
  {
    id: 'OD-AGRI-764020-319',
    name: 'Sunita Majhi',
    fpo: 'Koraput Women Agri Export FPO',
    district: 'Koraput · Jeypore',
    defaultCrop: 'Chilli'
  },
  {
    id: 'OD-AGRI-756001-504',
    name: 'Bikram Behera',
    fpo: 'Balasore Horticulture Producers Co.',
    district: 'Balasore · Soro',
    defaultCrop: 'Brinjal'
  }
];

// MRL & Pre-Harvest Interval (PHI) Reference Table (Demo values based on EU/Codex/FSSAI rules)
const CHEMICALS = {
  imidacloprid: {
    name: 'Imidacloprid 17.8% SL',
    odia: 'ଇମିଡାକ୍ଲୋପ୍ରିଡ୍ 17.8%',
    phiDays: 14,
    mrl: { EU: '0.01 mg/kg (Strict)', UAE: '0.50 mg/kg', UK: '0.01 mg/kg', FSSAI: '0.50 mg/kg' },
    hazard: 'Medium'
  },
  chlorpyrifos: {
    name: 'Chlorpyrifos 20% EC',
    odia: 'କ୍ଲୋରପାଇରିଫସ୍ 20%',
    phiDays: 28,
    mrl: { EU: '0.01 mg/kg (EU Zero-Tolerance)', UAE: '0.05 mg/kg', UK: '0.01 mg/kg', FSSAI: '0.20 mg/kg' },
    hazard: 'High'
  },
  mancozeb: {
    name: 'Mancozeb 75% WP',
    odia: 'ମ୍ୟାନକୋଜେବ୍ 75%',
    phiDays: 10,
    mrl: { EU: '0.05 mg/kg', UAE: '2.00 mg/kg', UK: '0.05 mg/kg', FSSAI: '2.00 mg/kg' },
    hazard: 'Low-Med'
  },
  cypermethrin: {
    name: 'Cypermethrin 10% EC',
    odia: 'ସାଇପରମେଥ୍ରିନ୍ 10%',
    phiDays: 15,
    mrl: { EU: '0.05 mg/kg', UAE: '0.50 mg/kg', UK: '0.05 mg/kg', FSSAI: '0.50 mg/kg' },
    hazard: 'Medium'
  },
  neem: {
    name: 'Neem Oil (Azadirachtin 0.15%)',
    odia: 'ନିମ୍ବ ତେଲ (ଜୈବିକ)',
    phiDays: 1,
    mrl: { EU: 'Exempt / Bio-Safe', UAE: 'Exempt / Bio-Safe', UK: 'Exempt / Bio-Safe', FSSAI: 'Exempt' },
    hazard: 'Bio-Safe'
  }
};

const I18N = {
  en: {
    langBtn: 'ଓଡ଼ିଆ (Odia)',
    tab_farmer: 'Spray Log & Risk',
    tab_qr: 'QR Lot & Exporter Scan',
    tab_fpo: 'FPO / Govt Dashboard',
    tab_whatsapp: 'WhatsApp & Labs',
    farmer_id_label: 'AgriStack Farmer ID',
    fpo_label: 'FPO Cluster',
    district_label: 'District / Block',
    otp_btn: 'OTP Login Demo',
    log_heading: '30-Second Spray Log (Photo + Voice)',
    easy_badge: 'Low-Literacy Mode',
    ocr_title: '1. Pesticide Bottle Photo (Auto-OCR)',
    ocr_hint: 'Upload photo or tap a sample bottle',
    upload_photo: 'Capture / Upload Label',
    voice_btn: 'Speak in Odia / English (Voice Fill)',
    voice_hint: 'Tap mic to simulate voice entry (e.g. "Mango, Imidacloprid, 250 ml")',
    crop_label: 'Crop',
    chem_label: 'Pesticide / Active Chemical (Manual Fallback)',
    dose_label: 'Quantity / Dose (ml or g per acre)',
    date_label: 'Spray Date',
    market_label: 'Target Market MRL Standard',
    save_btn: 'Save to Farm Diary & Calculate Risk',
    risk_heading: 'Colour-Coded MRL Risk Alert',
    diary_heading: 'Digital Farm Diary (Audit Trail)',
    reset_btn: 'Reset Demo',
    qr_gen_heading: 'Generate Harvest Lot QR Code',
    lot_crop_label: 'Harvest Crop',
    lot_qty_label: 'Lot Weight (kg)',
    harvest_date_label: 'Planned Harvest Date',
    dest_market_label: 'Export Destination',
    gen_qr_btn: 'Generate Scannable Lot QR',
    sim_scan_btn: 'Simulate Exporter Scan →',
    exporter_heading: 'Exporter / Lab QR Scan View',
    scan_btn: 'Verify Lot',
    fpo_audit_heading: 'FPO Lot Compliance & Audit Log',
    cluster_heading: 'Odisha Export Cluster Snapshot',
    wa_heading: 'WhatsApp Zero-App Fallback Simulator',
    wa_desc: 'For farmers without smartphones or low storage: send a bottle photo or voice note in Odia on WhatsApp to log sprays and get instant Safe Harvest alerts.',
    lab_heading: 'One-Click Residue Lab Test Request',
    lab_btn: 'Submit 1-Click Sample Pickup Request'
  },
  or: {
    langBtn: 'English',
    tab_farmer: 'ସ୍ପ୍ରେ ଲଗ୍ ଓ ବିପଦ ସତର୍କତା',
    tab_qr: 'QR ଲଟ୍ ଓ ରପ୍ତାନୀ ଯାଞ୍ଚ',
    tab_fpo: 'FPO / ସରକାରୀ ଡ୍ୟାସବୋର୍ଡ',
    tab_whatsapp: 'ହ୍ୱାଟସ୍ଆପ୍ ଓ ଲ୍ୟାବ୍',
    farmer_id_label: 'ଆଗ୍ରିଷ୍ଟାକ୍ ଚାଷୀ ଆଇଡି',
    fpo_label: 'FPO କ୍ଲଷ୍ଟର',
    district_label: 'ଜିଲ୍ଲା / ବ୍ଲକ୍',
    otp_btn: 'OTP ଲଗଇନ୍ ଡେମୋ',
    log_heading: '୩୦-ସେକେଣ୍ଡ ସ୍ପ୍ରେ ଲଗ୍ (ଫଟୋ + ଭଏସ୍)',
    easy_badge: 'ସହଜ ଓଡ଼ିଆ ମୋଡ୍',
    ocr_title: '୧. କୀଟନାଶକ ବୋତଲ ଫଟୋ (ଅଟୋ-OCR)',
    ocr_hint: 'ଫଟୋ ଅପଲୋଡ୍ କରନ୍ତୁ କିମ୍ବା ନମୁନା ବାଛନ୍ତୁ',
    upload_photo: 'ଲେବଲ୍ ଫଟୋ ଉଠାନ୍ତୁ',
    voice_btn: 'ଓଡ଼ିଆରେ କୁହନ୍ତୁ (ଭଏସ୍ ଏଣ୍ଟ୍ରି)',
    voice_hint: 'ମାଇକ୍ ଦବାନ୍ତୁ (ଉଦା: "ଆମ୍ବ, ଇମିଡାକ୍ଲୋପ୍ରିଡ୍, ୨୫୦ ମିଲି")',
    crop_label: 'ଫସଲ',
    chem_label: 'କୀଟନାଶକ ନାମ (ମାନୁଆଲ୍ ବିକଳ୍ପ)',
    dose_label: 'ପରିମାଣ (ଏକର ପ୍ରତି ମିଲି/ଗ୍ରାମ୍)',
    date_label: 'ସ୍ପ୍ରେ ତାରିଖ',
    market_label: 'ରପ୍ତାନୀ ବଜାର MRL ମାନକ',
    save_btn: 'ଫାର୍ମ ଡାଏରୀରେ ସେଭ୍ କରନ୍ତୁ ଓ ବିପଦ ଦେଖନ୍ତୁ',
    risk_heading: 'ରଙ୍ଗ-ଆଧାରିତ ଅବଶିଷ୍ଟାଂଶ ବିପଦ ସୂଚନା',
    diary_heading: 'ଡିଜିଟାଲ୍ ଫାର୍ମ ଡାଏରୀ',
    reset_btn: 'ଡେମୋ ରିସେଟ୍',
    qr_gen_heading: 'ଅମଳ ଲଟ୍ QR କୋଡ୍ ତିଆରି କରନ୍ତୁ',
    lot_crop_label: 'ଅମଳ ଫସଲ',
    lot_qty_label: 'ଓଜନ (କିଗ୍ରା)',
    harvest_date_label: 'ଅମଳ ତାରିଖ',
    dest_market_label: 'ରପ୍ତାନୀ ସ୍ଥାନ',
    gen_qr_btn: 'QR କୋଡ୍ ତିଆରି କରନ୍ତୁ',
    sim_scan_btn: 'ରପ୍ତାନୀକାରୀ ସ୍କାନ୍ ଦେଖନ୍ତୁ →',
    exporter_heading: 'ରପ୍ତାନୀକାରୀ / ଲ୍ୟାବ୍ QR ଯାଞ୍ଚ',
    scan_btn: 'ଲଟ୍ ଯାଞ୍ଚ କରନ୍ତୁ',
    fpo_audit_heading: 'FPO ଲଟ୍ ଅଡିଟ୍ ତାଲିକା',
    cluster_heading: 'ଓଡ଼ିଶା ରପ୍ତାନୀ କ୍ଲଷ୍ଟର',
    wa_heading: 'ହ୍ୱାଟସ୍ଆପ୍ ବଟ୍ ସିମୁଲେଟର୍',
    wa_desc: 'ଆପ୍ ନଥିଲେ ମଧ୍ୟ ଚାଷୀ ହ୍ୱାଟସ୍ଆପ୍‌ରେ ଫଟୋ କିମ୍ବା ଓଡ଼ିଆ ଭଏସ୍ ପଠାଇ ସ୍ପ୍ରେ ରେକର୍ଡ କରିପାରିବେ।',
    lab_heading: '୧-କ୍ଲିକ୍ ଲ୍ୟାବ୍ ପରୀକ୍ଷା ଅନୁରୋଧ',
    lab_btn: 'ନମୁନା ପରୀକ୍ଷା ଅନୁରୋଧ ପଠାନ୍ତୁ'
  }
};

let lang = 'en';
let activeFarmerIdx = 0;

function daysAgoIso(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function addDaysIso(iso, days) {
  const d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function daysBetween(startIso, endIso) {
  const a = new Date(startIso + 'T00:00:00');
  const b = new Date(endIso + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

const DEFAULT_STATE = () => ({
  sprays: [
    {
      id: 'SP-101',
      farmerId: FARMERS[0].id,
      farmerName: FARMERS[0].name,
      crop: 'Mango',
      chemKey: 'imidacloprid',
      dose: '250 ml / acre',
      sprayDate: daysAgoIso(18),
      market: 'EU'
    },
    {
      id: 'SP-102',
      farmerId: FARMERS[1].id,
      farmerName: FARMERS[1].name,
      crop: 'Chilli',
      chemKey: 'chlorpyrifos',
      dose: '300 ml / acre',
      sprayDate: daysAgoIso(5),
      market: 'EU'
    },
    {
      id: 'SP-103',
      farmerId: FARMERS[2].id,
      farmerName: FARMERS[2].name,
      crop: 'Brinjal',
      chemKey: 'neem',
      dose: '500 ml / acre',
      sprayDate: daysAgoIso(3),
      market: 'UAE'
    }
  ],
  lots: [
    {
      lotId: 'OD-PURI-MNG-2026-042',
      farmerId: FARMERS[0].id,
      farmerName: FARMERS[0].name,
      fpo: FARMERS[0].fpo,
      crop: 'Mango',
      qtyKg: 420,
      harvestDate: daysAgoIso(0),
      market: 'EU'
    },
    {
      lotId: 'OD-KRP-CHL-2026-019',
      farmerId: FARMERS[1].id,
      farmerName: FARMERS[1].name,
      fpo: FARMERS[1].fpo,
      crop: 'Chilli',
      qtyKg: 260,
      harvestDate: daysAgoIso(0),
      market: 'EU'
    }
  ],
  labRequests: [
    {
      reqId: 'LAB-8841',
      lotId: 'OD-PURI-MNG-2026-042',
      lab: 'OUAT State Pesticide Testing Lab, Bhubaneswar (18 km)',
      status: 'Sample Scheduled · Pickup Tomorrow 9 AM'
    }
  ]
});

function loadState() {
  try {
    const raw = localStorage.getItem('odisha_safehorti_v1');
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return DEFAULT_STATE();
}

function saveState() {
  try {
    localStorage.setItem('odisha_safehorti_v1', JSON.stringify(state));
  } catch (e) {}
}

let state = loadState();

function evaluateRisk(chemKey, sprayDate, market, refDate = daysAgoIso(0)) {
  const chem = CHEMICALS[chemKey];
  const safeDate = addDaysIso(sprayDate, chem.phiDays);
  const elapsed = daysBetween(sprayDate, refDate);
  const remaining = Math.max(0, chem.phiDays - elapsed);

  if (chemKey === 'chlorpyrifos' && (market === 'EU' || market === 'UK') && remaining > 0) {
    return {
      level: 'red',
      label: lang === 'or' ? 'ଉଚ୍ଚ ବିପଦ — ରପ୍ତାନୀ ବନ୍ଦ' : 'HIGH RESIDUE RISK',
      safeDate,
      remaining,
      mrlText: chem.mrl[market],
      advice: lang === 'or'
        ? `EU ରପ୍ତାନୀ ପାଇଁ ବିପଦ! ${safeDate} ପର୍ଯ୍ୟନ୍ତ ଅମଳ କରନ୍ତୁ ନାହିଁ (${remaining} ଦିନ ବାକି)।`
        : `Export Hold (${market}): Chlorpyrifos exceeds strict 0.01 mg/kg MRL. Wait until ${safeDate} (${remaining} days left) or divert to lab testing.`
    };
  }
  if (remaining > 0) {
    return {
      level: 'amber',
      label: lang === 'or' ? 'ଅପେକ୍ଷା ଅବଧି ଚାଲିଛି' : 'WAITING PERIOD (PHI)',
      safeDate,
      remaining,
      mrlText: chem.mrl[market],
      advice: lang === 'or'
        ? `ନିରାପଦ ଅମଳ ପାଇଁ ଆଉ ${remaining} ଦିନ ଅପେକ୍ଷା କରନ୍ତୁ (${safeDate})।`
        : `Hold harvest for ${remaining} more day(s). Safe harvest window opens on ${safeDate} for ${market} MRL compliance.`
    };
  }
  return {
    level: 'green',
    label: lang === 'or' ? 'ଅମଳ ପାଇଁ ନିରାପଦ' : 'SAFE TO HARVEST',
    safeDate,
    remaining: 0,
    mrlText: chem.mrl[market],
    advice: lang === 'or'
      ? `${market} ମାନକ ଅନୁଯାୟୀ ନିରାପଦ। QR ଲଟ୍ ତିଆରି କରି ରପ୍ତାନୀ କରିପାରିବେ।`
      : `PHI complete (${elapsed} days since spray). Eligible for ${market} export QR lot & packhouse dispatch.`
  };
}

function populateChemicals() {
  const sel = document.getElementById('chemical-select');
  sel.innerHTML = Object.entries(CHEMICALS)
    .map(([k, v]) => `<option value="${k}">${v.name} (PHI: ${v.phiDays}d)</option>`)
    .join('');
}

function updateFarmerUI() {
  const f = FARMERS[activeFarmerIdx];
  document.getElementById('active-farmer-label').textContent = f.name;
  document.getElementById('farmer-id-val').textContent = f.id;
  document.getElementById('farmer-fpo-val').textContent = f.fpo;
  document.getElementById('farmer-dist-val').textContent = f.district;
  document.getElementById('farmer-select').value = String(activeFarmerIdx);
  document.getElementById('crop-select').value = f.defaultCrop;
}

function renderLiveRisk() {
  const chemKey = document.getElementById('chemical-select').value;
  const sprayDate = document.getElementById('spray-date').value || daysAgoIso(5);
  const market = document.getElementById('market-select').value;
  const r = evaluateRisk(chemKey, sprayDate, market);
  const chem = CHEMICALS[chemKey];

  const badge = document.getElementById('live-risk-badge');
  badge.className = `risk-pill risk-${r.level}`;
  badge.textContent = r.label;

  const adviceClass = r.level === 'green' ? 'risk-green' : r.level === 'amber' ? 'risk-amber' : 'risk-red';
  document.getElementById('live-risk-body').innerHTML = `
    <div class="risk-stat">
      <small>Chemical / PHI</small>
      <strong>${chem.name} (${chem.phiDays} days)</strong>
    </div>
    <div class="risk-stat">
      <small>Safe Harvest Date</small>
      <strong>${r.safeDate} (${r.remaining}d left)</strong>
    </div>
    <div class="risk-stat">
      <small>${market} MRL Limit</small>
      <strong>${r.mrlText}</strong>
    </div>
    <div class="risk-stat">
      <small>Hazard Class</small>
      <strong>${chem.hazard}</strong>
    </div>
    <div class="risk-advice ${adviceClass}">${r.advice}</div>
  `;
}

function renderDiary() {
  const list = document.getElementById('diary-list');
  list.innerHTML = state.sprays.map((s) => {
    const chem = CHEMICALS[s.chemKey];
    const r = evaluateRisk(s.chemKey, s.sprayDate, s.market);
    return `
      <div class="diary-item">
        <div>
          <strong>${s.crop} · ${chem.name}</strong>
          <small>${s.farmerName} · Sprayed ${s.sprayDate} · ${s.dose} · ${s.market}</small>
        </div>
        <span class="risk-pill risk-${r.level}">${r.level === 'green' ? 'SAFE' : r.level === 'amber' ? `${r.remaining}d WAIT` : 'HOLD'}</span>
      </div>
    `;
  }).join('');
}

// Deterministic lightweight QR-like SVG matrix (100% offline, unique per Lot ID)
function renderQrSvg(text) {
  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const cells = [];
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        dark = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        const seed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
        dark = (seed & 3) !== 0 && ((seed >> 2) & 1) === 1;
      }
      if (dark) {
        cells.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#14532d"/>`);
      }
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="124" height="124" role="img" aria-label="QR Code for ${text}">${cells.join('')}</svg>`;
}

function renderLatestQr(lot) {
  document.getElementById('qr-lot-id').textContent = lot.lotId;
  document.getElementById('qr-lot-summary').textContent =
    `${lot.crop} · ${lot.qtyKg} kg · Farmer: ${lot.farmerName} · Harvest: ${lot.harvestDate} · Target: ${lot.market}`;
  document.getElementById('qr-svg-wrap').innerHTML = renderQrSvg(lot.lotId);
  document.getElementById('scan-lot-input').value = lot.lotId;
}

function renderExporterScan(lotId) {
  const lot = state.lots.find((l) => l.lotId.toLowerCase() === lotId.trim().toLowerCase()) || state.lots[0];
  const sprays = state.sprays.filter((s) => s.farmerId === lot.farmerId && s.crop === lot.crop);
  const latestSpray = sprays[0] || state.sprays[0];
  const r = evaluateRisk(latestSpray.chemKey, latestSpray.sprayDate, lot.market, lot.harvestDate);

  const pill = document.getElementById('scan-status-pill');
  pill.className = `risk-pill risk-${r.level}`;
  pill.textContent = r.level === 'green' ? 'EXPORT CLEARED' : r.level === 'amber' ? 'PHI PENDING' : 'MRL RISK HOLD';

  document.getElementById('exporter-scan-result').innerHTML = `
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
      <div>
        <span class="meta-label">Verified Lot</span>
        <strong style="font-size:1.05rem;color:#14532d;">${lot.lotId}</strong>
      </div>
      <div>
        <span class="meta-label">AgriStack ID</span>
        <strong>${lot.farmerId}</strong>
      </div>
    </div>
    <p style="margin:6px 0;"><strong>Producer:</strong> ${lot.farmerName} (${lot.fpo})</p>
    <p style="margin:6px 0;"><strong>Lot Details:</strong> ${lot.crop} · ${lot.qtyKg} kg · Target: ${lot.market} · Harvest: ${lot.harvestDate}</p>
    <p style="margin:6px 0;"><strong>Last Spray Audit:</strong> ${CHEMICALS[latestSpray.chemKey].name} on ${latestSpray.sprayDate} (${latestSpray.dose})</p>
    <p style="margin:6px 0;"><strong>MRL Threshold:</strong> ${r.mrlText}</p>
    <div class="risk-advice risk-${r.level}" style="margin-top:10px;">${r.advice}</div>
  `;
}

function renderFpoDashboard() {
  const safeCount = state.sprays.filter((s) => evaluateRisk(s.chemKey, s.sprayDate, s.market).level === 'green').length;
  const totalLots = state.lots.length;
  const totalKg = state.lots.reduce((sum, l) => sum + Number(l.qtyKg || 0), 0);

  document.getElementById('fpo-kpis').innerHTML = `
    <div class="kpi-card">
      <small>Spray Audit Logs</small>
      <div class="kpi-val">${state.sprays.length}</div>
      <div class="kpi-sub">${safeCount} export-safe records</div>
    </div>
    <div class="kpi-card">
      <small>QR Traceable Lots</small>
      <div class="kpi-val">${totalLots}</div>
      <div class="kpi-sub">${totalKg} kg logged volume</div>
    </div>
    <div class="kpi-card">
      <small>Odisha APEDA FPOs</small>
      <div class="kpi-val">61+</div>
      <div class="kpi-sub">350+ MT export pipeline</div>
    </div>
    <div class="kpi-card">
      <small>Est. Price Premium</small>
      <div class="kpi-val">+20–40%</div>
      <div class="kpi-sub">EU / UK / Gulf verified GAP</div>
    </div>
  `;

  document.getElementById('fpo-table-body').innerHTML = state.lots.map((l) => {
    const sp = state.sprays.find((s) => s.farmerId === l.farmerId && s.crop === l.crop) || state.sprays[0];
    const r = evaluateRisk(sp.chemKey, sp.sprayDate, l.market, l.harvestDate);
    return `
      <tr>
        <td><strong>${l.lotId}</strong></td>
        <td>${l.farmerName}</td>
        <td>${l.crop} (${l.qtyKg} kg)</td>
        <td>${CHEMICALS[sp.chemKey].name}</td>
        <td>${l.market}</td>
        <td><span class="risk-pill risk-${r.level}">${r.level === 'green' ? 'SAFE' : r.level === 'amber' ? 'WAIT' : 'HOLD'}</span></td>
      </tr>
    `;
  }).join('');

  const clusters = [
    { name: 'Puri & Khordha (Mango / Okra)', pct: 86 },
    { name: 'Koraput (Chilli / French Beans)', pct: 74 },
    { name: 'Balasore & Bhadrak (Brinjal / Bitter Gourd)', pct: 68 },
    { name: 'Sambalpur (Garlic / Vegetables)', pct: 61 }
  ];
  document.getElementById('cluster-bars').innerHTML = clusters.map((c) => `
    <div class="bar-row">
      <small><span>${c.name}</span><span>${c.pct}% GAP Logged</span></small>
      <div class="bar-track"><div class="bar-fill" style="width:${c.pct}%"></div></div>
    </div>
  `).join('');
}

function renderLabSection() {
  document.getElementById('lab-lot-select').innerHTML = state.lots
    .map((l) => `<option value="${l.lotId}">${l.lotId} — ${l.crop} (${l.qtyKg} kg)</option>`)
    .join('');

  document.getElementById('lab-requests-list').innerHTML = state.labRequests.map((r) => `
    <div class="diary-item">
      <div>
        <strong>${r.reqId} · ${r.lotId}</strong>
        <small>${r.lab}</small>
      </div>
      <span class="risk-pill risk-green">${r.status}</span>
    </div>
  `).join('');
}

function addWaMessage(sender, text) {
  const chat = document.getElementById('wa-chat');
  const div = document.createElement('div');
  div.className = `wa-msg ${sender === 'bot' ? 'wa-bot' : 'wa-user'}`;
  div.innerHTML = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function initWhatsApp() {
  const chat = document.getElementById('wa-chat');
  chat.innerHTML = '';
  addWaMessage('bot', 'ନମସ୍କାର! 🌿 <b>Odisha SafeHorti Bot</b>କୁ ସ୍ୱାଗତ।<br>ଆପଣଙ୍କ କୀଟନାଶକ ବୋତଲର ଫଟୋ ପଠାନ୍ତୁ କିମ୍ବା ତଳେ ଥିବା ବଟନ୍ ଦବାନ୍ତୁ।');
}

function applyLanguage() {
  const dict = I18N[lang];
  document.getElementById('lang-btn-text').textContent = dict.langBtn;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  renderLiveRisk();
}

// Event bindings
document.addEventListener('DOMContentLoaded', () => {
  populateChemicals();
  document.getElementById('spray-date').value = daysAgoIso(10);
  document.getElementById('lot-harvest-date').value = daysAgoIso(0);

  updateFarmerUI();
  renderLiveRisk();
  renderDiary();
  renderLatestQr(state.lots[0]);
  renderExporterScan(state.lots[0].lotId);
  renderFpoDashboard();
  renderLabSection();
  initWhatsApp();

  // Tabs
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`panel-${btn.dataset.tab}`).classList.add('active');
    });
  });

  // Language toggle
  document.getElementById('lang-toggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'or' : 'en';
    applyLanguage();
  });

  // Farmer switch
  document.getElementById('farmer-select').addEventListener('change', (e) => {
    activeFarmerIdx = Number(e.target.value);
    updateFarmerUI();
  });

  // OCR Photo Upload & Sample OCR Buttons
  document.getElementById('bottle-photo').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    document.getElementById('chemical-select').value = 'imidacloprid';
    document.getElementById('ocr-status').textContent =
      `OCR Detected from "${file.name}": Imidacloprid 17.8% SL (Confidence: 94%)`;
    renderLiveRisk();
  });

  document.querySelectorAll('[data-ocr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.ocr;
      document.getElementById('chemical-select').value = key;
      document.getElementById('ocr-status').textContent =
        `OCR Detected: ${CHEMICALS[key].name} · PHI ${CHEMICALS[key].phiDays} days`;
      renderLiveRisk();
    });
  });

  // Voice simulation (with Web Speech API when supported)
  document.getElementById('voice-btn').addEventListener('click', () => {
    const status = document.getElementById('voice-status');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      const rec = new SpeechRec();
      rec.lang = lang === 'or' ? 'or-IN' : 'en-IN';
      status.textContent = 'Listening... Speak crop & chemical (or wait 2s for demo fill)';
      let done = false;
      rec.onresult = (ev) => {
        done = true;
        const txt = ev.results[0][0].transcript;
        status.textContent = `Heard: "${txt}" → Auto-filled Mango · Imidacloprid`;
        document.getElementById('crop-select').value = 'Mango';
        document.getElementById('chemical-select').value = 'imidacloprid';
        renderLiveRisk();
      };
      rec.onerror = () => {
        if (!done) {
          status.textContent = 'Simulated Odia Voice: "ଆମ୍ବ ଗଛରେ ଇମିଡାକ୍ଲୋପ୍ରିଡ୍ ୨୫୦ ମିଲି" → Auto-filled!';
          document.getElementById('crop-select').value = 'Mango';
          document.getElementById('chemical-select').value = 'imidacloprid';
          document.getElementById('dose-input').value = '250 ml / acre';
          renderLiveRisk();
        }
      };
      try { rec.start(); } catch (err) { rec.onerror(); }
    } else {
      status.textContent = 'Simulated Odia Voice: "ଆମ୍ବ ଗଛରେ ଇମିଡାକ୍ଲୋପ୍ରିଡ୍ ୨୫୦ ମିଲି" → Auto-filled!';
      document.getElementById('crop-select').value = 'Mango';
      document.getElementById('chemical-select').value = 'imidacloprid';
      document.getElementById('dose-input').value = '250 ml / acre';
      renderLiveRisk();
    }
  });

  ['chemical-select', 'spray-date', 'market-select'].forEach((id) => {
    document.getElementById(id).addEventListener('change', renderLiveRisk);
  });

  // Save spray
  document.getElementById('spray-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = FARMERS[activeFarmerIdx];
    const entry = {
      id: `SP-${Math.floor(100 + Math.random() * 900)}`,
      farmerId: f.id,
      farmerName: f.name,
      crop: document.getElementById('crop-select').value,
      chemKey: document.getElementById('chemical-select').value,
      dose: document.getElementById('dose-input').value,
      sprayDate: document.getElementById('spray-date').value,
      market: document.getElementById('market-select').value
    };
    state.sprays.unshift(entry);
    saveState();
    renderLiveRisk();
    renderDiary();
    renderFpoDashboard();
  });

  document.getElementById('reset-demo-btn').addEventListener('click', () => {
    state = DEFAULT_STATE();
    saveState();
    renderLiveRisk();
    renderDiary();
    renderLatestQr(state.lots[0]);
    renderExporterScan(state.lots[0].lotId);
    renderFpoDashboard();
    renderLabSection();
  });

  // Generate QR lot
  document.getElementById('qr-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = FARMERS[activeFarmerIdx];
    const crop = document.getElementById('lot-crop').value;
    const code = crop.slice(0, 3).toUpperCase();
    const lot = {
      lotId: `OD-${f.district.slice(0, 3).toUpperCase()}-${code}-2026-${Math.floor(100 + Math.random() * 899)}`,
      farmerId: f.id,
      farmerName: f.name,
      fpo: f.fpo,
      crop,
      qtyKg: Number(document.getElementById('lot-qty').value),
      harvestDate: document.getElementById('lot-harvest-date').value,
      market: document.getElementById('lot-market').value
    };
    state.lots.unshift(lot);
    saveState();
    renderLatestQr(lot);
    renderExporterScan(lot.lotId);
    renderFpoDashboard();
    renderLabSection();
  });

  document.getElementById('simulate-scan-btn').addEventListener('click', () => {
    renderExporterScan(document.getElementById('qr-lot-id').textContent);
  });

  document.getElementById('lookup-lot-btn').addEventListener('click', () => {
    renderExporterScan(document.getElementById('scan-lot-input').value);
  });

  // WhatsApp quick buttons
  document.querySelectorAll('[data-wa]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.wa;
      if (act === 'spray') {
        addWaMessage('user', '📷 [Bottle Photo Sent: Imidacloprid 17.8%] — ଆମ୍ବ ଫସଲ');
        addWaMessage('bot', '✅ ଲଗ୍ ହୋଇଗଲା! <b>Imidacloprid 17.8%</b> ଚିହ୍ନଟ ହେଲା।<br>🟡 ଅପେକ୍ଷା ଅବଧି: <b>14 ଦିନ</b>। EU ରପ୍ତାନୀ ପାଇଁ ନିରାପଦ ତାରିଖ: <b>' + addDaysIso(daysAgoIso(0), 14) + '</b>');
      } else if (act === 'check') {
        addWaMessage('user', 'ମୋ ଆମ୍ବ ଲଟ୍ ଅମଳ ପାଇଁ ନିରାପଦ କି?');
        addWaMessage('bot', '🟢 <b>ହଁ, ନିରାପଦ!</b> Lot <b>OD-PURI-MNG-2026-042</b> ର ୧୮ ଦିନ ପୂର୍ଣ୍ଣ ହୋଇଛି। QR କୋଡ୍ ରପ୍ତାନୀ ପାଇଁ ପ୍ରସ୍ତୁତ।');
      } else {
        addWaMessage('user', 'ଲ୍ୟାବ୍ ପରୀକ୍ଷା ବୁକ୍ କରନ୍ତୁ');
        addWaMessage('bot', '🧪 ନିକଟତମ <b>OUAT Lab (Bhubaneswar, 18 km)</b> ରେ ଆପଣଙ୍କ ନମୁନା ପିକ୍‌ଅପ୍ ବୁକ୍ ହୋଇଛି (ID: LAB-8842)।');
      }
    });
  });

  // Lab request form
  document.getElementById('lab-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.labRequests.unshift({
      reqId: `LAB-${Math.floor(1000 + Math.random() * 8999)}`,
      lotId: document.getElementById('lab-lot-select').value,
      lab: document.getElementById('lab-center-select').value,
      status: 'Requested · SMS Confirmation Sent'
    });
    saveState();
    renderLabSection();
  });

  // OTP Modal
  const modal = document.getElementById('otp-modal');
  const openOtp = () => { modal.hidden = false; };
  document.getElementById('otp-modal-btn').addEventListener('click', openOtp);
  document.getElementById('farmer-badge-btn').addEventListener('click', openOtp);
  document.getElementById('close-otp-btn').addEventListener('click', () => { modal.hidden = true; });
  document.getElementById('verify-otp-btn').addEventListener('click', () => {
    modal.hidden = true;
    alert(`OTP Verified! Synced with AgriStack Farmer ID: ${FARMERS[activeFarmerIdx].id}`);
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});
