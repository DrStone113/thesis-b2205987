// Bilingual English companion data & native HTML5 MathML formulas for the Project Handbook (Sổ tay dự án).
// Every equation, symbol, dimension, threshold, and benchmark figure matches BaoCao_LuanVan_B2205987_TheoHuongDanThay_v58_EN.pdf (97p) and Slide_BaoVe_..._v58_EN.pptx (25 slides).

export const GUIDE_TABS_EN = [
  { id: 'overview', label: '1. Overview & Simulator', shortDescEn: 'KPIs, 6-stage PDF simulator & 3 research gaps', shortDescVi: 'KPI, mô phỏng 6 bước xử lý PDF & 3 khoảng trống' },
  { id: 'extractor', label: '2. Extractor & 4 Views', shortDescEn: '3-parser differential ingestion & 4 input channels', shortDescVi: 'Bộ đọc 3 parser đối chiếu & 4 kênh biểu diễn' },
  { id: 'math', label: '3. Math Formulas (20)', shortDescEn: 'Equations (1)–(11), Foundational (A)–(I) & 8 Algorithms', shortDescVi: 'Công thức (1)–(11), Nền tảng (A)–(I) & 8 Thuật toán' },
  { id: 'onnx', label: '4. ONNX Runtime & Speed', shortDescEn: 'Branch-free Opset 17, 3 ONNX models, 14+4 tensors & CPU speed', shortDescVi: 'Opset 17 phi rẽ nhánh, 3 tệp ONNX, 14+4 tensor & tốc độ CPU' },
  { id: 'post-cdr', label: '5. Conformal, Tier-2 & CDR', shortDescEn: 'Mondrian sets, 1-pass XAI, RapidOCR+9Router & pikepdf CDR', shortDescVi: 'Tập tin cậy Mondrian, XAI 1 lượt, OCR+9Router & khử độc CDR' },
  { id: 'lab-exp', label: '6. Datasets & Benchmarks', shortDescEn: 'Air-gap REMnux, TLSH ≥ 31 splits & RQ1–RQ3 tables', shortDescVi: 'Lab REMnux ngắt mạng, tách cụm TLSH ≥ 31 & bảng RQ1–RQ3' },
  { id: 'code-deploy', label: '7. Codebase & Deployment', shortDescEn: 'Repository map, zero-spool streaming & 5 ONNX channels', shortDescVi: 'Bản đồ mã nguồn, tải–quét song song & 5 kênh tích hợp' },
  { id: 'mastery', label: '8. Contributions & Review', shortDescEn: '4 core contributions, limitations, future work & 12 flashcards', shortDescVi: '4 đóng góp chính, hạn chế, hướng mở rộng & 12 câu ôn nhanh' },
  { id: 'full-script', label: '9. Full Speaking Script', shortDescEn: 'Continuous S1–S25 defense manuscript + 4 Demos + 16 Q&As', shortDescVi: 'Toàn văn bài nói S1–S25 liền mạch + 4 bước Demo + 16 Hỏi Đáp' },
];

export const EQUATION_MATHML = {
  1: `<math display="block" class="math-display"><mrow><mi>G</mi><mo>=</mo><mo>(</mo><mi>V</mi><mo>,</mo><mi>E</mi><mo>,</mo><msub><mi>τ</mi><mi>V</mi></msub><mo>,</mo><msub><mi>τ</mi><mi>E</mi></msub><mo>,</mo><mi>X</mi><mo>)</mo><mo>,</mo><mspace width="1.2em"/><mrow><mo>|</mo><mi>V</mi><mo>|</mo></mrow><mo>=</mo><mi>N</mi><mo>≤</mo><mn>200</mn><mo>,</mo><mspace width="0.9em"/><mi>X</mi><mo>∈</mo><msup><mi mathvariant="double-struck">R</mi><mrow><mi>N</mi><mo>×</mo><mn>23</mn></mrow></msup></mrow></math>`,
  2: `<math display="block" class="math-display"><mrow><msub><mi>d</mi><mi>S</mi></msub><mo>(</mo><mi>i</mi><mo>)</mo><mo>=</mo><munder><mo>min</mo><mrow><mi>s</mi><mo>∈</mo><mi>S</mi></mrow></munder><mspace width="0.18em"/><msub><mi>d</mi><mi>G</mi></msub><mo>(</mo><mi>i</mi><mo>,</mo><mi>s</mi><mo>)</mo><mo>,</mo><mspace width="1.4em"/><msub><mi>I</mi><mi>S</mi></msub><mo>(</mo><mi>i</mi><mo>)</mo><mo>=</mo><mn mathvariant="bold">1</mn><mo>[</mo><msub><mi>d</mi><mi>S</mi></msub><mo>(</mo><mi>i</mi><mo>)</mo><mo>≤</mo><mn>8</mn><mo>]</mo></mrow></math>`,
  3: `<math display="block" class="math-display"><mrow><msubsup><mi>B</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>ℓ</mi><mo>,</mo><mi>h</mi><mo>)</mo></mrow></msubsup><mo>=</mo><msubsup><mi>b</mi><mtext>fwd</mtext><mrow><mo>(</mo><mi>ℓ</mi><mo>,</mo><mi>h</mi><mo>)</mo></mrow></msubsup><mo>(</mo><msub><mover><mi>d</mi><mo>¯</mo></mover><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>)</mo><mo>+</mo><msubsup><mi>b</mi><mtext>rev</mtext><mrow><mo>(</mo><mi>ℓ</mi><mo>,</mo><mi>h</mi><mo>)</mo></mrow></msubsup><mo>(</mo><msub><mover><mi>d</mi><mo>¯</mo></mover><mrow><mi>j</mi><mi>i</mi></mrow></msub><mo>)</mo><mo>+</mo><msubsup><mi>b</mi><mtext>edge</mtext><mrow><mo>(</mo><mi>ℓ</mi><mo>,</mo><mi>h</mi><mo>)</mo></mrow></msubsup><mo>(</mo><msub><mi>r</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>)</mo></mrow></math>`,
  4: `<math display="block" class="math-display"><mrow><msubsup><mi>α</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>ℓ</mi><mo>,</mo><mi>h</mi><mo>)</mo></mrow></msubsup><mo>=</mo><msub><mtext>softmax</mtext><mi>j</mi></msub><mspace width="-0.1em"/><mo>(</mo><mfrac><mrow><msubsup><mi>q</mi><mi>i</mi><mrow><mo>(</mo><mi>ℓ</mi><mo>,</mo><mi>h</mi><mo>)</mo></mrow></msubsup><mo>⋅</mo><msubsup><mi>k</mi><mi>j</mi><mrow><mo>(</mo><mi>ℓ</mi><mo>,</mo><mi>h</mi><mo>)</mo></mrow></msubsup></mrow><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></mfrac><mo>+</mo><msubsup><mi>B</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo>(</mo><mi>ℓ</mi><mo>,</mo><mi>h</mi><mo>)</mo></mrow></msubsup><mo>)</mo></mrow></math>`,
  5: `<math display="block" class="math-display"><mrow><msub><mi>w</mi><mi>i</mi></msub><mo>=</mo><msub><mtext>softmax</mtext><mi>i</mi></msub><mo>(</mo><msub><mi>g</mi><mtext>gate</mtext></msub><mo>(</mo><msub><mi>h</mi><mi>i</mi></msub><mo>)</mo><mo>)</mo><mo>,</mo><mspace width="1.2em"/><msub><mi>e</mi><mi>g</mi></msub><mo>=</mo><msub><mtext>Proj</mtext><mn>128</mn></msub><mspace width="-0.1em"/><mo>(</mo><mo>[</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover><msub><mi>w</mi><mi>i</mi></msub><msub><mi>h</mi><mi>i</mi></msub><mspace width="0.3em"/><mo>∥</mo><mspace width="0.3em"/><munder><mo>max</mo><mrow><mn>1</mn><mo>≤</mo><mi>i</mi><mo>≤</mo><mi>N</mi></mrow></munder><msub><mi>h</mi><mi>i</mi></msub><mspace width="0.3em"/><mo>∥</mo><mspace width="0.3em"/><msub><mi>s</mi><mn>12</mn></msub><mo>]</mo><mo>)</mo></mrow></math>`,
  6: `<math display="block" class="math-display"><mrow><msub><mover><mi>e</mi><mo>~</mo></mover><mi>k</mi></msub><mo>=</mo><msub><mi>m</mi><mi>k</mi></msub><msub><mtext>LN</mtext><mi>k</mi></msub><mo>(</mo><msub><mi>e</mi><mi>k</mi></msub><mo>)</mo><mo>,</mo><mspace width="0.8em"/><mi>s</mi><mo>=</mo><munder><mo>∑</mo><mrow><mi>k</mi><mo>∈</mo><mo>{</mo><mi>t</mi><mo>,</mo><mi>g</mi><mo>,</mo><mi>c</mi><mo>}</mo></mrow></munder><msub><mi>g</mi><mi>k</mi></msub><msub><mover><mi>e</mi><mo>~</mo></mover><mi>k</mi></msub><mo>,</mo><mspace width="0.8em"/><mi>p</mi><mo>=</mo><mfrac><mrow><msub><mo>∑</mo><mrow><mo>(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo>)</mo><mo>∈</mo><mi>P</mi></mrow></msub><msub><mtext>Proj</mtext><mtext>pair</mtext></msub><mo>(</mo><msub><mover><mi>e</mi><mo>~</mo></mover><mi>u</mi></msub><mo>⊙</mo><msub><mover><mi>e</mi><mo>~</mo></mover><mi>v</mi></msub><mo>)</mo></mrow><mrow><mo>max</mo><mo>(</mo><mn>1</mn><mo>,</mo><mo>|</mo><mi>P</mi><mo>|</mo><mo>)</mo></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mi>e</mi><mi>f</mi></msub><mo>=</mo><msub><mtext>Proj</mtext><mtext>out</mtext></msub><mo>(</mo><mo>[</mo><mi>s</mi><mo>∥</mo><mi>p</mi><mo>]</mo><mo>)</mo></mrow></math>`,
  7: `<math display="block" class="math-display"><mrow><msub><mi>p</mi><mtext>cal</mtext></msub><mo>(</mo><mi>y</mi><mo>=</mo><mn>1</mn><mo>∣</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>σ</mi><mspace width="-0.1em"/><mo>(</mo><mfrac><mrow><mi>z</mi><mo>(</mo><msub><mi>e</mi><mi>f</mi></msub><mo>)</mo></mrow><msup><mi>T</mi><mo>*</mo></msup></mfrac><mo>)</mo><mo>,</mo><mspace width="1.4em"/><msup><mi>T</mi><mo>*</mo></msup><mo>&gt;</mo><mn>0</mn></mrow></math>`,
  8: `<math display="block" class="math-display"><mrow><msub><mi>L</mi><mtext>mono</mtext></msub><mo>=</mo><msub><mi mathvariant="double-struck">E</mi><mrow><mi>y</mi><mo>=</mo><mn>1</mn></mrow></msub><mspace width="-0.1em"/><mo>[</mo><msup><mrow><mo>(</mo><mo>max</mo><mo>(</mo><mn>0</mn><mo>,</mo><mspace width="0.25em"/><mtext>stopgrad</mtext><mo>(</mo><mi>σ</mi><mo>(</mo><msub><mi>z</mi><mi>G</mi></msub><mo>)</mo><mo>)</mo><mo>−</mo><mi>σ</mi><mo>(</mo><msub><mi>z</mi><msup><mi>G</mi><mo>+</mo></msup></msub><mo>)</mo><mo>)</mo><mo>)</mo></mrow><mn>2</mn></msup><mo>]</mo></mrow></math>`,
  9: `<math display="block" class="math-display"><mrow><mi>A</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo><mo>=</mo><mn>1</mn><mo>−</mo><msub><mi>p</mi><mtext>cal</mtext></msub><mo>(</mo><mi>y</mi><mo>∣</mo><mi>x</mi><mo>)</mo><mo>,</mo><mspace width="1.2em"/><msub><mi>u</mi><mi>y</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mo>|</mo><mo>{</mo><mi>i</mi><mo>∈</mo><msub><mi>ℐ</mi><mi>y</mi></msub><mo>:</mo><mi>A</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><mi>y</mi><mo>)</mo><mo>≥</mo><mi>A</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo><mo>}</mo><mo>|</mo></mrow><mrow><mo>|</mo><msub><mi>ℐ</mi><mi>y</mi></msub><mo>|</mo><mo>+</mo><mn>1</mn></mrow></mfrac></mrow></math>`,
  10: `<math display="block" class="math-display"><mrow><msub><mi>C</mi><mi>α</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo>{</mo><mi>y</mi><mo>∈</mo><mo>{</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>}</mo><mo>:</mo><msub><mi>u</mi><mi>y</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo><mo>&gt;</mo><mi>α</mi><mo>}</mo><mo>,</mo><mspace width="1.4em"/><mi>α</mi><mo>=</mo><mn>0.01</mn></mrow></math>`,
  11: `<math display="block" class="math-display"><mrow><mtext>ECE</mtext><mo>=</mo><munderover><mo>∑</mo><mrow><mi>m</mi><mo>=</mo><mn>1</mn></mrow><mn>10</mn></munderover><mfrac><mrow><mo>|</mo><msub><mi>B</mi><mi>m</mi></msub><mo>|</mo></mrow><mi>n</mi></mfrac><mspace width="0.2em"/><mrow><mo>|</mo><msub><mover><mi>y</mi><mo>¯</mo></mover><mi>m</mi></msub><mo>−</mo><msub><mover><mi>p</mi><mo>¯</mo></mover><mi>m</mi></msub><mo>|</mo></mrow></mrow></math>`,
};

export const FOUNDATIONAL_MATHML = {
  'Nền (A)': `<math display="block" class="math-display"><mrow><msub><mi>u</mi><mi>j</mi></msub><mo>=</mo><mtext>sign</mtext><mo>(</mo><msub><mi>x</mi><mi>j</mi></msub><mo>)</mo><mo>⋅</mo><mo>ln</mo><mo>(</mo><mn>1</mn><mo>+</mo><mo>|</mo><msub><mi>x</mi><mi>j</mi></msub><mo>|</mo><mo>)</mo><mo>,</mo><mspace width="1.2em"/><msub><mover><mi>x</mi><mo>~</mo></mover><mi>j</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>u</mi><mi>j</mi></msub><mo>−</mo><msub><mtext>Med</mtext><mrow><mtext>train</mtext><mo>,</mo><mi>j</mi></mrow></msub></mrow><mrow><mo>max</mo><mo>(</mo><msub><mtext>IQR</mtext><mrow><mtext>train</mtext><mo>,</mo><mi>j</mi></mrow></msub><mo>,</mo><mspace width="0.2em"/><msub><mn mathvariant="bold">1</mn><mrow><mtext>IQR</mtext><mo>=</mo><mn>0</mn></mrow></msub><mo>)</mo></mrow></mfrac></mrow></math>`,
  'Nền (B)': `<math display="block" class="math-display"><mrow><msub><mi>P</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><msub><mi>A</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mrow><msub><mi>d</mi><mtext>out</mtext></msub><mo>(</mo><mi>i</mi><mo>)</mo></mrow></mfrac><mspace width="0.5em"/><mo>(</mo><msub><mi>P</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub><mo>=</mo><mn>1</mn><mtext> if </mtext><msub><mi>d</mi><mtext>out</mtext></msub><mo>(</mo><mi>i</mi><mo>)</mo><mo>=</mo><mn>0</mn><mo>)</mo><mo>,</mo><mspace width="1.1em"/><msub><mi>R</mi><mrow><mi>i</mi><mo>,</mo><mi>k</mi></mrow></msub><mo>=</mo><mtext>clip</mtext><mo>(</mo><msub><mrow><mo>(</mo><msup><mi>P</mi><mi>k</mi></msup><mo>)</mo></mrow><mrow><mi>i</mi><mi>i</mi></mrow></msub><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>)</mo><mo>,</mo><mspace width="0.5em"/><mi>k</mi><mo>=</mo><mn>1</mn><mo>,</mo><mo>…</mo><mo>,</mo><mn>16</mn></mrow></math>`,
  'Nền (C)': `<math display="block" class="math-display"><mrow><msub><mi>φ</mi><mi>j</mi></msub><mo>(</mo><msub><mover><mi>x</mi><mo>~</mo></mover><mi>j</mi></msub><mo>)</mo><mo>=</mo><mo>[</mo><msub><mover><mi>x</mi><mo>~</mo></mover><mi>j</mi></msub><mo>,</mo><mspace width="0.25em"/><mo>sin</mo><mo>(</mo><mn>2</mn><mi>π</mi><msub><mi>f</mi><mrow><mi>j</mi><mo>,</mo><mn>1</mn></mrow></msub><msub><mover><mi>x</mi><mo>~</mo></mover><mi>j</mi></msub><mo>)</mo><mo>,</mo><mo>…</mo><mo>,</mo><mo>sin</mo><mo>(</mo><mn>2</mn><mi>π</mi><msub><mi>f</mi><mrow><mi>j</mi><mo>,</mo><mn>4</mn></mrow></msub><msub><mover><mi>x</mi><mo>~</mo></mover><mi>j</mi></msub><mo>)</mo><mo>,</mo><mspace width="0.25em"/><mo>cos</mo><mo>(</mo><mn>2</mn><mi>π</mi><msub><mi>f</mi><mrow><mi>j</mi><mo>,</mo><mn>1</mn></mrow></msub><msub><mover><mi>x</mi><mo>~</mo></mover><mi>j</mi></msub><mo>)</mo><mo>,</mo><mo>…</mo><mo>,</mo><mo>cos</mo><mo>(</mo><mn>2</mn><mi>π</mi><msub><mi>f</mi><mrow><mi>j</mi><mo>,</mo><mn>4</mn></mrow></msub><msub><mover><mi>x</mi><mo>~</mo></mover><mi>j</mi></msub><mo>)</mo><mo>]</mo><mo>∈</mo><msup><mi mathvariant="double-struck">R</mi><mn>9</mn></msup></mrow></math>`,
  'Nền (D)': `<math display="block" class="math-display"><mrow><mi>Δ</mi><mi>z</mi><mo>=</mo><mn>16</mn><mo>⋅</mo><mo>tanh</mo><mspace width="-0.1em"/><mo>(</mo><mfrac><mrow><mi>δ</mi><mo>(</mo><mi>u</mi><mo>)</mo></mrow><mn>16</mn></mfrac><mo>)</mo><mo>,</mo><mspace width="0.9em"/><msub><mi>m</mi><mtext>eff</mtext></msub><mo>=</mo><mn mathvariant="bold">1</mn><mo>[</mo><msub><mi>m</mi><mtext>sem</mtext></msub><mo>&gt;</mo><mn>0.5</mn><mo>]</mo><mo>⋅</mo><mn mathvariant="bold">1</mn><mspace width="-0.1em"/><mo>[</mo><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mn>21</mn></munderover><mrow><mo>|</mo><msub><mi>x</mi><mtext>sem</mtext></msub><mo>[</mo><mi>j</mi><mo>]</mo><mo>|</mo></mrow><mo>&gt;</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mo>]</mo><mo>,</mo><mspace width="0.9em"/><msub><mi>z</mi><mtext>uni</mtext></msub><mo>=</mo><msub><mi>z</mi><mtext>struct</mtext></msub><mo>+</mo><msub><mi>m</mi><mtext>eff</mtext></msub><mo>⋅</mo><msub><mi>g</mi><mtext>sem</mtext></msub><mo>⋅</mo><mi>Δ</mi><mi>z</mi></mrow></math>`,
  'Nền (E)': `<math display="block" class="math-display"><mrow><msubsup><mi>s</mi><mi>i</mi><mtext>(grad)</mtext></msubsup><mo>=</mo><msup><mrow><mo>(</mo><mfrac><mrow><mo>∂</mo><mi>z</mi></mrow><mrow><mo>∂</mo><msub><mi>h</mi><mi>i</mi></msub></mrow></mfrac><mo>)</mo></mrow><mo>⊤</mo></msup><msub><mi>h</mi><mi>i</mi></msub><mo>,</mo><mspace width="1.1em"/><mi>Δ</mi><msub><mi>p</mi><mtext>comp</mtext></msub><mo>=</mo><mi>p</mi><mo>(</mo><mi>G</mi><mo>)</mo><mo>−</mo><mi>p</mi><mo>(</mo><mi>G</mi><mo>∖</mo><msub><mi>V</mi><mtext>top-k</mtext></msub><mo>)</mo><mo>,</mo><mspace width="1.1em"/><mi>Δ</mi><msub><mi>p</mi><mtext>fid</mtext></msub><mo>=</mo><mi>p</mi><mo>(</mo><mi>G</mi><mo>)</mo><mo>−</mo><mi>p</mi><mo>(</mo><msub><mi>G</mi><mtext>only top-k</mtext></msub><mo>)</mo></mrow></math>`,
  'Nền (F)': `<math display="block" class="math-display"><mrow><msub><mi>β</mi><mi>t</mi></msub><mo>=</mo><mo>min</mo><mspace width="-0.1em"/><mo>(</mo><mn>0.99</mn><mo>,</mo><mspace width="0.3em"/><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><mrow><mi>t</mi><mo>+</mo><mn>2</mn></mrow></mfrac><mo>)</mo><mo>,</mo><mspace width="1.3em"/><msubsup><mi>θ</mi><mtext>EMA</mtext><mrow><mo>(</mo><mi>t</mi><mo>)</mo></mrow></msubsup><mo>=</mo><msub><mi>β</mi><mi>t</mi></msub><msubsup><mi>θ</mi><mtext>EMA</mtext><mrow><mo>(</mo><mi>t</mi><mo>−</mo><mn>1</mn><mo>)</mo></mrow></msubsup><mo>+</mo><mo>(</mo><mn>1</mn><mo>−</mo><msub><mi>β</mi><mi>t</mi></msub><mo>)</mo><msup><mi>θ</mi><mrow><mo>(</mo><mi>t</mi><mo>)</mo></mrow></msup></mrow></math>`,
  'Nền (G)': `<math display="block" class="math-display"><mrow><mtext>SSIM</mtext><mo>(</mo><msub><mi>I</mi><mn>0</mn></msub><mo>,</mo><msub><mi>I</mi><mn>1</mn></msub><mo>)</mo><mo>=</mo><mfrac><mrow><mo>(</mo><mn>2</mn><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>μ</mi><mn>1</mn></msub><mo>+</mo><msub><mi>c</mi><mn>1</mn></msub><mo>)</mo><mo>(</mo><mn>2</mn><msub><mi>σ</mi><mn>01</mn></msub><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><mo>)</mo></mrow><mrow><mo>(</mo><msubsup><mi>μ</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>μ</mi><mn>1</mn><mn>2</mn></msubsup><mo>+</mo><msub><mi>c</mi><mn>1</mn></msub><mo>)</mo><mo>(</mo><msubsup><mi>σ</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>σ</mi><mn>1</mn><mn>2</mn></msubsup><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><mo>)</mo></mrow></mfrac><mo>≥</mo><mn>0.95</mn><mo>,</mo><mspace width="1.2em"/><msub><mi>d</mi><mtext>TLSH</mtext></msub><mo>(</mo><mi>A</mi><mo>,</mo><mi>B</mi><mo>)</mo><mo>≥</mo><mn>31</mn></mrow></math>`,
  'Nền (H)': `<math display="block" class="math-display"><mrow><msub><mi>h</mi><mn>0</mn></msub><mo>=</mo><msub><mtext>Proj</mtext><mn>256</mn></msub><mo>(</mo><mo>[</mo><msub><mi>e</mi><mi>f</mi></msub><mo>∥</mo><msub><mi>e</mi><mi>t</mi></msub><mo>∥</mo><msub><mi>m</mi><mi>g</mi></msub><msub><mi>e</mi><mi>g</mi></msub><mo>∥</mo><msub><mi>m</mi><mi>c</mi></msub><msub><mi>e</mi><mi>c</mi></msub><mo>∥</mo><msub><mi>e</mi><mtext>aux</mtext></msub><mo>]</mo><mo>)</mo><mo>,</mo><mspace width="0.8em"/><mi>h</mi><mo>=</mo><msub><mi>h</mi><mn>0</mn></msub><mo>+</mo><msub><mi>f</mi><mtext>res</mtext></msub><mo>(</mo><msub><mi>h</mi><mn>0</mn></msub><mo>)</mo><mo>,</mo><mspace width="0.8em"/><msub><mi>z</mi><mi>k</mi></msub><mo>=</mo><mo>(</mo><msubsup><mi>w</mi><mi>k</mi><mo>⊤</mo></msubsup><mi>h</mi><mo>+</mo><msub><mi>b</mi><mi>k</mi></msub><mo>)</mo><mo>+</mo><msub><mi>γ</mi><mi>k</mi></msub><mo>(</mo><msubsup><mi>q</mi><mi>k</mi><mo>⊤</mo></msubsup><mi>h</mi><mo>)</mo><mo>+</mo><msub><mi>β</mi><mi>k</mi></msub></mrow></math>`,
  'Nền (I)': `<math display="block" class="math-display"><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mtext>SiLU</mtext><mo>(</mo><mtext>LN</mtext><mo>(</mo><msub><mi>W</mi><mtext>in</mtext></msub><msub><mi>u</mi><mn>36</mn></msub><mo>)</mo><mo>)</mo><mo>,</mo><mspace width="0.8em"/><msub><mi>x</mi><mn>1</mn></msub><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><msub><mtext>LN</mtext><mn>2</mn></msub><mo>(</mo><msub><mi>W</mi><mn>2</mn></msub><mtext>SiLU</mtext><mo>(</mo><msub><mtext>LN</mtext><mn>1</mn></msub><mo>(</mo><msub><mi>W</mi><mn>1</mn></msub><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo><mo>)</mo><mo>)</mo><mo>,</mo><mspace width="0.8em"/><msub><mi>p</mi><mtext>uri</mtext></msub><mo>=</mo><mi>σ</mi><mspace width="-0.1em"/><mo>(</mo><mfrac><mrow><msubsup><mi>w</mi><mtext>head</mtext><mo>⊤</mo></msubsup><mtext>SiLU</mtext><mo>(</mo><msub><mtext>LN</mtext><mtext>neck</mtext></msub><mo>(</mo><msub><mi>W</mi><mtext>neck</mtext></msub><msub><mi>x</mi><mn>1</mn></msub><mo>)</mo><mo>)</mo></mrow><msub><mi>T</mi><mtext>uri</mtext></msub></mfrac><mo>)</mo></mrow></math>`,
};

export const HERO_KPIS_EN = [
  { value: '42,875', label: 'TLSH ≥ 31 PDF Corpus', sub: 'Cluster-disjoint split against near-duplicate leakage' },
  { value: '99.95%', label: 'Internal Test (0 FP)', sub: '2,026/2,027 · B = 100 grafting retains 99.08%' },
  { value: '100% · 68.4%', label: '2020–2026 Wild Malware', sub: '93/93 active triggers · Tier-2: 0.913 ROC-AUC' },
  { value: '7.62 MiB', label: '3 CPU ONNX Models', sub: '1.66 ms neural core · 134.4 ms end-to-end SDK' },
];

export const PROBLEM_PILLARS_EN = [
  {
    tag: 'Gap 1 · Flat Static Scanners',
    title: 'Keyword counts and flat tabular features dilute under page grafting',
    pain: 'Attackers hex-escape dictionary keys (#XX), pack objects inside /ObjStm streams, or append 50–100 benign pages (subtree grafting B = 100) to push malicious feature ratios below threshold; at B = 100, flat MLP drops to 26.15%, LightGBM to 78.44%, and XGBoost to 89.91%.',
    solution: 'Bounded 3-parser differential ingestion unpacks /ObjStm and recovers #XX escapes, paired with a 24-D ActionSubgraphIR computed strictly inside the ≤ 8-hop backward causal cone—keeping the vector invariant at 0.0 ULP under B = 100 benign grafting and retaining 99.08% recall (216/218).',
  },
  {
    tag: 'Gap 2 · Structure-Only Graphs',
    title: 'Pure tree topology lacks payload semantics and false-flags clean attachments',
    pain: 'Structure-only graph baselines (such as GIN or unsupervised anomaly graphs) ignore script, URL, and attachment context: they false-flag academic arXiv bundles with passive /EmbeddedFiles and detect only 4.34%–7.50% of 2020–2026 wild malware.',
    solution: 'Empirical resampling of 236 real benign filespec nodes attached via normal reference relation code 7 eliminates arXiv false alarms (0/10), while 28-D cross-attention semantic fusion boosts out-of-source malware recall by 4.45×–7.69× over structure-only models.',
  },
  {
    tag: 'Gap 3 · Heavy Dynamic Sandboxes',
    title: 'Opening PDFs inside real viewers is slow, resource-heavy, and misses passive lures',
    pain: 'VM sandboxes spend 5–30+ seconds and hundreds of MB–GB of RAM per file, depend on viewer versions, and still miss click-gated phishing links or flattened callback-invoice images (TOAD).',
    solution: '100% static CPU execution via 3 branch-free ONNX models totaling 7.62 MiB (1.662 ms core, 134.4 ms end-to-end), certified by Mondrian Conformal sets, in-place pikepdf CDR (SSIM = 1.00), and selective Tier-2 ONNX RapidOCR + 9Router triage without any VM sandbox.',
  },
];

export const PIPELINE_STAGES_META_EN = [
  { key: 'stage12', code: 'Stages 1–2', name: '3-Parser Differential Ingestion' },
  { key: 'stage34', code: 'Stages 3–4', name: '4-View PDF-TransGraph (ONNX)' },
  { key: 'stage5', code: 'Stage 5', name: 'Mondrian Conformal & 1-Pass XAI' },
  { key: 'tier2', code: 'Tier 2 (Selective)', name: 'ONNX RapidOCR + 9Router' },
  { key: 'stage6', code: 'Stage 6', name: 'In-Place pikepdf CDR & Rescan' },
  { key: 'result', code: 'Output', name: 'Certified Verdict & Delivery' },
];

export const PIPELINE_SCENARIOS_EN = [
  {
    id: 'clean_arxiv',
    label: '1. Clean PDF / arXiv with Attachments',
    fileHint: '01_clean_academic_paper.pdf (316.8 KB · 2 pages · 9,839 chars)',
    summaryEn: 'Clean documents and academic arXiv/Word PDFs with passive attachments exit directly at Tier 1 in ~200 ms on local CPU (204.3 ms measured on the 2-page demo paper; 134.4 ms median in Table 19) with zero OCR or LLM calls.',
    ttsEn: 'For a clean academic paper or an arXiv bundle carrying passive embedded files, bounded ingestion finishes in roughly 180 milliseconds. PDF-TransGraph outputs a low 0.14 percent malware probability thanks to empirical filespec resampling on reference relation code 7, Mondrian Conformal certifies the singleton benign set, and Tier 2 OCR and LLM are completely skipped.',
    stages: {
      stage12: { badge: 'Complete · ~180 ms', detail: 'Parses 2 pages, 0 active triggers, 0 pypdf–QPDF parser discrepancies. Passive /EmbeddedFiles are verified and wired via normal reference relation code 7.' },
      stage34: { badge: '0.14% risk · BENIGN · 1.66 ms', detail: 'All 4 feature channels agree on benign structure, outputting one temperature-calibrated malware probability (0.14%) directly on ONNX Opset 17.' },
      stage5: { badge: 'Conformal {0}', detail: 'u₀(x) > 0.01 and u₁(x) ≤ 0.01 → certifies singleton {benign}. Zero flagged trigger nodes on the structure graph.' },
      tier2: { badge: 'Skipped (0 OCR · 0 LLM)', detail: '92.20% of clean archive PDFs exit immediately here (only 2.01% run local RapidOCR and 7.80% reach Tier 2): 8/3,127 raw archive FPs (0.26%, +1 raw file vs. Tier 1) and 6/1,228 TLSH cluster FPs (0.49%, +0 added cluster FPs).' },
      stage6: { badge: 'No Disarm Needed', detail: 'Preserves 100% of original PDF bytes untouched.' },
      result: { badge: 'Safe · Immediate Release', detail: 'Returns clean verdict immediately on Web (even under 4-lane concurrent upload/scan) or passes SMTP mail gateway (PASSED).' },
    },
  },
  {
    id: 'active_graft',
    label: '2. JS Exploit + 100 Grafted Clean Pages',
    fileHint: '02_active_trigger_js_openaction.pdf (317.3 KB · 5 active triggers)',
    summaryEn: 'Even under B = 100 grafted benign subtrees, the 24-D causal cone stays invariant at 0.0 ULP, pinpoints /OpenAction and /JS at Hit@1, and disarms in place at SSIM = 1.00.',
    ttsEn: 'When a weaponized PDF carries OpenAction and JavaScript triggers even alongside 100 grafted benign pages, priority projection preserves the Catalog-to-Script chain. ActionSubgraphIR measures only the 8-hop backward causal cone so it cannot dilute. Tier 1 flags 100 percent malicious, readout gate w i pinpoints the exact trigger node, and pikepdf CDR strips all 5 triggers in place while preserving all 9,839 characters and 1.00 SSIM.',
    stages: {
      stage12: { badge: '5 Active Triggers', detail: 'Extracts /OpenAction, /AA, /Names/JavaScript, and executable JS AST. The 200-node budget prioritizes action chains from /Catalog first.' },
      stage34: { badge: '100.00% MALICIOUS', detail: 'Causal-cone ActionSubgraphIR stays 0.0 ULP invariant under passive grafting. Flags 4 MITRE ATT&CK behavioral heads.' },
      stage5: { badge: 'Conformal {1} · Hit@1', detail: 'Certifies singleton {malicious}. Cleanly separates neural readout saliency w_i (pinpointing trigger nodes) from static parser evidence.' },
      tier2: { badge: 'Skipped (Caught at Tier 1)', detail: 'Tier 1 already blocked at 100% confidence without needing OCR or LLM.' },
      stage6: { badge: 'CDR Strips 5 Keys · SSIM 1.00', detail: 'pikepdf mutates raw bytes in place: retains 2/2 pages, 9,839 chars, and 99.84% size. Stateless rescan confirms 0.14% malware score ({benign} singleton).' },
      result: { badge: 'Sanitized · Safe Download', detail: 'Releases verified clean PDF on Web or swaps clean attachment in .eml gateway (DISARMED_AND_QUARANTINED) while quarantining original.' },
    },
  },
  {
    id: 'uri_lure',
    label: '3. Scriptless Phishing URI Lure',
    fileHint: '03_phishing_uri_lure_tier1_28d.pdf (317.0 KB · 0 JavaScript)',
    summaryEn: 'Zero JavaScript or exploit streams, yet the 36-D URI lexical neural head and 28-D cross-attention semantic channel block it right at Tier 1 (99.95%).',
    ttsEn: 'For scriptless phishing lures carrying only an external URI link, structure-only graph models often miss the threat. Here, the lightweight 186-kilobyte URI lexical neural head scores the URL string and feeds the 28-dimensional semantic cross-attention block, catching it right at Tier 1 with 99.95 percent probability.',
    stages: {
      stage12: { badge: 'URI Link Extracted', detail: 'Extracts /Annot/A/URI targets, inspects brand impersonation, shorteners, and clickable overlay area ratio (≥ 35%).' },
      stage34: { badge: '99.95% MALICIOUS', detail: '36-D URI lexical neural scorer feeds 28-D semantic vector → cross-attention shifts unified logit well above the 14.61% threshold.' },
      stage5: { badge: 'Conformal {1}', detail: 'Certifies singleton {malicious} and activates MITRE ATT&CK T1566.002 (Spearphishing Link).' },
      tier2: { badge: 'Skipped (Caught at Tier 1)', detail: 'Blocked at Tier 1 in < 250 ms with zero LLM API calls.' },
      stage6: { badge: 'CDR Strips Phishing Links', detail: 'Removes malicious /URI actions while keeping legitimate academic DOIs and internal page navigation.' },
      result: { badge: 'Phishing Alert', detail: 'Flags deceptive link provenance and offers 1-click in-place CDR sanitization.' },
    },
  },
  {
    id: 'toad_image',
    label: '4. Flattened TOAD Callback Invoice (0 JS, 0 URI)',
    fileHint: '04_toad_invoice_ocr_llm_tier2.pdf (385.1 KB · 1 bitmap Norton $499 page)',
    summaryEn: 'Hard static blind spot: a single flattened bitmap fake invoice with zero scripts and zero links. Selective Tier-2 ONNX RapidOCR + 9Router catches it at 94.55% on CPU in static analysis mode.',
    ttsEn: 'This represents a hard static blind spot where an attacker flattens a fake 499-dollar Norton invoice into a single bitmap image with zero JavaScript and zero clickable links. Frozen Tier 1 honestly scores 0.14 percent because no object trigger exists, while the selective gate routes sparse-text image candidates to Tier 2. CPU RapidOCR extracts 265 characters and the callback phone number inside random data tags against prompt injection, and 9Router elevates the verdict to 94.55 percent malicious with corroborating static signals.',
    stages: {
      stage12: { badge: '0 JS · 0 URI · Full-Page Image', detail: 'Zero executable keys or URI actions in the object tree; records native text = 0 chars and bitmap coverage > 85% of page area.' },
      stage34: { badge: 'Tier 1: 0.14% (Unaltered)', detail: 'Frozen PDF-TransGraph honestly outputs 0.14% structural score without hardcoded rule overrides.' },
      stage5: { badge: 'Routed to Tier 2', detail: 'Selective gate detects a sparse-text image lure candidate and triggers Tier-2 inspection.' },
      tier2: { badge: 'OCR 265 chars → 94.55%', detail: 'PyMuPDF 150 DPI + CPU ONNX RapidOCR reads 265 chars & callback 1-888-555-0199 → nonce fence → stateless 9Router (0.99 conf, callback_invoice_toad) + static corroboration → MALICIOUS.' },
      stage6: { badge: 'Pure Static Triage', detail: 'Runs entirely in RAM on commodity CPU in ~1.3–3.1 s without launching any PDF viewer.' },
      result: { badge: 'MALICIOUS (94.55%)', detail: 'Transparently displays Tier-1 structural score (0.14%), extracted OCR evidence, and Tier-2 semantic triage.' },
    },
  },
  {
    id: 'eml_encrypted',
    label: '5. RFC 5322 .eml with Password-Locked PDF',
    fileHint: '03_email_encrypted_no_password.eml & 04_..._with_password_in_body.eml',
    summaryEn: 'Mail gateway tests up to 8 explicit password candidates parsed from the email body in RAM: unlocks and scans cleanly (PASSED), or fail-closed quarantines uninspectable ciphertext in ~45 ms.',
    ttsEn: 'On an RFC 5322 email stream, if an attacker encrypts a PDF with AES-256 without supplying a password to hide the payload, the gateway refuses to guess on uninspected ciphertext and quarantines it safely in 45 milliseconds. Conversely, when the sender includes the password in the email body, the gateway extracts it in memory, decrypts and scans the PDF, and delivers clean mail normally.',
    stages: {
      stage12: { badge: 'AES-256 Locked (~45 ms)', detail: 'Detects encrypted PDF requiring a user password. Mail filter extracts up to 8 explicit password cues from subject/body.' },
      stage34: { badge: 'Refuses Ciphertext Guessing', detail: 'Operational encryption gate halts neural guessing on uninspected AES ciphertext instead of emitting false reassurance.' },
      stage5: { badge: 'Fail-Closed Quarantine', detail: 'Web UI warns that encrypted payload could not be inspected; SMTP gateway triggers automatic quarantine.' },
      tier2: { badge: 'Skipped (Safe Gate)', detail: 'Never forwards uninspected encrypted blobs to OCR or LLM.' },
      stage6: { badge: 'Notice Attachment Swap', detail: 'No password: replaces attachment with quarantine notice. Password “Ctu2026!Safe” in body: decrypts in RAM → scans clean → PASSED.' },
      result: { badge: 'Quarantined / Auto-Unlocked', detail: 'Missing password → QUARANTINED_PASSWORD_LOCKED (~45 ms). Valid body password → PASSED.' },
    },
  },
];

export const EXTRACTOR_PILLARS_EN = [
  {
    title: '1. Multi-Parser Extraction & Live pypdf–QPDF Differential Check',
    file: 'src/malpdf/scanner/ingestion.py · static/evidence_v9.py · raw_forensic.py',
    points: [
      'In the live scanner (ingestion.py), pikepdf (C++ QPDF) and pypdf run in-memory differential checks (page-count and /Catalog trigger visibility) alongside a precompiled C-regex raw token scanner, while PyMuPDF (MuPDF) supplies the third parser view in the research extraction stack and bounded page-rendering / OCR path.',
      'Detects parser-differential evasion and spoofed multi-%%EOF trailers while maintaining 0 false alarms on legitimate 2-%%EOF digitally signed PDFs.',
      'Unpacks compressed /ObjStm object streams under strict decompression-bomb quotas and normalizes hex-escaped key names (#XX).',
    ],
  },
  {
    title: '2. /Catalog-Prioritized 200-Node Graph Projection',
    file: 'src/malpdf/extraction/',
    points: [
      'Caps graph size at N ≤ 200 nodes while reserving budget first for directed paths from /Catalog to Actions, Scripts, AcroForm/XFA, and Filespecs.',
      'Prevents attackers from evicting /OpenAction or /JS nodes out of the graph by appending 50–100 benign filler pages.',
      'Explicitly records three ingestion completeness states: complete (within bounds), partial (truncated/corrupted with surviving evidence), and failed (unreadable/encrypted).',
    ],
  },
  {
    title: '3. JS/XFA AST Semantics, Streaming Codecs & QR Inspection',
    file: 'js_semantics.py · js_intent.py · qr_scan.py',
    points: [
      'Multi-pass deobfuscation and Esprima AST parsing across JavaScript, FormCalc, and XFA XML to separate benign form validation from exploit/heap-spray code.',
      'Inspects embedded font and image codecs (JBIG2, JPX, SFNT Type1/CFF/WOFF, ICC) within a bounded 96 MiB streaming budget to catch zero-click exploits without false-flagging long books.',
      'Selectively decodes QR codes across up to 6 pages via zxing-cpp and measures clickable visual-lure overlay coverage.',
    ],
  },
];

export const FOUR_MODALITIES_EN = [
  {
    code: 'Channel 1 · 23-D',
    name: 'Directed Heterogeneous Object Graph (Graphormer DAG)',
    dims: 'N ≤ 200 nodes × 23 features · 9 node types · 8 edge relations',
    why: 'Preserves exact causal reference directionality inside the PDF (e.g., /Catalog → /OpenAction → /JS).',
    details: [
      '9 canonical node types (0–8): Catalog (0), Pages (1), Page (2), Action (3), Annotation (4), Script (5 — /JS & XFA scripts), Stream (6), Filespec (7), Other indirect object (8).',
      '8 base edge relations (0–7): strictly separates active execution trigger edges (code 5) from passive document reference edges (code 7).',
      'Combines 7 physical/byte indicators with 16-step directed Random-Walk Structural Encodings (RWSE), log in/out degrees, sink distance, and bidirectional SPD matrices.',
    ],
  },
  {
    code: 'Channel 2 · 24-D',
    name: 'ActionSubgraphIR (≤ 8-Hop Backward Causal Cone)',
    dims: 'Fixed 24-D vector normalized strictly within the trigger cone',
    why: 'Defeats benign page-grafting dilution: aggregates structural statistics only over nodes able to reach an active sink within ≤ 8 directed hops.',
    details: [
      'Conditional sink set S collects Action (3) and Script (5) nodes, admitting Filespec (7) only when an Action or Script co-exists in the graph.',
      'Benign pages grafted outside the causal cone receive indicator I_S(i) = 0 → the 24-D vector remains bit-exact at 0.0 ULP.',
      'Retains 99.08% recall (216/218) under B = 100 grafting while flat MLP collapses to 26.15%.',
    ],
  },
  {
    code: 'Channel 3 · 29-D',
    name: 'File-Level Intrinsic Tabular Statistics',
    dims: '29 parser-error-free structural descriptors (Signed Log + Median/IQR)',
    why: 'Captures global document profile (page count, stream entropy distribution, filters, object ratios) and acts as a fail-safe fallback when graph structure is damaged.',
    details: [
      'Excludes parser-error flags from the 29 features to prevent shortcut learning; fit strictly on training-set Median/IQR statistics.',
      'Interacts pairwise via Hadamard products with Graph and Action-IR embeddings inside Masked Gated Fusion (Equation 6).',
    ],
  },
  {
    code: 'Channel 4 · 28-D',
    name: 'Unified Semantic Vector (Cross-Attention Fusion)',
    dims: 'sem[0..27]: 22 active threat channels + 6 publication context channels',
    why: 'Jointly weighs AST, URI lexical, QR, and codec signals against graph context inside the neural network to emit one calibrated probability with zero rule overrides.',
    details: [
      'First 22 channels (0–21): JS/XFA AST intent scores, neural URI & QR lexical scores, /Launch /GoToR /3D, parser differentials, polyglot headers, and codec anomalies.',
      'Branch-free zero-activity mask: when the L1 norm of channels 0..21 is ≤ 10⁻⁶, the semantic logit shift equals exactly 0.0 (0.0 ULP structural equivalence).',
      'Increases 2020–2026 wild malware recall by 4.45×–7.69× compared with standalone structure-only baselines (GIN, XGBoost, Tabular MLP).',
    ],
  },
];

export const MATH_FLOW_STEPS_EN = [
  {
    stage: 'Stage 1 · Scaling & Directed Graph Projection',
    refs: 'Found. (A, B) + Eq. (1, 2)',
    summary: 'From raw PDF bytes, apply signed-log Median/IQR scaling to 29 file features, compute 16-step directed RWSE, project the N ≤ 200 heterogeneous graph G, and isolate the ≤ 8-hop backward causal cone I_S(i) toward active sinks S.',
  },
  {
    stage: 'Stage 2 · 3 Structural Encoders & 1-Pass Saliency w_i',
    refs: 'Found. (C) + Eq. (3, 4, 5)',
    summary: 'Expand tabular inputs via 4-frequency learnable Fourier features; run 3 directional Graphormer layers with asymmetric SPD bias B_ij^(ℓ,h); pool via gated readout w_i to produce both e_g and instant Top-k object localization.',
  },
  {
    stage: 'Stage 3 · Hadamard Gated Fusion & 28-D Cross-Attention',
    refs: 'Eq. (6) + Found. (D)',
    summary: 'Fuse the 3 structural branches under availability masks m_k and pairwise Hadamard products ẽ_u ⊙ ẽ_v into e_f and z_struct; add bounded 28-D semantic shift Δz = 16·tanh(δ/16) gated by the 0-ULP zero-activity mask.',
  },
  {
    stage: 'Stage 4 · Anti-Grafting Training & Temperature Calibration',
    refs: 'Found. (F) + Eq. (7, 8)',
    summary: 'Train with step-adaptive EMA teacher β_t and asymmetric monotonicity penalty L_mono (with stopgrad) to discourage score drops under benign page grafting; calibrate probabilities via T* = 1.12551.',
  },
  {
    stage: 'Stage 5 · Mondrian Conformal, Auxiliary Heads & Audits',
    refs: 'Eq. (9, 10, 11) + Found. (E, G, H, I)',
    summary: 'Compute class-conditional Mondrian p-values u_y(x) for 4-state prediction sets C_{0.01}(x); run the 8-head MITRE residual network (640-D → 256-D) and 36-D URI lexical MLP; audit 10-bin ECE, Grad × h, SSIM ≥ 0.95, and TLSH ≥ 31.',
  },
];

export const THESIS_EQUATIONS_EN = [
  {
    num: 1,
    group: 'Graph Representation & Causal Cone',
    name: 'Directed Heterogeneous PDF Object Graph',
    analogyEn: 'Think of a PDF as a wired circuit board: every retained object (page, clickable annotation, auto-open action, script, embedded filespec) is a typed vertex in V, every indirect reference is a directed typed arrow in E, and X stores a 23-number fingerprint per vertex.',
    whyDesignEn: 'Undirected homogeneous graphs lose critical ISO 32000-1 execution semantics: an /Action (type 3) executes automatically only when a directed reference chain from /Catalog (type 0) or /Annotation (type 4) invokes it, and a Script node (type 5) behaves fundamentally differently from a Page (type 2), Stream (type 6), or passive Filespec (type 7).',
    workedExampleEn: 'On the 97-page thesis PDF (8,846 raw objects), priority projection retains |V| = N = 181 priority vertices from /Catalog (Catalog type 0, Pages type 1, 29 Page nodes type 2, link Annotations type 4, Content Streams type 6, and 1 passive Filespec node type 7 wired via normal reference relation code 7), yielding X ∈ ℝ^(181×23).',
    symbols: [
      'G: Directed heterogeneous object graph representing the PDF document.',
      'V: Set of retained vertices selected by 3-tier /Catalog priority (|V| = N ≤ 200).',
      'E ⊆ V × V: Set of directed indirect-reference edges (|E| ≤ 40,000, self-loops removed).',
      'τ_V: V → {0,…,8}: Vertex type mapping across 9 canonical PDF object categories.',
      'τ_E: E → {0,…,7}: Base edge relation mapping across 8 reference types (separating active trigger code 5 from passive reference code 7).',
      'X ∈ ℝ^(N×23): Vertex feature matrix (7 physical/byte descriptors + 16-step directed RWSE).',
    ],
    qaTip: 'Committee Q: Why directed instead of undirected? → Because /Catalog → /OpenAction → /JS encodes causal invocation order; dropping edge direction confuses active execution paths with harmless /Parent back-pointers.',
  },
  {
    num: 2,
    group: 'Graph Representation & Causal Cone',
    name: '8-Hop Backward Causal Cone Toward Active Sinks',
    analogyEn: 'Starting from potentially executable sink nodes S, we trace reference arrows backward up to 8 hops to isolate the “causal cone”. Only vertices inside this cone (I_S(i) = 1) enter the 24-D ActionSubgraphIR summary; hundreds of benign pages grafted elsewhere receive I_S(i) = 0 and are completely ignored.',
    whyDesignEn: 'Global graph ratios (such as malicious-nodes / total-nodes) decay toward zero when an attacker grafts B = 100 clean pages. Restricting aggregation to I_S(i) = 1—combined with conditional sink admission where /Filespec enters S only if an Action or Script co-exists—guarantees 0.0 ULP invariance under passive grafting while sparing passive LaTeX/Word attachments.',
    workedExampleEn: 'On 02_active_trigger: the chain /Catalog (vertex 0, type 0) → /OpenAction (vertex 3, type 3) → /JS (vertex 4, type 5 ∈ S) has distances d_S(0)=2, d_S(3)=1, d_S(4)=0 (all ≤ 8 ⇒ I_S = 1). Appending 100 clean pages under /Pages creates vertices with no directed path to /JS (d_S = +∞ > 8 ⇒ I_S = 0), keeping the 24-D vector bit-identical (0.0 ULP).',
    symbols: [
      'S ⊆ V: Conditional active sink set (all Action/Script nodes; includes Filespec only if ≥ 1 Action or Script node exists in V).',
      'd_G(i, s): Shortest directed path length from vertex i to sink s (+∞ if unreachable).',
      'd_S(i): Shortest directed distance from vertex i to set S (clamped to d̄_S(i) = min(d_S(i), 9) for tensor input).',
      '1[·]: Indicator function equal to 1 when the condition holds and 0 otherwise.',
      'I_S(i) ∈ {0, 1}: Binary mask indicating membership in the backward causal cone of radius H = 8.',
    ],
    qaTip: 'Committee Q: Why radius H = 8 hops? → Eight hops cover the deepest valid ISO 32000-1 invocation chain (/Catalog → /Pages → /Page → /Annots → /Widget → /AA → /Action → /JS) while pruning decorative layout trees.',
  },
  {
    num: 3,
    group: 'Directional Graphormer & Gated Readout',
    name: 'Bidirectional Shortest-Path & Direct Edge Relation Bias',
    analogyEn: 'Standard Transformers treat vertices as an unordered bag. Equation (3) injects the PDF wiring diagram directly into every attention head via three learnable lookup tables: forward distance i → j, reverse distance j → i, and direct edge type r_ij.',
    whyDesignEn: 'Original Graphormer targets undirected molecules where d_ij = d_ji. In PDFs, forward invocation (/Catalog → /OpenAction) has the opposite meaning of upward structural back-pointers (/Page → /Parent → /Pages); decoupling b_fwd(d̄_ij) and b_rev(d̄_ji) across layers ℓ ∈ {1,2,3} and heads h ∈ {1,2,3,4} lets dedicated heads track downstream execution vs. upstream callers.',
    workedExampleEn: 'Let i be /Catalog and j be /JS two hops downstream (/Catalog → /OpenAction → /JS) with no return path: d̄_ij = 2, d̄_ji = 9 (unreachable bucket), r_ij = 0 (not directly adjacent). The head adds b_fwd(2) + b_rev(9) + b_edge(0) (e.g., +1.85 − 0.40 + 0.00 = +1.45) directly to the attention logit.',
    symbols: [
      'B_ij^(ℓ,h) ∈ ℝ: Directional structural attention bias from vertex i to j at layer ℓ ∈ {1,2,3}, head h ∈ {1,2,3,4}.',
      'd̄_ij = min(d_G(i, j), 9): Clamped forward shortest-path distance i → j (bucket 9 denotes > 8 hops or unreachable).',
      'd̄_ji = min(d_G(j, i), 9): Clamped reverse shortest-path distance j → i.',
      'r_ij ∈ {0,…,8}: Direct edge relation code (0 if no direct edge; 1..8 corresponding to τ_E(i,j) + 1).',
      'b_fwd^(ℓ,h), b_rev^(ℓ,h), b_edge^(ℓ,h): Learnable scalar embedding tables per layer and head.',
    ],
    qaTip: 'Committee Q: How does this improve over message-passing GIN? → GIN suffers over-squashing across multi-hop chains, whereas B_ij^(ℓ,h) lets /Catalog attend directly to /JS in a single layer with asymmetric directional awareness.',
  },
  {
    num: 4,
    group: 'Directional Graphormer & Gated Readout',
    name: 'Structure-Biased Global Multi-Head Self-Attention',
    analogyEn: 'Each vertex i broadcasts a query q_i against every vertex key k_j; the content similarity (q_i · k_j)/√d_k is added directly to the structural path bias B_ij before softmax turns them into normalized attention weights α_ij.',
    whyDesignEn: 'Dividing by √d_k = √32 ≈ 5.657 prevents dot-product variance growth from saturating softmax gradients. Padded slots beyond the true vertex count N receive an additive −10⁹ mask prior to softmax so padded attention weights equal exact zero without conditional branches.',
    workedExampleEn: 'With hidden width 128 split across 4 heads ⇒ d_k = 32. If content dot-product q_i · k_j = 6.8 ⇒ 6.8 / √32 = +1.20; adding directional bias B_ij = +1.45 from Eq. (3) yields logit +2.65 versus −0.90 on an unrelated text page, focusing attention weight α_ij sharply onto the exploit chain.',
    symbols: [
      'α_ij^(ℓ,h) ∈ [0, 1]: Normalized attention weight from vertex i to j (∑_{j=1..N} α_ij^(ℓ,h) = 1).',
      'q_i^(ℓ,h), k_j^(ℓ,h) ∈ ℝ^32: Query and Key projections computed from Pre-LayerNorm vertex states.',
      'd_k = 32: Per-head subspace dimension (128 hidden dim / 4 heads = 32).',
      'B_ij^(ℓ,h): Directional shortest-path and edge-relation bias from Equation (3).',
    ],
    qaTip: 'Committee Q: Does O(N²) global self-attention bottleneck CPU inference? → No: /Catalog-priority projection caps N ≤ 200, bounding attention matrices to at most 200 × 200 = 40,000 entries and executing all 3 layers in 1.662 ms on CPU.',
  },
  {
    num: 5,
    group: 'Directional Graphormer & Gated Readout',
    name: 'Gated Graph Readout & Single-Pass Object Saliency Localization',
    analogyEn: 'To compress a variable-size graph of N vertices into one fixed 128-D vector e_g, a learned gate g_gate assigns salience weight w_i to each vertex and concatenates three views: w_i-weighted mean, elementwise max-pooling, and the 12-D log graph-scale census s_12.',
    whyDesignEn: 'Uniform mean pooling lets 199 benign page vertices drown out 1 malicious script vertex. Combining gated attention pooling ∑ w_i h_i with max-pooling max_i h_i preserves sparse threat spikes, while w_i itself provides intrinsic Top-k forensic object localization in the exact same forward pass (+0 ms overhead, no SHAP/LIME perturbation loops needed).',
    workedExampleEn: 'Dimension check: weighted sum ∑ w_i h_i (128-D) ∥ elementwise max_i h_i (128-D) ∥ log census s_12 (12-D) = 268-D, projected via Proj_128 + LayerNorm + GELU to e_g ∈ ℝ^128. Across multi-link distractor PDFs (12–16 benign links), ranking by w_i achieves Hit@1 = 93.60% (12/12 real multi-target PDFs).',
    symbols: [
      'h_i ∈ ℝ^128: Contextualized vertex embedding after 3 Graphormer layers.',
      'g_gate: Two-layer tanh gating network scoring each valid vertex.',
      'w_i ∈ [0, 1]: Normalized readout salience across valid vertices (∑_{i=1..N} w_i = 1), used directly for Top-k threat localization.',
      's_12 ∈ ℝ^12: Log-count vector ln(1 + count) over 9 vertex types, total vertices, total edges, and isolated vertices.',
      '∥: Vector concatenation ([128 + 128 + 12] = 268-D) prior to Proj_128.',
    ],
    qaTip: 'Committee Q: Why append s_12 before Proj_128? → Both softmax pooling and max pooling are scale-invariant (unable to tell a 3-node graph from a 180-node graph); s_12 restores logarithmic graph-size context.',
  },
  {
    num: 6,
    group: 'Multimodal Fusion & Probability Calibration',
    name: 'Availability-Masked Gated Multimodal Fusion with Pairwise Hadamard Interactions',
    analogyEn: 'Three structural specialists—file-level tabular (t), graph (g), and causal-cone Action-IR (c)—vote together. If severe xref corruption prevents graph construction (m_g = m_c = 0), availability masks cleanly zero out missing branches; whenever ≥ 2 branches are active, elementwise products ẽ_u ⊙ ẽ_v measure cross-branch agreement.',
    whyDesignEn: 'Many static scanners crash or misclassify when malformed malware breaks tree parsing. Multiplying by m_k after LayerNorm forces missing branches to exact zero, masked softmax g_k shifts 100% weight onto surviving tabular evidence (g_t = 1), and denominator max(1, |P|) prevents division by zero—keeping the exported ONNX graph 100% free of If conditionals.',
    workedExampleEn: 'Case 1 (normal PDF, m_t = m_g = m_c = 1): active pair set P = {(t,g), (t,c), (g,c)} has |P| = 3 pairs, divided by max(1, 3) = 3. Case 2 (severely corrupted xref, m_t = 1, m_g = m_c = 0): |P| = 0 ⇒ p = 0 / max(1, 0) = 0 and s = 1·ẽ_t, gracefully degrading to tabular features (catching 910/910 partial-parse malware in Table 3.3 with 0 false alarms).',
    symbols: [
      'k ∈ {t, g, c}: Structural branch index: file tabular (t), Graphormer DAG (g), and causal-cone Action-IR (c).',
      'm_k ∈ {0, 1}: Branch availability mask (m_c = 1 if and only if m_g = 1).',
      'ẽ_k ∈ ℝ^128: Layer-normalized and availability-masked branch embedding.',
      'g_k ∈ [0, 1]: Masked softmax fusion gate weight (g_k = 0 whenever m_k = 0; active weights sum to 1).',
      'P = {(u,v) ∈ {(t,g),(t,c),(g,c)} : m_u = m_v = 1}: Set of simultaneously active branch pairs.',
      '⊙: Elementwise Hadamard product capturing second-order cross-view feature resonance.',
      'e_f ∈ ℝ^128: Fused structural representation projected from [s ∥ p] ∈ ℝ^256.',
    ],
    qaTip: 'Committee Q: Why add pairwise Hadamard p alongside weighted sum s? → Linear sum s averages branches independently, whereas ẽ_u ⊙ ẽ_v captures conjunctive interactions (e.g., high stream entropy co-occurring inside an 8-hop causal trigger cone).',
  },
  {
    num: 7,
    group: 'Multimodal Fusion & Probability Calibration',
    name: 'Post-Hoc Temperature Scaling Calibration',
    analogyEn: 'Deep neural networks tend to be overconfident, pushing logits far from zero. Dividing the unified logit by a single positive scalar temperature T* = 1.12551 aligns predicted probabilities with true empirical risk rates for downstream Conformal certification.',
    whyDesignEn: 'Unlike two-parameter Platt scaling or non-parametric isotonic regression, dividing by a single scalar T* > 0 is strictly monotonic: it preserves 100% of pairwise sample rankings (leaving ROC-AUC and PR-AUC mathematically unchanged) while minimizing binary negative log-likelihood (NLL) on the held-out calibration split.',
    workedExampleEn: 'Suppose document x produces logit z = 2.251: uncalibrated σ(2.251) = 90.47%. Dividing by T* = 1.12551 (fit on 2,152 disjoint calibration PDFs): z / T* = 2.000 ⇒ p_cal(y = 1 | x) = σ(2.000) = 88.08% (and benign p_cal(y = 0 | x) = 11.92%). For a clean paper with z = −7.38 ⇒ p_cal = σ(−7.38 / 1.12551) = 0.14%.',
    symbols: [
      'z(e_f) ∈ ℝ: Unified output logit (equal to structural logit at 0.0 ULP whenever the 28-D semantic threat channels are silent).',
      'T* > 0: Optimal scalar temperature minimizing Binary NLL on 2,152 calibration PDFs (seed 42: T* = 1.12551).',
      'σ(u) = 1 / (1 + e^(−u)): Logistic sigmoid function mapping ℝ → (0, 1).',
      'p_cal(y = 1 | x): Calibrated malicious probability (compared against operating threshold τ = 0.14615).',
    ],
    qaTip: 'Committee Q: Why is operating threshold τ = 0.14615 (14.61%) instead of 0.50? → τ is selected automatically on the calibration split at the midpoint of the widest macro-F1 plateau within (0, 0.50], maximizing malware sensitivity while maintaining 0/898 internal false positives.',
  },
  {
    num: 8,
    group: 'Anti-Dilution Monotonic Training',
    name: 'Asymmetric Monotonicity Penalty Against Benign Subtree Grafting',
    analogyEn: 'Domain monotonicity principle: semantically, appending benign text pages to an exploit carrier G to form G+ does not remove the exploit. During training, any drop in predicted malware probability below the original anchor incurs a squared-hinge regularization penalty (while strict algebraic invariance across global branches remains Future Work).',
    whyDesignEn: 'Two mathematical details are vital: (1) One-sided max(0, ·) penalizes ONLY if grafted score σ(z_{G+}) drops below original σ(z_G); (2) The stopgrad(·) operator freezes σ(z_G) as a constant anchor—without stopgrad, gradient descent could trivially cheat by pulling the original malware score z_G DOWN to match z_{G+}, destroying detection recall!',
    workedExampleEn: 'During training on a malicious sample (y = 1) with anchor score σ(z_G) = 0.96 (stopgrad): if grafting 64 benign vertices drops prediction to σ(z_{G+}) = 0.76 ⇒ drop = 0.20 > 0 ⇒ L_mono = (0.20)² = 0.04, pushing gradients strictly to raise z_{G+}. If σ(z_{G+}) = 0.97 ≥ 0.96 ⇒ max(0, −0.01) = 0 ⇒ zero penalty.',
    symbols: [
      'G, G+: Original malicious PDF graph and its augmented variant grafted with passive benign subtrees.',
      'z_G, z_{G+}: Model logits on the original graph and grafted graph, respectively.',
      '𝔼_{y=1}[·]: Expectation over ground-truth malicious training instances (paired with a symmetric benign non-inflation term for y = 0).',
      'stopgrad(·): Gradient-blocking operator preventing backpropagation into the clean anchor z_G.',
      'L_mono: Monotonicity regularization loss applied to both unified and auxiliary graph logits.',
    ],
    qaTip: 'Committee Q: Since Eq. (2) already isolates the 8-hop causal cone, why still train with L_mono? → Eq. (2) makes the 24-D Action-IR branch algebraically invariant, whereas global Graphormer and 29-D file tabular features still observe page growth; L_mono teaches fusion gates not to discount threats in large documents.',
  },
  {
    num: 9,
    group: 'Mondrian Conformal Uncertainty & Calibration Audit',
    name: 'Class-Conditional Nonconformity Score & Mondrian p-Value',
    analogyEn: 'To test the hypothesis “new file x belongs to class y”, we measure how nonconforming x looks under class y via A(x, y), then count what fraction of verified calibration files in class bank ℐ_y look at least as unusual as x. That empirical rank fraction is the finite-sample p-value u_y(x).',
    whyDesignEn: 'Partitioning the 2,152 calibration files into separate benign bank ℐ_0 (|ℐ_0| = 1,023) and malicious bank ℐ_1 (|ℐ_1| = 1,129) yields Mondrian class-conditional set coverage: under within-class exchangeability, the prediction set C_α(x) contains the true label with probability P(Y ∈ C_α(X) | Y = y) ≥ 1 − α = 99% independently for each class y ∈ {0, 1} regardless of class imbalance (allowing abstention via {0, 1} or ∅; severe out-of-distribution drift breaks exchangeability). The +1 in numerator and denominator accounts for x itself and guarantees u_y(x) > 0.',
    workedExampleEn: 'For a clean paper with p_cal(y = 1 | x) = 0.0014 (so p_cal(y = 0 | x) = 0.9986): (1) Benign hypothesis y = 0: A(x, 0) = 0.0014; if 890 of 1,023 calibration benigns have A ≥ 0.0014 ⇒ u_0(x) = (1 + 890) / (1,023 + 1) = 0.870 > 0.01 (accept class 0). (2) Malicious hypothesis y = 1: A(x, 1) = 0.9986; 0 of 1,129 calibration malware look that benign ⇒ u_1(x) = (1 + 0) / (1,129 + 1) = 0.00088 ≤ 0.01 (reject class 1).',
    symbols: [
      'y ∈ {0, 1}: Candidate class hypothesis under test (0 = benign, 1 = malicious).',
      'A(x, y) = 1 − p_cal(y | x): Nonconformity score (A(x, 0) = p_cal(y = 1 | x) and A(x, 1) = 1 − p_cal(y = 1 | x)).',
      'ℐ_y: Disjoint calibration index set with true label y (|ℐ_0| = 1,023 benign, |ℐ_1| = 1,129 malicious).',
      'u_y(x) ∈ (0, 1]: Finite-sample Mondrian p-value measuring compatibility of x with class y.',
    ],
    qaTip: 'Committee Q: Does Mondrian Conformal assume Gaussian or parametric logit distributions? → Zero distributional assumptions (distribution-free): P(y_true ∈ C_α(x) | y_true = y) ≥ 1 − α holds in finite samples under within-class exchangeability.',
  },
  {
    num: 10,
    group: 'Mondrian Conformal Uncertainty & Calibration Audit',
    name: 'Four-State Mondrian Conformal Prediction Set at α = 0.01',
    analogyEn: 'Retain every class label y whose Mondrian p-value u_y(x) exceeds significance level α = 0.01 (99% nominal coverage). Instead of forcing a brittle binary guess on every file, C_α(x) lets the classifier express certainty, boundary ambiguity, or out-of-distribution novelty.',
    whyDesignEn: 'A single scalar threshold cannot distinguish a 50/50 boundary file from an unfamiliar distribution-shifted anomaly. Because u_0(x) and u_1(x) are tested independently against α = 0.01, set construction {y : u_y(x) > 0.01} naturally produces 2² = 4 actionable operational states for security gateways.',
    workedExampleEn: 'From Eq. (9), u_0(x) = 0.870 > 0.01 and u_1(x) = 0.00088 ≤ 0.01 ⇒ C_{0.01}(x) = {0} (singleton Benign). Empirically, on 2,027 internal test files, 1,980/1,980 singletons are accurate (47 empty-set abstentions); on 3,558 external clean PDFs, the observed {benign} singleton rate is 3,545/3,558 (99.63%, with 7 = 0.20% false {malicious} singletons and 6 abstentions); on wild MalwareBazaar samples, 29/1,303 shifted clusters trigger empty set ∅ for secondary triage.',
    symbols: [
      'α = 0.01: Target per-class error tolerance (nominal 1 − α = 99% class-conditional coverage).',
      'C_α(x) = {0}: Singleton certified benign (release safely).',
      'C_α(x) = {1}: Singleton certified malicious (block / route to pikepdf CDR).',
      'C_α(x) = {0, 1}: Doubleton boundary ambiguity (neither class rejected at 99% confidence).',
      'C_α(x) = ∅: Empty set out-of-distribution shift (both learned classes rejected → route to secondary inspection).',
    ],
    qaTip: 'Committee Q: How can one scalar probability p_cal yield an empty set ∅? → When p_cal lands in an intermediate gap higher than 99% of calibration benigns (u_0 ≤ 0.01) YET lower than 99% of calibration malware (u_1 ≤ 0.01), rejecting both hypotheses simultaneously.',
  },
  {
    num: 11,
    group: 'Mondrian Conformal Uncertainty & Calibration Audit',
    name: '10-Bin Expected Calibration Error (ECE)',
    analogyEn: 'Measures whether predicted percentage scores tell the truth: partition [0%, 100%] into 10 equal 10%-wide bins, measure the gap between actual malware fraction ȳ_m and mean predicted probability p̄_m inside each bin, and take the sample-weighted average.',
    whyDesignEn: 'ROC-AUC only evaluates rank order (squeezing all probabilities into [0.49, 0.51] leaves ROC-AUC at 0.999 even though probability magnitudes become distorted). Aggregate 10-bin ECE checks whether calibrated probabilities track empirical malware frequencies across probability bins on the evaluated internal test split (n = 2,027), complementing finite-sample Mondrian Conformal rank thresholds.',
    workedExampleEn: 'Across n = 2,027 test files, bin B_1 [0, 0.1) holds |B_1| = 898 files with mean prediction p̄_1 = 0.0015 and empirical rate ȳ_1 = 1/898 = 0.0011 ⇒ contribution (898/2,027)·|0.0011 − 0.0015| = 0.00018. Summing all 10 bins, PDF-TransGraph achieves ECE = 0.00117 at seed 42 (5-seed mean: 0.00160 ± 0.00053, i.e., ~0.16 percentage points!).',
    symbols: [
      'm ∈ {1,…,10}: Index over 10 equal-width probability intervals of width 0.1 spanning [0, 1].',
      'B_m: Subset of evaluation samples whose predicted probability falls into bin m (empty bins contribute 0).',
      'n = ∑_{m=1..10} |B_m|: Total number of evaluated PDF documents.',
      'ȳ_m: Empirical fraction of ground-truth malicious samples (y = 1) inside bin B_m.',
      'p̄_m: Mean calibrated malicious probability p_cal predicted by the model inside bin B_m.',
    ],
    qaTip: 'Committee Q: How does ECE = 0.00117 relate to Mondrian Conformal guarantees? → ECE is an aggregate 10-bin calibration check on the evaluated internal test split (n = 2,027), confirming well-scaled probability magnitudes on that distribution. Separately, nominal ≥ 99% Mondrian Conformal class-conditional set coverage relies on within-class exchangeability (yielding 97.68% = 1,980/2,027 observed internal set coverage with 100% singleton accuracy, alongside a 99.63% = 3,545/3,558 observed external {benign} singleton acceptance rate).',
  },
];

export const FOUNDATIONAL_FORMULAS_EN = [
  {
    code: 'Found. (A)',
    name: 'Signed Log Compression & Robust Median / IQR Scaling (29 File Features)',
    whereRef: 'Sec. 2.3 (p. 35) & Algorithm B.1 (p. 82)',
    meaningEn: 'Physical PDF measurements (stream byte lengths, object counts, script sizes) exhibit extreme heavy-tailed distributions—from a few KB to tens of MB. Signed log compression tames multi-million-unit spans smoothly across positive and negative values, followed by training-only Median (P50) centering and Interquartile Range (IQR = P75 − P25) scaling so outliers cannot explode gradients.',
    exampleEn: 'A 3,500,000-byte decoded stream maps via ln(1 + 3,500,000) ≈ 15.07; subtracting training median (e.g., 10.20) and dividing by IQR (e.g., 2.40) yields x̃ ≈ +2.03 right inside the smooth active region of GELU.',
  },
  {
    code: 'Found. (B)',
    name: '16-Step Directed Random-Walk Structural Encoding (RWSE)',
    whereRef: 'Sec. 2.3 (p. 35) & Algorithm D.1 (p. 94)',
    meaningEn: 'Supplies 16 of the 23 per-vertex features (X ∈ ℝ^(N×23)): records the probability that a random walker following directed PDF reference arrows from vertex i returns to i itself at steps k = 1..16. This gives every vertex local geometric self-awareness (absorbing leaf sink, one-way tree root, or member of a cyclic dictionary cross-reference loop).',
    exampleEn: 'An absorbing terminal /JS sink with out-degree d_out(i) = 0 receives self-loop P_ii = 1, giving (P^k)_ii = 1 for all k = 1..16; whereas a root /Catalog pointing strictly downward has return probability (P^k)_ii = 0 for all k.',
  },
  {
    code: 'Found. (C)',
    name: '4-Frequency Learnable Periodic Fourier Expansion for Tabular Features',
    whereRef: 'Sec. 2.4.1 (p. 37) & Algorithm B.2 (p. 83)',
    meaningEn: 'Standard MLPs suffer from low-frequency spectral bias and struggle to match decision trees on sharp tabular thresholds. Expanding each scaled scalar x̃_j across 4 learnable frequencies f_{j,1..4} into 9 periodic channels [x̃, sin, cos], projecting per-feature Linear(9 → 8) (29 × 8 = 232-D → 128-D + 2 Pre-LN GELU residual blocks), learns sharp threshold boundaries while remaining end-to-end differentiable.',
    exampleEn: 'Exact tensor trace: 29 features × 9 Fourier channels → per-feature Linear(9 → 8) = 232-D → Linear(232 → 128) → 2 Residual blocks (128 → 256 → 128) → tabular embedding e_t ∈ ℝ^128.',
  },
  {
    code: 'Found. (D)',
    name: '28-D Semantic Cross-Attention, Bounded Logit Shift & 0-ULP Silence Mask',
    whereRef: 'Sec. 2.4.1 (pp. 39–40) & Algorithm D.2 (p. 95)',
    meaningEn: 'Integrates 28 semantic indicators (JS/XFA AST intent, neural URI lexical score, QR, parser differentials) into the structural core with ZERO hardcoded rule overrides: 28-D query e_sem cross-attends over structural tokens [e_t, e_g, e_c] to form joint context u ∈ ℝ^416. Bounding Δz = 16·tanh(δ/16) prevents single-channel logit overflow, while algebraic silence mask m_eff ensures that when all 22 threat channels are zero, z_uni = z_struct at 0.0 ULP in branch-free ONNX.',
    exampleEn: 'On a clean academic PDF (all 22 threat channels = 0): L1 norm = 0 ≤ 10⁻⁶ ⇒ m_eff = 0 ⇒ z_uni = z_struct + 0.0 (bit-exact 0.0 ULP). On a scriptless phishing URI lure (z_struct = −3.20, URI neural score = 0.995): m_eff = 1, g_sem = 0.94, Δz = +11.8 ⇒ z_uni = +7.89 ⇒ p_cal = 99.91%.',
  },
  {
    code: 'Found. (E)',
    name: 'Signed Gradient × Representation Attribution & 4 Quantitative XAI Proof Metrics',
    whereRef: 'Sec. 2.4.1 (p. 39) & Sec. 3.6.2 (p. 62)',
    meaningEn: 'Alongside single-pass readout salience w_i (Eq. 5, zero gradient overhead on ONNX), offline thesis experiments cross-check directional Grad × h attribution ((∂z/∂h_i)^⊤ h_i). In production ONNX, batched occlusion counterfactuals (/api/xai/ablate) quantify four proof metrics: Fidelity, Comprehensiveness drop, Sparsity index, and Lipschitz local stability.',
    exampleEn: 'Occluding /OpenAction and /JS on 02_active_trigger drops malicious probability from 100.00% down to 0.14% ⇒ Comprehensiveness drop Δp_comp ≈ 0.9986, causally proving the verdict relies on that exact trigger chain.',
  },
  {
    code: 'Found. (F)',
    name: 'Step-Adaptive Exponential Moving Average (EMA) Teacher',
    whereRef: 'Sec. 2.4.2 (p. 41) & Algorithm B.3 (p. 84)',
    meaningEn: 'Fixing decay β = 0.999 from step t = 1 traps the EMA teacher near random initialization during early epochs. Step-adaptive schedule β_t = min(0.99, 1 − 1/(t + 2)) starts agile (t = 1 ⇒ β_1 = 2/3; t = 8 ⇒ β_8 = 0.90) to track early learning, then saturates at 0.99 from step t ≥ 98 to smooth mini-batch noise before freezing weights for ONNX export.',
    exampleEn: 'At each epoch end, θ_EMA is evaluated on D_val (2,154 PDFs) under the composite selection criterion (PR-AUC + grafting robustness − 0.05 × BCE) before exporting the winning checkpoint to .onnx.',
  },
  {
    code: 'Found. (G)',
    name: 'Post-CDR Visual Fidelity (SSIM ≥ 0.95) & Locality-Sensitive Clustering (TLSH ≥ 31)',
    whereRef: 'Sec. 2.7 (p. 45), Sec. 3.1 (p. 47) & Algorithm B.4 (p. 85)',
    meaningEn: 'Two integrity guards at opposite ends of the research workflow: (1) SSIM compares luminance (μ), contrast variance (σ²), and structural covariance (σ_01) of 84-DPI rendered pages before vs. after pikepdf CDR—requiring SSIM ≥ 0.95 on non-overlay pages (achieving exact 1.0000 across 8/8 disarmed malware templates); (2) TLSH distance groups all near-duplicate PDF mutations (d_TLSH < 31) into the same cluster before splitting all 42,875 PDFs into train/val/cal/test.',
    exampleEn: 'Sanitizing 02_active_trigger_js_openaction.pdf strips 5 execution triggers in RAM while preserving 9,839/9,839 characters, 99.84% byte size, and pixel-identical page renders ⇒ μ_0 = μ_1, σ_0² = σ_1² = σ_01 ⇒ SSIM = 1.00.',
  },
  {
    code: 'Found. (H)',
    name: '8-Head MITRE ATT&CK Multi-Label Residual Query Network (640-D → 256-D)',
    whereRef: 'Sec. 2.4.3 (p. 42) & multilabel_threat_net_v4.onnx (3.84 MiB)',
    meaningEn: 'Second ONNX model running in parallel to explain behavioral threat mechanics without polluting the primary binary risk score: concatenates five 128-D embeddings (fused e_f, tabular e_t, masked graph m_g e_g, masked causal cone m_c e_c, and 16-D bounded telemetry e_aux) into 640-D, compresses through a 256-D Pre-LN GELU residual trunk, and scores 8 independent binary heads combining linear projection with 8 learned label-query vectors q_k (no competing softmax, since one weaponized PDF can combine auto-open, obfuscated JS, and phishing URIs simultaneously).',
    exampleEn: 'On 02_active_trigger_js_openaction.pdf, 4 of the 8 calibrated MITRE behavioral heads fire simultaneously (Auto-Open Trigger, JavaScript/XFA Execution, Obfuscation/Evasion, Active Form Interaction), matching the 5 disarmed keys.',
  },
  {
    code: 'Found. (I)',
    name: '36-D URI Lexical Residual MLP & Dual-Threshold Gate',
    whereRef: 'Sec. 2.3.4 (p. 36) & uri_lexical_head_v4.onnx (186.3 KiB)',
    meaningEn: 'Third ultra-compact ONNX model (46,977 parameters, < 0.2 ms CPU) scoring extracted URLs (/Annot/A/URI, Flate text streams, QR codes) purely from 36 signed-log Median/IQR lexical string features—with zero external DNS queries or outbound network calls. Its 128-D SiLU residual block + 64-D bottleneck outputs calibrated probability p_uri governed by dual thresholds: t_low = 0.50 feeds soft threat features into the 28-D cross-attention block, while t_high = 0.991 authorizes surgical link removal during pikepdf CDR while preserving academic DOI and university URLs.',
    exampleEn: 'An academic link https://doi.org/10.1145/... scores p_uri ≈ 0.002 < t_low (preserved 100%), whereas the credential-harvesting URL in 03_phishing_uri_lure scores p_uri = 0.996 > t_high = 0.991, driving Tier-1 unified probability to 99.95% with zero JavaScript.',
  },
];

export const THESIS_ALGORITHMS_EN = [
  { code: 'Alg. B.1', page: 82, name: '200-Node Priority Directed Heterogeneous Graph & Causal Cone Projection', desc: 'Bounded 3-parser differential scan, /Catalog-priority selection of N ≤ 200 vertices, bidirectional BFS SPD matrix, and 24-D ActionSubgraphIR.' },
  { code: 'Alg. B.2', page: 83, name: 'Single-Pass 4-View Fusion, Top-k Saliency Readout & Mondrian Conformal', desc: 'Executes one deterministic forward pass to emit temperature-calibrated probability, readout weights w_i, and Mondrian prediction set C_α(x).' },
  { code: 'Alg. B.3', page: 84, name: 'SSL Pretraining, Empirical Filespec Resampling & Monotonicity Regularization', desc: '6-epoch masked SSL + 24-epoch EMA supervised fine-tuning with 236 real benign filespec nodes (edge code 7) and L_mono.' },
  { code: 'Alg. B.4', page: 85, name: 'In-Place pikepdf Binary CDR Sanitization & Visual/Structural Audit', desc: 'Bounded lazy container traversal stripping active triggers while preserving /Pages and /Contents, followed by codec/QR/SSIM audit and stateless rescan.' },
  { code: 'Alg. D.1', page: 94, name: '16-Step Directed Random-Walk Structural Encoding (RWSE)', desc: 'Computes diagonal return probabilities of directed transition matrix powers k = 1..16 with absorbing sink self-loops.' },
  { code: 'Alg. D.2', page: 95, name: 'Branch-Free 28-D Semantic Cross-Attention & 0-ULP Zero-Activity Mask', desc: 'Gates bounded logit shift Δz by L1(sem[0..21]) > 10⁻⁶ for branch-free ONNX Opset 17 export (0 If operators) and exact 0.0 ULP structural parity.' },
  { code: 'Alg. D.3', page: 96, name: '14-Tensor ONNX Runtime CPU Inference & Mondrian Decision Certification', desc: 'Collates 14 static NumPy tensors for CPU ONNX Runtime (max logit drift 2.86 × 10⁻⁶ vs. PyTorch) and evaluates two-class Mondrian p-values.' },
  { code: 'Alg. D.4', page: 97, name: 'Fail-Closed Stateless Post-CDR Release Gate', desc: 'Releases sanitized PDF only when all 6 gates hold: 0 surviving triggers, > 80% byte retention, exact page match, 100% text match, SSIM ≥ 0.95, and singleton benign rescan.' },
];

export const ONNX_ARCHITECTURE_PILLARS_EN = [
  {
    badge: 'Core Concept',
    title: '1. What are ONNX and ONNX Runtime in this architecture?',
    body: 'ONNX (Open Neural Network Exchange) serializes neural network mathematical operators and float32 weights into a self-contained static Protobuf computational graph (.onnx), completely decoupled from PyTorch. ONNX Runtime (ORT) is a C++ execution engine that compiles and fuses that static graph directly into CPU SIMD vector instructions (AVX2 / AVX-512 / VNNI) without requiring a GPU or Python autograd.',
    highlight: 'Eliminates ~2.5–3 GB of PyTorch/CUDA runtime dependencies in production (and avoids pickle deserialization risks of .pt checkpoints); all 3 models total just 7.62 MiB on disk and add +22.33 MiB RSS RAM.',
  },
  {
    badge: 'Branch-Free Graph',
    title: '2. Why is branch-free ONNX Opset 17 (0 If / Loop / Scan operators) mandatory?',
    body: 'During torch.onnx.export tracing, Python conditionals inside forward() (such as if num_nodes == 0 or if has_semantic) either freeze a single execution path or emit dynamic If/Loop control-flow ops that block C++ Operator Fusion. We replace every conditional with continuous algebraic masks: branch availability flags m_k ∈ {0, 1}, zero-activity mask m_eff ∈ {0, 1}, and −10⁹ additive softmax padding masks.',
    highlight: 'Achieves 0 If/Loop/Scan operators across all 3 .onnx graphs, enabling ONNX Runtime to fuse MatMul + Add + LayerNorm + GELU kernels for a 3.31× core CPU speedup (from 5.502 ms on PyTorch CPU down to 1.662 ms on ONNX CPU).',
  },
  {
    badge: 'Dynamic Axes & Pruning',
    title: '3. Handling variable node counts N ≤ 200 & pruning SSL pretraining heads',
    body: 'Real PDFs contain varying retained vertex counts (0 ≤ N ≤ 200). Before calling ORT, pure NumPy/C preprocessing (v4_graph_numpy.py) computes bidirectional BFS shortest-path matrices (SPD) and 16-step RWSE, collating dynamic axes [batch_size, num_nodes] (and caching DAG encodings across 48 batched XAI occlusion masks). Meanwhile, Phase-1 SSL reconstruction heads are pruned at export time.',
    highlight: 'Prunes nearly one million training parameters (959,992 exact) down to 919,018 float32 weights in the exported primary graph (3.60 MiB), returning logits, branch weights, edge attention Φ, and node salience w_i in one single forward pass.',
  },
  {
    badge: 'Numerical Proof',
    title: '4. PyTorch ↔ ONNX IEEE-754 Parity Gate & Fail-Closed SHA-256 Lock',
    body: 'Because every operator in the exported ONNX graph is deterministic finite tensor algebra, CPU ORT outputs match PyTorch down to IEEE-754 float32 rounding. At service startup, the loader verifies SHA-256 digests of all 3 .onnx binaries, Median/IQR scaler parameters, feature contracts, and Mondrian Conformal calibration tables in onnx_manifest.json—refusing to boot (fail-closed) if even 1 byte drifts.',
    highlight: 'Max logit drift 2.86 × 10⁻⁶; max probability drift across 68 audited PDFs 1.826 × 10⁻⁹; 1,586/1,586 identical Mondrian Conformal sets on wild MalwareBazaar malware (max drift 5.81 × 10⁻⁸).',
  },
];

export const ONNX_MODELS_EN = [
  {
    name: 'PDF-TransGraph (Primary 4-View Unified Graph Classifier)',
    file: 'pdf_transgraph_v4.onnx · Opset 17 · 14 inputs → 4 outputs',
    size: '3.60 MiB',
    params: 'Nearly 1M params (959,992; 919,018 exported)',
    latency: '1.662 ms CPU',
    desc: 'Branch-free binary detector (0 If/Loop/Scan ops). Temperature T* = 1.12551, operating threshold τ = 0.14615, max logit difference vs. PyTorch 2.86 × 10⁻⁶.',
  },
  {
    name: '8-Head MITRE ATT&CK Behavioral Multi-Label Network',
    file: 'multilabel_threat_net_v4.onnx · Opset 17 · 13 inputs → 2 outputs',
    size: '3.84 MiB',
    params: 'Nearly 1M params (988,721)',
    latency: '~2.04 ms CPU',
    desc: 'Fuses 3 structural embeddings, fused vector, and 16 bounded parser telemetry signals (640-D → 256-D residual query trunk) to score 8 independent MITRE behavioral heads plus an auxiliary binary logit.',
  },
  {
    name: '36-D URI Lexical Neural Scorer',
    file: 'uri_lexical_head_v4.onnx · Opset 17 · 1 input → 1 output',
    size: '186.3 KiB',
    params: '~47k params (46,977)',
    latency: '< 0.2 ms CPU',
    desc: 'Ultra-fast SiLU residual MLP scoring 36 standardized pure-string URL lexical features (t_low = 0.50, t_high = 0.991) for 28-D semantic fusion and surgical CDR link stripping.',
  },
];

export const ONNX_TENSOR_CONTRACT_EN = [
  { idx: '01', dir: 'Input', name: 'tabular_features', shape: '[B, 29]', dtype: 'float32', role: '29 parser-error-free file-level descriptors transformed via signed log sign(x)·ln(1+|x|) and training Median/IQR scaling.' },
  { idx: '02', dir: 'Input', name: 'action_ir_features', shape: '[B, 24]', dtype: 'float32', role: '24-D ActionSubgraphIR vector summarizing vertex/edge densities and trigger flows strictly within the ≤ 8-hop causal cone.' },
  { idx: '03', dir: 'Input', name: 'action_ir_active', shape: '[B, 1]', dtype: 'float32', role: 'Causal-cone branch availability flag m_c ∈ {0, 1} (1 when the projected graph contains ≥ 1 valid vertex).' },
  { idx: '04', dir: 'Input', name: 'node_features', shape: '[B, N, 23]', dtype: 'float32', role: 'Vertex feature matrix X concatenating 7 physical/stream descriptors with 16-step directed RWSE return probabilities.' },
  { idx: '05', dir: 'Input', name: 'node_types', shape: '[B, N]', dtype: 'int64', role: 'Canonical PDF object type IDs τ_V ∈ {0..8}: Catalog (0), Pages (1), Page (2), Action (3), Annotation (4), Script (5), Stream (6), Filespec (7), Other (8).' },
  { idx: '06', dir: 'Input', name: 'deg_features', shape: '[B, N, 2]', dtype: 'float32', role: 'Log-compressed directed out-degree and in-degree pair [ln(1 + d_out), ln(1 + d_in)] for each vertex.' },
  { idx: '07', dir: 'Input', name: 'node_pad_mask', shape: '[B, N]', dtype: 'float32', role: 'Valid vertex mask (1.0 for real vertices, 0.0 for padded slots); derives m_g and applies −10⁹ pre-softmax masking.' },
  { idx: '08', dir: 'Input', name: 'spd', shape: '[B, N, N]', dtype: 'int64', role: 'Clamped forward shortest-path distance matrix d̄_ij ∈ {0..9} (transpose spdᵀ supplies reverse distance d̄_ji in Eq. 3).' },
  { idx: '09', dir: 'Input', name: 'direct_rel', shape: '[B, N, N]', dtype: 'int64', role: 'Direct edge relation matrix r_ij ∈ {0..8} (0 = not directly connected; 1..8 = base PDF reference relation types).' },
  { idx: '10', dir: 'Input', name: 'root_depth', shape: '[B, N]', dtype: 'int64', role: 'Shortest directed hop depth from /Catalog root to each vertex d_r(i) ∈ {0..9}.' },
  { idx: '11', dir: 'Input', name: 'sink_dist', shape: '[B, N]', dtype: 'int64', role: 'Clamped shortest directed distance from vertex i to active sink set S: d̄_S(i) = min(d_S(i), 9) (Equation 2).' },
  { idx: '12', dir: 'Input', name: 'summary_12', shape: '[B, 12]', dtype: 'float32', role: 'Global log-scale graph census s_12 = ln(1 + count) over 9 node types, total nodes, total edges, and isolated nodes (Eq. 5).' },
  { idx: '13', dir: 'Input', name: 'semantic_features', shape: '[B, 28]', dtype: 'float32', role: '28-D semantic vector x_sem (22 active AST/URI/QR/differential/codec threat channels + 6 publication context channels).' },
  { idx: '14', dir: 'Input', name: 'semantic_active', shape: '[B, 1]', dtype: 'float32', role: 'Semantic branch enable flag m_sem ∈ {0, 1}; combined with L1(sem[0..21]) > 10⁻⁶ to form the 0-ULP zero-activity mask.' },
  { idx: 'OUT 1', dir: 'Output', name: 'logits', shape: '[B]', dtype: 'float32', role: 'Unified raw logit z_uni; scaled via Eq. (7) σ(z_uni / T*) with T* = 1.12551 to obtain calibrated malicious probability.' },
  { idx: 'OUT 2', dir: 'Output', name: 'attn_weights', shape: '[B, 3]', dtype: 'float32', role: 'Masked gated fusion weights (g_t, g_g, g_c) from Eq. (6), quantifying branch reliance across Tabular, Graph, and Action-IR.' },
  { idx: 'OUT 3', dir: 'Output', name: 'pair_attn', shape: '[B, N, N]', dtype: 'float32', role: 'Aggregated Graphormer pair-attention matrix Φ used to extract directed edge salience weights α_{u→v}.' },
  { idx: 'OUT 4', dir: 'Output', name: 'node_attn', shape: '[B, N]', dtype: 'float32', role: 'Gated readout vertex salience w_i from Eq. (5) (∑ w_i = 1), ranking Top-k threat objects in 1 pass (+0 ms overhead).' },
];

export const AUX_ONNX_CONTRACTS_EN = [
  {
    model: 'multilabel_threat_net_v4.onnx (3.84 MiB · Opset 17)',
    inputs: '13 tensors: 12 shared structural tensors (tabular_features [B,29] … summary_12 [B,12]) + aux_telemetry_features [B,16] float32 (16 bounded parser/script/URI/codec telemetry measurements).',
    outputs: '2 tensors: label_logits [B,8] float32 (8 independent MITRE ATT&CK behavioral heads) and mal_logit [B] float32 (auxiliary binary check head).',
  },
  {
    model: 'uri_lexical_head_v4.onnx (186.3 KiB · Opset 17)',
    inputs: '1 tensor: uri_features [B,36] float32 (36 pure-string URL lexical descriptors scaled via signed-log Median/IQR: hostname entropy, subdomain depth, digit/symbol ratios, risky TLDs, brand spoofing cues).',
    outputs: '1 tensor: logits [B] float32 (per-URL lexical logit; calibrated sigmoid compared against dual thresholds t_low = 0.50 for 28-D semantic fusion and t_high = 0.991 for CDR link stripping).',
  },
];

export const SPEED_BREAKDOWN_EN = {
  envNote: 'Measured on Intel Core i5-14400F CPU, GPU disabled, batch = 1, 2 ONNX Runtime intra-op threads (zero PyTorch import).',
  stages: [
    {
      label: 'Primary PDF-TransGraph Neural Core (ONNX CPU)',
      value: '1.662 ms',
      detail: '3.31× faster than PyTorch CPU (5.502 ms) on identical hardware; max logit discrepancy 2.86 × 10⁻⁶.',
    },
    {
      label: 'All 3 ONNX Models + Mondrian Conformal',
      value: '3.87 ms (2.65%)',
      detail: 'Accounts for just 2.65% of end-to-end scan latency; all 7.62 MiB of weights consume only +22.33 MiB RSS RAM.',
    },
    {
      label: '3-Parser Ingestion + Graph + AST/QR',
      value: '133.6 ms (97.35%)',
      detail: 'Bounded PDF parsing and stream decompression dominate runtime; median end-to-end SDK scan is 134.4 ms (141.7 ms at B = 100 grafting).',
    },
    {
      label: '.eml Mail Gateway · CDR · 4-Core Batch',
      value: '144.6 ms · 418.5 ms · 5.03 PDF/s',
      detail: 'Clean .eml filter 144.6 ms (encrypted quarantine 41.8 ms); CDR + rescan 418.5 ms; 3,127-PDF corpus (2.05 GiB) reaches 5.03 PDFs/s.',
    },
  ],
  fairComparisons: [
    {
      peer: 'Vs. Keyword Counters (PDFiD ~5–20 ms) & Flat Trees (XGBoost < 1 ms post-parse)',
      text: 'Raw keyword counters run faster because they skip /ObjStm decompression and reference graph construction, but they miss packed streams and collapse under benign page grafting (MLP 26.15%, LightGBM 78.44%). Our neural graph stack adds only 3.87 ms on top of mandatory PDF parsing.',
    },
    {
      peer: 'Vs. Per-Node Language-Model Graphs (PDFObj2Vec-GIN, ACM CCS 2025)',
      text: 'Running BERT/RoBERTa embeddings over every passive font, coordinate, and color dictionary scales poorly on CPU. Prioritizing ≤ 200 /Catalog-anchored vertices keeps our neural core at 1.662 ms.',
    },
    {
      peer: 'Vs. Dynamic Viewer Sandboxes (5–30+ s/file, hundreds of MB–GB RAM)',
      text: 'Tens to hundreds of times faster—suitable for inline mail/web gateways. Even with Tier-2 OCR + LLM enabled, 92.20% of clean PDFs exit at Tier 1 (~134 ms, 0 LLM calls); only ~7.8% sparse-image/link candidates spend ~1.3–3.1 s on CPU.',
    },
  ],
  algorithmicReasons: [
    {
      title: '1. /Catalog-Prioritized Graph Cap (N ≤ 200) & ≤ 8-Hop Cone',
      detail: 'Transformer self-attention scales as O(N²). Capping N ≤ 200 with strict action-path priority bounds attention matrices to 200 × 200 even on multi-thousand-object books without losing trigger chains.',
    },
    {
      title: '2. Single-Pass Gated Readout Localization (+0 ms)',
      detail: 'Instead of running hundreds of SHAP/LIME perturbation passes, gated readout weights w_i from Eq. (5) localize the exact malicious object inside the single 1.662 ms forward pass (93.60%–100% Hit@1).',
    },
    {
      title: '3. Branch-Free Algebraic Masking for ONNX Opset 17 (3.31× Speedup)',
      detail: 'Replacing Python if/else branches with continuous masks (0-ULP zero-activity mask and m_k flags) eliminates If/Loop/Scan ops so ONNX Runtime fuses AVX2 vector kernels on CPU.',
    },
    {
      title: '4. Bounded Lazy Container Traversal in pikepdf CDR',
      detail: 'Traverses only dictionaries/arrays while skipping upward /Parent and /P back-pointers, sanitizing dense 122,400-element array PDFs in 0.42–0.60 s in RAM without re-rendering pages.',
    },
    {
      title: '5. Tier-1 Selective Gate & Zero-Spool Multipart Streaming',
      detail: 'Runs CPU OCR on ≤ 2 pages only for sparse-text image candidates (2.01% of clean files), while streaming web uploads directly in RAM across 2 upload + 4 scan lanes (1.70×–2.21× faster).',
    },
    {
      title: '6. Precompiled C-Regex Syntax Jumps & Per-Batch DAG Encoding Cache (3.24× Faster on Large PDFs)',
      detail: 'Replaces byte-by-byte Python syntax loops over thousands of objects and /ObjStm streams with precompiled C regex jumps, and caches BFS SPD/RWSE matrices across batched XAI occlusion masks—cutting 97-page thesis scans (8,846 objects) on Hugging Face Space CPU from 10,048 ms down to 3,099 ms at 0.0 ULP.',
    },
  ],
};

export const TRAINING_STAGES_EN = [
  {
    step: 'Phase 1 · Self-Supervised Pretraining (SSL)',
    meta: '6 epochs · 36,542 PDFs (including 21,345 unlabeled wild files)',
    detail: 'Randomly masks 25% of file tabular features and 20% of graph vertices for joint masked reconstruction and tabular–graph contrastive alignment, leveraging unlabeled PDF corpora.',
  },
  {
    step: 'Phase 2 · Supervised Fine-Tuning, Filespec Resampling & L_mono',
    meta: '24 epochs · 15,197 labeled PDFs · EMA teacher · 5 seeds (42–46)',
    detail: 'Optimizes BCE + asymmetric monotonicity loss L_mono (Eq. 8) while resampling with replacement from 236 real benign filespec nodes on reference edge code 7 (eliminating 10/10 arXiv false alarms).',
  },
  {
    step: 'Phase 3 · 28-D Cross-Attention Alignment & Post-Hoc Calibration',
    meta: '28 epochs (structural core frozen) · 2,152 disjoint calibration PDFs',
    detail: 'Trains the 28-D semantic cross-attention block under the 0-ULP zero-activity invariant, then fits temperature T* = 1.12551 (Eq. 7) and Mondrian Conformal tables α = 0.01 (Eqs. 9–10) on held-out calibration data.',
  },
];

export const CONFORMAL_STATES_EN = [
  { set: '{0}', name: 'Benign Singleton', tone: 'clean', desc: 'u₀(x) > 0.01 and u₁(x) ≤ 0.01. At α = 0.01, within each class the prediction set contains the true label with probability ≥ 99% under within-class exchangeability; across 3,558 external benign PDFs, the observed {benign} singleton rate reaches 99.63% (3,545 files, 0.20% = 7 false malicious singletons, 6 abstentions).' },
  { set: '{1}', name: 'Malicious Singleton', tone: 'threat', desc: 'u₁(x) > 0.01 and u₀(x) ≤ 0.01. Single-label threat prediction (100% accurate across all 1,980/1,980 internal test singletons)—triggers in-place pikepdf CDR or mail gateway quarantine.' },
  { set: '{0, 1}', name: 'Two-Label Ambiguity', tone: 'warn', desc: 'Both u₀ > 0.01 and u₁ > 0.01. Neither class rejected at α = 0.01; flags analyst review or selective Tier-2 semantic inspection.' },
  { set: '∅', name: 'Empty Set (Novelty / Shift)', tone: 'quarantine', desc: 'Both u₀ ≤ 0.01 and u₁ ≤ 0.01. Unfamiliar relative to both learned classes—abstains from hard guessing (isolating 47 borderline internal files and 29 shifted MalwareBazaar clusters).' },
];

export const XAI_VS_STATIC_EN = [
  {
    side: 'Neural Model Attribution (XAI)',
    tone: 'accent',
    items: [
      'Reflects the exact internal mathematical signals driving the neural network prediction.',
      'Single-pass gated readout w_i localizes the true malicious vertex at Hit@1 = 93.60% amidst 6–16 distractor links (12/12 real multi-target PDFs; 96.67% 5-seed mean).',
      'Supports live batched occlusion counterfactuals (/api/xai/ablate) backed by 4 proof metrics: Fidelity, Comprehensiveness, Sparsity, and Lipschitz stability.',
    ],
  },
  {
    side: 'Objective Static Parser Evidence',
    tone: 'teal',
    items: [
      'Reports deterministic facts extracted in Stages 1–2: /OpenAction, /AA, /JS, /XFA, URI targets, QR codes, parser differentials, and codec anomalies.',
      'Renders interactive vis-network DAG diagrams distinguishing active red execution chains (/Catalog → /OpenAction → /JS) from calm sky-blue passive /EmbeddedFiles.',
      'Kept strictly separated so static parser observations are never misrepresented as neural feature attributions.',
    ],
  },
];

export const TIER2_LAYERS_EN = [
  { step: '1. Frozen Tier-1 Selective Gate', detail: 'Frozen Tier 1 guards the entrance: caught malware, password-locked files, and 92.20% of clean PDFs exit immediately with zero OCR or LLM calls.' },
  { step: '2. In-Memory Static Rasterization', detail: 'Uses PyMuPDF to rasterize at most 2 candidate pages at 150 DPI strictly in RAM—never launching a PDF viewer or executing scripts.' },
  { step: '3. CPU ONNX RapidOCR', detail: 'Extracts visible text inside flattened fake invoices, banners, and callback phone numbers on CPU via rapidocr-onnxruntime.' },
  { step: '4. Nonce-Fenced Prompt-Injection Guard', detail: 'Strips control characters and wraps extracted text inside randomized nonce delimiters with strict system rules forbidding instruction execution from document content.' },
  { step: '5. Stateless 9Router Multi-Model Triage', detail: 'Calls the loopback 9Router combo (malpdf-default) statelessly at temperature = 0, enforcing a strict JSON response schema.' },
  { step: '6. Static Corroboration & Fail-Safe Fallback', detail: 'Elevates to MALICIOUS only when confidence ≥ 0.78 AND corroborated by objective static signals (callback phone number, full-page payment image, or untrusted URI/QR). Timeouts fall back cleanly to Tier 1.' },
];

export const CDR_GATES_EN = [
  '1. In-place binary mutation via pikepdf on the original byte stream—never re-printing or copying pages into a blank PDF, avoiding broken embedded fonts and layout shifts.',
  '2. Bounded lazy container stack: caps visits at 500,000 containers, 2,500,000 elements, and inline depth 128 while skipping /Parent and /P back-pointers to prevent hangs on huge /StructTreeRoot trees.',
  '3. Surgically strips active execution keys (/OpenAction, /AA, /Names/JavaScript, /JS, /AcroForm/XFA, /Launch, /GoToR, /3D, high-risk /URI) and polyglot wrappers while preserving 100% of /Pages, /Contents, fonts, and benign links.',
  '4. Post-CDR integrity verification: 0 surviving triggers, > 80% byte size retained (empirically ≥ 98.93%), 100% page count match, 100% extracted text match, and SSIM = 1.00 across 8/8 disarmed malware templates.',
  '5. Mandatory stateless rescan: releases sanitized bytes or delivers .eml attachments only after a fresh scan certifies BENIGN singleton {0}.',
];

export const LAB_PHASES_EN = [
  { phase: 'Phase 1 · Process Lock & SHA-256 Manifest', detail: 'Acquires cycle.lock on the Windows host and prepares a bounded job manifest pinned by SHA-256 checksums.' },
  { phase: 'Phase 2 · Pre-Run Safety Snapshot', detail: 'Powers down Lab.vmx cleanly (0 .lck files), verifies the immutable “Clean LAB” baseline, and takes a temporary rollback snapshot.' },
  { phase: 'Phase 3 · Full Air-Gap Cold Boot & Scan', detail: 'Disables all VMware NICs (NAT & Host-only), shared folders, and clipboard integration before cold-booting automated extraction inside REMnux.' },
  { phase: 'Phase 4 · Hypervisor Log Audit', detail: 'Verifies vmware.log contains 0 VNET connection events throughout execution before briefly enabling firewall-locked one-way Host-only collection.' },
  { phase: 'Phase 5 · UTF-8 JSON Export & VM Revert', detail: 'Pulls back strictly UTF-8 JSON metrics (0 raw malware PDFs ever touch Windows), locks SHA-256 manifests, reverts to Clean LAB, and deletes the temporary snapshot.' },
];

export const DATASET_ROWS_EN = [
  { cohort: 'Primary Graph Corpus (TLSH ≥ 31)', count: '42,875 PDFs', role: 'Train 36,542 (15,197 labeled + 21,345 SSL) · Val 2,154 · Cal 2,152 · Test 2,027', note: 'Single-linkage TLSH ≥ 31 cluster split prevents near-duplicate leakage; 1,452 label-conflict files moved to unlabeled SSL.' },
  { cohort: 'RIT-PDFMal-2026 (Tabular Control)', count: '24,337 samples', role: 'Demonstrates artificial optimism of random splitting vs. feature-group-disjoint Protocol G', note: 'Chapter 3 opening benchmark across Logistic Regression, Decision Tree, Random Forest, Naïve Bayes, and XGBoost.' },
  { cohort: 'External Benign Cohort (6 Sources)', count: '4,318 PDFs (2,396 TLSH clusters)', role: '192 publishers + 999 NapierOne + 3,127 large wild archive (2.05 GiB, incl. multi-attachment arXiv bundles)', note: 'Real-world false-positive audit; supplemented by 374 publisher PDFs and 100 veraPDF/PDF.js conformance files.' },
  { cohort: 'MalwareBazaar Wild Malware (2020–2026)', count: '1,600 PDFs (1,315 TLSH clusters)', role: '717.60 MiB spanning 609 collection days, incl. 662 post-training 2023–2026 clusters (air-gap REMnux)', note: '93 active-trigger clusters, 972 scriptless URI/QR lure clusters, and 238 empty/cover/encrypted lures.' },
];

export const BENCHMARK_BARS_EN = [
  {
    title: 'Malicious Recall Under B = 100 Benign Subtree Grafting (218 Malware Graphs — RQ1)',
    caption: 'Direct comparison against flat machine-learning baselines on identical TLSH ≥ 31 cluster-disjoint splits',
    items: [
      { label: 'Flat Tabular MLP (29 features)', valueText: '26.15% (57 / 218)' },
      { label: 'LightGBM', valueText: '78.44% (171 / 218)' },
      { label: 'XGBoost', valueText: '89.91% (196 / 218)' },
      { label: 'PDF-TransGraph (≤ 8-hop causal cone)', valueText: '99.08% (216 / 218 · 25/25 real PDFs)' },
    ],
  },
  {
    title: 'External Benign False-Positive Rate (3,127 PDFs) & Multi-Link Hit@1 Localization (RQ2 & RQ3)',
    caption: 'Comparison against static signature/rule scanners, d_S = 0 structural heuristic, and message-passing GIN',
    items: [
      { label: 'Hard Static Rule Scanner — External Benign FPR', valueText: '12.31% FPR (385 / 3,127)' },
      { label: 'PDF-TransGraph — External Benign FPR', valueText: '0.22% FPR (7 / 3,127 · 0/10 arXiv)' },
      { label: 'Hit@1 Localization (6–16 distractor links): d_S = 0 Rule', valueText: '36.20% Hit@1' },
      { label: 'Hit@1 Localization (6–16 distractor links): GIN Grad × h', valueText: '40.89% Hit@1' },
      { label: 'Hit@1 Localization (6–16 distractor links): PDF-TransGraph w_i', valueText: '93.60% Hit@1 (12/12 real PDFs)' },
    ],
  },
  {
    title: '2020–2026 Wild MalwareBazaar Recall (1,303 Deduplicated TLSH Clusters — RQ2)',
    caption: 'Comparison against 3 standalone structure-only baselines and optional Tier-2 OCR + LLM extension',
    items: [
      { label: '3 Structure-Only Models (GIN / XGBoost / Tabular MLP)', valueText: '4.34% – 7.50%' },
      { label: 'Frozen Tier-1 PDF-TransGraph (4-View Fusion)', valueText: '33.38% (435/1,303 · 100% active-trigger malware)' },
      { label: 'Tier 1 + Tier 2 OCR & LLM (URI/QR Lure Cohort)', valueText: '79.84% (776/972 URI/QR lures)' },
      { label: 'Tier 1 + Tier 2 Overall (0.26% External Benign FPR)', valueText: '68.38% (891/1,303 · 0.9126 ROC-AUC)' },
    ],
  },
  {
    title: 'Zero-Spool Concurrent Upload & Scan Throughput on Hugging Face Space (4 × 320 KB PDFs)',
    caption: 'Measured live on 2-vCPU ONNX deployment container (in-memory streaming, zero disk temp-file spooling)',
    items: [
      { label: 'Sequential /api/scan (1 file at a time)', valueText: '2.566 s (1.00×)' },
      { label: 'Concurrent /api/scan (2 upload lanes)', valueText: '1.510 s (1.70× faster)' },
      { label: 'Concurrent /api/scan (4 in-flight lanes)', valueText: '1.278 s (2.01× faster)' },
      { label: 'Streaming /api/scan/batch (zero-spool RAM)', valueText: '1.160 s (2.21× faster)' },
    ],
  },
];

export const MASTER_METRICS_ROWS_EN = [
  { group: 'RQ1 · Internal Held-Out Test (2,027 PDFs)', metric: 'Accuracy 99.95% (2,026/2,027) · 0/898 FP · ECE 0.00117', note: '5-seed Macro-F1: 99.93% ± 0.03% · B = 100 grafting retains 99.08% (216/218)' },
  { group: 'RQ2 · External Benign (4,318 PDFs)', metric: '0.17% pooled TLSH (4/2,396) · 0.22% 3,127-PDF archive (7/3,127)', note: '0/10 arXiv LaTeX · 0/372 publisher corpus · 99.71% singleton {0}' },
  { group: 'RQ2 · 2020–2026 Wild Malware (Tier 1)', metric: '100% active triggers (93/93 TLSH) · 33.38% overall (44.12% post-2022)', note: '4.45×–7.69× over structure-only models · 1,586/1,586 PyTorch–ONNX parity' },
  { group: 'RQ2 · Tier-2 Extension (4,727 PDFs)', metric: '68.38% overall (891/1,303) · 79.84% URI/QR · ROC-AUC 0.9126', note: '92.20% clean skip LLM · Raw FPR 8/3,127 (0.26%, +1 FP) · TLSH FPR 6/1,228 (0.49%, +0 added FP)' },
  { group: 'RQ3 · Conformal, XAI & CDR', metric: 'Conformal 99.63% clean · Hit@1 = 93.60% · CDR SSIM = 1.00', note: 'CDR + rescan 418.5 ms · Retains ≥ 98.93% byte size · 100% text preserved' },
  { group: 'RQ3 · CPU Latency & Streaming', metric: '3 ONNX 7.62 MiB · 1.662 ms core · 134.4 ms SDK · 5.03 PDF/s', note: '3.31× faster than PyTorch CPU · 97p thesis scan cut 3.24× (10.05s → 3.10s)' },
];

export const CODEBASE_MAP_EN = [
  { area: 'Core Ingestion & Static Scanner', path: 'src/malpdf/scanner/ · extraction/ · static/', keyFiles: 'ingestion.py, engine.py, static_evidence.py, conformal.py, visual_ocr.py, tier2_triage.py, qr_scan.py, js_intent.py', desc: 'Live pypdf–QPDF differential + C-regex ingestion (with MuPDF in the 3-parser research extractor & OCR path), 200-node priority projection, 28-D semantics, Mondrian Conformal, and Tier-2 triage.' },
  { area: 'Deep Neural Architectures & Training', path: 'src/malpdf/models/ · scripts/lab/', keyFiles: 'pdf_transgraph_v4.py, multilabel_threat_net_v4.py, uri_lexical_head_v4.py, v4_graph_numpy.py, baselines (GIN, XGBoost, LightGBM, MLP)', desc: 'PyTorch model definitions, pure-NumPy ONNX graph tensor collation, baseline comparators, and 5-seed CUDA training pipelines.' },
  { area: 'Pure-ONNX Production & HF Space', path: 'production/', keyFiles: 'onnx_engine.py, onnx_taxonomy.py, web_service.py, app.py, sidecar_9router.py, 9router_space/hf_supervisor.mjs', desc: 'Zero-PyTorch CPU ONNX Runtime service; runs loopback 9Router sidecar on 127.0.0.1:20128 with HKDF + AES-256-GCM encrypted state persistence.' },
  { area: 'In-Place CDR & RFC 5322 Mail Gateway', path: 'src/malpdf/cdr/ · src/malpdf/gateway/', keyFiles: 'cdr/engine.py, gateway/mail_filter.py', desc: 'In-place pikepdf binary trigger removal with per-page SSIM verification and RFC 5322 .eml inspection (RAM body-password unlock or fail-closed quarantine).' },
  { area: 'Bilingual Streaming Web Workbench', path: 'src/malpdf/web/', keyFiles: 'http.py, store.py, app.py, templates/index.html, static/dashboard-{core,app,graph,ai,i18n,integrations}.js', desc: 'Zero-spool RAM multipart streaming with incremental gzip/SHA-256, 2 upload + 4 scan concurrent frontend lanes, interactive DAG viewer, and cookie-isolated sessions.' },
  { area: '5 Enterprise Integration Channels', path: 'src/malpdf/api_v1/ · guard_cli/ · daemons/ · integrations/', keyFiles: 'api_v1/router.py, webhook.py, siem_formats.py, guard_cli/runner.py, daemons/smtp_relay.py, icap_server.py, chrome_extension/', desc: '100% pure ONNX (zero torch import): REST API v1 + SIEM/SDK, SARIF CLI & watch-dir, Postfix SMTP relay, Squid ICAP server, and Chrome MV3 extension.' },
  { area: 'Air-Gapped REMnux Lab & Provenance', path: 'scripts/lab/ · reports/experiments/', keyFiles: 'lab_auto_cycle.py, eval_external_malware_2020_2026.py, eval_tier2_9router_two_class.py, locked_methodology.json', desc: '5-phase automated VMware air-gap evaluation and immutable SHA-256 experiment ledgers.' },
  { area: 'Sealed Thesis, Slides & Live Demo Kit', path: 'docs/luan_van_ctu/ · artifacts/demo_kit/', keyFiles: 'Thesis (97p EN / 96p VI), Defense Slides (25p · v58), KICH_BAN_DEMO_CHI_TIET.md, DEMO_MANIFEST.json', desc: 'SHA-256 sealed submission editions (v27..v58) plus 13 hosted SHA-256 experiment JSONs and 10/10 verified live demo files.' },
];

export const STREAMING_CARDS_EN = [
  {
    title: '1. Zero-Spool Streaming Backend',
    meta: 'src/malpdf/web/http.py · store.py · production/web_service.py',
    body: 'Reads request.stream() directly in RAM via MultipartParser (zero SpooledTemporaryFile disk writes), computes incremental gzip decompression and SHA-256 digests, and scans file 1 on /api/scan/batch while file 2 is still uploading.',
  },
  {
    title: '2. 2-Upload / 4-Scan Concurrent Frontend',
    meta: 'src/malpdf/web/static/dashboard-app.js',
    body: 'Decouples upload slots (MAX_CONCURRENT_UPLOADS = 2) from server scan slots (MAX_IN_FLIGHT_SCANS = 4), releasing upload lanes right on xhr.upload.onload so first results render immediately with per-file cancel controls.',
  },
  {
    title: '3. AES-256-GCM Encrypted 9Router Sidecar',
    meta: 'production/sidecar_9router.py · 9router_space/hf_supervisor.mjs',
    body: 'Runs multi-LLM routing on loopback 127.0.0.1:20128 and encrypts SQLite credentials into state.enc (HKDF + AES-256-GCM) synced to a private HF Dataset so container restarts never lose authentication.',
  },
];

export const ENTERPRISE_CHANNELS_EN = [
  { num: '01', name: 'Stateless REST API v1, SIEM Exporters & SDKs', detail: 'Cookie-free CORS endpoints (/api/v1/scan, /disarm, /gateway/inspect-eml), 4 SIEM formats (CEF, Syslog, OCSF, STIX), SSRF-hardened HMAC-SHA256 webhooks (IP-pinned, 3xx redirects blocked), plus Python & JS SDKs.' },
  { num: '02', name: 'Guard CLI, SARIF 2.1.0 & Directory Watcher', detail: 'malpdf guard-scan emits SARIF 2.1.0 for GitHub Code Scanning / GitLab CI, malpdf disarm sanitizes files offline, and malpdf watch-dir monitors dropboxes in real time.' },
  { num: '03', name: 'Postfix SMTP Relay & Squid ICAP/1.0 Daemons', detail: 'Drops inline into Postfix mail queues (port 10025 → 10026) and Squid ICAP RFC 3507 web proxies (port 1344) in auto-CDR or fail-closed block mode.' },
  { num: '04', name: 'Chrome / Edge Manifest V3 Browser Extension', detail: 'Minimal permissions, session-only API key storage (chrome.storage.session, zero disk persistence), %PDF- magic-byte check and ≤ 25 MiB guard prior to /api/v1/scan.' },
  { num: '05', name: 'Web Integrations & Live API Hub', detail: 'Displays live subsystem health, exports session-isolated audit logs, runs dry-run HMAC signature checks, and generates ready-to-paste curl/SDK snippets.' },
];

export const FOUR_CONTRIBUTIONS_EN = [
  {
    num: 'Contribution 1 · Stages 1–2',
    title: 'Bounded Multi-Parser & Differential Static Extractor',
    body: 'Accounts for 97.35% of core scan work: runs live pypdf–pikepdf (QPDF) differential checks alongside C-regex raw token forensics (paired with PyMuPDF in the 3-parser research extractor and visual path), unpacks /ObjStm and #XX escapes under strict quotas, preserves /Catalog trigger chains within N ≤ 200 nodes, and labels complete / partial / failed states.',
  },
  {
    num: 'Contribution 2 · Stages 3–4',
    title: '4-View Unified PDF-TransGraph Neural Architecture',
    body: 'Unifies directional Graphormer, 0.0-ULP grafting-invariant causal-cone ActionSubgraphIR (99.08% at B = 100), 29 Fourier tabular descriptors, and 28-D cross-attention semantics with empirical resampling of 236 real benign filespec nodes (0/10 arXiv false alarms).',
  },
  {
    num: 'Contribution 3 · Stages 5–6',
    title: 'Mondrian Conformal, 1-Pass XAI & In-Place CDR on 7.62 MiB CPU ONNX',
    body: 'Delivers 4-state finite-sample prediction sets (α = 0.01), single-pass w_i threat localization (93.60% Hit@1, +0 ms), and in-place pikepdf CDR achieving SSIM = 1.00 with mandatory stateless rescan—running in 1.662 ms core / 134.4 ms SDK on commodity CPUs.',
  },
  {
    num: 'Contribution 4 · Evaluation & Tier 2',
    title: 'TLSH ≥ 31 Cluster Protocol, 2020–2026 Air-Gap Audit & Optional Tier-2 Triage',
    body: 'Evaluates 4,318 external clean PDFs and 1,600 wild MalwareBazaar PDFs (2020–2026) inside air-gapped REMnux (100% active-trigger recall), and demonstrates selective CPU ONNX RapidOCR + 9Router triage (68.38% overall recall, 0.9126 ROC-AUC; 8/3,127 = 0.26% raw FPR [+1 FP] and 6/1,228 = 0.49% TLSH FPR [+0 added FP]) without dynamic sandboxes.',
  },
];

export const LIMITATIONS_AND_FUTURE_EN = {
  limitations: [
    'On 2020–2026 MalwareBazaar wild malware, all 868 Tier-1 misses carry zero active exploit triggers (636 abused-domain/sub-threshold link lures and 232 empty/cover/encrypted files); after Tier-2 OCR + LLM, the remaining 412/1,303 clusters are predominantly benign-looking cover PDFs bundled alongside external .exe/.iso archives that Tier 2 intentionally abstains from flagging to protect enterprise FPR.',
    'The N ≤ 200 vertex cap and document-level semantic aggregation still contribute to 7/3,127 external benign false positives and seed-45 variance (20/2,396).',
    'Seed 43 remains sensitive under readout-weight sign-flipping stress at B = 100 grafting.',
  ],
  future: [
    'Distill Tier-2 OCR + LLM semantic triage into a compact local CPU classifier paired with offline URL threat feeds and periodic Mondrian Conformal recalibration for fully air-gapped networks.',
    'Distill 16–32D AST token embeddings directly onto individual script sink vertices within a ≤ 5 ms CPU budget.',
    'Enforce hard causal-cone readout masking, signed node-salience supervision, and non-negative monotonic fusion weights across all random seeds.',
    'Couple Mondrian empty-set ∅ anomaly detection with multi-parser CDR reconstruction for ambiguous container structures.',
  ],
};

export const QUICK_FLASHCARDS_EN = [
  {
    q: '1. Why deploy on ONNX Runtime instead of running PyTorch directly on the server?',
    a: 'All three branch-free ONNX Opset 17 models total just 7.62 MiB (+22.33 MiB RSS RAM), run 3.31× faster on CPU (1.662 ms vs. 5.502 ms in PyTorch), eliminate ~3 GB of PyTorch/CUDA dependencies and pickle risks, and match PyTorch across 1,586/1,586 wild malware files (max drift 5.81 × 10⁻⁸).',
  },
  {
    q: '2. Is 134.4 ms/file fast or slow compared with prior tools, and where does the speed come from?',
    a: 'It is 30×–200× faster than dynamic viewer sandboxes (5–30+ s) and far lighter than running BERT on every PDF object (PDFObj2Vec-GIN). Compared with raw keyword counters like PDFiD (~10 ms), stages 1–2 spend 133.6 ms unpacking /ObjStm streams and building ASTs/graphs, while all 3 neural ONNX models + Conformal take only 3.87 ms thanks to the N ≤ 200 priority cap, 1-pass w_i readout, and branch-free Opset 17 fusion.',
  },
  {
    q: '3. Does capping the graph at N ≤ 200 vertices risk losing malware hidden inside multi-thousand-object PDFs?',
    a: 'No. Self-attention scales as N × N, so N ≤ 200 keeps neural inference under 2 ms on CPU. To prevent eviction, 3-tier priority projection reserves vertex slots first for directed paths from /Catalog to Actions, Scripts, AcroForm/XFA, and Filespecs before sampling ordinary text pages.',
  },
  {
    q: '4. What is the exact difference between complete, partial, and failed ingestion states?',
    a: 'complete means full parsing within resource quotas; partial means truncated or partially malformed structure where surviving graph/tabular evidence is still scored alongside explicit incompleteness flags; failed means unreadable structure or AES password lock where guessing is refused.',
  },
  {
    q: '5. Why fuse 28 semantic indicators inside PDF-TransGraph instead of using standalone static rules?',
    a: 'Standalone static rules fire immediately on keywords like /JS, /EmbeddedFile, or documentation example IPs, causing 385/3,127 false positives (12.31%) on RFC/arXiv/NIST PDFs. Cross-attending 28 AST/URI/QR signals inside PDF-TransGraph weighs them against structural context in one calibrated score, cutting false positives by 98.18% down to 7/3,127 (0.22%).',
  },
  {
    q: '6. How does empirical resampling of 236 real benign filespec nodes eliminate arXiv false alarms?',
    a: 'LaTeX/arXiv bundles attach source files via /Filespec vertices (type 7) wired through passive reference edges (code 7). Synthetic zero-vector padding on active edge code 5 taught earlier models that every type-7 vertex was malicious (10/10 arXiv false alarms). Resampling real benign filespec vectors on edge code 7 reduces arXiv false positives to 0/10.',
  },
  {
    q: '7. Does Tier-2 ONNX RapidOCR + 9Router slow down normal scanning or create hard cloud LLM dependency?',
    a: 'Neither. Frozen Tier 1 gates the pipeline so 92.20% of clean PDFs, 100% of active-trigger malware, and encrypted files never invoke OCR or LLM. Only ~7.8% sparse-image/link candidates enter Tier 2 (~1.3–3.1 s on CPU), and any network/API timeout falls back fail-safe to Tier 1.',
  },
  {
    q: '8. How does the 9Router sidecar on Hugging Face Space survive container restarts without losing auth?',
    a: 'Supervisor hf_supervisor.mjs compresses and encrypts 9Router SQLite state with AES-256-GCM (HKDF-derived key) into state.enc synced to a private HF Dataset, automatically decrypting and restoring loopback 127.0.0.1:20128 on boot.',
  },
  {
    q: '9. How does zero-spool multipart streaming in http.py accelerate batch scanning?',
    a: 'Instead of writing SpooledTemporaryFile buffers to disk and waiting for all uploads to finish, MultipartParser consumes request.stream() in RAM with incremental gzip/SHA-256 and scans file 1 concurrently while file 2 uploads—achieving 1.70×–2.21× higher throughput.',
  },
  {
    q: '10. Why perform in-place binary CDR with pikepdf rather than re-rendering pages to images?',
    a: 'Rasterizing or re-creating PDFs breaks embedded fonts, destroys searchable/selectable text, and bloats file size. Mutating the original object tree in place strips only active trigger keys—preserving 100% of pages, 100% of text, ≥ 98.93% of byte size, and 1.00 SSIM.',
  },
  {
    q: '11. Can an attacker defeat Tier 2 by embedding Prompt Injection text inside the PDF?',
    a: 'No. OCR text is stripped of control characters and isolated inside randomized nonce-delimited data tags forbidding instruction execution, and elevation to MALICIOUS requires independent static corroboration. Demo file 01_prompt_injection_resilient_toad_lure.pdf is still caught at 94.55%.',
  },
  {
    q: '12. What is the backup plan if conference-room Wi-Fi drops during the live defense demo?',
    a: 'Two instant fallbacks: (1) phone 4G/5G hotspot for the hosted Hugging Face Space; (2) pre-warmed local server 127.0.0.1:8785 via start_local_fallback_server.ps1 running the exact same offline ONNX + RapidOCR engine.',
  },
];


export const AI_ARCH_DELTAS_EN = [
  {
    axis: '1. Vertex Representation & CPU Complexity',
    prior: 'PDFObj2Vec-GIN [24] (CCS\'25) runs a heavy Transformer LM on every PDF object (>90% passive fonts); MLP / GBDTs [27, 28] discard directed edges.',
    ours: '23 O(1) structural vertex descriptors + 16-step directed random-walk structural encodings (RWSE [39]) inside an N ≤ 200 priority cap from /Catalog (Eq. 1 & Found. B).',
    proof: '1.662 ms CPU ONNX backbone forward (3.31× faster than PyTorch), 3.60 MiB weights (nearly 1M parameters — 959,992 exact), zero GPU required.',
  },
  {
    axis: '2. Directed Graph Attention & Grafting Resilience (RQ1)',
    prior: 'Standard Graphormer [38] (NeurIPS\'21) uses symmetric undirected SPD; 1-hop GIN [31] (ICLR\'19) mixes neighbors; flat ML dilutes under page padding.',
    ours: 'Asymmetric 3-term bias b_fwd(d_ij) + b_rev(d_ji) + b_edge(r_ij) (Eqs. 3–4) + ≤ 8-hop 24-D Action-IR causal cone (Eq. 2) + asymmetric monotonicity penalty L_mono (Eq. 8).',
    proof: 'Retains 99.08% at B = 100 (216/218; 99.63% 5-seed at 0.5% FPR; 25/25 live byte-grafted PDFs) vs. 26.15% MLP, 78.44% LGBM, 89.91% XGB. Removing Action-IR drops F1 to 0.99800.',
  },
  {
    axis: '3. Legitimate Multi-Attachment Handling (RQ2 Benign FPR)',
    prior: 'VAPD [23] (USENIX\'25) models one-class benign graphs and flags rare multi-file arXiv papers; unbootstrapped dummy attachments skew edges (10/10 arXiv FPs).',
    ours: 'Conditional sink rule S (admitting filespec only alongside action/script) + empirical resampling of 236 genuine benign training filespec vectors on code-7 reference edges.',
    proof: 'Eliminates 10/10 arXiv LaTeX false alarms; cuts pooled external TLSH FPR to 0.17% (4/2,396) vs. 1.17% (28/2,396) for GIN [31].',
  },
  {
    axis: '4. Branchless 28-D AST / URI / QR Cross-Attention',
    prior: 'Structure-only graphs miss scriptless URI/QR lures (<8% on MalwareBazaar); standalone Static Rules [8] suffer 12.31% false alarms (385/3,127).',
    ours: '28-D semantic cross-attention (JS/XFA AST + 36-D URI lexical MLP + QR + parser differential) with a branchless 0-ULP silence mask (Found. D & I).',
    proof: 'Cuts 3,127-PDF archive FPs by 98.18% (385 → 7 = 0.22%) while lifting wild Tier-1 recall 4.45×–7.69× (33.38%; 68.38% with optional Tier-2 at 0.913 ROC-AUC).',
  },
  {
    axis: '5. One-Pass w_i Localization & Mondrian Conformal (RQ3)',
    prior: 'Single probability cutoffs cannot abstain on drift; heuristic d_S = 0 (36.2%) and post-hoc GIN Grad×h [31] (40.9%) collapse beside 6–16 benign link distractors.',
    ours: 'Dual gate+max readout exposing 1-pass salience w_i (Eq. 5) + temperature T* + class-conditional Mondrian Conformal sets at α = 0.01 (Eqs. 9–10).',
    proof: '93.60% mixed-distractor Hit@1 (+52.7 pp over GIN, 12/12 live multi-sink PDFs, 0 ms backward pass); 100% singleton accuracy (1,980/1,980) and 99.63% external clean certification.',
  },
];

export const PROVENANCE_LEDGER_EN = [
  {
    slides: 'Slides 4–5 · 5 Representative Studies (2016–2025)',
    origin: 'Qualitative architectural traits cited directly from 5 peer-reviewed papers: Carmony [16] (NDSS\'16), Chen [20] (USENIX\'20), TRANSCENDENT [21] (IEEE S&P\'22), VAPD [23] (USENIX\'25), PDFObj2Vec [24] (ACM CCS\'25).',
    protocol: 'Primary literature comparison only — zero cross-dataset accuracy numbers mixed across incompatible corpora (Table 3, p. 26 EN PDF / p. 25 VI PDF).',
  },
  {
    slides: 'Slide 13 · 24,337-Record Split-Leakage Control',
    origin: 'Public RIT-PDFMal-2026 benchmark by Alani & Damiani (IEEE Access 2026 [13]).',
    protocol: 'Re-evaluated by the author across 5 flat classifiers comparing random splits vs. group-disjoint splits (Table 8, p. 47).',
  },
  {
    slides: 'Slides 13–15, 17–18 · 42,875 Internal PDFs (2,027 Test, 912 Malformed)',
    origin: 'Contagio [45], Zenodo [29], DARPA SafeDocs [32] + 1,256 clean supplements; clustered at TLSH distance ≥ 31 [46].',
    protocol: '100% of peer baselines (MLP, XGBoost [27], LightGBM [28], GIN + static [31]) trained and scored by the author on identical splits (5 seeds 42–46, SHA-256 locked in Table C.5).',
  },
  {
    slides: 'Slides 13, 16, 17, 19 · 4,318 External Benign PDFs (2.05 GiB)',
    origin: 'veraPDF, Mozilla PDF.js, NapierOne (999) + 3,127 raw archive PDFs from RFC Editor (997), arXiv (868), Federal Register (990), NIST (193), NASA (55), US Copyright (24).',
    protocol: 'Scanned raw inside air-gapped REMnux (0 VNET events in vmware.log); benchmarked head-to-head against Static Rules [8] and GIN [31].',
  },
  {
    slides: 'Slides 13, 16, 17 · 1,600 Wild Malicious PDFs (2020–2026)',
    origin: 'abuse.ch MalwareBazaar 2020–2026 wild corpus (717.60 MiB, 1,303 scored TLSH clusters including 662 post-training 2023–2026 clusters).',
    protocol: 'Air-gapped REMnux evaluation on identical files across MLP (4.34%), GIN [31] (6.95%), XGBoost [27] (7.50%), Tier-1 (33.38% · 93/93 active triggers), and Tier-1+2 (68.38% · 1,586/1,586 ONNX parity).',
  },
  {
    slides: 'Slides 13, 14, 18, 19 · 80 Live Byte Suites & CPU Timing',
    origin: '68 cross-OS real PDFs (already incl. 25 byte-grafted carriers at B = 1..100 and 8 CDR threats) plus 12 independent multi-sink PDFs with 6–16 clean distractors; timed on Intel Core i5-14400F (CPU-only).',
    protocol: 'Executed head-to-head in PyTorch FP32 and ONNX Runtime 1.31.1 (68/68 exact parity; full SHA-256 ledger in Appendix C, Table C.5).',
  },
];
