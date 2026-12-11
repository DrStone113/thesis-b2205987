// Trình dựng Sổ tay kiến trúc, thuật toán và thực nghiệm.
// Tương thích iOS 15–18+: không dùng Promise.withResolvers, không gọi Object.hasOwn trực tiếp, bảo vệ speechSynthesis.

import {
  BENCHMARK_BARS,
  CDR_GATES,
  CODEBASE_MAP,
  CONFORMAL_STATES,
  DATASET_ROWS,
  ENTERPRISE_CHANNELS,
  EXTRACTOR_PILLARS,
  FOUR_CONTRIBUTIONS,
  FOUR_MODALITIES,
  GUIDE_TABS,
  HERO_KPIS,
  LAB_PHASES,
  LIMITATIONS_AND_FUTURE,
  MASTER_METRICS_ROWS,
  ONNX_MODELS,
  PIPELINE_SCENARIOS,
  PIPELINE_STAGES_META,
  PROBLEM_PILLARS,
  QUICK_FLASHCARDS,
  SPEED_BREAKDOWN,
  THESIS_ALGORITHMS,
  THESIS_EQUATIONS,
  TIER2_LAYERS,
  TRAINING_STAGES,
  XAI_VS_STATIC,
} from './project-guide-data.js?v=49';

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSearchIndex() {
  const docs = [];
  PROBLEM_PILLARS.forEach((p) =>
    docs.push({
      tabIdx: 0,
      tabLabel: GUIDE_TABS[0].label,
      title: `${p.tag}: ${p.title}`,
      body: `${p.pain} ${p.solution}`,
      slideId: p.slideId,
      thesisPage: p.thesisPage,
    }),
  );
  PIPELINE_SCENARIOS.forEach((s) =>
    docs.push({
      tabIdx: 0,
      tabLabel: GUIDE_TABS[0].label,
      title: `Mô phỏng: ${s.label} (${s.fileHint})`,
      body: `${s.summaryVi} ${Object.values(s.stages)
        .map((st) => `${st.badge} ${st.detail}`)
        .join(' ')}`,
      slideId: s.slideId,
      thesisPage: s.thesisPage,
      scenarioId: s.id,
    }),
  );
  EXTRACTOR_PILLARS.forEach((ep) =>
    docs.push({
      tabIdx: 1,
      tabLabel: GUIDE_TABS[1].label,
      title: `Extractor · ${ep.title} (${ep.file})`,
      body: ep.points.join(' '),
      slideId: 7,
      thesisPage: 32,
    }),
  );
  FOUR_MODALITIES.forEach((m) =>
    docs.push({
      tabIdx: 1,
      tabLabel: GUIDE_TABS[1].label,
      title: `${m.code} — ${m.name}`,
      body: `${m.dims}. ${m.why} ${m.details.join(' ')}`,
      slideId: 7,
      thesisPage: 33,
    }),
  );
  ONNX_MODELS.forEach((m) =>
    docs.push({
      tabIdx: 2,
      tabLabel: GUIDE_TABS[2].label,
      title: `${m.name} (${m.size} · ${m.latency})`,
      body: `${m.file} ${m.params} ${m.desc}`,
      slideId: 17,
      thesisPage: 65,
    }),
  );
  SPEED_BREAKDOWN.stages.forEach((st) =>
    docs.push({
      tabIdx: 2,
      tabLabel: GUIDE_TABS[2].label,
      title: `Tốc độ CPU · ${st.label} (${st.value})`,
      body: st.detail,
      slideId: 17,
      thesisPage: 65,
    }),
  );
  SPEED_BREAKDOWN.fairComparisons.forEach((c) =>
    docs.push({
      tabIdx: 2,
      tabLabel: GUIDE_TABS[2].label,
      title: `So sánh tốc độ · ${c.peer}`,
      body: c.text,
      slideId: 17,
      thesisPage: 65,
    }),
  );
  SPEED_BREAKDOWN.algorithmicReasons.forEach((r) =>
    docs.push({
      tabIdx: 2,
      tabLabel: GUIDE_TABS[2].label,
      title: `Tối ưu thuật toán · ${r.title}`,
      body: r.detail,
      slideId: 17,
      thesisPage: 65,
    }),
  );
  TRAINING_STAGES.forEach((t) =>
    docs.push({
      tabIdx: 2,
      tabLabel: GUIDE_TABS[2].label,
      title: `${t.step} (${t.meta})`,
      body: t.detail,
      slideId: 9,
      thesisPage: 41,
    }),
  );
  THESIS_EQUATIONS.forEach((eq) =>
    docs.push({
      tabIdx: 2,
      tabLabel: GUIDE_TABS[2].label,
      title: `Công thức (${eq.num}) — ${eq.name}`,
      body: `${eq.analogyVi} ${eq.symbols.join(' ')} ${eq.qaTip}`,
      slideId: eq.slideId,
      thesisPage: eq.thesisPage,
    }),
  );
  THESIS_ALGORITHMS.forEach((alg) =>
    docs.push({
      tabIdx: 2,
      tabLabel: GUIDE_TABS[2].label,
      title: `${alg.code} — ${alg.name}`,
      body: alg.desc,
      thesisPage: alg.page,
    }),
  );
  CONFORMAL_STATES.forEach((c) =>
    docs.push({
      tabIdx: 3,
      tabLabel: GUIDE_TABS[3].label,
      title: `Mondrian Conformal ${c.set} — ${c.name}`,
      body: c.desc,
      slideId: 15,
      thesisPage: 44,
    }),
  );
  TIER2_LAYERS.forEach((l) =>
    docs.push({
      tabIdx: 3,
      tabLabel: GUIDE_TABS[3].label,
      title: `Tầng 2 OCR + 9Router · ${l.step}`,
      body: l.detail,
      slideId: 14,
      thesisPage: 45,
    }),
  );
  LAB_PHASES.forEach((p) =>
    docs.push({
      tabIdx: 4,
      tabLabel: GUIDE_TABS[4].label,
      title: `REMnux Air-Gap · ${p.phase}`,
      body: p.detail,
      slideId: 11,
      thesisPage: 48,
    }),
  );
  DATASET_ROWS.forEach((d) =>
    docs.push({
      tabIdx: 4,
      tabLabel: GUIDE_TABS[4].label,
      title: `Dữ liệu · ${d.cohort} (${d.count})`,
      body: `${d.role} ${d.note}`,
      slideId: 11,
      thesisPage: 47,
    }),
  );
  MASTER_METRICS_ROWS.forEach((r) =>
    docs.push({
      tabIdx: 4,
      tabLabel: GUIDE_TABS[4].label,
      title: `Số liệu · ${r.group}`,
      body: `${r.metric} — ${r.note}`,
      slideId: 14,
      thesisPage: 54,
    }),
  );
  CODEBASE_MAP.forEach((c) =>
    docs.push({
      tabIdx: 5,
      tabLabel: GUIDE_TABS[5].label,
      title: `Mã nguồn · ${c.area} (${c.path})`,
      body: `${c.keyFiles} — ${c.desc}`,
      thesisPage: 90,
    }),
  );
  ENTERPRISE_CHANNELS.forEach((ch) =>
    docs.push({
      tabIdx: 5,
      tabLabel: GUIDE_TABS[5].label,
      title: `Kênh tích hợp ${ch.num}: ${ch.name}`,
      body: ch.detail,
      slideId: 18,
      thesisPage: 45,
    }),
  );
  FOUR_CONTRIBUTIONS.forEach((c) =>
    docs.push({
      tabIdx: 6,
      tabLabel: GUIDE_TABS[6].label,
      title: `${c.num}: ${c.title}`,
      body: c.body,
      slideId: c.slideId,
      thesisPage: c.thesisPage,
    }),
  );
  QUICK_FLASHCARDS.forEach((f) =>
    docs.push({
      tabIdx: 6,
      tabLabel: GUIDE_TABS[6].label,
      title: `Flashcard · ${f.q}`,
      body: f.a,
    }),
  );
  return docs;
}

function renderSimulatorHtml(activeScenarioId) {
  const scen = PIPELINE_SCENARIOS.find((s) => s.id === activeScenarioId) || PIPELINE_SCENARIOS[0];
  const stateIcon = {
    clean: '✓',
    threat: '!',
    active: '→',
    quarantine: '⛨',
    skipped: '–',
  };

  return `
    <div class="sim-picker" role="group" aria-label="Chọn loại tệp PDF để mô phỏng đường đi qua hệ thống">
      ${PIPELINE_SCENARIOS.map(
        (s) =>
          `<button type="button" class="sim-btn" data-sim-id="${esc(s.id)}" aria-pressed="${String(s.id === scen.id)}">${esc(s.label)}</button>`,
      ).join('')}
    </div>

    <div class="sim-banner" role="status" aria-live="polite">
      <div class="sim-banner-text">
        <span class="sim-file-pill">${esc(scen.fileHint)}</span>
        <p class="sim-summary">${esc(scen.summaryVi)}</p>
      </div>
      <div class="sim-actions">
        <button type="button" class="btn btn-sm btn-primary" data-guide-speak="${esc(scen.ttsVi)}">🔊 Nghe giải thích</button>
        <button type="button" class="btn btn-sm" data-guide-slide="${scen.slideId}">Xem Slide ${scen.slideId}</button>
        <button type="button" class="btn btn-sm" data-guide-thesis="${scen.thesisPage}">Luận văn tr. ${scen.thesisPage}</button>
      </div>
    </div>

    <div class="sim-flow-grid">
      ${PIPELINE_STAGES_META.map((meta) => {
        const st = scen.stages[meta.key];
        const icon = stateIcon[st.state] || '•';
        return `
          <article class="sim-stage-card" data-state="${esc(st.state)}">
            <div class="sim-stage-top">
              <span class="sim-stage-code">${esc(meta.code)}</span>
              <span class="sim-state-tag">${icon} ${esc(st.badge)}</span>
            </div>
            <h4 class="sim-stage-name">${esc(meta.name)}</h4>
            <p class="sim-stage-detail">${esc(st.detail)}</p>
            <span class="sim-stage-file">${esc(meta.file)}</span>
          </article>`;
      }).join('')}
    </div>
  `;
}

function renderPanel0Overview(activeScenarioId) {
  return `
    <div class="guide-panel-body">
      <div class="kpi-grid">
        ${HERO_KPIS.map(
          (k) => `
          <div class="kpi-card">
            <span class="kpi-val">${esc(k.value)}</span>
            <span class="kpi-lbl">${esc(k.label)}</span>
            <span class="kpi-sub">${esc(k.sub)}</span>
          </div>`,
        ).join('')}
      </div>

      <section class="guide-section" aria-labelledby="sim-heading">
        <div class="guide-sec-head">
          <h2 id="sim-heading" class="guide-sec-title">Mô phỏng luồng xử lý 1 tệp PDF qua 6 bước và Tầng 2</h2>
          <p class="guide-sec-sub">Chọn từng loại tệp bên dưới để xem bước nào chạy, bước nào bỏ qua và kết quả đầu ra</p>
        </div>
        <div id="guide-sim-host">${renderSimulatorHtml(activeScenarioId)}</div>
      </section>

      <section class="guide-section" aria-labelledby="why-heading">
        <div class="guide-sec-head">
          <h2 id="why-heading" class="guide-sec-title">Ba khoảng trống kỹ thuật và hướng giải quyết</h2>
          <p class="guide-sec-sub">Tóm tắt lý do lựa chọn kiến trúc khi đối chiếu với quét từ khóa, GNN thuần cấu trúc và sandbox động</p>
        </div>
        <div class="cards-3">
          ${PROBLEM_PILLARS.map(
            (p) => `
            <article class="info-card tone-accent">
              <span class="badge">${esc(p.tag)}</span>
              <h3 class="info-card-title">${esc(p.title)}</h3>
              <div class="pain-box"><strong>Vấn đề cũ:</strong> ${esc(p.pain)}</div>
              <div class="sol-box"><strong>Lời giải của đề tài:</strong> ${esc(p.solution)}</div>
              <div class="sim-actions">
                <button type="button" class="btn btn-sm" data-guide-slide="${p.slideId}">Xem Slide ${p.slideId}</button>
                <button type="button" class="btn btn-sm" data-guide-thesis="${p.thesisPage}">Luận văn tr. ${p.thesisPage}</button>
              </div>
            </article>`,
          ).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderPanel1Extractor() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="ext-heading">
        <div class="guide-sec-head">
          <h2 id="ext-heading" class="guide-sec-title">Bộ trích xuất tĩnh đa parser có biên (Bước 1–2 · chiếm 97,35% thời gian quét lõi)</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="7">Xem Slide 7</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="32">Luận văn tr. 32</button>
          </div>
        </div>
        <div class="cards-3">
          ${EXTRACTOR_PILLARS.map(
            (ep) => `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${esc(ep.title)}</h3>
              <span class="info-card-meta">${esc(ep.file)}</span>
              <ul class="bullet-list">
                ${ep.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}
              </ul>
            </article>`,
          ).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="mod-heading">
        <div class="guide-sec-head">
          <h2 id="mod-heading" class="guide-sec-title">4 kênh biểu diễn đầu vào</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="8">Xem Slide 8</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="79">Phụ lục A (tr. 79)</button>
          </div>
        </div>
        <div class="cards-2">
          ${FOUR_MODALITIES.map(
            (m, i) => `
            <article class="info-card ${i % 2 === 0 ? 'tone-accent' : 'tone-teal'}">
              <span class="badge">${esc(m.code)}</span>
              <h3 class="info-card-title">${esc(m.name)}</h3>
              <span class="info-card-meta">${esc(m.dims)}</span>
              <p><strong>Vai trò:</strong> ${esc(m.why)}</p>
              <ul class="bullet-list">
                ${m.details.map((d) => `<li>${esc(d)}</li>`).join('')}
              </ul>
            </article>`,
          ).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderPanel2MlMath() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="onnx-models-heading">
        <div class="guide-sec-head">
          <h2 id="onnx-models-heading" class="guide-sec-title">Ba mô hình ONNX chạy trên CPU (7,62 MiB)</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="8">Slide kiến trúc (S8)</button>
            <button type="button" class="btn btn-sm" data-guide-slide="17">Slide tốc độ (S17)</button>
          </div>
        </div>
        <div class="cards-3">
          ${ONNX_MODELS.map(
            (m) => `
            <article class="info-card tone-accent">
              <div class="slide-meta-row">
                <span class="badge">${esc(m.size)}</span>
                <span class="badge">${esc(m.latency)}</span>
              </div>
              <h3 class="info-card-title">${esc(m.name)}</h3>
              <span class="info-card-meta">${esc(m.file)} · ${esc(m.params)}</span>
              <p>${esc(m.desc)}</p>
            </article>`,
          ).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="speed-heading">
        <div class="guide-sec-head">
          <div>
            <h2 id="speed-heading" class="guide-sec-title">Tốc độ thực tế trên CPU và 5 tối ưu từ thuật toán</h2>
            <p class="guide-sec-sub">${esc(SPEED_BREAKDOWN.envNote)}</p>
          </div>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="17">Xem Slide 17</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="65">Luận văn tr. 65</button>
          </div>
        </div>

        <div class="cards-2">
          ${SPEED_BREAKDOWN.stages.map(
            (st) => `
            <article class="info-card tone-ok">
              <div class="slide-meta-row">
                <span class="badge">${esc(st.value)}</span>
              </div>
              <h3 class="info-card-title">${esc(st.label)}</h3>
              <p>${esc(st.detail)}</p>
            </article>`,
          ).join('')}
        </div>

        <div class="cards-3">
          ${SPEED_BREAKDOWN.fairComparisons.map(
            (c) => `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${esc(c.peer)}</h3>
              <p>${esc(c.text)}</p>
            </article>`,
          ).join('')}
        </div>

        <article class="info-card tone-accent">
          <h3 class="info-card-title">5 tối ưu thuật toán tạo ra tốc độ này (không dùng mẹo bỏ bước)</h3>
          <ul class="bullet-list">
            ${SPEED_BREAKDOWN.algorithmicReasons
              .map((r) => `<li><strong>${esc(r.title)}:</strong> ${esc(r.detail)}</li>`)
              .join('')}
          </ul>
        </article>
      </section>

      <section class="guide-section" aria-labelledby="train-heading">
        <div class="guide-sec-head">
          <h2 id="train-heading" class="guide-sec-title">Quy trình huấn luyện 3 giai đoạn và kỹ thuật lấy mẫu đính kèm</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="9">Xem Slide 9</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="41">Luận văn tr. 41</button>
          </div>
        </div>
        <div class="cards-3">
          ${TRAINING_STAGES.map(
            (t) => `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${esc(t.step)}</h3>
              <span class="info-card-meta">${esc(t.meta)}</span>
              <p>${esc(t.detail)}</p>
            </article>`,
          ).join('')}
        </div>
      </section>

      <section class="guide-section guide-accordion" id="acc-equations" aria-labelledby="eq-heading">
        <div class="accordion-bar">
          <div>
            <h2 id="eq-heading" class="guide-sec-title">11 công thức trong luận văn</h2>
            <p class="guide-sec-sub">Giải thích ý nghĩa, danh mục ký hiệu và gợi ý trả lời câu hỏi phản biện; mở nhiều mục cùng lúc để đối chiếu</p>
          </div>
          <button type="button" class="btn btn-sm" commandfor="acc-equations" command="--toggle-all" aria-expanded="false">
            <span class="lbl-expand">Mở tất cả 11 công thức</span>
            <span class="lbl-collapse">Thu gọn tất cả</span>
          </button>
        </div>
        ${THESIS_EQUATIONS.map(
          (eq, idx) => `
          <details class="guide-acc-item" ${idx < 2 ? 'open' : ''}>
            <summary>
              <span class="eq-badge">CT (${eq.num})</span>
              <span>${esc(eq.name)}</span>
            </summary>
            <div class="details-body">
              <div class="eq-math-box" aria-label="Công thức số ${eq.num}">${eq.formulaHtml}</div>
              <div class="eq-analogy"><strong>Ý nghĩa trực giác:</strong> ${esc(eq.analogyVi)}</div>
              <ul class="bullet-list">
                ${eq.symbols.map((s) => `<li>${esc(s)}</li>`).join('')}
              </ul>
              <div class="eq-qa-tip"><strong>Gợi ý phản biện:</strong> ${esc(eq.qaTip)}</div>
              <div class="sim-actions">
                <button type="button" class="btn btn-sm" data-guide-speak="${esc(`Công thức số ${eq.num}, ${eq.name}. ${eq.analogyVi} ${eq.qaTip}`)}">🔊 Đọc giải thích</button>
                <button type="button" class="btn btn-sm" data-guide-slide="${eq.slideId}">Xem Slide ${eq.slideId}</button>
                <button type="button" class="btn btn-sm" data-guide-thesis="${eq.thesisPage}">Luận văn tr. ${eq.thesisPage}</button>
              </div>
            </div>
          </details>`,
        ).join('')}
      </section>

      <section class="guide-section" aria-labelledby="alg-heading">
        <div class="guide-sec-head">
          <h2 id="alg-heading" class="guide-sec-title">8 thuật toán mã giả ở Phụ lục B và Phụ lục D</h2>
          <p class="guide-sec-sub">Chọn từng mục để mở đúng trang mã giả trong luận văn (97 trang EN / 96 trang VI)</p>
        </div>
        <div class="cards-2">
          ${THESIS_ALGORITHMS.map(
            (a) => `
            <article class="info-card">
              <div class="slide-meta-row">
                <span class="badge">${esc(a.code)}</span>
                <button type="button" class="btn btn-sm" data-guide-thesis="${a.page}">Mở trang ${a.page}</button>
              </div>
              <h3 class="info-card-title">${esc(a.name)}</h3>
              <p>${esc(a.desc)}</p>
            </article>`,
          ).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderPanel3PostCdr() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="conf-heading">
        <div class="guide-sec-head">
          <h2 id="conf-heading" class="guide-sec-title">Mondrian Conformal (α = 0,01) — 4 trạng thái đầu ra</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="15">Xem Slide 15</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="44">Luận văn tr. 44</button>
          </div>
        </div>
        <div class="cards-4">
          ${CONFORMAL_STATES.map(
            (c) => `
            <article class="info-card tone-${esc(c.tone)}">
              <span class="kpi-val">${esc(c.set)}</span>
              <h3 class="info-card-title">${esc(c.name)}</h3>
              <p>${esc(c.desc)}</p>
            </article>`,
          ).join('')}
        </div>
        <p class="guide-sec-sub"><strong>2 cổng vận hành phi thống kê duy nhất (không làm lệch xác suất Conformal):</strong> (1) cổng khóa mật khẩu từ chối đoán trên bản mã AES-256 khi chưa giải mã được; (2) danh sách chặn SHA-256/tên miền ngoại tuyến khi quản trị viên chủ động cấu hình.</p>
      </section>

      <section class="guide-section" aria-labelledby="xai-heading">
        <div class="guide-sec-head">
          <h2 id="xai-heading" class="guide-sec-title">Tách bạch giải thích mô hình (XAI) và bằng chứng tĩnh</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="16">Xem Slide 16</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="62">Luận văn tr. 62</button>
          </div>
        </div>
        <div class="cards-2">
          ${XAI_VS_STATIC.map(
            (x) => `
            <article class="info-card tone-${esc(x.tone)}">
              <h3 class="info-card-title">${esc(x.side)}</h3>
              <ul class="bullet-list">
                ${x.items.map((it) => `<li>${esc(it)}</li>`).join('')}
              </ul>
            </article>`,
          ).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="t2-heading">
        <div class="guide-sec-head">
          <h2 id="t2-heading" class="guide-sec-title">Nhánh mở rộng Tầng 2 không cần sandbox: ONNX RapidOCR + 9Router</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="14">Xem Slide 14</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="45">Luận văn tr. 45</button>
          </div>
        </div>
        <div class="cards-3">
          ${TIER2_LAYERS.map(
            (l) => `
            <article class="info-card tone-teal">
              <h3 class="info-card-title">${esc(l.step)}</h3>
              <p>${esc(l.detail)}</p>
            </article>`,
          ).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="cdr-heading">
        <div class="guide-sec-head">
          <h2 id="cdr-heading" class="guide-sec-title">Làm sạch nhị phân tại chỗ (pikepdf CDR) và cổng thư .eml</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="17">Xem Slide 17</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="45">Luận văn tr. 45</button>
          </div>
        </div>
        <ul class="bullet-list">
          ${CDR_GATES.map((g) => `<li>${esc(g)}</li>`).join('')}
        </ul>
      </section>
    </div>
  `;
}

function renderPanel4LabExp() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="lab-heading">
        <div class="guide-sec-head">
          <h2 id="lab-heading" class="guide-sec-title">Hạ tầng máy ảo REMnux ngắt mạng 5 pha (0 tệp mã độc chạm Windows)</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="11">Xem Slide 11</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="48">Luận văn tr. 48</button>
          </div>
        </div>
        <div class="cards-3">
          ${LAB_PHASES.map(
            (p) => `
            <article class="info-card tone-warn">
              <h3 class="info-card-title">${esc(p.phase)}</h3>
              <p>${esc(p.detail)}</p>
            </article>`,
          ).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="bars-heading">
        <div class="guide-sec-head">
          <h2 id="bars-heading" class="guide-sec-title">So sánh thực nghiệm với các mô hình và phương pháp khác</h2>
          <p class="guide-sec-sub">Đối chiếu trực tiếp trên cùng tập tách TLSH ≥ 31 với MLP, LightGBM, XGBoost, GIN và bộ quét luật tĩnh</p>
        </div>
        ${BENCHMARK_BARS.map(
          (grp) => `
          <div class="bar-group">
            <div>
              <h3 class="info-card-title">${esc(grp.title)}</h3>
              <p class="guide-sec-sub">${esc(grp.caption)}</p>
            </div>
            ${grp.items
              .map(
                (it) => `
              <div class="bar-row">
                <div class="bar-meta">
                  <span class="bar-label">${esc(it.label)}</span>
                  <span class="bar-val">${esc(it.valueText)}</span>
                </div>
                <div class="bar-track" aria-hidden="true">
                  <div class="bar-fill tone-${esc(it.tone)}" style="inline-size: ${Math.max(2, Math.min(100, it.pct))}%"></div>
                </div>
              </div>`,
              )
              .join('')}
          </div>`,
        ).join('')}
      </section>

      <section class="guide-section" aria-labelledby="ds-heading">
        <div class="guide-sec-head">
          <h2 id="ds-heading" class="guide-sec-title">Các bộ dữ liệu và kỷ luật tách tập TLSH ≥ 31</h2>
          <button type="button" class="btn btn-sm" data-guide-thesis="47">Luận văn tr. 47</button>
        </div>
        <div tabindex="0" role="region" aria-labelledby="ds-table-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Quy mô'; --label-3: 'Phân chia & Vai trò'; --label-4: 'Ghi chú kiểm định';">
            <caption id="ds-table-cap">Tổng hợp 4 bộ dữ liệu chuẩn dùng trong nghiên cứu (tách tập không rò rỉ)</caption>
            <thead>
              <tr>
                <th scope="col">Bộ dữ liệu</th>
                <th scope="col">Quy mô</th>
                <th scope="col">Phân chia &amp; Vai trò</th>
                <th scope="col">Ghi chú kiểm định</th>
              </tr>
            </thead>
            <tbody>
              ${DATASET_ROWS.map(
                (r) => `
                <tr>
                  <th scope="row">${esc(r.cohort)}</th>
                  <td><strong>${esc(r.count)}</strong></td>
                  <td>${esc(r.role)}</td>
                  <td>${esc(r.note)}</td>
                </tr>`,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="guide-section" aria-labelledby="master-metrics-heading">
        <div class="guide-sec-head">
          <h2 id="master-metrics-heading" class="guide-sec-title">Tổng hợp 6 cụm số liệu kiểm chứng (RQ1 → RQ2 → RQ3)</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="12">RQ1 (S12)</button>
            <button type="button" class="btn btn-sm" data-guide-slide="14">RQ2 (S14)</button>
            <button type="button" class="btn btn-sm" data-guide-slide="17">RQ3 (S17)</button>
          </div>
        </div>
        <div tabindex="0" role="region" aria-labelledby="metrics-table-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Kết quả chính'; --label-3: 'Ý nghĩa & Đối chứng';">
            <caption id="metrics-table-cap">Số liệu khóa SHA-256 dùng đối đáp trực tiếp trước Hội đồng</caption>
            <thead>
              <tr>
                <th scope="col">Hạng mục</th>
                <th scope="col">Kết quả chính</th>
                <th scope="col">Ý nghĩa &amp; Đối chứng</th>
              </tr>
            </thead>
            <tbody>
              ${MASTER_METRICS_ROWS.map(
                (r) => `
                <tr>
                  <th scope="row">${esc(r.group)}</th>
                  <td><strong>${esc(r.metric)}</strong></td>
                  <td>${esc(r.note)}</td>
                </tr>`,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderPanel5CodeDeploy() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="code-heading">
        <div class="guide-sec-head">
          <h2 id="code-heading" class="guide-sec-title">Bản đồ thư mục và mã nguồn dự án</h2>
          <button type="button" class="btn btn-sm" data-guide-thesis="90">Phụ lục D (tr. 90)</button>
        </div>
        <div tabindex="0" role="region" aria-labelledby="code-table-cap" class="guide-table-wrap">
          <table class="guide-table" style="--label-2: 'Đường dẫn'; --label-3: 'Thành phần chính'; --label-4: 'Trách nhiệm';">
            <caption id="code-table-cap">8 phân khu chính của kho mã nguồn MalPDFDeepDetection</caption>
            <thead>
              <tr>
                <th scope="col">Phân khu</th>
                <th scope="col">Đường dẫn</th>
                <th scope="col">Thành phần chính</th>
                <th scope="col">Trách nhiệm</th>
              </tr>
            </thead>
            <tbody>
              ${CODEBASE_MAP.map(
                (c) => `
                <tr>
                  <th scope="row">${esc(c.area)}</th>
                  <td><span class="code-inline">${esc(c.path)}</span></td>
                  <td><span class="code-inline">${esc(c.keyFiles)}</span></td>
                  <td>${esc(c.desc)}</td>
                </tr>`,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="guide-section" aria-labelledby="stream-heading">
        <div class="guide-sec-head">
          <h2 id="stream-heading" class="guide-sec-title">Luồng tải–quét song song trên Web và sidecar 9Router</h2>
          <p class="guide-sec-sub">Triển khai thực tế tại https://drstone113-malpdfdetection.hf.space</p>
        </div>
        <div class="cards-3">
          <article class="info-card tone-accent">
            <h3 class="info-card-title">1. Backend zero-spool streaming</h3>
            <span class="info-card-meta">src/malpdf/web/http.py · store.py · production/web_service.py</span>
            <p>Đọc thẳng <span class="code-inline">request.stream()</span> qua <span class="code-inline">MultipartParser</span> trong RAM (không ghi đĩa tạm <span class="code-inline">SpooledTemporaryFile</span>), giải nén gzip kèm băm SHA-256 tăng dần và quét tệp 1 trên <span class="code-inline">/api/scan/batch</span> ngay trong lúc tệp 2 đang truyền lên.</p>
          </article>
          <article class="info-card tone-teal">
            <h3 class="info-card-title">2. Frontend 2 làn tải và 4 làn quét</h3>
            <span class="info-card-meta">src/malpdf/web/static/dashboard-app.js</span>
            <p>Tách làn tải lên (<span class="code-inline">MAX_CONCURRENT_UPLOADS = 2</span>) khỏi làn chờ quét (<span class="code-inline">MAX_IN_FLIGHT_SCANS = 4</span>), trả slot tải ngay tại <span class="code-inline">xhr.upload.onload</span>. Tệp đầu tiên hiện kết quả ngay; hỗ trợ kéo-thả, bấm <strong>+ Thêm</strong> và hủy từng tệp đang chờ.</p>
          </article>
          <article class="info-card tone-warn">
            <h3 class="info-card-title">3. Sidecar 9Router mã hóa AES-256-GCM</h3>
            <span class="info-card-meta">production/sidecar_9router.py · 9router_space/hf_supervisor.mjs</span>
            <p>Chạy dịch vụ định tuyến đa mô hình LLM trên loopback <span class="code-inline">127.0.0.1:20128</span>, mã hóa trạng thái SQLite thành <span class="code-inline">state.enc</span> (HKDF + AES-256-GCM) đồng bộ lên HF Dataset riêng tư để không mất phiên khi container khởi động lại.</p>
          </article>
        </div>
      </section>

      <section class="guide-section" aria-labelledby="ent-heading">
        <div class="guide-sec-head">
          <h2 id="ent-heading" class="guide-sec-title">5 kênh tích hợp doanh nghiệp (thuần ONNX, không dùng PyTorch)</h2>
          <button type="button" class="btn btn-sm" data-guide-slide="18">Xem Slide 18</button>
        </div>
        <div class="cards-2">
          ${ENTERPRISE_CHANNELS.map(
            (ch) => `
            <article class="info-card">
              <span class="badge">Kênh ${esc(ch.num)}</span>
              <h3 class="info-card-title">${esc(ch.name)}</h3>
              <p>${esc(ch.detail)}</p>
            </article>`,
          ).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderPanel6Mastery() {
  return `
    <div class="guide-panel-body">
      <section class="guide-section" aria-labelledby="contrib-heading">
        <div class="guide-sec-head">
          <h2 id="contrib-heading" class="guide-sec-title">4 đóng góp xuyên suốt quy trình (Slide 20 và Phần 3 Kết luận)</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="20">Xem Slide 20</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="72">Kết luận tr. 72</button>
          </div>
        </div>
        <div class="cards-2">
          ${FOUR_CONTRIBUTIONS.map(
            (c) => `
            <article class="info-card tone-ok">
              <span class="badge">${esc(c.num)}</span>
              <h3 class="info-card-title">${esc(c.title)}</h3>
              <p>${esc(c.body)}</p>
            </article>`,
          ).join('')}
        </div>
      </section>

      <section class="guide-section" aria-labelledby="lim-heading">
        <div class="guide-sec-head">
          <h2 id="lim-heading" class="guide-sec-title">Hạn chế hiện tại và hướng mở rộng</h2>
          <div class="sim-actions">
            <button type="button" class="btn btn-sm" data-guide-slide="21">Xem Slide 21</button>
            <button type="button" class="btn btn-sm" data-guide-thesis="73">Xem trang 73</button>
          </div>
        </div>
        <div class="cards-2">
          <article class="info-card tone-warn">
            <h3 class="info-card-title">3 hạn chế hiện tại</h3>
            <ul class="bullet-list">
              ${LIMITATIONS_AND_FUTURE.limitations.map((l) => `<li>${esc(l)}</li>`).join('')}
            </ul>
          </article>
          <article class="info-card tone-teal">
            <h3 class="info-card-title">4 hướng mở rộng tiếp theo</h3>
            <ul class="bullet-list">
              ${LIMITATIONS_AND_FUTURE.future.map((f) => `<li>${esc(f)}</li>`).join('')}
            </ul>
          </article>
        </div>
      </section>

      <section class="guide-section guide-accordion" id="acc-flashcards" aria-labelledby="fc-heading">
        <div class="accordion-bar">
          <div>
            <h2 id="fc-heading" class="guide-sec-title">12 câu hỏi kỹ thuật thường gặp</h2>
            <p class="guide-sec-sub">Các câu hỏi sâu về kiến trúc, tốc độ và triển khai bổ sung ngoài 13 câu Hỏi Đáp chính</p>
          </div>
          <button type="button" class="btn btn-sm" commandfor="acc-flashcards" command="--toggle-all" aria-expanded="false">
            <span class="lbl-expand">Mở tất cả 12 câu</span>
            <span class="lbl-collapse">Thu gọn tất cả</span>
          </button>
        </div>
        ${QUICK_FLASHCARDS.map(
          (f, idx) => `
          <details class="guide-acc-item" ${idx < 2 ? 'open' : ''}>
            <summary><span>${esc(f.q)}</span></summary>
            <div class="details-body">
              <p>${esc(f.a)}</p>
              <div class="sim-actions">
                <button type="button" class="btn btn-sm" data-guide-speak="${esc(`${f.q} ${f.a}`)}">🔊 Đọc câu trả lời</button>
              </div>
            </div>
          </details>`,
        ).join('')}
      </section>
    </div>
  `;
}

export function initProjectGuide({
  container,
  initialSubTab = 0,
  onOpenSlide,
  onOpenThesisPage,
  onSpeakVi,
  onSubTabChange,
}) {
  if (!container) return { activateSubTab: () => {} };

  const searchIndex = buildSearchIndex();
  const initialIdx =
    typeof initialSubTab === 'number'
      ? initialSubTab
      : GUIDE_TABS.findIndex((t) => t.slug === initialSubTab || t.id === initialSubTab);
  let activeSubTab = initialIdx >= 0 && initialIdx < GUIDE_TABS.length ? initialIdx : 0;
  let activeScenarioId = PIPELINE_SCENARIOS[0].id;

  container.innerHTML = `
    <div class="guide-sticky-head">
      <div class="guide-head-top">
        <div class="guide-title-group">
          <span class="guide-kicker">Tài liệu kiến trúc &amp; vận hành · MalPDF DeepDetection</span>
          <h2 class="guide-main-title">Sổ tay kiến trúc, thuật toán và thực nghiệm</h2>
        </div>
        <div class="guide-search-wrap">
          <input type="search" id="guide-search" class="search-input" placeholder="Tìm nhanh (VD: tốc độ, 1,662 ms, XGBoost, Mondrian, CDR, 9Router...)" aria-label="Tìm trong sổ tay dự án">
          <span id="guide-search-count" class="guide-search-count" role="status" hidden></span>
          <button type="button" id="guide-search-clear" class="btn btn-sm" hidden>Xóa</button>
        </div>
      </div>

      <div class="guide-tabs-outer">
        <div id="guide-tablist" class="guide-tabs" role="tablist" focusgroup="tablist nomemory" aria-label="7 phần sổ tay dự án">
          ${GUIDE_TABS.map(
            (t, i) =>
              `<button type="button" role="tab" id="gtab-${esc(t.id)}" data-gtab-idx="${i}" data-gtab-slug="${esc(t.slug)}" aria-selected="${i === activeSubTab ? 'true' : 'false'}" ${i === activeSubTab ? 'focusgroupstart tabindex="0"' : 'tabindex="-1"'}>${esc(t.label)}</button>`,
          ).join('')}
        </div>
      </div>
    </div>

    <div class="guide-content">
      <div id="guide-search-results" class="guide-search-results" hidden></div>
      <div id="guide-panels" class="guide-panels">
        <div id="gpanel-0" role="tabpanel" aria-labelledby="gtab-overview" ${activeSubTab === 0 ? '' : 'hidden="until-found"'}>${renderPanel0Overview(activeScenarioId)}</div>
        <div id="gpanel-1" role="tabpanel" aria-labelledby="gtab-extractor" ${activeSubTab === 1 ? '' : 'hidden="until-found"'}>${renderPanel1Extractor()}</div>
        <div id="gpanel-2" role="tabpanel" aria-labelledby="gtab-ml-math" ${activeSubTab === 2 ? '' : 'hidden="until-found"'}>${renderPanel2MlMath()}</div>
        <div id="gpanel-3" role="tabpanel" aria-labelledby="gtab-post-cdr" ${activeSubTab === 3 ? '' : 'hidden="until-found"'}>${renderPanel3PostCdr()}</div>
        <div id="gpanel-4" role="tabpanel" aria-labelledby="gtab-lab-exp" ${activeSubTab === 4 ? '' : 'hidden="until-found"'}>${renderPanel4LabExp()}</div>
        <div id="gpanel-5" role="tabpanel" aria-labelledby="gtab-code-deploy" ${activeSubTab === 5 ? '' : 'hidden="until-found"'}>${renderPanel5CodeDeploy()}</div>
        <div id="gpanel-6" role="tabpanel" aria-labelledby="gtab-mastery" ${activeSubTab === 6 ? '' : 'hidden="until-found"'}>${renderPanel6Mastery()}</div>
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

  function activateSubTab(idxOrSlug, { focusTab = false, scrollTop = false } = {}) {
    let idx = typeof idxOrSlug === 'number' ? idxOrSlug : GUIDE_TABS.findIndex((t) => t.slug === idxOrSlug || t.id === idxOrSlug);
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

  // Keyboard fallback when native focusgroup is unsupported (iOS Safari / Firefox)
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

  // beforematch sync so native browser Find-in-Page reveals hidden panels seamlessly
  panels.forEach((panel, idx) => {
    panel.addEventListener('beforematch', () => activateSubTab(idx));
  });

  // Scroll-fade sentinel fallback when animation-timeline: scroll() is unsupported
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

  // Expand All / Collapse All via Invoker Commands + click fallback & toggle capture sync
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

  // Instant Cross-Tab Global Search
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
      const hay = `${item.title} ${item.body} ${item.tabLabel}`.toLowerCase();
      return tokens.every((tk) => hay.includes(tk));
    });
    searchCount.textContent = `${matches.length} kết quả`;
    searchCount.hidden = false;
    searchClear.hidden = false;
    panelsHost.hidden = true;
    searchResults.hidden = false;

    if (!matches.length) {
      searchResults.innerHTML = `<p class="status-note">Không tìm thấy mục nào khớp “${esc(rawQuery)}”. Thử từ khóa khác như arXiv, Mondrian, CDR, 9Router, ONNX, REMnux hoặc Công thức.</p>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (m) => `
        <article class="search-hit-card">
          <div class="search-hit-head">
            <span class="badge">${esc(m.tabLabel)}</span>
            <div class="sim-actions">
              <button type="button" class="btn btn-sm" data-jump-gtab="${m.tabIdx}" ${m.scenarioId ? `data-jump-sim="${esc(m.scenarioId)}"` : ''}>Mở mục này</button>
              ${m.slideId ? `<button type="button" class="btn btn-sm" data-guide-slide="${m.slideId}">Slide ${m.slideId}</button>` : ''}
              ${m.thesisPage ? `<button type="button" class="btn btn-sm" data-guide-thesis="${m.thesisPage}">Luận văn tr. ${m.thesisPage}</button>` : ''}
            </div>
          </div>
          <h3 class="search-hit-title">${esc(m.title)}</h3>
          <p class="search-hit-body">${esc(m.body.slice(0, 260))}${m.body.length > 260 ? '…' : ''}</p>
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

  // Delegated interactions: Simulator scenarios, cross-links to Slide/Thesis, TTS Read
  container.addEventListener('click', (event) => {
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
      if (typeof onOpenThesisPage === 'function') onOpenThesisPage(pg);
      return;
    }

    const speakBtn = event.target.closest('button[data-guide-speak]');
    if (speakBtn) {
      const txt = speakBtn.dataset.guideSpeak || '';
      if (txt && typeof onSpeakVi === 'function') onSpeakVi(txt);
    }
  });

  return {
    activateSubTab,
    getActiveSlug: () => GUIDE_TABS[activeSubTab].slug,
  };
}
