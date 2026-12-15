// Bilingual (EN + VI / EN / VI) Interactive Project Handbook Renderer — MalPDF DeepDetection.
// iOS 15–18+ safe: zero Promise.withResolvers, zero direct Object.hasOwn, guarded speechSynthesis, native HTML5 MathML.

import {
  AI_ARCH_DELTAS,
  AUX_ONNX_CONTRACTS,
  BENCHMARK_BARS,
  CDR_GATES,
  CODEBASE_MAP,
  CONFORMAL_STATES,
  DATASET_ROWS,
  ENTERPRISE_CHANNELS,
  EXTRACTOR_PILLARS,
  FOUNDATIONAL_FORMULAS,
  FOUR_CONTRIBUTIONS,
  FOUR_MODALITIES,
  GUIDE_TABS,
  HERO_KPIS,
  LAB_PHASES,
  LIMITATIONS_AND_FUTURE,
  MASTER_METRICS_ROWS,
  MATH_FLOW_STEPS,
  ONNX_ARCHITECTURE_PILLARS,
  ONNX_MODELS,
  ONNX_TENSOR_CONTRACT,
  PIPELINE_SCENARIOS,
  PIPELINE_STAGES_META,
  PROBLEM_PILLARS,
  PROVENANCE_LEDGER,
  QUICK_FLASHCARDS,
  SPEED_BREAKDOWN,
  THESIS_ALGORITHMS,
  THESIS_EQUATIONS,
  TIER2_LAYERS,
  TRAINING_STAGES,
  XAI_VS_STATIC,
} from './project-guide-data.js?v=62';

import {
  AI_ARCH_DELTAS_EN,
  AUX_ONNX_CONTRACTS_EN,
  BENCHMARK_BARS_EN,
  CDR_GATES_EN,
  CODEBASE_MAP_EN,
  CONFORMAL_STATES_EN,
  DATASET_ROWS_EN,
  ENTERPRISE_CHANNELS_EN,
  EQUATION_MATHML,
  EXTRACTOR_PILLARS_EN,
  FOUNDATIONAL_FORMULAS_EN,
  FOUNDATIONAL_MATHML,
  FOUR_CONTRIBUTIONS_EN,
  FOUR_MODALITIES_EN,
  GUIDE_TABS_EN,
  HERO_KPIS_EN,
  LAB_PHASES_EN,
  LIMITATIONS_AND_FUTURE_EN,
  MASTER_METRICS_ROWS_EN,
  MATH_FLOW_STEPS_EN,
  ONNX_ARCHITECTURE_PILLARS_EN,
  ONNX_MODELS_EN,
  ONNX_TENSOR_CONTRACT_EN,
  PIPELINE_SCENARIOS_EN,
  PIPELINE_STAGES_META_EN,
  PROBLEM_PILLARS_EN,
  PROVENANCE_LEDGER_EN,
  QUICK_FLASHCARDS_EN,
  SPEED_BREAKDOWN_EN,
  STREAMING_CARDS_EN,
  THESIS_ALGORITHMS_EN,
  THESIS_EQUATIONS_EN,
  TIER2_LAYERS_EN,
  TRAINING_STAGES_EN,
  XAI_VS_STATIC_EN,
} from './project-guide-en.js?v=62';

import { DEMO_SCRIPTS, QA_SCRIPTS, SLIDE_SCRIPTS } from './script-data.js?v=62';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Inline bilingual span (both visible in 'both' mode with separator, single in 'en' or 'vi'; deduplicated if identical)
function biSpan(en, vi, cls = '') {
  const c = cls ? ` ${cls}` : '';
  if (String(en ?? '').trim() === String(vi ?? '').trim()) {
    return `<span class="g-bi-inline${c}">${esc(en)}</span>`;
  }
  return `<span class="g-bi-inline${c}"><span class="g-en">${esc(en)}</span><span class="g-sep" aria-hidden="true"> · </span><span class="g-vi">${esc(vi)}</span></span>`;
}

// Numeric/metric value span: displays once in 'both' mode (EN notation) while adapting to 'en' vs 'vi'
function biVal(en, vi, cls = '') {
  const c = cls ? ` ${cls}` : '';
  if (String(en ?? '').trim() === String(vi ?? '').trim()) {
    return `<span class="g-bi-val${c}">${esc(en)}</span>`;
  }
  return `<span class="g-bi-val${c}"><span class="g-en">${esc(en)}</span><span class="g-vi g-only-vi">${esc(vi)}</span></span>`;
}

// Stacked bilingual block (EN primary line, VI sub-line below in 'both' mode)
function biStack(en, vi, { tag = 'div', cls = '' } = {}) {
  const c = cls ? ` ${cls}` : '';
  return `<${tag} class="g-bi-stack${c}"><span class="g-en">${esc(en)}</span><span class="g-vi">${esc(vi)}</span></${tag}>`;
}

// Labeled bilingual box (e.g. "1. Intuition: ..." / "1. Trực giác: ...")
function biLabeledBox(boxCls, labelEn, bodyEn, labelVi, bodyVi) {
  return `
    <div class="${boxCls} g-bi-box">
      <div class="g-en"><strong>${esc(labelEn)}</strong> ${esc(bodyEn)}</div>
      <div class="g-vi"><strong>${esc(labelVi)}</strong> ${esc(bodyVi)}</div>
    </div>`;
}

// Bilingual bullet list item
function biLi(en, vi) {
  return `<li class="g-bi-li"><span class="g-en">${esc(en)}</span><span class="g-vi">${esc(vi)}</span></li>`;
}

// Bilingual TTS button pair (Read EN + Đọc VI)
function biSpeakBtns(enText, viText) {
  return `
    <button type="button" class="btn btn-sm g-btn-en" data-guide-speak="${esc(enText)}" data-guide-speak-lang="en">🔊 Read EN</button>
    <button type="button" class="btn btn-sm g-btn-vi" data-guide-speak="${esc(viText)}" data-guide-speak-lang="vi">🔊 Đọc VI</button>
  `;
}

// Bilingual slide / thesis jump buttons
function biRefBtns(slideId, thesisPage, { slideLabelEn, slideLabelVi, thesisLabelEn, thesisLabelVi, thesisPageVi } = {}) {
  const parts = [];
  if (slideId) {
    const sEn = slideLabelEn || `Slide ${slideId}`;
    const sVi = slideLabelVi || `Xem Slide ${slideId}`;
    parts.push(`<button type="button" class="btn btn-sm" data-guide-slide="${slideId}">${biSpan(sEn, sVi)}</button>`);
  }
  if (thesisPage) {
    const tEn = thesisLabelEn || `Thesis p. ${thesisPage}`;
    const tVi = thesisLabelVi || `Luận văn tr. ${thesisPageVi || thesisPage}`;
    if (thesisPageVi) {
      parts.push(`<button type="button" class="btn btn-sm g-btn-en" data-guide-thesis="${thesisPage}" data-guide-thesis-lang="en">${esc(tEn)}</button>`);
      parts.push(`<button type="button" class="btn btn-sm g-btn-vi" data-guide-thesis="${thesisPageVi}" data-guide-thesis-lang="vi">${esc(tVi)}</button>`);
    } else {
      parts.push(`<button type="button" class="btn btn-sm" data-guide-thesis="${thesisPage}">${biSpan(tEn, tVi)}</button>`);
    }
  }
  return parts.join('');
}

function renderSectionNavFooter(tabIdx) {
  const prev = tabIdx > 0 ? tabIdx - 1 : null;
  const next = tabIdx + 1 < GUIDE_TABS.length ? tabIdx + 1 : null;
  return `
    <nav class="guide-footer-nav" aria-label="Section navigation">
      ${
        prev !== null
          ? `<button type="button" class="btn btn-sm" data-jump-gtab="${prev}">← ${biSpan(GUIDE_TABS_EN[prev].label, GUIDE_TABS[prev].label)}</button>`
          : '<span></span>'
      }
      ${
        next !== null
          ? `<button type="button" class="btn btn-primary btn-sm" data-jump-gtab="${next}">${biSpan(GUIDE_TABS_EN[next].label, GUIDE_TABS[next].label)} →</button>`
          : ''
      }
    </nav>
  `;
}

function buildSearchIndex() {
  const docs = [];
  const tabName = (i) => `${GUIDE_TABS_EN[i].label} / ${GUIDE_TABS[i].label}`;

  PROBLEM_PILLARS.forEach((p, i) => {
    const pe = PROBLEM_PILLARS_EN[i];
    docs.push({
      tabIdx: 0,
      tabLabelEn: GUIDE_TABS_EN[0].label,
      tabLabelVi: GUIDE_TABS[0].label,
      titleEn: `${pe.tag}: ${pe.title}`,
      titleVi: `${p.tag}: ${p.title}`,
      bodyEn: `${pe.pain} ${pe.solution}`,
      bodyVi: `${p.pain} ${p.solution}`,
      hay: `${tabName(0)} ${pe.tag} ${pe.title} ${pe.pain} ${pe.solution} ${p.tag} ${p.title} ${p.pain} ${p.solution}`,
      slideId: p.slideId,
      thesisPage: p.thesisPage,
    });
  });

  PIPELINE_SCENARIOS.forEach((s, i) => {
    const se = PIPELINE_SCENARIOS_EN[i];
    const bodyVi = `${s.summaryVi} ${Object.values(s.stages).map((st) => `${st.badge} ${st.detail}`).join(' ')}`;
    const bodyEn = `${se.summaryEn} ${Object.values(se.stages).map((st) => `${st.badge} ${st.detail}`).join(' ')}`;
    docs.push({
      tabIdx: 0,
      tabLabelEn: GUIDE_TABS_EN[0].label,
      tabLabelVi: GUIDE_TABS[0].label,
      titleEn: `Simulator: ${se.label} (${se.fileHint})`,
      titleVi: `Mô phỏng: ${s.label} (${s.fileHint})`,
      bodyEn,
      bodyVi,
      hay: `${tabName(0)} ${se.label} ${s.label} ${s.fileHint} ${bodyEn} ${bodyVi}`,
      slideId: s.slideId,
      thesisPage: s.thesisPage,
      scenarioId: s.id,
    });
  });

  EXTRACTOR_PILLARS.forEach((ep, i) => {
    const epe = EXTRACTOR_PILLARS_EN[i];
    docs.push({
      tabIdx: 1,
      tabLabelEn: GUIDE_TABS_EN[1].label,
      tabLabelVi: GUIDE_TABS[1].label,
      titleEn: `Extractor · ${epe.title} (${ep.file})`,
      titleVi: `Extractor · ${ep.title} (${ep.file})`,
      bodyEn: epe.points.join(' '),
      bodyVi: ep.points.join(' '),
      hay: `${tabName(1)} ${epe.title} ${ep.title} ${ep.file} ${epe.points.join(' ')} ${ep.points.join(' ')}`,
      slideId: 7,
      thesisPage: 32,
    });
  });

  AI_ARCH_DELTAS.forEach((d, i) => {
    const de = AI_ARCH_DELTAS_EN[i];
    docs.push({
      tabIdx: 1,
      tabLabelEn: GUIDE_TABS_EN[1].label,
      tabLabelVi: GUIDE_TABS[1].label,
      titleEn: `AI Delta · ${de.axis}`,
      titleVi: `Cải tiến AI · ${d.axis}`,
      bodyEn: `${de.prior} -> ${de.ours} (${de.proof})`,
      bodyVi: `${d.prior} -> ${d.ours} (${d.proof})`,
      hay: `${tabName(1)} ai delta architectural innovation cải tiến mô hình ${de.axis} ${de.prior} ${de.ours} ${de.proof} ${d.axis} ${d.prior} ${d.ours} ${d.proof}`,
      slideId: 10,
      thesisPage: 38,
    });
  });

  PROVENANCE_LEDGER.forEach((p, i) => {
    const pe = PROVENANCE_LEDGER_EN[i];
    docs.push({
      tabIdx: 5,
      tabLabelEn: GUIDE_TABS_EN[5].label,
      tabLabelVi: GUIDE_TABS[5].label,
      titleEn: `Provenance · ${pe.slides}`,
      titleVi: `Xuất xứ số liệu · ${p.slides}`,
      bodyEn: `${pe.origin} — ${pe.protocol}`,
      bodyVi: `${p.origin} — ${p.protocol}`,
      hay: `${tabName(5)} provenance source nguồn số liệu ở đâu ${pe.slides} ${pe.origin} ${pe.protocol} ${p.slides} ${p.origin} ${p.protocol}`,
      slideId: 13,
      thesisPage: 47,
    });
  });

  FOUR_MODALITIES.forEach((m, i) => {
    const me = FOUR_MODALITIES_EN[i];
    docs.push({
      tabIdx: 1,
      tabLabelEn: GUIDE_TABS_EN[1].label,
      tabLabelVi: GUIDE_TABS[1].label,
      titleEn: `${me.code} — ${me.name}`,
      titleVi: `${m.code} — ${m.name}`,
      bodyEn: `${me.dims}. ${me.why} ${me.details.join(' ')}`,
      bodyVi: `${m.dims}. ${m.why} ${m.details.join(' ')}`,
      hay: `${tabName(1)} ${me.code} ${me.name} ${me.why} ${me.details.join(' ')} ${m.code} ${m.name} ${m.why} ${m.details.join(' ')}`,
      slideId: 8,
      thesisPage: 33,
    });
  });

  THESIS_EQUATIONS.forEach((eq, i) => {
    const eqe = THESIS_EQUATIONS_EN[i];
    const bodyVi = `${eq.analogyVi} ${eq.whyDesignVi || ''} ${eq.workedExampleVi || ''} ${eq.symbols.join(' ')} ${eq.qaTip}`;
    const bodyEn = `${eqe.analogyEn} ${eqe.whyDesignEn || ''} ${eqe.workedExampleEn || ''} ${eqe.symbols.join(' ')} ${eqe.qaTip}`;
    docs.push({
      tabIdx: 2,
      tabLabelEn: GUIDE_TABS_EN[2].label,
      tabLabelVi: GUIDE_TABS[2].label,
      titleEn: `Equation (${eq.num}) — ${eqe.name}`,
      titleVi: `Công thức (${eq.num}) — ${eq.name}`,
      bodyEn,
      bodyVi,
      hay: `${tabName(2)} eq ${eq.num} ct ${eq.num} ${eqe.name} ${eq.name} ${bodyEn} ${bodyVi}`,
      slideId: eq.slideId,
      thesisPage: eq.thesisPage,
    });
  });

  FOUNDATIONAL_FORMULAS.forEach((ff, i) => {
    const ffe = FOUNDATIONAL_FORMULAS_EN[i];
    docs.push({
      tabIdx: 2,
      tabLabelEn: GUIDE_TABS_EN[2].label,
      tabLabelVi: GUIDE_TABS[2].label,
      titleEn: `${ffe.code} — ${ffe.name}`,
      titleVi: `${ff.code} — ${ff.name}`,
      bodyEn: `${ffe.whereRef}. ${ffe.meaningEn} ${ffe.exampleEn}`,
      bodyVi: `${ff.whereRef}. ${ff.meaningVi} ${ff.exampleVi}`,
      hay: `${tabName(2)} ${ffe.code} ${ffe.name} ${ffe.meaningEn} ${ffe.exampleEn} ${ff.code} ${ff.name} ${ff.meaningVi} ${ff.exampleVi}`,
      slideId: ff.slideId,
      thesisPage: ff.thesisPage,
    });
  });

  THESIS_ALGORITHMS.forEach((alg, i) => {
    const alge = THESIS_ALGORITHMS_EN[i];
    docs.push({
      tabIdx: 2,
      tabLabelEn: GUIDE_TABS_EN[2].label,
      tabLabelVi: GUIDE_TABS[2].label,
      titleEn: `${alg.code} — ${alge.name}`,
      titleVi: `${alg.code} — ${alg.name}`,
      bodyEn: alge.desc,
      bodyVi: alg.desc,
      hay: `${tabName(2)} ${alg.code} ${alge.name} ${alge.desc} ${alg.name} ${alg.desc}`,
      thesisPage: alg.page,
    });
  });

  ONNX_ARCHITECTURE_PILLARS.forEach((op, i) => {
    const ope = ONNX_ARCHITECTURE_PILLARS_EN[i];
    docs.push({
      tabIdx: 3,
      tabLabelEn: GUIDE_TABS_EN[3].label,
      tabLabelVi: GUIDE_TABS[3].label,
      titleEn: `ONNX Runtime · ${ope.title}`,
      titleVi: `ONNX Runtime · ${op.title}`,
      bodyEn: `${ope.body} ${ope.highlight}`,
      bodyVi: `${op.body} ${op.highlight}`,
      hay: `${tabName(3)} onnx runtime opset 17 ${ope.title} ${ope.body} ${ope.highlight} ${op.title} ${op.body} ${op.highlight}`,
      slideId: 19,
      thesisPage: 45,
    });
  });

  ONNX_MODELS.forEach((m, i) => {
    const me = ONNX_MODELS_EN[i];
    docs.push({
      tabIdx: 3,
      tabLabelEn: GUIDE_TABS_EN[3].label,
      tabLabelVi: GUIDE_TABS[3].label,
      titleEn: `${me.name} (${me.size} · ${me.latency})`,
      titleVi: `${m.name} (${m.size} · ${m.latency})`,
      bodyEn: `${me.file} · ${me.desc}`,
      bodyVi: `${m.file} · ${m.desc}`,
      hay: `${tabName(3)} onnx ${me.name} ${me.file} ${me.desc} ${m.name} ${m.file} ${m.desc}`,
      slideId: 19,
      thesisPage: 65,
    });
  });

  ONNX_TENSOR_CONTRACT.forEach((tc, i) => {
    const tce = ONNX_TENSOR_CONTRACT_EN[i];
    docs.push({
      tabIdx: 3,
      tabLabelEn: GUIDE_TABS_EN[3].label,
      tabLabelVi: GUIDE_TABS[3].label,
      titleEn: `ONNX Tensor ${tc.idx} (${tce.dir}): ${tc.name} ${tc.shape} (${tc.dtype})`,
      titleVi: `ONNX Tensor ${tc.idx} (${tc.dir}): ${tc.name} ${tc.shape} (${tc.dtype})`,
      bodyEn: tce.role,
      bodyVi: tc.role,
      hay: `${tabName(3)} tensor ${tc.idx} ${tc.name} ${tc.shape} ${tc.dtype} ${tce.role} ${tc.role}`,
      slideId: 19,
      thesisPage: 96,
    });
  });

  SPEED_BREAKDOWN.algorithmicReasons.forEach((r, i) => {
    const re = SPEED_BREAKDOWN_EN.algorithmicReasons[i];
    docs.push({
      tabIdx: 3,
      tabLabelEn: GUIDE_TABS_EN[3].label,
      tabLabelVi: GUIDE_TABS[3].label,
      titleEn: `CPU Speedup · ${re.title}`,
      titleVi: `Tối ưu tốc độ · ${r.title}`,
      bodyEn: re.detail,
      bodyVi: r.detail,
      hay: `${tabName(3)} speed cpu ${re.title} ${re.detail} ${r.title} ${r.detail}`,
      slideId: 19,
      thesisPage: 65,
    });
  });

  CONFORMAL_STATES.forEach((c, i) => {
    const ce = CONFORMAL_STATES_EN[i];
    docs.push({
      tabIdx: 4,
      tabLabelEn: GUIDE_TABS_EN[4].label,
      tabLabelVi: GUIDE_TABS[4].label,
      titleEn: `Mondrian Conformal ${c.set} — ${ce.name}`,
      titleVi: `Mondrian Conformal ${c.set} — ${c.name}`,
      bodyEn: ce.desc,
      bodyVi: c.desc,
      hay: `${tabName(4)} conformal mondrian ${c.set} ${ce.name} ${ce.desc} ${c.name} ${c.desc}`,
      slideId: 17,
      thesisPage: 44,
    });
  });

  TIER2_LAYERS.forEach((l, i) => {
    const le = TIER2_LAYERS_EN[i];
    docs.push({
      tabIdx: 4,
      tabLabelEn: GUIDE_TABS_EN[4].label,
      tabLabelVi: GUIDE_TABS[4].label,
      titleEn: `Tier 2 OCR + 9Router · ${le.step}`,
      titleVi: `Tầng 2 OCR + 9Router · ${l.step}`,
      bodyEn: le.detail,
      bodyVi: l.detail,
      hay: `${tabName(4)} tier 2 ocr 9router ${le.step} ${le.detail} ${l.step} ${l.detail}`,
      slideId: 12,
      thesisPage: 45,
    });
  });

  DATASET_ROWS.forEach((d, i) => {
    const de = DATASET_ROWS_EN[i];
    docs.push({
      tabIdx: 5,
      tabLabelEn: GUIDE_TABS_EN[5].label,
      tabLabelVi: GUIDE_TABS[5].label,
      titleEn: `Dataset · ${de.cohort} (${de.count})`,
      titleVi: `Dữ liệu · ${d.cohort} (${d.count})`,
      bodyEn: `${de.role} — ${de.note}`,
      bodyVi: `${d.role} — ${d.note}`,
      hay: `${tabName(5)} ${de.cohort} ${de.count} ${de.role} ${de.note} ${d.cohort} ${d.role} ${d.note}`,
      slideId: 13,
      thesisPage: 47,
    });
  });

  MASTER_METRICS_ROWS.forEach((r, i) => {
    const re = MASTER_METRICS_ROWS_EN[i];
    docs.push({
      tabIdx: 5,
      tabLabelEn: GUIDE_TABS_EN[5].label,
      tabLabelVi: GUIDE_TABS[5].label,
      titleEn: `Metrics · ${re.group}`,
      titleVi: `Số liệu · ${r.group}`,
      bodyEn: `${re.metric} — ${re.note}`,
      bodyVi: `${r.metric} — ${r.note}`,
      hay: `${tabName(5)} ${re.group} ${re.metric} ${re.note} ${r.group} ${r.metric} ${r.note}`,
      slideId: 24,
      thesisPage: 54,
    });
  });

  CODEBASE_MAP.forEach((c, i) => {
    const ce = CODEBASE_MAP_EN[i];
    docs.push({
      tabIdx: 6,
      tabLabelEn: GUIDE_TABS_EN[6].label,
      tabLabelVi: GUIDE_TABS[6].label,
      titleEn: `Codebase · ${ce.area} (${c.path})`,
      titleVi: `Mã nguồn · ${c.area} (${c.path})`,
      bodyEn: `${ce.keyFiles} — ${ce.desc}`,
      bodyVi: `${c.keyFiles} — ${c.desc}`,
      hay: `${tabName(6)} ${ce.area} ${c.area} ${c.path} ${ce.keyFiles} ${ce.desc} ${c.desc}`,
      thesisPage: 90,
    });
  });

  ENTERPRISE_CHANNELS.forEach((ch, i) => {
    const che = ENTERPRISE_CHANNELS_EN[i];
    docs.push({
      tabIdx: 6,
      tabLabelEn: GUIDE_TABS_EN[6].label,
      tabLabelVi: GUIDE_TABS[6].label,
      titleEn: `Channel ${ch.num}: ${che.name}`,
      titleVi: `Kênh ${ch.num}: ${ch.name}`,
      bodyEn: che.detail,
      bodyVi: ch.detail,
      hay: `${tabName(6)} ${che.name} ${che.detail} ${ch.name} ${ch.detail}`,
      slideId: 19,
      thesisPage: 45,
    });
  });

  FOUR_CONTRIBUTIONS.forEach((c, i) => {
    const ce = FOUR_CONTRIBUTIONS_EN[i];
    docs.push({
      tabIdx: 7,
      tabLabelEn: GUIDE_TABS_EN[7].label,
      tabLabelVi: GUIDE_TABS[7].label,
      titleEn: `${ce.num}: ${ce.title}`,
      titleVi: `${c.num}: ${c.title}`,
      bodyEn: ce.body,
      bodyVi: c.body,
      hay: `${tabName(7)} ${ce.num} ${ce.title} ${ce.body} ${c.num} ${c.title} ${c.body}`,
      slideId: c.slideId,
      thesisPage: c.thesisPage,
    });
  });

  QUICK_FLASHCARDS.forEach((f, i) => {
    const fe = QUICK_FLASHCARDS_EN[i];
    docs.push({
      tabIdx: 7,
      tabLabelEn: GUIDE_TABS_EN[7].label,
      tabLabelVi: GUIDE_TABS[7].label,
      titleEn: `Flashcard · ${fe.q}`,
      titleVi: `Flashcard · ${f.q}`,
      bodyEn: fe.a,
      bodyVi: f.a,
      hay: `${tabName(7)} ${fe.q} ${fe.a} ${f.q} ${f.a}`,
    });
  });

  SLIDE_SCRIPTS.forEach((s) => {
    const enText = s.segments.map((g) => g.en).join(' ');
    const viText = s.segments.map((g) => g.vi).join(' ');
    docs.push({
      tabIdx: 8,
      tabLabelEn: GUIDE_TABS_EN[8].label,
      tabLabelVi: GUIDE_TABS[8].label,
      titleEn: `Slide ${s.id} Script (${s.timeRange}) — ${s.titleEn}`,
      titleVi: `Kịch bản nói Slide ${s.id} (${s.timeRange}) — ${s.titleVi}`,
      bodyEn: enText,
      bodyVi: viText,
      hay: `${tabName(8)} script slide ${s.id} ${s.titleEn} ${s.titleVi} ${enText} ${viText}`,
      slideId: s.id,
      thesisPage: s.thesisPdfPage,
    });
  });

  return docs;
}

function renderSimulatorHtml(activeScenarioId) {
  const sIdx = Math.max(0, PIPELINE_SCENARIOS.findIndex((s) => s.id === activeScenarioId));
  const scen = PIPELINE_SCENARIOS[sIdx];
  const scenEn = PIPELINE_SCENARIOS_EN[sIdx];
  const stateIcon = {
    clean: '✓',
    threat: '!',
    active: '→',
    quarantine: '⛨',
    skipped: '–',
  };

  return `
    <div class="sim-picker" role="group" aria-label="Select PDF scenario to simulate">
      ${PIPELINE_SCENARIOS.map(
        (s, i) =>
          `<button type="button" class="sim-btn" data-sim-id="${esc(s.id)}" aria-pressed="${String(s.id === scen.id)}">${biSpan(PIPELINE_SCENARIOS_EN[i].label, s.label)}</button>`,
      ).join('')}
    </div>

    <div class="sim-banner" role="status" aria-live="polite">
      <div class="sim-banner-text">
        <span class="sim-file-pill">${biSpan(scenEn.fileHint, scen.fileHint)}</span>
        ${biStack(scenEn.summaryEn, scen.summaryVi, { cls: 'sim-summary' })}
      </div>
      <div class="sim-actions">
        ${biSpeakBtns(scenEn.ttsEn, scen.ttsVi)}
        ${biRefBtns(scen.slideId, scen.thesisPage)}
      </div>
    </div>

    <div class="sim-flow-grid">
      ${PIPELINE_STAGES_META.map((meta, i) => {
        const metaEn = PIPELINE_STAGES_META_EN[i];
        const st = scen.stages[meta.key];
        const stEn = scenEn.stages[meta.key];
        const icon = stateIcon[st.state] || '•';
        return `
          <article class="sim-stage-card" data-state="${esc(st.state)}">
            <div class="sim-stage-top">
              <span class="sim-stage-code">${biSpan(metaEn.code, meta.code)}</span>
              <span class="sim-state-tag">${icon} ${biSpan(stEn.badge, st.badge)}</span>
            </div>
            <h4 class="sim-stage-name">${biStack(metaEn.name, meta.name, { tag: 'span' })}</h4>
            ${biStack(stEn.detail, st.detail, { cls: 'sim-stage-detail' })}
            <span class="sim-stage-file">${esc(meta.file)}</span>
          </article>`;
      }).join('')}
    </div>
  `;
}

function renderPanel0Overview(activeScenarioId) {
  return `
    <div class="guide-panel-body">
      <section class="quick-hub-card" aria-label="9-Section Handbook Directory">
        <div>
          <span class="guide-kicker">${biSpan('Complete 9-Section Directory · Jump Directly', 'Mục lục 9 chuyên đề · Bấm mở ngay')}</span>
          ${biStack(
            'Every section is fully bilingual (EN + VI). Tap Section 3 for all 20 typeset MathML formulas, Section 4 for ONNX Runtime & 14+4 tensors, or Section 9 for the entire speaking script:',
            'Toàn bộ 9 chuyên đề đều có Song ngữ Anh–Việt. Bấm thẳng Mục 3 để xem giải thích 20 Công thức Toán (MathML), Mục 4 cho ONNX Runtime & 14+4 Tensor, hoặc Mục 9 cho Toàn bộ Script nói:',
            { cls: 'guide-sec-sub' },
          )}
        </div>
        <div class="guide-dir-grid">
          ${GUIDE_TABS.map((t, idx) => {
            const te = GUIDE_TABS_EN[idx];
            const isHighlight = idx === 2 || idx === 3 || idx === 8;
            return `
            <button type="button" class="guide-dir-card ${isHighlight ? 'is-featured' : ''}" data-jump-gtab="${idx}">
              <span class="guide-dir-title">${biStack(te.label, t.label, { tag: 'span' })}</span>
              <span class="guide-dir-desc">${biStack(te.shortDescEn, te.shortDescVi, { tag: 'span' })}</span>
            </button>`;
          }).join('')}
        </div>
      </section>

      <div class="kpi-grid">
        ${HERO_KPIS.map((k, i) => {
          const ke = HERO_KPIS_EN[i];
          return `
          <div class="kpi-card">
            <span class="kpi-val">${biVal(ke.value, k.value)}</span>
            ${biStack(ke.label, k.label, { cls: 'kpi-lbl' })}
            ${biStack(ke.sub, k.sub, { cls: 'kpi-sub' })}
          </div>`;
        }).join('')}
      </div>

      <section class="guide-section" aria-labelledby="sim-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="sim-heading" class="guide-sec-title">${biStack('Interactive 6-Stage + Tier-2 PDF Pipeline Simulator', 'Mô phỏng luồng xử lý 1 tệp PDF qua 6 bước và Tầng 2', { tag: 'span' })}</h2>
            ${biStack('Pick each PDF archetype below to inspect active stages, bypassed stages, latency, and certified outputs.', 'Chọn từng loại tệp bên dưới để xem bước nào chạy, bước nào bỏ qua, tốc độ và kết quả đầu ra.', { cls: 'guide-sec-sub' })}
          </div>
        </div>
        <div id="guide-sim-host">${renderSimulatorHtml(activeScenarioId)}</div>
      </section>

      <section class="guide-section" aria-labelledby="why-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="why-heading" class="guide-sec-title">${biStack('Three Research Gaps & Architectural Solutions', 'Ba khoảng trống kỹ thuật và hướng giải quyết của đề tài', { tag: 'span' })}</h2>
            ${biStack('Why directed heterogeneous graph ML outperforms flat keyword counters, structure-only GNNs, and dynamic sandboxes.', 'Lý do lựa chọn học máy đồ thị dị thể có hướng khi đối chiếu với quét từ khóa phẳng, GNN thuần cấu trúc và sandbox động.', { cls: 'guide-sec-sub' })}
          </div>
        </div>
        <div class="cards-3">
          ${PROBLEM_PILLARS.map((p, i) => {
            const pe = PROBLEM_PILLARS_EN[i];
            return `
            <article class="info-card tone-accent">
              <span class="badge">${biSpan(pe.tag, p.tag)}</span>
              <h3 class="info-card-title">${biStack(pe.title, p.title, { tag: 'span' })}</h3>
              ${biLabeledBox('pain-box', 'Prior limitation:', pe.pain, 'Hạn chế cũ:', p.pain)}
              ${biLabeledBox('sol-box', 'Thesis solution:', pe.solution, 'Lời giải của đề tài:', p.solution)}
              <div class="sim-actions">
                ${biRefBtns(p.slideId, p.thesisPage)}
              </div>
            </article>`;
          }).join('')}
        </div>
      </section>
      ${renderSectionNavFooter(0)}
    </div>
  `;
}

function renderPanel1Extractor() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="ext-heading">
        <div class="guide-sec-head">
          <h2 id="ext-heading" class="guide-sec-title">${biStack('Bounded Multi-Parser Static Extractor (Stages 1–2 · 97.35% of Core Scan Time)', 'Bộ trích xuất tĩnh đa parser có biên (Bước 1–2 · chiếm 97,35% thời gian quét lõi)', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(7, 32)}
          </div>
        </div>
        <div class="cards-3">
          ${EXTRACTOR_PILLARS.map((ep, i) => {
            const epe = EXTRACTOR_PILLARS_EN[i];
            return `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${biStack(epe.title, ep.title, { tag: 'span' })}</h3>
              <span class="info-card-meta">${esc(ep.file)}</span>
              <ul class="bullet-list">
                ${ep.points.map((pt, j) => biLi(epe.points[j], pt)).join('')}
              </ul>
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="mod-heading">
        <div class="guide-sec-head">
          <h2 id="mod-heading" class="guide-sec-title">${biStack('Four Complementary Input Representations', '4 kênh biểu diễn đầu vào bổ trợ nhau', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(8, 79, { thesisLabelEn: 'Appendix A (p. 79)', thesisLabelVi: 'Phụ lục A (tr. 79)' })}
          </div>
        </div>
        <div class="cards-2">
          ${FOUR_MODALITIES.map((m, i) => {
            const me = FOUR_MODALITIES_EN[i];
            return `
            <article class="info-card ${i % 2 === 0 ? 'tone-accent' : 'tone-teal'}">
              <span class="badge">${biSpan(me.code, m.code)}</span>
              <h3 class="info-card-title">${biStack(me.name, m.name, { tag: 'span' })}</h3>
              <span class="info-card-meta">${biSpan(me.dims, m.dims)}</span>
              ${biLabeledBox('sol-box', 'Role:', me.why, 'Vai trò:', m.why)}
              <ul class="bullet-list">
                ${m.details.map((d, j) => biLi(me.details[j], d)).join('')}
              </ul>
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="arch-delta-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="arch-delta-heading" class="guide-sec-title">${biStack('Five Architectural AI Innovations vs. Peer Models (Slide 10)', '5 cải tiến kiến trúc AI của PDF-TransGraph so với các mô hình trước (Slide 10)', { tag: 'span' })}</h2>
            ${biStack('Direct mathematical and empirical contrast against PDFObj2Vec [24], GIN [31], standard Graphormer [38], VAPD [23], GBDTs [27, 28], and Static Rules [8].', 'Đối chiếu trực diện cơ chế toán học và bằng chứng cắt bỏ thành phần với PDFObj2Vec [24], GIN [31], Graphormer gốc [38], VAPD [23], GBDT [27, 28] và Luật tĩnh [8].', { cls: 'guide-sec-sub' })}
          </div>
          <div class="sim-actions">
            ${biRefBtns(10, 38, { slideLabelEn: 'AI Innovations (S10)', slideLabelVi: 'Slide Cải tiến AI (S10)' })}
          </div>
        </div>
        <div tabindex="0" role="region" aria-labelledby="arch-delta-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Prior Bottleneck / Hạn chế cũ'; --label-3: 'PDF-TransGraph / Cải tiến'; --label-4: 'Proof / Kiểm chứng';">
            <caption id="arch-delta-cap">${biSpan('5 architectural deltas and controlled ablation proofs on identical TLSH ≥ 31 splits', '5 cải tiến kiến trúc và bằng chứng ablation trên cùng phân vùng TLSH ≥ 31')}</caption>
            <thead>
              <tr>
                <th scope="col">${biSpan('AI Design Axis', 'Trục thiết kế AI')}</th>
                <th scope="col">${biSpan('Prior Model Bottleneck [Ref]', 'Hạn chế mô hình trước [TL]')}</th>
                <th scope="col">${biSpan('PDF-TransGraph Improvement', 'Cơ chế cải tiến của đề tài')}</th>
                <th scope="col">${biSpan('Same-Split & Ablation Proof', 'Số liệu kiểm chứng cùng tập')}</th>
              </tr>
            </thead>
            <tbody>
              ${AI_ARCH_DELTAS.map((r, i) => {
                const re = AI_ARCH_DELTAS_EN[i];
                return `
                <tr>
                  <th scope="row">${biStack(re.axis, r.axis)}</th>
                  <td>${biStack(re.prior, r.prior)}</td>
                  <td>${biStack(re.ours, r.ours)}</td>
                  <td><strong>${biStack(re.proof, r.proof)}</strong></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>
      ${renderSectionNavFooter(1)}
    </div>
  `;
}

function renderPanel2Math() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="math-flow-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="math-flow-heading" class="guide-sec-title">${biStack('5-Stage Mathematical Roadmap (11 Numbered Equations + 9 Foundational & Auxiliary Model Formulas)', 'Bản đồ 5 chặng toán học của 1 tệp PDF (11 công thức đánh số + 9 công thức nền tảng & mạng phụ)', { tag: 'span' })}</h2>
            ${biStack('Every formula in Chapters 2–3 and Appendices B & D connects into one continuous mathematical pipeline, typeset below in native MathML.', 'Toàn bộ 20 công thức trong Chương 2–3 và Phụ lục B, D nối tiếp nhau thành một chuỗi tính toán duy nhất, hiển thị chuẩn ký hiệu toán học MathML.', { cls: 'guide-sec-sub' })}
          </div>
          <div class="sim-actions">
            <button type="button" class="btn btn-primary btn-sm" data-jump-gtab="3">⚡ ${biSpan('Next: Section 4 ONNX Runtime', 'Xem tiếp Mục 4: ONNX Runtime')}</button>
          </div>
        </div>
        <div class="math-flow-grid">
          ${MATH_FLOW_STEPS.map((mf, i) => {
            const mfe = MATH_FLOW_STEPS_EN[i];
            return `
            <article class="info-card tone-accent">
              <span class="badge">${biSpan(mfe.refs, mf.refs)}</span>
              <h3 class="info-card-title">${biStack(mfe.stage, mf.stage, { tag: 'span' })}</h3>
              ${biStack(mfe.summary, mf.summary)}
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section guide-accordion" id="acc-equations" aria-labelledby="eq-heading">
        <div class="accordion-bar">
          <div>
            <h2 id="eq-heading" class="guide-sec-title">${biStack('Part A · 11 Numbered Thesis Equations — Eq. (1) through Eq. (11)', 'Phần A · 11 Công thức đánh số chính thức trong Luận văn — CT (1) đến CT (11)', { tag: 'span' })}</h2>
            ${biStack('Each equation includes 5 layers: exact MathML expression, plain-language intuition, mathematical design rationale, worked numerical example, symbol legend, and defense Q&A.', 'Mỗi công thức gồm 5 lớp song ngữ: biểu thức MathML chuẩn, trực giác dễ nhớ, lý do thiết kế toán học, ví dụ thay số thực tế, giải thích từng ký hiệu và gợi ý trả lời Hội đồng.', { cls: 'guide-sec-sub' })}
          </div>
          <button type="button" class="btn btn-sm" commandfor="acc-equations" command="--toggle-all" aria-expanded="false">
            <span class="lbl-expand">${biSpan('Expand all 11 equations', 'Mở tất cả 11 công thức')}</span>
            <span class="lbl-collapse">${biSpan('Collapse all', 'Thu gọn tất cả')}</span>
          </button>
        </div>
        ${THESIS_EQUATIONS.map((eq, idx) => {
          const eqe = THESIS_EQUATIONS_EN[idx];
          const mathMl = EQUATION_MATHML[eq.num] || eq.formulaHtml;
          return `
          <details class="guide-acc-item" ${idx < 4 ? 'open' : ''}>
            <summary>
              <span class="eq-badge">${biSpan(`Eq. (${eq.num})`, `CT (${eq.num})`)}</span>
              ${biStack(eqe.name, eq.name, { tag: 'span' })}
            </summary>
            <div class="details-body">
              <span class="info-card-meta">${biSpan(`${eqe.group} · Thesis p. ${eq.thesisPage} · Slide ${eq.slideId}`, `${eq.group} · Luận văn tr. ${eq.thesisPage} · Slide ${eq.slideId}`)}</span>
              <div class="eq-math-box" aria-label="Equation ${eq.num}">${mathMl}</div>
              ${biLabeledBox('eq-analogy', '1. Core Intuition:', eqe.analogyEn, '1. Hiểu bản chất (Trực giác):', eq.analogyVi)}
              ${biLabeledBox('eq-why-box', '2. Why this mathematical design?', eqe.whyDesignEn, '2. Tại sao phải thiết kế như vậy?', eq.whyDesignVi)}
              ${biLabeledBox('eq-example-box', '3. Worked numerical example on real PDF:', eqe.workedExampleEn, '3. Ví dụ thay số cụ thể trên PDF thật:', eq.workedExampleVi)}
              <div class="eq-symbols-wrap">
                <strong class="eq-symbols-title">${biSpan('Symbol-by-Symbol Definition:', 'Giải thích từng biến và ký hiệu:')}</strong>
                <ul class="bullet-list">
                  ${eq.symbols.map((s, j) => biLi(eqe.symbols[j] || s, s)).join('')}
                </ul>
              </div>
              ${biLabeledBox('eq-qa-tip', '4. Committee Q&A Tip:', eqe.qaTip, '4. Gợi ý trả lời Hội đồng:', eq.qaTip)}
              <div class="sim-actions">
                ${biSpeakBtns(
                  `Equation ${eq.num}, ${eqe.name}. ${eqe.analogyEn} ${eqe.whyDesignEn} ${eqe.qaTip}`,
                  `Công thức số ${eq.num}, ${eq.name}. ${eq.analogyVi} ${eq.whyDesignVi || ''} ${eq.qaTip}`,
                )}
                ${biRefBtns(eq.slideId, eq.thesisPage)}
              </div>
            </div>
          </details>`;
        }).join('')}
      </section>

      <section class="guide-section guide-accordion" id="acc-foundational" aria-labelledby="found-heading">
        <div class="accordion-bar">
          <div>
            <h2 id="found-heading" class="guide-sec-title">${biStack('Part B · 9 Foundational & Auxiliary Neural Formulas — Found. (A) through Found. (I)', 'Phần B · 9 Công thức nền tảng & Mạng phụ — Nền (A) đến Nền (I)', { tag: 'span' })}</h2>
            ${biStack('Covers Median/IQR log scaling, 16-step RWSE, Fourier tabular features, 0-ULP cross-attention, Grad×h XAI, EMA teacher, SSIM/TLSH, 8-head MITRE network, and 36-D URI lexical MLP.', 'Bao trọn nén Log Median/IQR, RWSE 16 bước, khai triển Fourier bảng, mặt nạ 0-ULP, đạo hàm XAI, giáo viên EMA, SSIM/TLSH, mạng đa nhãn 8 hành vi MITRE và mạng từ vựng URI 36 chiều.', { cls: 'guide-sec-sub' })}
          </div>
          <button type="button" class="btn btn-sm" commandfor="acc-foundational" command="--toggle-all" aria-expanded="false">
            <span class="lbl-expand">${biSpan('Expand all 9 formulas', 'Mở tất cả 9 công thức nền')}</span>
            <span class="lbl-collapse">${biSpan('Collapse all', 'Thu gọn tất cả')}</span>
          </button>
        </div>
        ${FOUNDATIONAL_FORMULAS.map((ff, idx) => {
          const ffe = FOUNDATIONAL_FORMULAS_EN[idx];
          const mathMl = FOUNDATIONAL_MATHML[ff.code] || ff.formulaHtml;
          return `
          <details class="guide-acc-item" ${idx < 3 || idx >= 7 ? 'open' : ''}>
            <summary>
              <span class="eq-badge">${biSpan(ffe.code, ff.code)}</span>
              ${biStack(ffe.name, ff.name, { tag: 'span' })}
            </summary>
            <div class="details-body">
              <span class="info-card-meta">${biSpan(`Location: ${ffe.whereRef}`, `Vị trí trong luận văn & mã nguồn: ${ff.whereRef}`)}</span>
              <div class="eq-math-box" aria-label="${esc(ffe.code)}">${mathMl}</div>
              ${biLabeledBox('eq-why-box', 'Mathematical Role & Mechanism:', ffe.meaningEn, 'Bản chất & Vai trò toán học:', ff.meaningVi)}
              ${biLabeledBox('eq-example-box', 'Dimension Check & Real Example:', ffe.exampleEn, 'Kiểm tra số chiều & Ví dụ thực tế:', ff.exampleVi)}
              <div class="sim-actions">
                ${biSpeakBtns(`${ffe.code}, ${ffe.name}. ${ffe.meaningEn}`, `${ff.code}, ${ff.name}. ${ff.meaningVi}`)}
                ${biRefBtns(ff.slideId, ff.thesisPage)}
              </div>
            </div>
          </details>`;
        }).join('')}
      </section>

      <section class="guide-section" aria-labelledby="alg-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="alg-heading" class="guide-sec-title">${biStack('Part C · 8 Formal Pseudocode Algorithms (Appendices B & D)', 'Phần C · 8 Thuật toán mã giả chính thức ở Phụ lục B và Phụ lục D', { tag: 'span' })}</h2>
            ${biStack('Jump straight to the exact pseudocode page in the 97-page EN / 96-page VI thesis PDF.', 'Chọn từng thuật toán để mở đúng trang mã giả trong cuốn luận văn.', { cls: 'guide-sec-sub' })}
          </div>
        </div>
        <div class="cards-2">
          ${THESIS_ALGORITHMS.map((a, i) => {
            const ae = THESIS_ALGORITHMS_EN[i];
            return `
            <article class="info-card">
              <div class="slide-meta-row">
                <span class="badge">${esc(a.code)}</span>
                ${biRefBtns(null, a.page, { thesisLabelEn: `Open p. ${a.page}`, thesisLabelVi: `Mở trang ${a.page}` })}
              </div>
              <h3 class="info-card-title">${biStack(ae.name, a.name, { tag: 'span' })}</h3>
              ${biStack(ae.desc, a.desc)}
            </article>`;
          }).join('')}
        </div>
      </section>
      ${renderSectionNavFooter(2)}
    </div>
  `;
}

function renderPanel3OnnxSpeed() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="onnx-core-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="onnx-core-heading" class="guide-sec-title">${biStack('Deep Dive: ONNX & ONNX Runtime Architecture (From PyTorch to Branch-Free Opset 17)', 'Giải phẫu ONNX & ONNX Runtime trong đề tài (Từ PyTorch sang Opset 17 phi rẽ nhánh)', { tag: 'span' })}</h2>
            ${biStack('What ONNX is, why production eliminates PyTorch/CUDA, how variable-size PDF graphs are collated in pure NumPy, and how SHA-256 parity locks work.', 'Bản chất ONNX là gì, vì sao triển khai thực tế loại bỏ hoàn toàn PyTorch/CUDA, cách đóng gói đồ thị PDF số đỉnh động bằng NumPy thuần và cơ chế khóa băm SHA-256.', { cls: 'guide-sec-sub' })}
          </div>
          <div class="sim-actions">
            ${biRefBtns(19, 96, { slideLabelEn: 'Speed & CDR Slide (S19)', slideLabelVi: 'Slide tốc độ & CDR (S19)', thesisLabelEn: 'Alg. D.3 (p. 96)', thesisLabelVi: 'Thuật toán D.3 (tr. 96)' })}
          </div>
        </div>
        <div class="cards-2">
          ${ONNX_ARCHITECTURE_PILLARS.map((op, idx) => {
            const ope = ONNX_ARCHITECTURE_PILLARS_EN[idx];
            return `
            <article class="info-card ${idx % 2 === 0 ? 'tone-accent' : 'tone-teal'}">
              <span class="badge">${biSpan(ope.badge, op.badge)}</span>
              <h3 class="info-card-title">${biStack(ope.title, op.title, { tag: 'span' })}</h3>
              ${biStack(ope.body, op.body)}
              ${biLabeledBox('sol-box', 'Verified outcome:', ope.highlight, 'Kết quả kiểm chứng:', op.highlight)}
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="onnx-models-heading">
        <div class="guide-sec-head">
          <h2 id="onnx-models-heading" class="guide-sec-title">${biStack('Three Deployed CPU ONNX Models (7.62 MiB Total Disk · +22.33 MiB RSS RAM)', 'Ba mô hình ONNX chạy thực tế trên CPU (Tổng dung lượng 7,62 MiB · +22,33 MiB RAM)', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(9, 45)}
          </div>
        </div>
        <div class="cards-3">
          ${ONNX_MODELS.map((m, i) => {
            const me = ONNX_MODELS_EN[i];
            return `
            <article class="info-card tone-accent">
              <div class="slide-meta-row">
                <span class="badge">${biSpan(me.size, m.size)}</span>
                <span class="badge">${biSpan(me.latency, m.latency)}</span>
              </div>
              <h3 class="info-card-title">${biStack(me.name, m.name, { tag: 'span' })}</h3>
              <span class="info-card-meta">${biSpan(`${me.file} · ${me.params}`, `${m.file} · ${m.params}`)}</span>
              ${biStack(me.desc, m.desc)}
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="onnx-tensor-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="onnx-tensor-heading" class="guide-sec-title">${biStack('Primary PDF-TransGraph Contract: 14 Static Input Tensors & 4 Output Tensors', 'Hợp đồng 14 Tensor đầu vào & 4 Tensor đầu ra của mạng chính PDF-TransGraph', { tag: 'span' })}</h2>
            ${biStack('Matches collate_v4_numpy_feed in v4_graph_numpy.py and Algorithm D.3 (B = batch size, 0 ≤ N ≤ 200 vertices).', 'Khớp chính xác với hàm đóng gói collate_v4_numpy_feed trong v4_graph_numpy.py và Thuật toán D.3 (B = kích thước lô, 0 ≤ N ≤ 200 đỉnh).', { cls: 'guide-sec-sub' })}
          </div>
          ${biRefBtns(null, 96, { thesisLabelEn: 'Appendix D (p. 96)', thesisLabelVi: 'Phụ lục D (tr. 96)' })}
        </div>
        <div tabindex="0" role="region" aria-labelledby="onnx-tensor-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Dir / Chiều'; --label-3: 'Shape / Kích thước'; --label-4: 'Dtype / Kiểu'; --label-5: 'Role / Vai trò';">
            <caption id="onnx-tensor-cap">${biSpan('14 static input tensors and 4 single-pass output tensors executed in 1.662 ms on CPU', '14 tensor đầu vào tĩnh và 4 tensor đầu ra trả về trong 1 lượt chạy xuôi 1,662 ms trên CPU')}</caption>
            <thead>
              <tr>
                <th scope="col">Tensor</th>
                <th scope="col">${biSpan('Direction', 'Chiều')}</th>
                <th scope="col">${biSpan('Shape', 'Kích thước')}</th>
                <th scope="col">${biSpan('Dtype', 'Kiểu số')}</th>
                <th scope="col">${biSpan('Mathematical Meaning & Runtime Role', 'Ý nghĩa toán học & Vai trò thực thi')}</th>
              </tr>
            </thead>
            <tbody>
              ${ONNX_TENSOR_CONTRACT.map((tc, i) => {
                const tce = ONNX_TENSOR_CONTRACT_EN[i];
                return `
                <tr>
                  <th scope="row"><span class="code-inline">${esc(tc.idx)} · ${esc(tc.name)}</span></th>
                  <td><strong>${biSpan(tce.dir, tc.dir)}</strong></td>
                  <td><span class="code-inline">${esc(tc.shape)}</span></td>
                  <td><span class="code-inline">${esc(tc.dtype)}</span></td>
                  <td>${biStack(tce.role, tc.role)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>

        <div class="cards-2">
          ${AUX_ONNX_CONTRACTS.map((ac, i) => {
            const ace = AUX_ONNX_CONTRACTS_EN[i];
            return `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${biStack(ace.model, ac.model, { tag: 'span' })}</h3>
              ${biLabeledBox('eq-why-box', 'Inputs:', ace.inputs, 'Đầu vào:', ac.inputs)}
              ${biLabeledBox('sol-box', 'Outputs:', ace.outputs, 'Đầu ra:', ac.outputs)}
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="speed-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="speed-heading" class="guide-sec-title">${biStack('Measured CPU Latency & 6 Algorithmic Optimizations', 'Tốc độ thực tế trên CPU và 6 tối ưu từ thuật toán (0 gian lận bỏ bước)', { tag: 'span' })}</h2>
            ${biStack(SPEED_BREAKDOWN_EN.envNote, SPEED_BREAKDOWN.envNote, { cls: 'guide-sec-sub' })}
          </div>
          <div class="sim-actions">
            ${biRefBtns(19, 65)}
          </div>
        </div>

        <div class="cards-2">
          ${SPEED_BREAKDOWN.stages.map((st, i) => {
            const ste = SPEED_BREAKDOWN_EN.stages[i];
            return `
            <article class="info-card tone-ok">
              <div class="slide-meta-row">
                <span class="badge">${biSpan(ste.value, st.value)}</span>
              </div>
              <h3 class="info-card-title">${biStack(ste.label, st.label, { tag: 'span' })}</h3>
              ${biStack(ste.detail, st.detail)}
            </article>`;
          }).join('')}
        </div>

        <div class="cards-3">
          ${SPEED_BREAKDOWN.fairComparisons.map((c, i) => {
            const ce = SPEED_BREAKDOWN_EN.fairComparisons[i];
            return `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${biStack(ce.peer, c.peer, { tag: 'span' })}</h3>
              ${biStack(ce.text, c.text)}
            </article>`;
          }).join('')}
        </div>

        <article class="info-card tone-accent">
          <h3 class="info-card-title">${biStack('6 Algorithmic Optimizations Driving CPU Throughput (Bit-Exact 0.0 ULP)', '6 tối ưu thuật toán tạo ra tốc độ này (bảo toàn 0,0 ULP, không bỏ qua kiểm tra)', { tag: 'span' })}</h3>
          <ul class="bullet-list">
            ${SPEED_BREAKDOWN.algorithmicReasons
              .map((r, i) => {
                const re = SPEED_BREAKDOWN_EN.algorithmicReasons[i];
                return `<li class="g-bi-li">
                  <span class="g-en"><strong>${esc(re.title)}:</strong> ${esc(re.detail)}</span>
                  <span class="g-vi"><strong>${esc(r.title)}:</strong> ${esc(r.detail)}</span>
                </li>`;
              })
              .join('')}
          </ul>
        </article>
      </section>

      <section class="guide-section" aria-labelledby="train-heading">
        <div class="guide-sec-head">
          <h2 id="train-heading" class="guide-sec-title">${biStack('3-Phase CUDA Training Pipeline Prior to ONNX Export Freeze', 'Quy trình huấn luyện 3 giai đoạn trên CUDA trước khi đóng băng xuất ONNX', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(11, 41)}
          </div>
        </div>
        <div class="cards-3">
          ${TRAINING_STAGES.map((t, i) => {
            const te = TRAINING_STAGES_EN[i];
            return `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${biStack(te.step, t.step, { tag: 'span' })}</h3>
              <span class="info-card-meta">${biSpan(te.meta, t.meta)}</span>
              ${biStack(te.detail, t.detail)}
            </article>`;
          }).join('')}
        </div>
      </section>
      ${renderSectionNavFooter(3)}
    </div>
  `;
}

function renderPanel4PostCdr() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="conf-heading">
        <div class="guide-sec-head">
          <h2 id="conf-heading" class="guide-sec-title">${biStack('Mondrian Conformal Prediction (α = 0.01) — 4 Operational Set States', 'Mondrian Conformal (α = 0,01) — 4 trạng thái tập dự đoán đầu ra', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(17, 44)}
          </div>
        </div>
        <div class="cards-4">
          ${CONFORMAL_STATES.map((c, i) => {
            const ce = CONFORMAL_STATES_EN[i];
            return `
            <article class="info-card tone-${esc(c.tone)}">
              <span class="kpi-val">${esc(c.set)}</span>
              <h3 class="info-card-title">${biStack(ce.name, c.name, { tag: 'span' })}</h3>
              ${biStack(ce.desc, c.desc)}
            </article>`;
          }).join('')}
        </div>
        ${biLabeledBox(
          'eq-why-box',
          'Only 2 non-statistical operational gates exist (never distorting Conformal probabilities):',
          '(1) Encryption gate refusing to guess on uninspected AES-256 ciphertext without a password; (2) Explicit admin-configured offline SHA-256/domain blocklists.',
          '2 cổng vận hành phi thống kê duy nhất (không làm lệch xác suất Conformal):',
          '(1) Cổng khóa mật khẩu từ chối đoán mò trên bản mã AES-256 khi chưa giải mã được; (2) Danh sách chặn SHA-256/tên miền ngoại tuyến khi quản trị viên chủ động cấu hình.',
        )}
      </section>

      <section class="guide-section" aria-labelledby="xai-heading">
        <div class="guide-sec-head">
          <h2 id="xai-heading" class="guide-sec-title">${biStack('Strict Separation: Neural Attribution (XAI) vs. Static Parser Evidence', 'Tách bạch minh bạch giữa Giải thích mô hình (XAI) và Bằng chứng tĩnh', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(18, 62)}
          </div>
        </div>
        <div class="cards-2">
          ${XAI_VS_STATIC.map((x, i) => {
            const xe = XAI_VS_STATIC_EN[i];
            return `
            <article class="info-card tone-${esc(x.tone)}">
              <h3 class="info-card-title">${biStack(xe.side, x.side, { tag: 'span' })}</h3>
              <ul class="bullet-list">
                ${x.items.map((it, j) => biLi(xe.items[j], it)).join('')}
              </ul>
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="t2-heading">
        <div class="guide-sec-head">
          <h2 id="t2-heading" class="guide-sec-title">${biStack('Optional Tier-2 Extension: CPU ONNX RapidOCR + 9Router', 'Nhánh mở rộng Tầng 2 chọn lọc: ONNX RapidOCR + 9Router', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(12, 45)}
          </div>
        </div>
        <div class="cards-3">
          ${TIER2_LAYERS.map((l, i) => {
            const le = TIER2_LAYERS_EN[i];
            return `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${biStack(le.step, l.step, { tag: 'span' })}</h3>
              ${biStack(le.detail, l.detail)}
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="cdr-heading">
        <div class="guide-sec-head">
          <h2 id="cdr-heading" class="guide-sec-title">${biStack('In-Place Binary Sanitization (pikepdf CDR) & RFC 5322 .eml Gateway', 'Làm sạch nhị phân tại chỗ (pikepdf CDR) và cổng thư .eml', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(19, 45)}
          </div>
        </div>
        <ul class="bullet-list">
          ${CDR_GATES.map((g, i) => biLi(CDR_GATES_EN[i], g)).join('')}
        </ul>
      </section>
      ${renderSectionNavFooter(4)}
    </div>
  `;
}

function renderPanel5LabExp() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="lab-heading">
        <div class="guide-sec-head">
          <h2 id="lab-heading" class="guide-sec-title">${biStack('5-Phase Air-Gapped REMnux VMware Protocol (0 Malware PDFs Touch Windows)', 'Hạ tầng máy ảo REMnux ngắt mạng 5 pha (0 tệp mã độc chạm Windows)', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(13, 48)}
          </div>
        </div>
        <div class="cards-3">
          ${LAB_PHASES.map((p, i) => {
            const pe = LAB_PHASES_EN[i];
            return `
            <article class="info-card tone-warn">
              <h3 class="info-card-title">${biStack(pe.phase, p.phase, { tag: 'span' })}</h3>
              ${biStack(pe.detail, p.detail)}
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="bars-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="bars-heading" class="guide-sec-title">${biStack('Head-to-Head Experimental Benchmarks Against Competing Paradigms', 'So sánh thực nghiệm trực tiếp với các mô hình và phương pháp khác', { tag: 'span' })}</h2>
            ${biStack('Evaluated on identical TLSH ≥ 31 cluster-disjoint splits against flat MLP, LightGBM, XGBoost, GIN, and static rule scanners.', 'Đối chiếu trực tiếp trên cùng tập tách cụm TLSH ≥ 31 với MLP phẳng, LightGBM, XGBoost, GIN và bộ quét luật tĩnh.', { cls: 'guide-sec-sub' })}
          </div>
        </div>
        ${BENCHMARK_BARS.map((grp, gi) => {
          const grpe = BENCHMARK_BARS_EN[gi];
          return `
          <div class="bar-group">
            <div>
              <h3 class="info-card-title">${biStack(grpe.title, grp.title, { tag: 'span' })}</h3>
              ${biStack(grpe.caption, grp.caption, { cls: 'guide-sec-sub' })}
            </div>
            ${grp.items
              .map((it, ii) => {
                const ite = grpe.items[ii];
                return `
              <div class="bar-row">
                <div class="bar-meta">
                  <span class="bar-label">${biSpan(ite.label, it.label)}</span>
                  <span class="bar-val">${biSpan(ite.valueText, it.valueText)}</span>
                </div>
                <div class="bar-track" aria-hidden="true">
                  <div class="bar-fill tone-${esc(it.tone)}" style="inline-size: ${Math.max(2, Math.min(100, it.pct))}%"></div>
                </div>
              </div>`;
              })
              .join('')}
          </div>`;
        }).join('')}
      </section>

      <section class="guide-section" aria-labelledby="ds-heading">
        <div class="guide-sec-head">
          <h2 id="ds-heading" class="guide-sec-title">${biStack('Evaluation Datasets & TLSH ≥ 31 Cluster-Disjoint Protocol', 'Các bộ dữ liệu thực nghiệm và kỷ luật tách cụm TLSH ≥ 31', { tag: 'span' })}</h2>
          ${biRefBtns(null, 47)}
        </div>
        <div tabindex="0" role="region" aria-labelledby="ds-table-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Scale / Quy mô'; --label-3: 'Partitions / Phân chia'; --label-4: 'Notes / Ghi chú';">
            <caption id="ds-table-cap">${biSpan('Summary of the 4 benchmark PDF cohorts (zero near-duplicate split leakage)', 'Tổng hợp 4 bộ dữ liệu chuẩn dùng trong nghiên cứu (tách cụm chống rò rỉ mẫu gần trùng)')}</caption>
            <thead>
              <tr>
                <th scope="col">${biSpan('Cohort', 'Bộ dữ liệu')}</th>
                <th scope="col">${biSpan('Scale', 'Quy mô')}</th>
                <th scope="col">${biSpan('Partitions & Role', 'Phân chia & Vai trò')}</th>
                <th scope="col">${biSpan('Audit Notes', 'Ghi chú kiểm định')}</th>
              </tr>
            </thead>
            <tbody>
              ${DATASET_ROWS.map((r, i) => {
                const re = DATASET_ROWS_EN[i];
                return `
                <tr>
                  <th scope="row">${biStack(re.cohort, r.cohort)}</th>
                  <td><strong>${biSpan(re.count, r.count)}</strong></td>
                  <td>${biStack(re.role, r.role)}</td>
                  <td>${biStack(re.note, r.note)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="guide-section" aria-labelledby="master-metrics-heading">
        <div class="guide-sec-head">
          <h2 id="master-metrics-heading" class="guide-sec-title">${biStack('Master Defense Metrics Ledger (RQ1 → RQ2 → RQ3)', 'Bảng tổng hợp 6 cụm số liệu bảo vệ khóa SHA-256 (RQ1 → RQ2 → RQ3)', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(14, null, { slideLabelEn: 'RQ1 (S14)', slideLabelVi: 'RQ1 (S14)' })}
            ${biRefBtns(15, null, { slideLabelEn: 'RQ2 (S15–16)', slideLabelVi: 'RQ2 (S15–16)' })}
            ${biRefBtns(18, null, { slideLabelEn: 'RQ3 (S17–19)', slideLabelVi: 'RQ3 (S17–19)' })}
          </div>
        </div>
        <div tabindex="0" role="region" aria-labelledby="metrics-table-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Key Result / Kết quả'; --label-3: 'Context / Đối chứng';">
            <caption id="metrics-table-cap">${biSpan('SHA-256 locked experimental results for committee Q&A', 'Số liệu khóa SHA-256 dùng đối đáp trực tiếp trước Hội đồng')}</caption>
            <thead>
              <tr>
                <th scope="col">${biSpan('Evaluation Axis', 'Hạng mục')}</th>
                <th scope="col">${biSpan('Headline Metric', 'Kết quả chính')}</th>
                <th scope="col">${biSpan('Context & Comparison', 'Ý nghĩa & Đối chứng')}</th>
              </tr>
            </thead>
            <tbody>
              ${MASTER_METRICS_ROWS.map((r, i) => {
                const re = MASTER_METRICS_ROWS_EN[i];
                return `
                <tr>
                  <th scope="row">${biStack(re.group, r.group)}</th>
                  <td><strong>${biStack(re.metric, r.metric)}</strong></td>
                  <td>${biStack(re.note, r.note)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="guide-section" aria-labelledby="prov-ledger-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="prov-ledger-heading" class="guide-sec-title">${biStack('Dataset & Peer-Baseline Provenance Ledger (“Where Do These Numbers Come From?”)', 'Sổ đối chứng xuất xứ dữ liệu & số liệu so sánh (“Số liệu này lấy từ đâu?”)', { tag: 'span' })}</h2>
            ${biStack('Separates qualitative peer-reviewed paper traits (Slide 5) from 100% author-executed identical-split benchmarks locked by SHA-256 (Slides 13–19).', 'Tách bạch rõ bảng định tính trích từ bài báo bình duyệt gốc (Slide 5) với 100% số liệu mô hình đối chứng tự huấn luyện trên cùng tập khóa SHA-256 (Slide 13–19).', { cls: 'guide-sec-sub' })}
          </div>
          <div class="sim-actions">
            ${biRefBtns(13, 88, { slideLabelEn: 'Datasets (S13)', slideLabelVi: 'Dữ liệu (S13)', thesisLabelEn: 'Table C.5 (EN p. 88)', thesisLabelVi: 'Bảng C.5 (VI tr. 87)', thesisPageVi: 87 })}
            <a class="btn btn-sm" href="./papers/index.html" target="_blank" rel="noopener noreferrer">${biSpan('📚 Saved Reference Papers (Slide 23)', '📚 Kho Bài Báo Gốc Đã Lưu (Slide 23)')}</a>
          </div>
        </div>
        <div tabindex="0" role="region" aria-labelledby="prov-ledger-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Primary Source / Xuất xứ'; --label-3: 'Protocol / Giao thức đối chứng';">
            <caption id="prov-ledger-cap">${biSpan('Complete provenance of every dataset and peer baseline shown on the 25 defense slides', 'Xuất xứ đầy đủ của mọi tập dữ liệu và mô hình đối chứng trên 25 slide bảo vệ')}</caption>
            <thead>
              <tr>
                <th scope="col">${biSpan('Slides & Cohort', 'Slide & Nhóm số liệu')}</th>
                <th scope="col">${biSpan('Primary Public Source & Venue [Ref]', 'Nguồn công khai & Hội nghị gốc [TL]')}</th>
                <th scope="col">${biSpan('Verification Protocol', 'Giao thức đối chứng thực nghiệm')}</th>
              </tr>
            </thead>
            <tbody>
              ${PROVENANCE_LEDGER.map((r, i) => {
                const re = PROVENANCE_LEDGER_EN[i];
                return `
                <tr>
                  <th scope="row">${biStack(re.slides, r.slides)}</th>
                  <td>${biStack(re.origin, r.origin)}</td>
                  <td>${biStack(re.protocol, r.protocol)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>
      ${renderSectionNavFooter(5)}
    </div>
  `;
}

function renderPanel6CodeDeploy() {
  const streamVi = [
    {
      title: '1. Backend zero-spool streaming',
      meta: 'src/malpdf/web/http.py · store.py · production/web_service.py',
      body: 'Đọc thẳng request.stream() qua MultipartParser trong RAM (không ghi đĩa tạm SpooledTemporaryFile), giải nén gzip kèm băm SHA-256 tăng dần và quét tệp 1 trên /api/scan/batch ngay trong lúc tệp 2 đang truyền lên.',
    },
    {
      title: '2. Frontend 2 làn tải và 4 làn quét',
      meta: 'src/malpdf/web/static/dashboard-app.js',
      body: 'Tách làn tải lên (MAX_CONCURRENT_UPLOADS = 2) khỏi làn chờ quét (MAX_IN_FLIGHT_SCANS = 4), trả slot tải ngay tại xhr.upload.onload. Tệp đầu tiên hiện kết quả ngay; hỗ trợ kéo-thả, + Thêm và hủy từng tệp đang chờ.',
    },
    {
      title: '3. Sidecar 9Router mã hóa AES-256-GCM',
      meta: 'production/sidecar_9router.py · 9router_space/hf_supervisor.mjs',
      body: 'Chạy dịch vụ định tuyến đa mô hình LLM trên loopback 127.0.0.1:20128, mã hóa trạng thái SQLite thành state.enc (HKDF + AES-256-GCM) đồng bộ lên HF Dataset riêng tư để không mất phiên khi container khởi động lại.',
    },
  ];
  const tones = ['tone-accent', 'tone-teal', 'tone-warn'];

  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="code-heading">
        <div class="guide-sec-head">
          <h2 id="code-heading" class="guide-sec-title">${biStack('Repository Directory & Module Architecture Map', 'Bản đồ thư mục và cấu trúc mã nguồn toàn dự án', { tag: 'span' })}</h2>
          ${biRefBtns(null, 90, { thesisLabelEn: 'Appendix D (p. 90)', thesisLabelVi: 'Phụ lục D (tr. 90)' })}
        </div>
        <div tabindex="0" role="region" aria-labelledby="code-table-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Path / Đường dẫn'; --label-3: 'Key Files / Thành phần'; --label-4: 'Role / Trách nhiệm';">
            <caption id="code-table-cap">${biSpan('8 primary subsystems of the MalPDFDeepDetection codebase', '8 phân khu chính của kho mã nguồn MalPDFDeepDetection')}</caption>
            <thead>
              <tr>
                <th scope="col">${biSpan('Subsystem', 'Phân khu')}</th>
                <th scope="col">${biSpan('Path', 'Đường dẫn')}</th>
                <th scope="col">${biSpan('Key Modules', 'Thành phần chính')}</th>
                <th scope="col">${biSpan('Responsibility', 'Trách nhiệm')}</th>
              </tr>
            </thead>
            <tbody>
              ${CODEBASE_MAP.map((c, i) => {
                const ce = CODEBASE_MAP_EN[i];
                return `
                <tr>
                  <th scope="row">${biStack(ce.area, c.area)}</th>
                  <td><span class="code-inline">${esc(c.path)}</span></td>
                  <td>${biStack(ce.keyFiles, c.keyFiles)}</td>
                  <td>${biStack(ce.desc, c.desc)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="guide-section" aria-labelledby="stream-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="stream-heading" class="guide-sec-title">${biStack('Concurrent Upload/Scan Streaming & Encrypted 9Router Sidecar', 'Luồng tải–quét song song trên Web và sidecar 9Router', { tag: 'span' })}</h2>
            <p class="guide-sec-sub">${biSpan('Live deployment at https://drstone113-malpdfdetection.hf.space', 'Triển khai thực tế tại https://drstone113-malpdfdetection.hf.space')}</p>
          </div>
        </div>
        <div class="cards-3">
          ${streamVi.map((sv, i) => {
            const se = STREAMING_CARDS_EN[i];
            return `
            <article class="info-card ${tones[i]}">
              <h3 class="info-card-title">${biStack(se.title, sv.title, { tag: 'span' })}</h3>
              <span class="info-card-meta">${esc(sv.meta)}</span>
              ${biStack(se.body, sv.body)}
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="ent-heading">
        <div class="guide-sec-head">
          <h2 id="ent-heading" class="guide-sec-title">${biStack('5 Pure-ONNX Enterprise Integration Channels (Zero PyTorch Dependency)', '5 kênh tích hợp doanh nghiệp (chạy thuần ONNX, không phụ thuộc PyTorch)', { tag: 'span' })}</h2>
          ${biRefBtns(19, null)}
        </div>
        <div class="cards-2">
          ${ENTERPRISE_CHANNELS.map((ch, i) => {
            const che = ENTERPRISE_CHANNELS_EN[i];
            return `
            <article class="info-card">
              <span class="badge">${biSpan(`Channel ${ch.num}`, `Kênh ${ch.num}`)}</span>
              <h3 class="info-card-title">${biStack(che.name, ch.name, { tag: 'span' })}</h3>
              ${biStack(che.detail, ch.detail)}
            </article>`;
          }).join('')}
        </div>
      </section>
      ${renderSectionNavFooter(6)}
    </div>
  `;
}

function renderPanel7Mastery() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="contrib-heading">
        <div class="guide-sec-head">
          <h2 id="contrib-heading" class="guide-sec-title">${biStack('Four End-to-End Thesis Contributions (Slide 20 & Part 6 Conclusion)', '4 đóng góp xuyên suốt quy trình nghiên cứu (Slide 20 và Phần Kết luận)', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(20, 72)}
          </div>
        </div>
        <div class="cards-2">
          ${FOUR_CONTRIBUTIONS.map((c, i) => {
            const ce = FOUR_CONTRIBUTIONS_EN[i];
            return `
            <article class="info-card tone-ok">
              <span class="badge">${biSpan(ce.num, c.num)}</span>
              <h3 class="info-card-title">${biStack(ce.title, c.title, { tag: 'span' })}</h3>
              ${biStack(ce.body, c.body)}
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="lim-heading">
        <div class="guide-sec-head">
          <h2 id="lim-heading" class="guide-sec-title">${biStack('Current Limitations & Future Research Directions', 'Hạn chế hiện tại và hướng nghiên cứu mở rộng', { tag: 'span' })}</h2>
          <div class="sim-actions">
            ${biRefBtns(21, 73)}
          </div>
        </div>
        <div class="cards-2">
          <article class="info-card tone-warn">
            <h3 class="info-card-title">${biStack('3 Current Limitations', '3 hạn chế hiện tại', { tag: 'span' })}</h3>
            <ul class="bullet-list">
              ${LIMITATIONS_AND_FUTURE.limitations.map((l, i) => biLi(LIMITATIONS_AND_FUTURE_EN.limitations[i], l)).join('')}
            </ul>
          </article>
          <article class="info-card tone-teal">
            <h3 class="info-card-title">${biStack('4 Future Research Extensions', '4 hướng mở rộng tiếp theo', { tag: 'span' })}</h3>
            <ul class="bullet-list">
              ${LIMITATIONS_AND_FUTURE.future.map((f, i) => biLi(LIMITATIONS_AND_FUTURE_EN.future[i], f)).join('')}
            </ul>
          </article>
        </div>
      </section>

      <section class="guide-section guide-accordion" id="acc-flashcards" aria-labelledby="fc-heading">
        <div class="accordion-bar">
          <div>
            <h2 id="fc-heading" class="guide-sec-title">${biStack('12 Deep Technical Defense Flashcards', '12 câu hỏi kỹ thuật chuyên sâu thường gặp khi bảo vệ', { tag: 'span' })}</h2>
            ${biStack('Supplements the 16 primary committee Q&As with deep architecture, ONNX, speed, and security answers.', 'Bổ sung cho 16 câu Hỏi Đáp chính bằng các câu hỏi xoáy sâu vào kiến trúc, ONNX, tốc độ và an toàn triển khai.', { cls: 'guide-sec-sub' })}
          </div>
          <button type="button" class="btn btn-sm" commandfor="acc-flashcards" command="--toggle-all" aria-expanded="false">
            <span class="lbl-expand">${biSpan('Expand all 12 flashcards', 'Mở tất cả 12 câu')}</span>
            <span class="lbl-collapse">${biSpan('Collapse all', 'Thu gọn tất cả')}</span>
          </button>
        </div>
        ${QUICK_FLASHCARDS.map((f, idx) => {
          const fe = QUICK_FLASHCARDS_EN[idx];
          return `
          <details class="guide-acc-item" ${idx < 3 ? 'open' : ''}>
            <summary>${biStack(fe.q, f.q, { tag: 'span' })}</summary>
            <div class="details-body">
              ${biStack(fe.a, f.a)}
              <div class="sim-actions">
                ${biSpeakBtns(`${fe.q} ${fe.a}`, `${f.q} ${f.a}`)}
              </div>
            </div>
          </details>`;
        }).join('')}
      </section>
      ${renderSectionNavFooter(7)}
    </div>
  `;
}

function renderPanel8FullScriptOverview() {
  const chapters = [
    { titleEn: 'Opening & 7-Part Research Outline (Slides 1–2)', titleVi: 'Chào Hội đồng, Cảm ơn & Bố cục 7 phần (Slide 1–2)', slideIds: [1, 2] },
    { titleEn: '1) Problem Statement (Slide 3)', titleVi: '1) Đặt vấn đề (Slide 3)', slideIds: [3] },
    { titleEn: '2) Background & Related Work (Slides 4–5)', titleVi: '2) Tổng quan & Nghiên cứu liên quan (Slide 4–5)', slideIds: [4, 5] },
    { titleEn: '3) Objectives & Research Questions (Slide 6)', titleVi: '3) Mục tiêu & Câu hỏi nghiên cứu (Slide 6)', slideIds: [6] },
    { titleEn: '4) Proposed Method & AI Innovations (Slides 7–12)', titleVi: '4) Phương pháp đề xuất & Cải tiến AI (Slide 7–12)', slideIds: [7, 8, 9, 10, 11, 12] },
    { titleEn: '5) Experimental Evaluation (Slides 13–19)', titleVi: '5) Thực nghiệm & Đánh giá (Slide 13–19)', slideIds: [13, 14, 15, 16, 17, 18, 19] },
    { titleEn: '6) Conclusion & Future Work (Slides 20–21)', titleVi: '6) Kết luận & Hướng phát triển (Slide 20–21)', slideIds: [20, 21] },
    { titleEn: '7) Live Demonstration (Slide 22)', titleVi: '7) Minh họa trực tiếp mô hình (Slide 22)', slideIds: [22] },
    { titleEn: 'References, Experiment JSONs & Closing Thanks (Slides 23–25)', titleVi: 'Tài liệu tham khảo, Tệp thực nghiệm & Lời cảm ơn kết thúc (Slide 23–25)', slideIds: [23, 24, 25] },
  ];

  return `
    <div class="guide-panel-body">
      <section class="quick-hub-card" aria-labelledby="g-fullscript-heading">
        <div class="guide-sec-head" style="border-block-end:0;padding-block-end:0;">
          <div>
            <span class="guide-kicker">${biSpan('Complete Spoken Defense Manuscript · 25 Slides + 4 Live Demos + 16 Q&As', 'Toàn bộ Kịch bản nói Bảo vệ Luận văn · 25 Slide + 4 Bước Demo + 16 Câu Hỏi Đáp')}</span>
            <h2 id="g-fullscript-heading" class="guide-sec-title">${biStack('Continuous End-to-End Speaking Script (EN + VI)', 'Bản ghi liền mạch toàn bộ lời nói từ lúc chào Hội đồng đến hết Hỏi Đáp', { tag: 'span' })}</h2>
          </div>
          <div class="sim-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-full-script="1">📜 ${biSpan('Open Dedicated Teleprompter & Print View', 'Mở trang Toàn bộ Script (Đọc liền mạch / Sao chép / In A4)')}</button>
          </div>
        </div>
      </section>

      ${chapters
        .map((ch) => {
          const items = ch.slideIds
            .map((sid) => {
              const s = SLIDE_SCRIPTS.find((x) => x.id === sid);
              if (!s) return '';
              const enText = s.segments.map((g) => g.en).join(' ');
              const viText = s.segments.map((g) => g.vi).join(' ');
              return `
              <article class="info-card tone-accent">
                <div class="slide-meta-row">
                  <span class="badge">Slide ${s.id} · ⏱ ${esc(s.timeRange)}</span>
                  <div class="sim-actions">
                    ${biSpeakBtns(enText, viText)}
                    ${biRefBtns(s.id, s.thesisPdfPage)}
                  </div>
                </div>
                <h4 class="info-card-title">${biStack(s.titleEn, s.titleVi, { tag: 'span' })}</h4>
                ${biLabeledBox('eq-why-box', 'Stage cue:', s.stageCueVi, 'Cử chỉ trên bục:', s.stageCueVi)}
                <div class="g-script-prose">
                  <p class="g-en">${esc(enText)}</p>
                  <p class="g-vi">${esc(viText)}</p>
                </div>
              </article>`;
            })
            .join('');
          return `
          <section class="guide-section">
            <h3 class="guide-sec-title">${biStack(ch.titleEn, ch.titleVi, { tag: 'span' })}</h3>
            <div class="guide-script-stack">${items}</div>
          </section>`;
        })
        .join('')}

      <section class="guide-section">
        <h3 class="guide-sec-title">${biStack('Live Demonstration Script (4 Real-File Verification Steps)', 'Kịch bản lời nói khi thao tác Live Demo 4 bước', { tag: 'span' })}</h3>
        <div class="guide-script-stack">
          ${DEMO_SCRIPTS.map((d) => {
            const enText = d.segments.map((g) => g.en).join(' ');
            const viText = d.segments.map((g) => g.vi).join(' ');
            return `
            <article class="info-card tone-teal">
              <div class="slide-meta-row">
                <span class="badge">${esc(d.durationLabel)}</span>
                <div class="sim-actions">${biSpeakBtns(enText, viText)}</div>
              </div>
              <h4 class="info-card-title">${biStack(d.titleEn, d.titleVi, { tag: 'span' })}</h4>
              <div class="g-script-prose">
                <p class="g-en">${esc(enText)}</p>
                <p class="g-vi">${esc(viText)}</p>
              </div>
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="guide-section guide-accordion" id="acc-guide-qa">
        <div class="accordion-bar">
          <h3 class="guide-sec-title">${biStack('16 Committee Q&A Spoken Rehearsal Scripts', '16 Kịch bản trả lời Hỏi Đáp Hội đồng', { tag: 'span' })}</h3>
          <button type="button" class="btn btn-sm" commandfor="acc-guide-qa" command="--toggle-all" aria-expanded="false">
            <span class="lbl-expand">${biSpan('Expand all 16 Q&As', 'Mở tất cả 16 câu')}</span>
            <span class="lbl-collapse">${biSpan('Collapse all', 'Thu gọn tất cả')}</span>
          </button>
        </div>
        ${QA_SCRIPTS.map((q, idx) => {
          const enText = q.segments.map((g) => g.en).join(' ');
          const viText = q.segments.map((g) => g.vi).join(' ');
          return `
          <details class="guide-acc-item" ${idx < 2 ? 'open' : ''}>
            <summary><span class="eq-badge">${esc(q.code)}</span> ${biStack(q.questionEn, q.questionVi, { tag: 'span' })}</summary>
            <div class="details-body">
              <div class="g-script-prose">
                <p class="g-en">${esc(enText)}</p>
                <p class="g-vi">${esc(viText)}</p>
              </div>
              <div class="sim-actions">
                ${biSpeakBtns(enText, viText)}
                ${biRefBtns(null, q.thesisPdfPage, { thesisLabelEn: q.refLabel, thesisLabelVi: q.refLabel })}
              </div>
            </div>
          </details>`;
        }).join('')}
      </section>
      ${renderSectionNavFooter(8)}
    </div>
  `;
}

export function initProjectGuide({
  container,
  initialSubTab = 0,
  initialLangMode = 'both',
  onOpenSlide,
  onOpenThesisPage,
  onOpenFullScript,
  onSpeakText,
  onSpeakVi,
  onLangModeChange,
  onSubTabChange,
}) {
  if (!container) return { activateSubTab: () => {}, setLangMode: () => {} };

  const searchIndex = buildSearchIndex();
  const normalizedInitial = initialSubTab === 'may-hoc-11-cong-thuc' ? 'cong-thuc-toan' : initialSubTab;
  const initialIdx =
    typeof normalizedInitial === 'number'
      ? normalizedInitial
      : GUIDE_TABS.findIndex((t) => t.slug === normalizedInitial || t.id === normalizedInitial);
  let activeSubTab = initialIdx >= 0 && initialIdx < GUIDE_TABS.length ? initialIdx : 0;
  let activeScenarioId = PIPELINE_SCENARIOS[0].id;
  let guideLangMode = ['both', 'en', 'vi'].includes(initialLangMode) ? initialLangMode : 'both';

  container.dataset.guideLang = guideLangMode;

  container.innerHTML = `
    <div class="guide-hero-banner">
      <div class="guide-hero-inner">
        <span class="guide-kicker">${biSpan('MalPDF DeepDetection · Architecture, Math & ONNX Atlas', 'Sổ tay Kiến trúc, Công thức Toán & ONNX')}</span>
        <h2 class="guide-main-title">${biStack('Bilingual Project Handbook (EN + VI)', 'Sổ tay dự án Song ngữ (Anh – Việt)', { tag: 'span' })}</h2>
      </div>
    </div>

    <div class="guide-sticky-head">
      <div class="guide-head-top">
        <div class="guide-head-controls">
          <div class="seg guide-lang-seg" role="group" aria-label="Handbook language mode">
            <button type="button" data-guide-lang-btn="both" aria-pressed="${String(guideLangMode === 'both')}">Song ngữ EN·VI</button>
            <button type="button" data-guide-lang-btn="en" aria-pressed="${String(guideLangMode === 'en')}">English</button>
            <button type="button" data-guide-lang-btn="vi" aria-pressed="${String(guideLangMode === 'vi')}">Tiếng Việt</button>
          </div>

          <div class="guide-search-wrap">
            <input type="search" id="guide-search" class="search-input" placeholder="Search EN/VI (e.g. ONNX, Opset 17, Eq 8, stopgrad, RWSE, Mondrian, CDR...)" aria-label="Search bilingual project handbook">
            <span id="guide-search-count" class="guide-search-count" role="status" hidden></span>
            <button type="button" id="guide-search-clear" class="btn btn-sm" hidden>${biSpan('Clear', 'Xóa')}</button>
          </div>
        </div>
      </div>

      <div class="guide-tabs-outer">
        <div id="guide-tablist" class="guide-tabs" role="tablist" focusgroup="tablist nomemory" aria-label="9 project handbook sections">
          ${GUIDE_TABS.map(
            (t, i) =>
              `<button type="button" role="tab" id="gtab-${esc(t.id)}" data-gtab-idx="${i}" data-gtab-slug="${esc(t.slug)}" aria-selected="${i === activeSubTab ? 'true' : 'false'}" ${i === activeSubTab ? 'focusgroupstart tabindex="0"' : 'tabindex="-1"'}><span class="g-tab-en">${esc(GUIDE_TABS_EN[i].label)}</span><span class="g-tab-vi">${esc(t.label)}</span></button>`,
          ).join('')}
        </div>
      </div>
    </div>

    <div class="guide-content">
      <div id="guide-search-results" class="guide-search-results" hidden></div>
      <div id="guide-panels" class="guide-panels">
        <div id="gpanel-0" role="tabpanel" aria-labelledby="gtab-overview" ${activeSubTab === 0 ? '' : 'hidden="until-found"'}>${renderPanel0Overview(activeScenarioId)}</div>
        <div id="gpanel-1" role="tabpanel" aria-labelledby="gtab-extractor" ${activeSubTab === 1 ? '' : 'hidden="until-found"'}>${renderPanel1Extractor()}</div>
        <div id="gpanel-2" role="tabpanel" aria-labelledby="gtab-math" ${activeSubTab === 2 ? '' : 'hidden="until-found"'}>${renderPanel2Math()}</div>
        <div id="gpanel-3" role="tabpanel" aria-labelledby="gtab-onnx" ${activeSubTab === 3 ? '' : 'hidden="until-found"'}>${renderPanel3OnnxSpeed()}</div>
        <div id="gpanel-4" role="tabpanel" aria-labelledby="gtab-post-cdr" ${activeSubTab === 4 ? '' : 'hidden="until-found"'}>${renderPanel4PostCdr()}</div>
        <div id="gpanel-5" role="tabpanel" aria-labelledby="gtab-lab-exp" ${activeSubTab === 5 ? '' : 'hidden="until-found"'}>${renderPanel5LabExp()}</div>
        <div id="gpanel-6" role="tabpanel" aria-labelledby="gtab-code-deploy" ${activeSubTab === 6 ? '' : 'hidden="until-found"'}>${renderPanel6CodeDeploy()}</div>
        <div id="gpanel-7" role="tabpanel" aria-labelledby="gtab-mastery" ${activeSubTab === 7 ? '' : 'hidden="until-found"'}>${renderPanel7Mastery()}</div>
        <div id="gpanel-8" role="tabpanel" aria-labelledby="gtab-full-script" ${activeSubTab === 8 ? '' : 'hidden="until-found"'}>${renderPanel8FullScriptOverview()}</div>
      </div>
    </div>
  `;

  const tablist = container.querySelector('#guide-tablist');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panelsHost = container.querySelector('#guide-panels');
  const panels = Array.from(panelsHost.querySelectorAll('[role="tabpanel"]'));
  const searchInput = container.querySelector('#guide-search');
  const searchCount = container.querySelector('#guide-search-count');
  const searchClear = container.querySelector('#guide-search-clear');
  const searchResults = container.querySelector('#guide-search-results');
  const langBtns = Array.from(container.querySelectorAll('button[data-guide-lang-btn]'));

  function syncPlaceholder() {
    if (!searchInput) return;
    if (guideLangMode === 'en') {
      searchInput.placeholder = 'Search handbook (e.g. ONNX, 14 tensors, Eq 8, stopgrad, RWSE, Mondrian, CDR...)';
    } else if (guideLangMode === 'vi') {
      searchInput.placeholder = 'Tìm nhanh (VD: ONNX, 14 tensor, CT 8, RWSE, Fourier, Mondrian, CDR...)';
    } else {
      searchInput.placeholder = 'Tìm song ngữ EN/VI (VD: ONNX, Opset 17, CT 8, stopgrad, RWSE, Mondrian...)';
    }
  }

  function setLangMode(nextMode, { notify = false } = {}) {
    const mode = ['both', 'en', 'vi'].includes(nextMode) ? nextMode : 'both';
    guideLangMode = mode;
    container.dataset.guideLang = mode;
    langBtns.forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.guideLangBtn === mode));
    });
    syncPlaceholder();
    if (searchInput.value.trim()) {
      renderSearch(searchInput.value);
    }
    if (notify && typeof onLangModeChange === 'function') {
      onLangModeChange(mode);
    }
  }

  syncPlaceholder();

  function activateSubTab(idxOrSlug, { focusTab = false, scrollTop = false } = {}) {
    let idx =
      typeof idxOrSlug === 'number'
        ? idxOrSlug
        : GUIDE_TABS.findIndex((t) => t.slug === idxOrSlug || t.id === idxOrSlug);
    if (idx < 0 || idx >= GUIDE_TABS.length) idx = 0;
    activeSubTab = idx;

    tabs.forEach((tab, i) => {
      const selected = i === activeSubTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.toggleAttribute('focusgroupstart', selected);
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) tab.focus();
    });

    panels.forEach((panel, i) => {
      if (i === activeSubTab) {
        panel.hidden = false;
      } else {
        panel.setAttribute('hidden', 'until-found');
      }
    });

    const activeTabEl = tabs[activeSubTab];
    try {
      activeTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
    } catch {
      activeTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }

    if (scrollTop) {
      container.scrollTo({ top: 0, behavior: 'auto' });
      if (window.innerWidth < 960) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
    if (typeof onSubTabChange === 'function') {
      onSubTabChange(GUIDE_TABS[activeSubTab].slug);
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      if (searchInput.value.trim()) {
        searchInput.value = '';
        renderSearch('');
      }
      activateSubTab(idx, { scrollTop: true });
    });
  });

  if (!('focusGroup' in HTMLElement.prototype)) {
    tablist.addEventListener('keydown', (event) => {
      let next = activeSubTab;
      if (event.key === 'ArrowRight') next = (activeSubTab + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (activeSubTab - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      activateSubTab(next, { focusTab: true });
    });
  }

  panels.forEach((panel, idx) => {
    panel.addEventListener('beforematch', () => activateSubTab(idx));
  });

  const supportsScrollTimeline =
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline', 'scroll()');
  if (!supportsScrollTimeline && typeof IntersectionObserver !== 'undefined') {
    const startSentinel = document.createElement('span');
    const endSentinel = document.createElement('span');
    startSentinel.setAttribute('aria-hidden', 'true');
    endSentinel.setAttribute('aria-hidden', 'true');
    startSentinel.style.cssText = 'flex:none;min-inline-size:1px;min-block-size:1px;pointer-events:none;';
    endSentinel.style.cssText = 'flex:none;min-inline-size:1px;min-block-size:1px;pointer-events:none;';
    tablist.prepend(startSentinel);
    tablist.append(endSentinel);
    const fadeObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const cls = entry.target === startSentinel ? 'more-start' : 'more-end';
          tablist.classList.toggle(cls, !entry.isIntersecting);
        });
      },
      { root: tablist, threshold: 0.9 },
    );
    fadeObs.observe(startSentinel);
    fadeObs.observe(endSentinel);
  }

  function runToggleAll(button, targetAccordion) {
    if (!button || !targetAccordion) return;
    const expand = button.getAttribute('aria-expanded') !== 'true';
    const items = targetAccordion.querySelectorAll(':scope > details.guide-acc-item');
    items.forEach((det) => {
      det.open = expand;
    });
    button.setAttribute('aria-expanded', String(expand));
  }

  if ('CommandEvent' in window) {
    container.addEventListener(
      'command',
      (event) => {
        if (event.command !== '--toggle-all') return;
        runToggleAll(event.source, event.target);
      },
      true,
    );
  } else {
    container.addEventListener('click', (event) => {
      const btn = event.target.closest('button[command="--toggle-all"]');
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      runToggleAll(btn, target);
    });
  }

  container.addEventListener(
    'toggle',
    (event) => {
      if (!event.target.matches || !event.target.matches('.guide-accordion > details.guide-acc-item')) return;
      const acc = event.target.parentElement;
      const btn = acc ? acc.querySelector('button[command="--toggle-all"]') : null;
      if (!btn) return;
      const items = Array.from(acc.querySelectorAll(':scope > details.guide-acc-item'));
      const allOpen = items.length > 0 && items.every((d) => d.open);
      btn.setAttribute('aria-expanded', String(allOpen));
    },
    true,
  );

  function renderSearch(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      panelsHost.hidden = false;
      searchCount.hidden = true;
      searchClear.hidden = true;
      return;
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    const matches = searchIndex.filter((item) => {
      const hay = item.hay.toLowerCase();
      return tokens.every((tk) => hay.includes(tk));
    });
    searchCount.textContent = guideLangMode === 'en' ? `${matches.length} hits` : `${matches.length} kết quả`;
    searchCount.hidden = false;
    searchClear.hidden = false;
    panelsHost.hidden = true;
    searchResults.hidden = false;

    if (!matches.length) {
      searchResults.innerHTML = `<p class="status-note">${biSpan(
        `No matching handbook entries for “${rawQuery}”. Try ONNX, Opset 17, stopgrad, Mondrian, RWSE, CDR, or Equation.`,
        `Không tìm thấy mục nào khớp “${rawQuery}”. Thử từ khóa như ONNX, Opset 17, stopgrad, Mondrian, RWSE, CDR hoặc Công thức.`,
      )}</p>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (m) => `
        <article class="search-hit-card">
          <div class="search-hit-head">
            <span class="badge">${biSpan(m.tabLabelEn, m.tabLabelVi)}</span>
            <div class="sim-actions">
              <button type="button" class="btn btn-sm btn-primary" data-jump-gtab="${m.tabIdx}" ${m.scenarioId ? `data-jump-sim="${esc(m.scenarioId)}"` : ''}>${biSpan('Open section', 'Mở mục này')}</button>
              ${biRefBtns(m.slideId, m.thesisPage)}
            </div>
          </div>
          <h3 class="search-hit-title">${biStack(m.titleEn, m.titleVi, { tag: 'span' })}</h3>
          <div class="search-hit-body">
            <div class="g-en">${esc(m.bodyEn.slice(0, 250))}${m.bodyEn.length > 250 ? '…' : ''}</div>
            <div class="g-vi">${esc(m.bodyVi.slice(0, 250))}${m.bodyVi.length > 250 ? '…' : ''}</div>
          </div>
        </article>`,
      )
      .join('');
  }

  searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    renderSearch('');
    searchInput.focus();
  });

  container.addEventListener('click', (event) => {
    const langBtn = event.target.closest('button[data-guide-lang-btn]');
    if (langBtn) {
      setLangMode(langBtn.dataset.guideLangBtn, { notify: true });
      return;
    }

    const simBtn = event.target.closest('button[data-sim-id]');
    if (simBtn) {
      activeScenarioId = simBtn.dataset.simId;
      const host = container.querySelector('#guide-sim-host');
      if (host) host.innerHTML = renderSimulatorHtml(activeScenarioId);
      return;
    }

    const jumpTabBtn = event.target.closest('button[data-jump-gtab]');
    if (jumpTabBtn) {
      const tIdx = Number(jumpTabBtn.dataset.jumpGtab) || 0;
      const simId = jumpTabBtn.dataset.jumpSim;
      searchInput.value = '';
      renderSearch('');
      if (simId) {
        activeScenarioId = simId;
        const host = container.querySelector('#guide-sim-host');
        if (host) host.innerHTML = renderSimulatorHtml(activeScenarioId);
      }
      activateSubTab(tIdx, { scrollTop: true });
      return;
    }

    const slideBtn = event.target.closest('button[data-guide-slide]');
    if (slideBtn) {
      const sid = Number(slideBtn.dataset.guideSlide) || 1;
      if (typeof onOpenSlide === 'function') onOpenSlide(sid);
      return;
    }

    const thesisBtn = event.target.closest('button[data-guide-thesis]');
    if (thesisBtn) {
      const pg = Number(thesisBtn.dataset.guideThesis) || 1;
      const tLang = thesisBtn.dataset.guideThesisLang || null;
      if (typeof onOpenThesisPage === 'function') onOpenThesisPage(pg, tLang);
      return;
    }

    const fullScriptBtn = event.target.closest('button[data-open-full-script]');
    if (fullScriptBtn) {
      if (typeof onOpenFullScript === 'function') onOpenFullScript();
      return;
    }

    const speakBtn = event.target.closest('button[data-guide-speak]');
    if (speakBtn) {
      const txt = speakBtn.dataset.guideSpeak || '';
      const spLang = speakBtn.dataset.guideSpeakLang === 'en' ? 'en' : 'vi';
      if (!txt) return;
      if (typeof onSpeakText === 'function') onSpeakText(txt, spLang);
      else if (typeof onSpeakVi === 'function') onSpeakVi(txt);
    }
  });

  requestAnimationFrame(() => {
    const initTabEl = tabs[activeSubTab];
    if (!initTabEl) return;
    try {
      initTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
    } catch {
      initTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  });

  return {
    activateSubTab,
    setLangMode,
    getActiveSlug: () => GUIDE_TABS[activeSubTab].slug,
  };
}
