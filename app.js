// Automated Distillation Analyzer (Multi-Method) Interactive Simulator

const METHODS = {
  "ASTM D86": {
    label: "ASTM D86",
    samples: ["gasoline", "jet", "kerosene", "diesel"]
  },
  "ISO 3405": {
    label: "ISO 3405 / IP 123",
    samples: ["gasoline", "jet", "kerosene", "diesel"]
  },
  "ASTM D850": {
    label: "ASTM D850",
    samples: ["toluene", "xylene", "benzene"]
  },
  "ASTM D1078": {
    label: "ASTM D1078 / IP 195",
    samples: ["methanol", "acetone", "ethyl_acetate"]
  },
  "DEF STAN 91-091": {
    label: "DEF STAN 91-091",
    samples: ["jet"]
  }
};

const SAMPLES = {
  gasoline: {
    name: "휘발유 (Gasoline)",
    group: "Group 1",
    condenserTemp: 0.5,
    chamberTemp: 15.0,
    apiGravity: 60.5,
    liquidTop: "rgba(250, 204, 21, 0.86)",
    liquidBottom: "rgba(234, 179, 8, 0.96)",
    dropColor: "#FACC15",
    curve: [
      { pct: 0, temp: 36.2 },
      { pct: 5, temp: 46.8 },
      { pct: 10, temp: 54.5 },
      { pct: 20, temp: 67.2 },
      { pct: 30, temp: 81.4 },
      { pct: 40, temp: 96.0 },
      { pct: 50, temp: 110.5 },
      { pct: 60, temp: 124.8 },
      { pct: 70, temp: 139.2 },
      { pct: 80, temp: 154.6 },
      { pct: 90, temp: 173.4 },
      { pct: 95, temp: 189.0 },
      { pct: 98, temp: 204.5 }
    ],
    residueMl: 1.1,
    lossMl: 0.9
  },
  jet: {
    name: "항공유 (Jet A-1)",
    group: "Group 3",
    condenserTemp: 20.0,
    chamberTemp: 20.0,
    apiGravity: 44.8,
    liquidTop: "rgba(255, 255, 255, 0.16)",
    liquidBottom: "rgba(240, 248, 255, 0.28)",
    dropColor: "rgba(255, 255, 255, 0.85)",
    curve: [
      { pct: 0, temp: 154.0 },
      { pct: 5, temp: 165.2 },
      { pct: 10, temp: 171.8 },
      { pct: 20, temp: 180.5 },
      { pct: 30, temp: 188.4 },
      { pct: 40, temp: 196.2 },
      { pct: 50, temp: 204.6 },
      { pct: 60, temp: 213.8 },
      { pct: 70, temp: 223.5 },
      { pct: 80, temp: 234.7 },
      { pct: 90, temp: 248.2 },
      { pct: 95, temp: 258.6 },
      { pct: 98.5, temp: 268.4 }
    ],
    residueMl: 1.0,
    lossMl: 0.5
  },
  kerosene: {
    name: "등유 (Kerosene)",
    group: "Group 3",
    condenserTemp: 20.0,
    chamberTemp: 20.0,
    apiGravity: 43.2,
    liquidTop: "rgba(255, 255, 255, 0.18)",
    liquidBottom: "rgba(236, 244, 255, 0.30)",
    dropColor: "rgba(255, 255, 255, 0.85)",
    curve: [
      { pct: 0, temp: 158.5 },
      { pct: 5, temp: 170.0 },
      { pct: 10, temp: 177.2 },
      { pct: 20, temp: 187.4 },
      { pct: 30, temp: 196.5 },
      { pct: 40, temp: 205.8 },
      { pct: 50, temp: 215.2 },
      { pct: 60, temp: 225.4 },
      { pct: 70, temp: 236.0 },
      { pct: 80, temp: 247.5 },
      { pct: 90, temp: 261.8 },
      { pct: 95, temp: 272.4 },
      { pct: 98.5, temp: 281.0 }
    ],
    residueMl: 1.1,
    lossMl: 0.4
  },
  diesel: {
    name: "경유 (Diesel)",
    group: "Group 4",
    condenserTemp: 60.0,
    chamberTemp: 20.0,
    apiGravity: 36.8,
    liquidTop: "rgba(255, 255, 255, 0.22)",
    liquidBottom: "rgba(255, 255, 255, 0.36)",
    dropColor: "rgba(255, 255, 255, 0.9)",
    curve: [
      { pct: 0, temp: 176.4 },
      { pct: 5, temp: 198.2 },
      { pct: 10, temp: 212.5 },
      { pct: 20, temp: 232.0 },
      { pct: 30, temp: 249.5 },
      { pct: 40, temp: 265.2 },
      { pct: 50, temp: 280.4 },
      { pct: 60, temp: 295.8 },
      { pct: 70, temp: 311.5 },
      { pct: 80, temp: 328.6 },
      { pct: 90, temp: 348.2 },
      { pct: 95, temp: 361.4 },
      { pct: 98.5, temp: 371.8 }
    ],
    residueMl: 1.2,
    lossMl: 0.3
  },
  toluene: {
    name: "톨루엔 (Toluene, 공업용)",
    group: "Aromatic",
    condenserTemp: 25.0,
    chamberTemp: 20.0,
    isNarrowRange: true,
    curve: [
      { pct: 0, temp: 110.1 },
      { pct: 10, temp: 110.4 },
      { pct: 50, temp: 110.6 },
      { pct: 90, temp: 110.8 },
      { pct: 95, temp: 110.9 },
      { pct: 99.0, temp: 111.1 }
    ],
    residueMl: 0.5,
    lossMl: 0.5
  },
  xylene: {
    name: "자일렌 (Mixed Xylene)",
    group: "Aromatic",
    condenserTemp: 25.0,
    chamberTemp: 20.0,
    isNarrowRange: true,
    curve: [
      { pct: 0, temp: 138.2 },
      { pct: 10, temp: 138.8 },
      { pct: 50, temp: 139.4 },
      { pct: 90, temp: 140.2 },
      { pct: 95, temp: 140.6 },
      { pct: 98.8, temp: 141.1 }
    ],
    residueMl: 0.7,
    lossMl: 0.5
  },
  benzene: {
    name: "벤젠 (Benzene)",
    group: "Aromatic",
    condenserTemp: 20.0,
    chamberTemp: 20.0,
    isNarrowRange: true,
    curve: [
      { pct: 0, temp: 79.8 },
      { pct: 10, temp: 80.0 },
      { pct: 50, temp: 80.1 },
      { pct: 90, temp: 80.2 },
      { pct: 95, temp: 80.3 },
      { pct: 99.1, temp: 80.5 }
    ],
    residueMl: 0.4,
    lossMl: 0.5
  },
  methanol: {
    name: "메탄올 (Methanol)",
    group: "Solvent",
    condenserTemp: 15.0,
    chamberTemp: 20.0,
    isNarrowRange: true,
    curve: [
      { pct: 0, temp: 64.3 },
      { pct: 10, temp: 64.5 },
      { pct: 50, temp: 64.7 },
      { pct: 90, temp: 64.8 },
      { pct: 95, temp: 64.9 },
      { pct: 99.0, temp: 65.1 }
    ],
    residueMl: 0.4,
    lossMl: 0.6
  },
  acetone: {
    name: "아세톤 (Acetone)",
    group: "Solvent",
    condenserTemp: 5.0,
    chamberTemp: 15.0,
    isNarrowRange: true,
    curve: [
      { pct: 0, temp: 55.8 },
      { pct: 10, temp: 56.0 },
      { pct: 50, temp: 56.2 },
      { pct: 90, temp: 56.4 },
      { pct: 95, temp: 56.5 },
      { pct: 98.8, temp: 56.7 }
    ],
    residueMl: 0.4,
    lossMl: 0.8
  },
  ethyl_acetate: {
    name: "에틸아세테이트 (Ethyl Acetate)",
    group: "Solvent",
    condenserTemp: 15.0,
    chamberTemp: 20.0,
    isNarrowRange: true,
    curve: [
      { pct: 0, temp: 76.6 },
      { pct: 10, temp: 76.9 },
      { pct: 50, temp: 77.1 },
      { pct: 90, temp: 77.4 },
      { pct: 95, temp: 77.6 },
      { pct: 98.8, temp: 77.9 }
    ],
    residueMl: 0.6,
    lossMl: 0.6
  }
};

const state = {
  mode: "practice", // 'practice' | 'exam'
  speed: 10,
  methodKey: "ASTM D86",
  soundEnabled: true,
  anomalyMode: false,
  activeAnomaly: "none", // 'none' | 'contamination' | 'water' | 'loss'
  anomalyLogged: false,
  qcAnswered: false,
  lastDropSoundAt: 0,
  condenserCleaned: false,
  boilingStonesAdded: false,
  bumpingWarned: false,
  flaskDoorOpen: false,
  receiverDoorOpen: false,
  sampleFilled: false,
  flaskAligning: false,
  flaskBroken: false,
  alignValue: 18,
  flaskMounted: false,
  pt100Mounted: false,
  receiverMounted: false,
  sampleKey: "gasoline",
  running: false,
  finished: false,
  residueMeasured: false,
  fireTriggered: false,
  elapsedSec: 0,
  phase: "IDLE", // IDLE | PREHEAT | DISTILLING | COOLING | DONE
  vaporTemp: 24.5,
  heaterTemp: 25.0,
  recoveryMl: 0,
  distillRate: 0,
  recordedPoints: [], // { pct, temp }
  keyTemps: { IBP: null, T10: null, T50: null, T90: null, FBP: null },
  score: 100,
  timerId: null
};

// DOM Elements
const el = {
  btnModePractice: document.getElementById("btnModePractice"),
  btnModeExam: document.getElementById("btnModeExam"),
  btnAnomalyToggle: document.getElementById("btnAnomalyToggle"),
  btnSoundToggle: document.getElementById("btnSoundToggle"),
  themeSelect: document.getElementById("themeSelect"),
  btnOpenGuide: document.getElementById("btnOpenGuide"),
  btnCloseGuide: document.getElementById("btnCloseGuide"),
  guideModal: document.getElementById("guideModal"),
  btnResetAll: document.getElementById("btnResetAll"),
  btnFlaskDoor: document.getElementById("btnFlaskDoor"),
  btnReceiverDoor: document.getElementById("btnReceiverDoor"),
  flaskChamber: document.getElementById("flaskChamber"),
  receiverChamber: document.getElementById("receiverChamber"),
  flaskDoorGlass: document.getElementById("flaskDoorGlass"),
  receiverDoorGlass: document.getElementById("receiverDoorGlass"),
  condenserStatusBadge: document.getElementById("condenserStatusBadge"),
  condenserTube: document.getElementById("condenserTube"),
  pt100Assembly: document.getElementById("pt100Assembly"),
  flaskAssembly: document.getElementById("flaskAssembly"),
  condenserPort: document.getElementById("condenserPort"),
  alignPanel: document.getElementById("alignPanel"),
  alignSlider: document.getElementById("alignSlider"),
  btnConfirmMount: document.getElementById("btnConfirmMount"),
  btnCancelMount: document.getElementById("btnCancelMount"),
  flaskLiquid: document.getElementById("flaskLiquid"),
  boilingStones: document.getElementById("boilingStones"),
  flaskBubbles: document.getElementById("flaskBubbles"),
  heaterGlow: document.getElementById("heaterGlow"),
  heaterTempReadout: document.getElementById("heaterTempReadout"),
  fireOverlay: document.getElementById("fireOverlay"),
  dripDrop: document.getElementById("dripDrop"),
  receiverAssembly: document.getElementById("receiverAssembly"),
  receiverLiquid: document.getElementById("receiverLiquid"),
  levelFollower: document.getElementById("levelFollower"),
  receiverChamberTemp: document.getElementById("receiverChamberTemp"),
  btnCleanCondenser: document.getElementById("btnCleanCondenser"),
  btnAddStones: document.getElementById("btnAddStones"),
  btnFillFlask: document.getElementById("btnFillFlask"),
  btnMountFlask: document.getElementById("btnMountFlask"),
  btnMountPT100: document.getElementById("btnMountPT100"),
  btnMountReceiver: document.getElementById("btnMountReceiver"),
  btnMeasureResidue: document.getElementById("btnMeasureResidue"),
  methodBadge: document.getElementById("methodBadge"),
  methodSelect: document.getElementById("methodSelect"),
  sampleSelect: document.getElementById("sampleSelect"),
  reportTitle: document.getElementById("reportTitle"),
  hmiStateText: document.getElementById("hmiStateText"),
  hmiClock: document.getElementById("hmiClock"),
  hmiVaporTemp: document.getElementById("hmiVaporTemp"),
  hmiRecoveryVol: document.getElementById("hmiRecoveryVol"),
  hmiRate: document.getElementById("hmiRate"),
  hmiCondTemp: document.getElementById("hmiCondTemp"),
  valIBP: document.getElementById("valIBP"),
  valT10: document.getElementById("valT10"),
  valT50: document.getElementById("valT50"),
  valT90: document.getElementById("valT90"),
  valFBP: document.getElementById("valFBP"),
  btnStartTest: document.getElementById("btnStartTest"),
  btnStopTest: document.getElementById("btnStopTest"),
  btnFireTest: document.getElementById("btnFireTest"),
  ledCool: document.getElementById("ledCool"),
  ledHeat: document.getElementById("ledHeat"),
  ledFire: document.getElementById("ledFire"),
  sopList: document.getElementById("sopList"),
  sopProgress: document.getElementById("sopProgress"),
  scoreBadge: document.getElementById("scoreBadge"),
  logBox: document.getElementById("logBox"),
  resultCard: document.getElementById("resultCard"),
  resultBody: document.getElementById("resultBody"),
  resultInterpretation: document.getElementById("resultInterpretation"),
  qcQuizBox: document.getElementById("qcQuizBox"),
  gradeBadge: document.getElementById("gradeBadge"),
  chartCanvas: document.getElementById("distillationChart")
};

const ctx = el.chartCanvas.getContext("2d");

// Web Audio API Synthesizer (No external audio files needed)
const sfx = (() => {
  let audioCtx = null;
  function getCtx() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function tone(freq, dur, type = "sine", vol = 0.08, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t);
    osc.stop(t + dur);
  }
  return {
    click: () => tone(520, 0.05, "triangle", 0.06),
    door: () => { tone(240, 0.07, "sine", 0.08); tone(160, 0.08, "triangle", 0.06, 0.05); },
    clean: () => { tone(680, 0.09, "sine", 0.05); tone(880, 0.12, "sine", 0.05, 0.08); },
    drop: () => tone(1180, 0.045, "sine", 0.035),
    done: () => { tone(660, 0.12, "sine", 0.08); tone(880, 0.22, "sine", 0.09, 0.13); },
    alarm: () => { tone(880, 0.12, "square", 0.06); tone(660, 0.14, "square", 0.06, 0.14); },
    glassBreak: () => {
      const c = getCtx();
      if (!c) return;
      const bufSize = c.sampleRate * 0.25;
      const buf = c.createBuffer(1, bufSize, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.06));
      const src = c.createBufferSource();
      src.buffer = buf;
      const g = c.createGain();
      g.gain.setValueAtTime(0.16, c.currentTime);
      src.connect(g);
      g.connect(c.destination);
      src.start();
      tone(2200, 0.12, "triangle", 0.07);
      tone(3100, 0.1, "sine", 0.05, 0.04);
    }
  };
})();

function addLog(msg, type = "info") {
  const div = document.createElement("div");
  div.className = `log-entry ${type}`;
  const timeStr = formatClock(state.elapsedSec);
  div.textContent = `[${timeStr}] ${msg}`;
  el.logBox.appendChild(div);
  el.logBox.scrollTop = el.logBox.scrollHeight;
}

function penalize(points, reason) {
  state.score = Math.max(0, state.score - points);
  addLog(`⚠ 감점 (-${points}점): ${reason}`, "warn");
  updateUI();
}

function formatClock(totalSec) {
  const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const s = String(Math.floor(totalSec % 60)).padStart(2, "0");
  return `${m}:${s}`;
}

function interpolateTemp(curve, pct) {
  if (pct <= curve[0].pct) return curve[0].temp;
  const last = curve[curve.length - 1];
  if (pct >= last.pct) return last.temp;
  for (let i = 0; i < curve.length - 1; i++) {
    const a = curve[i];
    const b = curve[i + 1];
    if (pct >= a.pct && pct <= b.pct) {
      const t = (pct - a.pct) / (b.pct - a.pct);
      return a.temp + t * (b.temp - a.temp);
    }
  }
  return last.temp;
}

function toggleFlaskDoor() {
  if (state.running) {
    penalize(10, "시험 가동 중 증류실 도어를 열려고 시도했습니다.");
    return;
  }
  state.flaskDoorOpen = !state.flaskDoorOpen;
  sfx.door();
  addLog(`증류 플라스크실 도어 ${state.flaskDoorOpen ? "열림" : "닫힘"}.`);
  updateUI();
}

function toggleReceiverDoor() {
  if (state.running) {
    penalize(10, "시험 가동 중 리시버실 도어를 열려고 시도했습니다.");
    return;
  }
  state.receiverDoorOpen = !state.receiverDoorOpen;
  sfx.door();
  addLog(`리시버실 도어 ${state.receiverDoorOpen ? "열림" : "닫힘"}.`);
  updateUI();
}

function cleanCondenser() {
  if (state.running) return;
  el.condenserTube.classList.remove("cleaning");
  void el.condenserTube.offsetWidth; // reflow for animation restart
  el.condenserTube.classList.add("cleaning");
  state.condenserCleaned = true;
  sfx.clean();
  addLog("응축관 내부 Swab 청소 완료. (오염 감지 센서 정상)", "ok");
  updateUI();
  setTimeout(() => {
    el.condenserTube.classList.remove("cleaning");
  }, 1000);
}

function addBoilingStones() {
  if (state.running) return;
  if (state.flaskMounted) {
    penalize(5, "플라스크를 분리한 상태에서 끓임쪽을 투입해야 합니다.");
    return;
  }
  if (state.sampleFilled && !state.boilingStonesAdded) {
    penalize(5, "시료를 넣기 전에 끓임쪽을 먼저 투입하는 것이 표준 절차입니다.");
  }
  state.boilingStonesAdded = true;
  sfx.click();
  addLog("125 mL 증류 플라스크에 끓임쪽(Boiling Stones)을 투입했습니다.", "ok");
  updateUI();
}

function fillFlask() {
  if (state.running) return;
  if (state.flaskMounted) {
    penalize(5, "플라스크를 장비에서 분리한 상태에서 100 mL 시료를 계량 주입해야 합니다.");
    return;
  }
  if (!state.boilingStonesAdded) {
    penalize(5, "시료 주입 전 끓임쪽(Boiling Stones)을 먼저 넣어주세요. (절차 순서 위반)");
  }
  state.sampleFilled = true;
  sfx.click();
  addLog(`${SAMPLES[state.sampleKey].name} 100.0 mL를 125 mL 증류 플라스크에 주입했습니다.`, "ok");
  updateUI();
}

function mountFlask() {
  if (state.running) return;
  if (state.flaskBroken) {
    state.flaskBroken = false;
    state.sampleFilled = false;
    state.boilingStonesAdded = false;
    state.flaskMounted = false;
    state.pt100Mounted = false;
    addLog("파손된 플라스크를 폐기하고 새 125 mL 플라스크로 교체했습니다. 끓임쪽과 시료를 다시 준비하세요.", "warn");
    updateUI();
    return;
  }
  if (!state.flaskDoorOpen) {
    penalize(5, "증류실 도어가 닫혀 있습니다. 도어를 먼저 열어주세요.");
    return;
  }
  if (!state.sampleFilled) {
    penalize(5, "시료를 주입하지 않은 빈 플라스크를 장착하려 했습니다.");
    return;
  }
  if (state.flaskMounted) {
    state.flaskMounted = false;
    state.pt100Mounted = false;
    addLog("증류 플라스크를 분리했습니다.");
    updateUI();
    return;
  }
  // 세로 높이 조절 바 정렬 단계 시작
  state.flaskAligning = true;
  state.alignValue = Math.random() < 0.5 ? 18 : 82;
  el.alignSlider.value = state.alignValue;
  addLog("좌측 세로 조절바로 플라스크 높이를 포트에 맞춘 뒤 '끼우기' 버튼을 눌러주세요.");
  updateUI();
}

function confirmMountFlask() {
  if (!state.flaskAligning) return;
  const isAligned = state.alignValue >= 36 && state.alignValue <= 64;
  state.flaskAligning = false;
  if (isAligned) {
    state.flaskMounted = true;
    sfx.click();
    addLog("사이드 암을 응축관 포트에 파손 없이 정확히 장착했습니다.", "ok");
  } else {
    state.flaskBroken = true;
    state.flaskMounted = false;
    state.pt100Mounted = false;
    sfx.glassBreak();
    penalize(20, "💥 사이드 암 높이가 맞지 않은 상태로 무리하게 끼우다 유리 사이드 암이 부러졌습니다!");
  }
  updateUI();
}

function cancelMountFlask() {
  if (!state.flaskAligning) return;
  state.flaskAligning = false;
  addLog("플라스크 장착을 취소했습니다.");
  updateUI();
}

function mountPT100() {
  if (state.running) return;
  if (!state.flaskDoorOpen) {
    penalize(5, "증류실 도어를 연 상태에서 PT100 센서를 장착하세요.");
    return;
  }
  if (!state.flaskMounted) {
    penalize(5, "증류 플라스크를 먼저 장착해야 PT100 센서를 삽입할 수 있습니다.");
    return;
  }
  state.pt100Mounted = !state.pt100Mounted;
  sfx.click();
  addLog(state.pt100Mounted ? "PT100 온도센서를 플라스크 목부 표준 위치에 정렬 장착했습니다." : "PT100 센서를 분리했습니다.", "ok");
  updateUI();
}

function mountReceiver() {
  if (state.running) return;
  if (!state.receiverDoorOpen) {
    penalize(5, "리시버실 도어를 먼저 열어주세요.");
    return;
  }
  state.receiverMounted = !state.receiverMounted;
  sfx.click();
  addLog(state.receiverMounted ? "100 mL 메스실린더(리시버)를 드립 팁 하단에 장착했습니다." : "메스실린더를 분리했습니다.", "ok");
  updateUI();
}

function startTest() {
  if (state.running) return;

  const errors = [];
  if (!state.condenserCleaned) errors.push("응축관 청소(Swab) 미실시");
  if (!state.sampleFilled) errors.push("시료 100 mL 미주입");
  if (!state.flaskMounted) errors.push("증류 플라스크 미장착");
  if (!state.pt100Mounted) errors.push("PT100 온도센서 미장착");
  if (!state.receiverMounted) errors.push("메스실린더(리시버) 미장착");
  if (state.flaskDoorOpen || state.receiverDoorOpen) errors.push("안전 도어 미폐쇄");

  if (errors.length > 0) {
    penalize(15, `사전 점검 실패: ${errors.join(", ")}`);
    return;
  }

  state.running = true;
  state.finished = false;
  state.residueMeasured = false;
  state.fireTriggered = false;
  state.bumpingWarned = false;
  state.anomalyLogged = false;
  state.qcAnswered = false;
  state.lastDropSoundAt = 0;
  state.elapsedSec = 0;
  state.phase = "PREHEAT";
  state.recoveryMl = 0;
  state.distillRate = 0;
  state.recordedPoints = [];
  state.keyTemps = { IBP: null, T10: null, T50: null, T90: null, FBP: null };
  el.resultCard.classList.add("hidden");
  el.qcQuizBox.classList.add("hidden");

  if (state.anomalyMode) {
    const pool = ["none", "contamination", "water", "loss"];
    state.activeAnomaly = pool[Math.floor(Math.random() * pool.length)];
  } else {
    state.activeAnomaly = "none";
  }

  sfx.click();
  const sample = SAMPLES[state.sampleKey];
  addLog(`[${state.methodKey}] 시험 시작: ${sample.name} (${sample.group}) — Thermosiphon 냉각 및 Optimizer 가열 시작`, "ok");

  if (state.timerId) clearInterval(state.timerId);
  state.timerId = setInterval(simulationTick, 200);
  updateUI();
}

function stopTest(reason = "사용자에 의해 시험이 중단되었습니다.") {
  if (!state.running) return;
  state.running = false;
  state.phase = "IDLE";
  state.distillRate = 0;
  if (state.timerId) clearInterval(state.timerId);
  addLog(reason, "err");
  updateUI();
}

function triggerFireSimulation() {
  if (!state.running) {
    addLog("시험 가동 중에만 화재 감지/자동 소화 시뮬레이션을 테스트할 수 있습니다.", "warn");
    return;
  }
  state.fireTriggered = true;
  el.fireOverlay.classList.remove("hidden");
  sfx.alarm();
  addLog("🔥 [비상] 증류실 화재 감지! 자동 불활성 가스 소화 시스템 작동 및 히터 즉시 차단!", "err");
  stopTest("자동 소화 시스템 작동으로 안전 정지 완료.");
}

function simulationTick() {
  const dt = 0.2 * state.speed;
  state.elapsedSec += dt;
  const sample = SAMPLES[state.sampleKey];
  const baseIbp = sample.curve[0].temp;
  const ibpTarget = state.activeAnomaly === "contamination" ? Math.max(24.8, Math.min(48.5, baseIbp - 45)) : baseIbp;
  const baseMaxRec = sample.curve[sample.curve.length - 1].pct;
  const maxRecovery = state.activeAnomaly === "loss" ? 93.5 : baseMaxRec;

  if (state.phase === "PREHEAT") {
    const heatSpeed = Math.max(0.5, (ibpTarget - 24.5) / 65);
    state.vaporTemp = Math.min(ibpTarget, state.vaporTemp + heatSpeed * dt);
    state.heaterTemp = Math.min(420, state.vaporTemp + 45);

    if (state.vaporTemp >= ibpTarget - 0.05) {
      state.vaporTemp = ibpTarget;
      state.phase = "DISTILLING";
      state.keyTemps.IBP = Number(ibpTarget.toFixed(1));
      state.recordedPoints.push({ pct: 0, temp: state.keyTemps.IBP });
      sfx.drop();
      if (state.activeAnomaly === "contamination") {
        sfx.alarm();
        addLog(`⚠ [이상 감지] IBP가 ${state.keyTemps.IBP.toFixed(1)}℃로 비정상적으로 낮습니다! (경질유 혼유 의심)`, "warn");
      } else {
        addLog(`IBP (초기 끓는점) 감지: ${state.keyTemps.IBP.toFixed(1)}℃ (첫 방울 낙하)`, "ok");
      }
    }
  } else if (state.phase === "DISTILLING") {
    if (!state.boilingStonesAdded && !state.bumpingWarned) {
      state.bumpingWarned = true;
      sfx.alarm();
      penalize(15, "[돌비 현상 발생] 끓임쪽 미투입으로 시료가 과격하게 끓어오릅니다!");
    }

    const inWaterZone = state.activeAnomaly === "water" && state.vaporTemp >= 95 && state.vaporTemp <= 108;
    if (inWaterZone && !state.anomalyLogged) {
      state.anomalyLogged = true;
      sfx.alarm();
      addLog("⚠ [이상 감지] 100℃ 부근 수분 혼입(Crackle) 현상 발생! 유속이 크게 출렁입니다.", "warn");
    }

    const unstable = !state.boilingStonesAdded || inWaterZone;
    const jitter = unstable ? (Math.random() - 0.5) * 2.8 : (Math.random() - 0.5) * 0.4;
    state.distillRate = Number(Math.max(1.5, 5.2 + jitter).toFixed(1));
    const dVol = (state.distillRate / 60) * dt;
    state.recoveryMl = Math.min(maxRecovery, state.recoveryMl + dVol);

    let calcTemp = interpolateTemp(sample.curve, state.recoveryMl);
    if (state.activeAnomaly === "contamination" && state.recoveryMl < 25) {
      const blend = 1 - state.recoveryMl / 25;
      calcTemp = calcTemp * (1 - blend) + ibpTarget * blend;
    }
    state.vaporTemp = calcTemp;
    state.heaterTemp = Math.min(450, state.vaporTemp + 55);

    const nowMs = Date.now();
    if (nowMs - state.lastDropSoundAt > 750) {
      state.lastDropSoundAt = nowMs;
      sfx.drop();
    }

    const lastRecorded = state.recordedPoints[state.recordedPoints.length - 1];
    if (!lastRecorded || state.recoveryMl - lastRecorded.pct >= 2.5) {
      state.recordedPoints.push({
        pct: Number(state.recoveryMl.toFixed(1)),
        temp: Number(state.vaporTemp.toFixed(1))
      });
    }

    if (state.recoveryMl >= 10 && state.keyTemps.T10 === null) {
      state.keyTemps.T10 = Number(interpolateTemp(sample.curve, 10).toFixed(1));
      addLog(`T10 (10% 유출 온도): ${state.keyTemps.T10.toFixed(1)}℃`);
    }
    if (state.recoveryMl >= 50 && state.keyTemps.T50 === null) {
      state.keyTemps.T50 = Number(interpolateTemp(sample.curve, 50).toFixed(1));
      addLog(`T50 (50% 유출 온도): ${state.keyTemps.T50.toFixed(1)}℃`);
    }
    if (state.recoveryMl >= 90 && state.keyTemps.T90 === null) {
      state.keyTemps.T90 = Number(interpolateTemp(sample.curve, 90).toFixed(1));
      addLog(`T90 (90% 유출 온도): ${state.keyTemps.T90.toFixed(1)}℃`);
    }

    if (state.recoveryMl >= maxRecovery) {
      state.phase = "COOLING";
      state.distillRate = 0;
      state.keyTemps.FBP = Number(sample.curve[sample.curve.length - 1].temp.toFixed(1));
      state.recordedPoints.push({ pct: maxRecovery, temp: state.keyTemps.FBP });
      addLog(`FBP (최종 끓는점) 도달: ${state.keyTemps.FBP.toFixed(1)}℃ — 히터 OFF 및 냉각 시작`, "ok");
    }
  } else if (state.phase === "COOLING") {
    state.heaterTemp = Math.max(40, state.heaterTemp - 18 * dt);
    state.vaporTemp = Math.max(40, state.vaporTemp - 12 * dt);
    if (state.heaterTemp <= 55) {
      state.phase = "DONE";
      state.running = false;
      state.finished = true;
      clearInterval(state.timerId);
      sfx.done();
      addLog("증류 및 냉각 완료! 우측 '잔량 측정' 버튼을 눌러 최종 성적서를 생성하세요.", "ok");
    }
  }

  updateUI();
}

function measureResidueAndFinish() {
  if (!state.finished || state.residueMeasured) return;
  state.residueMeasured = true;
  sfx.click();
  const sample = SAMPLES[state.sampleKey];
  const actualLoss = state.activeAnomaly === "loss" ? 5.4 : sample.lossMl;
  const recoveryPct = Number((100 - sample.residueMl - actualLoss).toFixed(1));

  // Cetane Index / Drivability Index / Distillation Range (D850, D1078)
  let extraMetricLabel = "Drivability Index (DI)";
  let extraMetricVal = "--";
  if (sample.isNarrowRange) {
    extraMetricLabel = "증류 범위 (DP - IBP)";
    const range = (state.keyTemps.FBP || 0) - (state.keyTemps.IBP || 0);
    extraMetricVal = `${range.toFixed(1)} ℃`;
  } else if (state.sampleKey === "gasoline") {
    const di = 1.5 * state.keyTemps.T10 + 3.0 * state.keyTemps.T50 + state.keyTemps.T90;
    extraMetricVal = `${di.toFixed(1)} ℃`;
  } else {
    extraMetricLabel = "Calculated Cetane Index";
    const t50 = state.keyTemps.T50 || 250;
    const ci = 45.2 + 0.0892 * (t50 - 215) + 0.131 * ((sample.apiGravity || 40) - 35);
    extraMetricVal = ci.toFixed(1);
  }

  let grade = "S";
  if (state.score < 95) grade = "A";
  if (state.score < 85) grade = "B";
  if (state.score < 70) grade = "C";

  el.reportTitle.textContent = `시험 성적서 (${state.methodKey})`;
  el.gradeBadge.textContent = grade;
  el.resultBody.innerHTML = `
    <div class="result-item"><span>시험법 / 시료</span><strong>${state.methodKey} · ${sample.name}</strong></div>
    <div class="result-item"><span>IBP / FBP</span><strong>${state.keyTemps.IBP}℃ / ${state.keyTemps.FBP}℃</strong></div>
    <div class="result-item"><span>T10 / T50 / T90</span><strong>${state.keyTemps.T10} / ${state.keyTemps.T50} / ${state.keyTemps.T90}℃</strong></div>
    <div class="result-item"><span>총 회수율 (Recovery)</span><strong>${recoveryPct} %</strong></div>
    <div class="result-item"><span>잔량 / 손실</span><strong>${sample.residueMl} mL / ${actualLoss} mL</strong></div>
    <div class="result-item"><span>${extraMetricLabel}</span><strong>${extraMetricVal}</strong></div>
  `;

  // 자동 결과 해석 요약
  let interpHtml = "";
  if (state.activeAnomaly === "contamination") {
    interpHtml = `<strong>⚠ 이상 결과 해석 (혼유 의심)</strong><br/>초기 끓는점(IBP: <b>${state.keyTemps.IBP}℃</b>)이 정상 규격 대비 비정상적으로 낮게 측정되었습니다. 저비점 경질유(휘발유 등) 혼입 가능성이 높습니다.`;
  } else if (state.activeAnomaly === "water") {
    interpHtml = `<strong>⚠ 이상 결과 해석 (수분 혼입)</strong><br/>100℃ 부근 통과 시 심한 기포·돌비 현상과 증류 속도 급변이 관찰되었습니다. 시료 내 수분 혼입으로 정밀 재시험이 필요합니다.`;
  } else if (state.activeAnomaly === "loss") {
    interpHtml = `<strong>⚠ 이상 결과 해석 (손실 과다)</strong><br/>손실량(Loss)이 <b>${actualLoss} mL</b>로 기준치(2.5 mL 이하)를 초과했습니다. 응축 냉각 효율 저하 또는 연결부 증기 누설을 점검하세요.`;
  } else if (sample.isNarrowRange) {
    const range = (state.keyTemps.FBP || 0) - (state.keyTemps.IBP || 0);
    interpHtml = `<strong>📊 결과 해석 (${state.methodKey})</strong><br/>증류 범위(DP - IBP)가 <b>${range.toFixed(1)}℃</b>로 매우 좁아 단일 성분의 순도가 양호한 수준입니다. IBP(${state.keyTemps.IBP}℃)와 FBP(${state.keyTemps.FBP}℃)가 표준 비점 범위 내에 있습니다.`;
  } else if (state.sampleKey === "gasoline") {
    interpHtml = `<strong>📊 결과 해석 (휘발유)</strong><br/>• <b>IBP(${state.keyTemps.IBP}℃) · T10(${state.keyTemps.T10}℃)</b>: 저온 시동성과 초기 휘발성이 양호합니다.<br/>• <b>T50(${state.keyTemps.T50}℃) · T90(${state.keyTemps.T90}℃)</b>: 가속 성능과 고비점 잔류 특성이 균형 잡혀 있으며 회수율 <b>${recoveryPct}%</b>로 정상 범위입니다.`;
  } else if (state.sampleKey === "diesel") {
    interpHtml = `<strong>📊 결과 해석 (경유)</strong><br/>• <b>T50(${state.keyTemps.T50}℃) · T90(${state.keyTemps.T90}℃)</b>: 연료 분무·연소 특성이 표준 범위이며 산출 세탄지수(<b>${extraMetricVal}</b>)가 양호한 착화성을 보입니다.`;
  } else {
    interpHtml = `<strong>📊 결과 해석 (${sample.name})</strong><br/>• <b>IBP(${state.keyTemps.IBP}℃) ~ FBP(${state.keyTemps.FBP}℃)</b> 구간에서 안정적으로 증류되었으며 회수율 <b>${recoveryPct}%</b>, 잔량 <b>${sample.residueMl} mL</b>로 정상 범위입니다.`;
  }
  el.resultInterpretation.innerHTML = interpHtml;
  el.resultCard.classList.remove("hidden");
  renderQCQuiz(sample, actualLoss);
  addLog(`최종 성적서 발행 완료 (SOP 점수: ${state.score}점, 등급 ${grade})`, "ok");
  updateUI();
}

function renderQCQuiz(sample, actualLoss) {
  const isPassSample = state.activeAnomaly === "none";
  const baseIbp = sample.curve[0].temp;
  const minIbpSpec = Math.max(25, Math.round(baseIbp - 10));

  el.qcQuizBox.classList.remove("hidden");
  el.qcQuizBox.innerHTML = `
    <div class="qc-quiz-title">품질 판정 미션: 이 시료를 출하 승인할까요?</div>
    <div class="qc-spec-hint">사내 기준: IBP ≥ ${minIbpSpec}℃ · 손실량 ≤ 2.5 mL · 수분 돌비 이상 없음</div>
    <div class="qc-btn-row">
      <button class="qc-btn pass" id="btnQcPass">합격 (PASS)</button>
      <button class="qc-btn fail" id="btnQcFail">불합격 (FAIL)</button>
    </div>
    <div id="qcFeedback"></div>
  `;

  const handleAnswer = (userSaysPass) => {
    if (state.qcAnswered) return;
    state.qcAnswered = true;
    const correct = userSaysPass === isPassSample;
    const fb = document.getElementById("qcFeedback");
    document.getElementById("btnQcPass").disabled = true;
    document.getElementById("btnQcFail").disabled = true;

    if (correct) {
      state.score = Math.min(110, state.score + 10);
      sfx.done();
      fb.className = "qc-feedback ok";
      fb.textContent = isPassSample
        ? "정답! (+10점) 모든 항목이 사내 규격 범위 내입니다."
        : "정답! (+10점) 이상 징후를 정확히 포착해 출하 보류 처리했습니다.";
      addLog("품질 판정 미션 정답! 보너스 +10점 획득.", "ok");
    } else {
      state.score = Math.max(0, state.score - 10);
      sfx.alarm();
      fb.className = "qc-feedback bad";
      fb.textContent = isPassSample
        ? "오답 (-10점): 정상 규격 시료이므로 합격(PASS) 처리해야 합니다."
        : `오답 (-10점): 이상 시료(손실 ${actualLoss} mL / IBP ${state.keyTemps.IBP}℃ 등)이므로 불합격(FAIL)입니다.`;
      addLog("품질 판정 미션 오답 (-10점).", "warn");
    }
    updateUI();
  };

  document.getElementById("btnQcPass").addEventListener("click", () => handleAnswer(true));
  document.getElementById("btnQcFail").addEventListener("click", () => handleAnswer(false));
}

function drawChart() {
  const w = el.chartCanvas.width;
  const h = el.chartCanvas.height;
  ctx.clearRect(0, 0, w, h);

  // Grid
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = 14 + ((h - 32) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(34, y);
    ctx.lineTo(w - 10, y);
    ctx.stroke();
  }
  for (let i = 0; i <= 5; i++) {
    const x = 34 + ((w - 44) * i) / 5;
    ctx.beginPath();
    ctx.moveTo(x, 14);
    ctx.lineTo(x, h - 18);
    ctx.stroke();
  }

  // Labels
  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText("400℃", 2, 18);
  ctx.fillText("200℃", 2, h / 2);
  ctx.fillText("0℃", 10, h - 18);
  ctx.fillText("0%", 32, h - 5);
  ctx.fillText("50%", w / 2, h - 5);
  ctx.fillText("100%", w - 30, h - 5);

  if (state.recordedPoints.length < 1) return;

  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  state.recordedPoints.forEach((pt, idx) => {
    const x = 34 + (pt.pct / 100) * (w - 44);
    const y = h - 18 - (Math.min(400, pt.temp) / 400) * (h - 32);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function updateSOPChecklist() {
  const checks = {
    condenser: state.condenserCleaned,
    stones: state.boilingStonesAdded,
    sample: state.sampleFilled,
    flask: state.flaskMounted,
    pt100: state.pt100Mounted,
    receiver: state.receiverMounted,
    doors: state.flaskMounted && state.receiverMounted && !state.flaskDoorOpen && !state.receiverDoorOpen,
    run: state.running || state.finished
  };

  let doneCount = 0;
  const items = el.sopList.querySelectorAll("li");
  items.forEach((li) => {
    const key = li.dataset.step;
    const isDone = checks[key];
    if (isDone) doneCount++;
    li.classList.toggle("done", isDone);
    li.classList.toggle("hidden-hint", state.mode === "exam" && !isDone);
  });
  el.sopProgress.textContent = `${doneCount} / ${items.length}`;
}

function updateUI() {
  const sample = SAMPLES[state.sampleKey];

  // Doors
  el.flaskChamber.classList.toggle("door-closed", !state.flaskDoorOpen);
  el.receiverChamber.classList.toggle("door-closed", !state.receiverDoorOpen);
  el.btnFlaskDoor.textContent = state.flaskDoorOpen ? "도어 닫기" : "도어 열기";
  el.btnReceiverDoor.textContent = state.receiverDoorOpen ? "도어 닫기" : "도어 열기";

  // Condenser badge & tube visual
  el.condenserStatusBadge.textContent = state.condenserCleaned ? "청소 완료" : "미청소";
  el.condenserStatusBadge.className = `condenser-badge ${state.condenserCleaned ? "clean" : "dirty"}`;
  el.condenserTube.classList.toggle("clean", state.condenserCleaned);
  el.condenserTube.classList.toggle("dirty", !state.condenserCleaned);

  // Assemblies
  el.flaskAssembly.classList.toggle("removed", !state.flaskMounted && !state.flaskAligning && !state.flaskBroken);
  el.flaskAssembly.classList.toggle("aligning", state.flaskAligning);
  el.flaskAssembly.classList.toggle("broken", state.flaskBroken);
  el.flaskAssembly.classList.toggle("bumping", state.phase === "DISTILLING" && (!state.boilingStonesAdded || (state.activeAnomaly === "water" && state.vaporTemp >= 95 && state.vaporTemp <= 108)));
  if (state.flaskAligning) {
    const offsetY = (50 - state.alignValue) * 0.7;
    el.flaskAssembly.style.setProperty("--align-y", `${offsetY}px`);
  } else {
    el.flaskAssembly.style.removeProperty("--align-y");
  }
  el.alignPanel.classList.toggle("hidden", !state.flaskAligning);
  const inSafeZone = state.alignValue >= 36 && state.alignValue <= 64;
  el.condenserPort.classList.toggle("aligned", state.flaskMounted || (state.flaskAligning && state.mode === "practice" && inSafeZone));
  el.btnMountFlask.textContent = state.flaskBroken ? "새 플라스크 교체" : state.flaskMounted ? "플라스크 분리" : "플라스크 장착";

  el.boilingStones.classList.toggle("hidden", !state.boilingStonesAdded);
  el.pt100Assembly.classList.toggle("removed", !state.pt100Mounted);
  el.pt100Assembly.querySelector(".pt100-head").textContent = state.pt100Mounted ? "PT100 ✓" : "PT100";
  el.receiverAssembly.classList.toggle("removed", !state.receiverMounted);

  // Liquid levels & sample-specific color
  const topCol = sample.liquidTop || "rgba(255, 255, 255, 0.16)";
  const botCol = sample.liquidBottom || "rgba(255, 255, 255, 0.28)";
  const liqBg = `linear-gradient(180deg, ${topCol}, ${botCol})`;
  el.flaskLiquid.style.background = liqBg;
  el.receiverLiquid.style.background = liqBg;
  el.dripDrop.style.background = sample.dropColor || "rgba(255, 255, 255, 0.85)";

  const flaskRemainPct = state.sampleFilled ? Math.max(2, 72 * (1 - state.recoveryMl / 100)) : 0;
  el.flaskLiquid.style.height = `${flaskRemainPct}%`;
  el.flaskBubbles.classList.toggle("boiling", state.phase === "DISTILLING");

  el.receiverLiquid.style.height = `${state.recoveryMl}%`;
  el.levelFollower.style.bottom = `${Math.min(92, state.recoveryMl)}%`;

  // Heater & LEDs
  const heating = state.phase === "PREHEAT" || state.phase === "DISTILLING";
  el.heaterGlow.classList.toggle("active", heating);
  el.heaterTempReadout.textContent = state.heaterTemp.toFixed(1);
  el.dripDrop.classList.toggle("falling", state.phase === "DISTILLING");

  el.ledCool.className = `led ${state.running ? "on" : ""}`;
  el.ledHeat.className = `led ${heating ? "amber" : ""}`;
  el.ledFire.className = `led ${state.fireTriggered ? "danger" : "on"}`;

  // HMI metrics
  el.hmiStateText.textContent = state.phase === "IDLE" ? "READY - STANDBY" : `RUNNING - ${state.phase}`;
  el.hmiClock.textContent = formatClock(state.elapsedSec);
  el.hmiVaporTemp.textContent = `${state.vaporTemp.toFixed(1)} ℃`;
  el.hmiRecoveryVol.textContent = `${state.recoveryMl.toFixed(1)} mL`;
  el.hmiRate.textContent = `${state.distillRate.toFixed(1)} mL/min`;
  el.hmiCondTemp.textContent = `${sample.condenserTemp.toFixed(1)} ℃`;
  el.receiverChamberTemp.textContent = sample.chamberTemp.toFixed(1);

  el.valIBP.textContent = state.keyTemps.IBP !== null ? state.keyTemps.IBP.toFixed(1) : "--.-";
  el.valT10.textContent = state.keyTemps.T10 !== null ? state.keyTemps.T10.toFixed(1) : "--.-";
  el.valT50.textContent = state.keyTemps.T50 !== null ? state.keyTemps.T50.toFixed(1) : "--.-";
  el.valT90.textContent = state.keyTemps.T90 !== null ? state.keyTemps.T90.toFixed(1) : "--.-";
  el.valFBP.textContent = state.keyTemps.FBP !== null ? state.keyTemps.FBP.toFixed(1) : "--.-";

  // Buttons state
  el.btnCleanCondenser.classList.toggle("done", state.condenserCleaned);
  el.btnAddStones.classList.toggle("done", state.boilingStonesAdded);
  el.btnFillFlask.classList.toggle("done", state.sampleFilled);
  el.btnMountFlask.classList.toggle("done", state.flaskMounted);
  el.btnMountPT100.classList.toggle("done", state.pt100Mounted);
  el.btnMountReceiver.classList.toggle("done", state.receiverMounted);

  el.btnStartTest.disabled = state.running;
  el.btnStopTest.disabled = !state.running;
  el.btnMeasureResidue.disabled = !state.finished || state.residueMeasured;
  el.methodSelect.disabled = state.running;
  el.sampleSelect.disabled = state.running;
  el.methodBadge.textContent = METHODS[state.methodKey].label;

  el.scoreBadge.textContent = `점수: ${state.score}`;
  el.btnAnomalyToggle.textContent = `돌발 미션: ${state.anomalyMode ? "켬" : "끔"}`;
  el.btnAnomalyToggle.classList.toggle("active-warn", state.anomalyMode);
  el.btnSoundToggle.textContent = `효과음: ${state.soundEnabled ? "켬" : "끔"}`;
  el.btnSoundToggle.classList.toggle("active-on", state.soundEnabled);

  updateSOPChecklist();
  drawChart();
}

function populateSamplesForMethod() {
  const allowed = METHODS[state.methodKey].samples;
  el.sampleSelect.innerHTML = "";
  allowed.forEach((key) => {
    const s = SAMPLES[key];
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = `${s.name} — ${s.group}`;
    el.sampleSelect.appendChild(opt);
  });
  if (!allowed.includes(state.sampleKey)) {
    state.sampleKey = allowed[0];
  }
  el.sampleSelect.value = state.sampleKey;
}

function resetAll() {
  if (state.timerId) clearInterval(state.timerId);
  Object.assign(state, {
    condenserCleaned: false,
    boilingStonesAdded: false,
    bumpingWarned: false,
    flaskDoorOpen: false,
    receiverDoorOpen: false,
    sampleFilled: false,
    flaskAligning: false,
    flaskBroken: false,
    alignValue: 18,
    flaskMounted: false,
    pt100Mounted: false,
    receiverMounted: false,
    running: false,
    finished: false,
    residueMeasured: false,
    fireTriggered: false,
    activeAnomaly: "none",
    anomalyLogged: false,
    qcAnswered: false,
    elapsedSec: 0,
    phase: "IDLE",
    vaporTemp: 24.5,
    heaterTemp: 25.0,
    recoveryMl: 0,
    distillRate: 0,
    recordedPoints: [],
    keyTemps: { IBP: null, T10: null, T50: null, T90: null, FBP: null },
    score: 100
  });
  populateSamplesForMethod();
  el.fireOverlay.classList.add("hidden");
  el.resultCard.classList.add("hidden");
  el.qcQuizBox.classList.add("hidden");
  el.logBox.innerHTML = "";
  addLog("장비가 초기화되었습니다. 시험법/시료를 선택하고 응축관 청소부터 진행해 보세요.");
  updateUI();
}

// Event Listeners
el.btnFlaskDoor.addEventListener("click", toggleFlaskDoor);
el.flaskDoorGlass.addEventListener("click", toggleFlaskDoor);
el.btnReceiverDoor.addEventListener("click", toggleReceiverDoor);
el.receiverDoorGlass.addEventListener("click", toggleReceiverDoor);

el.btnCleanCondenser.addEventListener("click", cleanCondenser);
el.btnAddStones.addEventListener("click", addBoilingStones);
el.btnFillFlask.addEventListener("click", fillFlask);
el.btnMountFlask.addEventListener("click", mountFlask);
el.flaskAssembly.addEventListener("click", () => {
  if (!state.flaskAligning) mountFlask();
});
el.alignSlider.addEventListener("input", (e) => {
  state.alignValue = Number(e.target.value);
  updateUI();
});
el.btnConfirmMount.addEventListener("click", confirmMountFlask);
el.btnCancelMount.addEventListener("click", cancelMountFlask);
el.btnMountPT100.addEventListener("click", mountPT100);
el.pt100Assembly.addEventListener("click", mountPT100);
el.btnMountReceiver.addEventListener("click", mountReceiver);
el.receiverAssembly.addEventListener("click", mountReceiver);

el.btnStartTest.addEventListener("click", startTest);
el.btnStopTest.addEventListener("click", () => stopTest());
el.btnFireTest.addEventListener("click", triggerFireSimulation);
el.btnMeasureResidue.addEventListener("click", measureResidueAndFinish);
el.btnResetAll.addEventListener("click", resetAll);

el.methodSelect.addEventListener("change", (e) => {
  state.methodKey = e.target.value;
  populateSamplesForMethod();
  addLog(`적용 시험법이 '${state.methodKey}'로 변경되었습니다. (시료: ${SAMPLES[state.sampleKey].name})`);
  updateUI();
});

el.sampleSelect.addEventListener("change", (e) => {
  state.sampleKey = e.target.value;
  addLog(`시험 시료가 '${SAMPLES[state.sampleKey].name}' (${SAMPLES[state.sampleKey].group})로 변경되었습니다.`);
  updateUI();
});

el.btnModePractice.addEventListener("click", () => {
  state.mode = "practice";
  el.btnModePractice.classList.add("active");
  el.btnModeExam.classList.remove("active");
  updateUI();
});

el.btnModeExam.addEventListener("click", () => {
  state.mode = "exam";
  el.btnModeExam.classList.add("active");
  el.btnModePractice.classList.remove("active");
  updateUI();
});

el.btnAnomalyToggle.addEventListener("click", () => {
  if (state.running) return;
  state.anomalyMode = !state.anomalyMode;
  sfx.click();
  addLog(state.anomalyMode ? "돌발 미션 활성화: 혼유·수분혼입·손실과다 시료가 랜덤 출제됩니다." : "돌발 미션 비활성화: 정상 규격 시료로 시험합니다.");
  updateUI();
});

el.btnSoundToggle.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  if (state.soundEnabled) sfx.click();
  updateUI();
});

document.querySelectorAll(".speed-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const newSpeed = Number(btn.dataset.speed);
    state.speed = newSpeed;
    document.querySelectorAll(".speed-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.speed) === newSpeed);
    });
    addLog(`시뮬레이션 배속이 ${newSpeed}x로 변경되었습니다.`);
  });
});

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  el.themeSelect.value = theme;
  try {
    localStorage.setItem("distill_sim_theme", theme);
  } catch (e) {}
}

el.themeSelect.addEventListener("change", (e) => {
  applyTheme(e.target.value);
});

el.btnOpenGuide.addEventListener("click", () => {
  el.guideModal.classList.remove("hidden");
});

el.btnCloseGuide.addEventListener("click", () => {
  el.guideModal.classList.add("hidden");
});

el.guideModal.addEventListener("click", (e) => {
  if (e.target === el.guideModal) el.guideModal.classList.add("hidden");
});

document.querySelectorAll(".modal-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    document.querySelectorAll(".modal-tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
  });
});

const savedTheme = (() => {
  try { return localStorage.getItem("distill_sim_theme") || "light"; } catch (e) { return "light"; }
})();
applyTheme(savedTheme);

// Init
resetAll();
