// Structured interactive Project Atlas data for MalPDFDeepDetection (v39 EN + Live HF Space)
// 100% factually aligned with BaoCao_LuanVan_B2205987_TheoHuongDanThay_v39_EN.pdf (96p),
// Slide_BaoVe_LuanVan_B2205987_ThachNguyenKhang_v39_EN.pdf (19p), and DEMO_MANIFEST.json.

export const GUIDE_TABS = [
  { id: 'overview', slug: 'tong-quan', label: '1. Tổng quan & Mô phỏng' },
  { id: 'extractor', slug: 'trich-xuat', label: '2. Trích xuất & 4 Kênh' },
  { id: 'ml-math', slug: 'may-hoc-11-cong-thuc', label: '3. Máy học & 11 Công thức' },
  { id: 'post-cdr', slug: 'conformal-tier2-cdr', label: '4. Conformal, Tầng 2 & CDR' },
  { id: 'lab-exp', slug: 'du-lieu-thuc-nghiem', label: '5. Lab REMnux & Số liệu' },
  { id: 'code-deploy', slug: 'ma-nguon-trien-khai', label: '6. Mã nguồn & Triển khai' },
  { id: 'mastery', slug: 'nho-nhanh', label: '7. Đóng góp & Flashcards' },
];

export const HERO_KPIS = [
  { value: '42.875', label: 'Tập PDF TLSH ≥ 31', sub: 'Khử rò rỉ mẫu gần trùng' },
  { value: '99,95%', label: 'Nội bộ (0 FP)', sub: '2.026/2.027 · B=100 giữ 98,62%' },
  { value: '100% · 68,4%', label: 'Mã độc 2020–2026', sub: '93/93 trigger · Tầng 2: 0,913 AUC' },
  { value: '7,62 MiB', label: '3 mô hình ONNX', sub: '1,66 ms CPU · SSIM CDR 1,00' },
];

export const PROBLEM_PILLARS = [
  {
    tag: 'Hạn chế 1 · Quét tĩnh phẳng',
    title: 'Đếm từ khóa & đặc trưng bảng dễ bị làm loãng',
    pain: 'Kẻ tấn công mã hóa tên khóa bằng hex (#XX), nhét đối tượng vào luồng nén /ObjStm hoặc ghép thêm 50–100 trang sạch (subtree grafting B = 100) khiến tỷ lệ đặc trưng độc hại tụt xuống dưới ngưỡng.',
    solution: 'Extractor 3 parser giải nén /ObjStm có biên + khôi phục #XX, kết hợp kênh 24-D ActionSubgraphIR chuẩn hóa theo nón nhân quả 8 bước nên nhồi thêm B = 100 trang sạch không làm đổi vector (sai lệch 0,0 ULP).',
    slideId: 3,
    thesisPage: 16,
  },
  {
    tag: 'Hạn chế 2 · Đồ thị thuần cấu trúc',
    title: 'Chỉ nhìn hình dáng cây thì “mù” nội dung bên trong',
    pain: 'Các mô hình GNN cũ không đọc được ngữ nghĩa của script, đường link hay tệp đính kèm: báo nhầm 10/10 bài báo arXiv LaTeX có /EmbeddedFile hợp lệ và chỉ bắt được 4,34%–8,60% mồi URI/QR không script.',
    solution: 'Ghép 236-node empirical filespec bootstrap (cạnh tham chiếu mã 7 thay vì giả mã 5) giúp bài báo arXiv giảm báo nhầm từ 10 về 0, đồng thời thêm kênh 28-D chú ý chéo ngữ nghĩa nâng bắt mã độc ngoài nguồn lên gấp 3,88×–7,69×.',
    slideId: 4,
    thesisPage: 18,
  },
  {
    tag: 'Hạn chế 3 · Sandbox động nặng nề',
    title: 'Mở PDF thật trong máy ảo chậm, tốn tài nguyên và khó ghép cổng thư',
    pain: 'Sandbox cần hàng chục giây mỗi tệp, ngốn nhiều RAM/CPU và vẫn bỏ lọt nếu mã độc chờ người dùng bấm chuột hoặc chỉ là ảnh hóa đơn lừa gọi điện thoại (TOAD).',
    solution: 'Chạy 100% tĩnh bằng 3 file ONNX nhẹ 7,62 MiB trên CPU (134,4 ms/tệp), tách tập dự đoán có bảo chứng Mondrian Conformal, phẫu thuật làm sạch trực tiếp tại chỗ bằng pikepdf, và mở rộng chọn lọc Tầng 2 ONNX OCR + 9Router LLM mà không cần dựng sandbox.',
    slideId: 6,
    thesisPage: 31,
  },
];

export const PIPELINE_STAGES_META = [
  { key: 'stage12', code: 'Bước 1–2', name: 'Extractor 3 Parser', file: 'src/malpdf/scanner/ingestion.py' },
  { key: 'stage34', code: 'Bước 3–4', name: 'PDF-TransGraph 4 Kênh', file: 'production/onnx_engine.py' },
  { key: 'stage5', code: 'Bước 5', name: 'Conformal & XAI', file: 'src/malpdf/scanner/conformal.py' },
  { key: 'tier2', code: 'Tầng 2 (Tùy chọn)', name: 'ONNX OCR + 9Router', file: 'src/malpdf/scanner/tier2_triage.py' },
  { key: 'stage6', code: 'Bước 6', name: 'CDR pikepdf & Quét lại', file: 'src/malpdf/cdr/engine.py' },
  { key: 'result', code: 'Đầu ra', name: 'Phán quyết & Giao tệp', file: 'production/web_service.py' },
];

export const PIPELINE_SCENARIOS = [
  {
    id: 'clean_arxiv',
    label: '1. PDF sạch / arXiv có đính kèm',
    fileHint: '01_clean_academic_paper.pdf (316,8 KB · 2 trang · 9.839 ký tự)',
    summaryVi: 'Tài liệu sạch và bài báo khoa học arXiv đi thẳng qua lõi tĩnh Tầng 1 trong chưa đầy 200 ms, không kích hoạt OCR hay gọi LLM.',
    slideId: 14,
    thesisPage: 54,
    ttsVi: 'Với tài liệu khoa học sạch hoặc bài báo arXiv có tệp đính kèm hợp lệ, bộ trích xuất hoàn tất trong khoảng 180 mili-giây. Mạng PDF-TransGraph chấm 0,14 phần trăm lành tính nhờ bootstrap nút filespec thực nghiệm, tầng Mondrian Conformal chứng nhận tập đơn lành tính, tầng 2 OCR và LLM bỏ qua hoàn toàn nên không tốn chi phí gọi mô hình ngôn ngữ.',
    stages: {
      stage12: { state: 'clean', badge: 'Complete · ~180 ms', detail: 'Phân tích đủ 2 trang, 0 trigger thực thi, 0 lệch parser. Nếu là bài báo arXiv có /EmbeddedFile, cạnh tham chiếu được gán đúng mã 7.' },
      stage34: { state: 'clean', badge: '0,14% BENIGN · 1,66 ms', detail: '4 kênh hội tụ đồng thuận lành tính; 0 quy tắc ghi đè cứng (policy_override = False). Đọc thẳng từ ONNX Opset 17.' },
      stage5: { state: 'clean', badge: 'Conformal {0}', detail: 'u₀(x) > 0,01 và u₁(x) ≤ 0,01 -> chứng nhận tập đơn CERTIFIED_BENIGN. Không có nút độc hại nào nổi bật.' },
      tier2: { state: 'skipped', badge: 'BỎ QUA (0 OCR · 0 LLM)', detail: '92,20% tệp sạch thoát ngay tại đây, giúp giữ độ trễ cực thấp và không tăng ca báo nhầm ngoài nguồn.' },
      stage6: { state: 'skipped', badge: 'Không cần phẫu thuật', detail: 'Tài liệu sạch được giữ nguyên vẹn từng byte.' },
      result: { state: 'clean', badge: 'AN TOÀN · GIAO NGAY', detail: 'Trả kết quả ngay lập tức trên Web (cả trong luồng quét song song 4 tệp) hoặc cho đi thẳng qua cổng thư PASSED.' },
    },
  },
  {
    id: 'active_graft',
    label: '2. Mã độc JS + Nhồi 100 trang rác',
    fileHint: '02_active_trigger_js_openaction.pdf (317,3 KB · 5 khóa kích hoạt)',
    summaryVi: 'Dù kẻ tấn công nhồi thêm B = 100 nhánh trang sạch để pha loãng, nón nhân quả 24-D vẫn giữ bất biến 0 ULP, định vị đúng nút /OpenAction & /JS và phẫu thuật làm sạch đạt SSIM 1,00.',
    slideId: 13,
    thesisPage: 51,
    ttsVi: 'Với tệp mang khóa kích hoạt OpenAction và JavaScript kể cả khi bị nhồi thêm 100 trang sạch, bộ trích xuất ưu tiên giữ đường đi hành động từ Catalog. Kênh ActionSubgraphIR chỉ nhìn trong nón nhân quả 8 bước nên không bị pha loãng. Tầng 1 bắt độc hại 100 phần trăm, trọng số w i chỉ đích danh nút gây hại, sau đó bộ CDR dùng pikepdf cắt sạch 5 khóa tại chỗ giữ nguyên 9.839 ký tự cùng SSIM 100 phần trăm và quét lại xác nhận về lành tính 0,14 phần trăm.',
    stages: {
      stage12: { state: 'active', badge: '5 Active Triggers', detail: 'Tách ra /OpenAction, /AA, /Names/JavaScript và mã JS thực thi. Ngân sách 200 đỉnh luôn ưu tiên giữ trọn nhánh hành động từ /Catalog.' },
      stage34: { state: 'threat', badge: '100,00% MALICIOUS', detail: 'ActionSubgraphIR chuẩn hóa theo nón nhân quả giữ sai lệch 0,0 ULP khi ghép nhánh thụ động. Bật sáng 4 đầu hành vi MITRE ATT&CK.' },
      stage5: { state: 'threat', badge: 'Conformal {1} · Hit@1', detail: 'Chứng nhận CERTIFIED_MALICIOUS. Tách bạch rõ XAI (w_i readout định vị đúng nút kích hoạt) và Bằng chứng tĩnh / Đồ thị đối tượng.' },
      tier2: { state: 'skipped', badge: 'BỎ QUA (Tầng 1 đã bắt)', detail: 'Tầng 1 đã bắt chắc chắn 100% nên không cần gọi OCR hay LLM.' },
      stage6: { state: 'clean', badge: 'CDR gỡ 5 khóa · SSIM 1,00', detail: 'pikepdf sửa trực tiếp trên byte gốc: giữ 2/2 trang, 9.839 ký tự, 99,84% dung lượng. Quét lại nơ-ron độc lập xác nhận 0,14% BENIGN.' },
      result: { state: 'clean', badge: 'ĐÃ LÀM SẠCH · MỞ TẢI', detail: 'Mở nút tải bản PDF sạch trên Web hoặc thay đính kèm sạch trong thư .eml (DISARMED_AND_QUARANTINED), cách ly bản gốc vào SIEM Vault.' },
    },
  },
  {
    id: 'uri_lure',
    label: '3. Mồi lừa đảo URI không Script',
    fileHint: '03_phishing_uri_lure_tier1_28d.pdf (317,0 KB · 0 JavaScript)',
    summaryVi: 'Không có bất kỳ đoạn JavaScript hay lỗ hổng thực thi nào, nhưng kênh 28-D chú ý chéo + đầu từ vựng PDFURILexicalHead v4 bắt gọn ngay ở Tầng 1 đạt 99,95%.',
    slideId: 14,
    thesisPage: 53,
    ttsVi: 'Với mồi lừa đảo chỉ gắn đường link URI mà không chứa JavaScript, các mô hình thuần cấu trúc cũ thường bỏ lọt. Trong hệ thống của chúng ta, đầu từ vựng URI nhẹ 186 kilobyte chấm điểm đường dẫn rồi đưa vào vector ngữ nghĩa 28 chiều qua cơ chế chú ý chéo, giúp ngay Tầng 1 bắt chính xác 99,95 phần trăm mà chưa cần gọi tới Tầng 2.',
    stages: {
      stage12: { state: 'active', badge: 'URI Lure Extracted', detail: 'Trích xuất liên kết /Annot/A/URI, kiểm tra tên miền giả mạo thương hiệu, rút gọn link và tỷ lệ vùng phủ lớp phủ bấm được (≥ 35%).' },
      stage34: { state: 'threat', badge: '99,95% MALICIOUS', detail: 'PDFURILexicalHead v4 (36 đặc trưng từ vựng) nạp tín hiệu vào vector 28-D -> Cross-Attention kích hoạt logit vượt ngưỡng 14,61%.' },
      stage5: { state: 'threat', badge: 'Conformal {1}', detail: 'Chứng nhận tập đơn CERTIFIED_MALICIOUS; gắn nhãn T1566.002 Spearphishing Link.' },
      tier2: { state: 'skipped', badge: 'BỎ QUA (Tầng 1 đã bắt)', detail: 'Đã bị Tầng 1 chặn ngay tại biên với độ trễ < 250 ms, không tốn lượt LLM.' },
      stage6: { state: 'clean', badge: 'CDR tước link lừa đảo', detail: 'Loại bỏ các action /URI nguy hiểm nhưng giữ nguyên các liên kết học thuật và điều hướng trang hợp lệ.' },
      result: { state: 'threat', badge: 'CẢNH BÁO PHISHING', detail: 'Gắn cờ Phishing.PDF.SuspiciousURI và đề xuất làm sạch CDR trước khi đọc.' },
    },
  },
  {
    id: 'toad_image',
    label: '4. Hóa đơn ảnh TOAD (0 JS, 0 URI)',
    fileHint: '04_toad_invoice_ocr_llm_tier2.pdf (385,1 KB · 1 trang ảnh Norton 499 USD)',
    summaryVi: 'Ca khó nhất cho phân tích tĩnh: tệp chỉ chứa 1 bức ảnh hóa đơn giả không script, không đường link. Tầng 2 ONNX RapidOCR + 9Router bắt gọn 94,55% trên CPU không cần sandbox.',
    slideId: 14,
    thesisPage: 45,
    ttsVi: 'Đây là tình huống khó nhất khi kẻ tấn công chụp phẳng hóa đơn giả Norton 499 đô la thành ảnh bitmap, không chứa JavaScript và không có đường link nào. Tầng 1 chấm 0,14 phần trăm vì đồ thị không có trigger, nhưng bộ lọc cổng nhận ra trang ảnh thưa chữ nên đẩy chọn lọc lên Tầng 2. RapidOCR trên CPU đọc ra 265 ký tự kèm số tổng đài lừa gọi lại, bọc trong hàng rào nonce chống tiêm lệnh rồi gửi qua 9Router để nâng phán quyết lên độc hại 94,55 phần trăm mà hoàn toàn không cần dựng sandbox.',
    stages: {
      stage12: { state: 'clean', badge: '0 JS · 0 URI · 1 Ảnh phủ trang', detail: 'Không có khóa thực thi hay đường link nào trong cây đối tượng; ghi nhận chữ gốc = 0 và ảnh phủ > 85% diện tích trang.' },
      stage34: { state: 'clean', badge: 'Tầng 1: 0,14% (Giữ nguyên)', detail: 'Lõi PDF-TransGraph đóng băng trả 0,14% trung thực theo cấu trúc tĩnh, không bị bẻ cong bằng luật cứng.' },
      stage5: { state: 'active', badge: 'Đẩy chọn lọc sang Tầng 2', detail: 'should_escalate_tier2() nhận diện ứng viên mồi ảnh thưa chữ (sparse image-only candidate) nên mở nhánh Tầng 2.' },
      tier2: { state: 'threat', badge: 'OCR 265 ký tự -> 94,55%', detail: 'PyMuPDF 150 DPI + ONNX RapidOCR đọc 265 ký tự & số gọi lại 1-888-555-0199 -> bọc nonce chống Prompt Injection -> 9Router (conf 0,99, callback_invoice_toad) + bằng chứng tĩnh đối chứng -> MALICIOUS.' },
      stage6: { state: 'skipped', badge: 'Không mở sandbox', detail: 'Toàn bộ xử lý hoàn tất trong RAM trên CPU phổ thông trong ~1,3–3,1 giây, không thực thi trình đọc PDF.' },
      result: { state: 'threat', badge: 'MALICIOUS (94,55%)', detail: 'Hiển thị rõ cả điểm Tầng 1 (0,14%), bản trích OCR và lời giải thích pháp y của Tầng 2 (tier2_9router_semantic_triage).' },
    },
  },
  {
    id: 'eml_encrypted',
    label: '5. Email .eml đính kèm PDF khóa mật khẩu',
    fileHint: '03_email_encrypted_no_password.eml & 04_..._with_password_in_body.eml',
    summaryVi: 'Cổng thư RFC 5322 thử tối đa 8 ứng viên mật khẩu tường minh từ thân thư trong RAM: có pass hợp lệ thì giải mã quét sạch (PASSED), không có pass thì đóng an toàn cách ly trong ~45 ms.',
    slideId: 16,
    thesisPage: 44,
    ttsVi: 'Trên luồng thư điện tử chuẩn RFC 5322, nếu kẻ tấn công mã hóa PDF bằng mật khẩu AES-256 mà không cung cấp mật khẩu để làm mù phân tích tĩnh, cổng thư không đoán bừa trên bản mã mà đóng an toàn và cách ly ngay trong 45 mili-giây. Ngược lại, nếu ngân hàng hay đơn vị hợp lệ có ghi mật khẩu rõ trong nội dung thư, cổng thư tự tách mật khẩu, giải mã kiểm tra trong bộ nhớ rồi giao thư sạch bình thường.',
    stages: {
      stage12: { state: 'quarantine', badge: 'AES-256 Locked (~45 ms)', detail: 'Phát hiện cờ encryption_analysis.password_locked = True. MailGatewayFilter quét tối đa 8 mẫu mật khẩu tường minh trong thân email.' },
      stage34: { state: 'skipped', badge: 'Bỏ qua nếu không mở được', detail: 'Không bao giờ ép mạng nơ-ron đoán bừa trên dữ liệu ciphertext chưa giải mã (cổng phi thống kê password_locked_policy).' },
      stage5: { state: 'quarantine', badge: 'Cảnh báo vàng / Cách ly', detail: 'Trên Tab 1 hiện khung vàng “Password-Locked PDF — Content Uninspected”; trên Tab 4 tự kích hoạt chính sách cách ly.' },
      tier2: { state: 'skipped', badge: 'BỎ QUA (An toàn)', detail: 'Không gửi dữ liệu mã hóa sang OCR hay LLM.' },
      stage6: { state: 'quarantine', badge: 'Thay bằng thông báo an toàn', detail: 'Nếu không có pass: thay đính kèm bằng tệp văn bản thông báo cách ly. Nếu có pass “Ctu2026!Safe”: giải mã trong RAM -> quét BENIGN -> PASSED.' },
      result: { state: 'quarantine', badge: 'FAIL-CLOSED / AUTO-UNLOCK', detail: 'Không có pass -> QUARANTINED_PASSWORD_LOCKED (~45 ms). Có pass hợp lệ trong thân thư -> PASSED (DELIVERED_CLEAN).' },
    },
  },
];

export const EXTRACTOR_PILLARS = [
  {
    title: '1. Ba tầng phân tích đồng thời (Differential Parsing)',
    file: 'ingestion.py · raw_forensic.py',
    points: [
      'Kết hợp pikepdf (lõi C++ QPDF), pypdf (Python thuần) và bộ quét token nhị phân thô raw_forensic.py.',
      'So sánh sai biệt giữa các trình đọc để phát hiện kỹ thuật giấu khóa hoặc chèn nhiều đuôi %%EOF giả (vẫn giữ 0 báo nhầm trên tệp ký số hợp lệ 2-%%EOF).',
      'Giải nén luồng đối tượng /ObjStm có trần an toàn (chống decompression bomb) và giải mã tên khóa làm rối dạng hex #XX.',
    ],
  },
  {
    title: '2. Ngân sách 200 đỉnh ưu tiên nhánh /Catalog',
    file: 'graph_projection_v2.py',
    points: [
      'Cắt đồ thị tối đa 200 nút nhưng luôn dành chỗ trước cho đường đi từ /Catalog tới các nút hành động, script, form, tệp nhúng.',
      'Nhờ cơ chế ưu tiên này, tệp bị nhồi 50–100 trang trắng không thể đẩy văng nút /OpenAction hay /JS ra khỏi đồ thị.',
      'Đóng nhãn trạng thái rành mạch: complete (đủ trong biên), partial (vượt trần/hỏng một phần nhưng vẫn giữ bằng chứng) hoặc failed (không thể đọc).',
    ],
  },
  {
    title: '3. Phân tích sâu JS/XFA AST, Codec & Mã QR',
    file: 'js_semantics.py · js_intent.py · qr_scan.py',
    points: [
      'Giải rối nhiều lượt và dựng cây cú pháp AST (Esprima) cho JavaScript, FormCalc và XFA XML để tách bạch script điền biểu mẫu doanh nghiệp sạch với mã độc thực thi/heap-spray.',
      'Kiểm tra luồng font/ảnh (JBIG2, JPX, SFNT Type1/CFF/WOFF, ICC) trong bộ nhớ streaming 96 MiB để bắt exploit zero-click mà không báo nhầm tệp 67 trang.',
      'Giải mã QR có chọn lọc trên tối đa 6 trang bằng zxing-cpp và kiểm tra vùng phủ ảnh lừa đảo bấm chuột.',
    ],
  },
];

export const FOUR_MODALITIES = [
  {
    code: 'Kênh 1 · 23-D',
    name: 'Đồ thị dị thể có hướng (Graphormer DAG)',
    dims: 'N ≤ 200 nút × 23 đặc trưng · 9 loại nút · 8 quan hệ cạnh',
    why: 'Nắm trọn mối liên kết nhân quả ai gọi ai trong cây đối tượng PDF (ví dụ /Catalog → /OpenAction → /JS).',
    details: [
      '9 mã loại đỉnh (0–8): Catalog (0), Pages (1), Page (2), Action (3), JavaScript (4), Stream (5), Form/XFA (6), Filespec (7), Other Indirect (8).',
      '8 mã cạnh cơ bản (0–7): tách biệt rõ cạnh kích hoạt hành động (mã 5) với cạnh tham chiếu tài liệu thông thường (mã 7).',
      'Tích hợp 16-step Directed RWSE (bước đi ngẫu nhiên có hướng), bậc vào/ra, khoảng cách tới điểm đích (sink) và ma trận đường đi ngắn nhất 2 chiều.',
    ],
  },
  {
    code: 'Kênh 2 · 24-D',
    name: 'ActionSubgraphIR (Nón nhân quả ≤ 8 bước)',
    dims: 'Vector cố định 24 chiều chuẩn hóa theo nón kích hoạt',
    why: '“Vũ khí chống nhồi trang giả”: chỉ thống kê cấu trúc trên các nút có đường đi tới điểm kích hoạt trong phạm vi ≤ 8 bước.',
    details: [
      'Tập nút đích S gồm các nút hành động/kích hoạt theo chuẩn ISO 32000-1 (mã 3, 5, 7).',
      'Mọi nhánh trang sạch được kẻ tấn công ghép thêm bên ngoài nón nhân quả đều bị che bằng chỉ thị I_S(i) = 0 -> vector 24-D bất biến tuyệt đối 0,0 ULP.',
      'Giúp độ nhạy dưới tấn công ghép B = 100 giữ vững 98,62% (215/218).',
    ],
  },
  {
    code: 'Kênh 3 · 29-D',
    name: 'Đặc trưng bảng Regime-B (Tabular)',
    dims: '29 đặc trưng cấu trúc chuẩn hóa log-Robust',
    why: 'Ghi nhận bức tranh toàn cục cấp tệp (số trang, phân bố stream, entropy, bộ lọc, tỷ lệ đối tượng và cờ thiếu dữ liệu).',
    details: [
      'Chuẩn hóa log-center-scale khớp 100% trên tập huấn luyện (tránh ảnh hưởng cực trị từ tệp lớn vài chục MB).',
      'Tương tác cặp đôi (pairwise Hadamard product) với nhánh đồ thị và nhánh Action-IR qua cổng trộn che mặt nạ (Eq. 6).',
    ],
  },
  {
    code: 'Kênh 4 · 28-D',
    name: 'Vector Ngữ Nghĩa Hợp Nhất (Cross-Attention)',
    dims: 'sem[0..27]: 22 kênh đe dọa chủ động + 6 kênh ngữ cảnh',
    why: 'Xóa bỏ hoàn toàn luật ghi đè cứng policy_fusion bằng cách đưa ngữ nghĩa vào thẳng mạng nơ-ron và hiệu chuẩn chung một xác suất.',
    details: [
      '22 kênh đầu (0–21): điểm ý định AST JS/XFA, điểm PDFURILexicalHead + QR, /Launch /GoToR /3D, sai biệt parser, polyglot, bất thường codec và chữ ký tĩnh.',
      'Mặt nạ zero-activity không rẽ nhánh: khi tổng L1 của 22 kênh ≤ 10⁻⁶, độ dịch ngữ nghĩa bằng đúng 0 (0 ULP), giữ nguyên vẹn lõi cấu trúc.',
      'Giúp độ nhạy mã độc ngoài nguồn tăng 3,88×–7,69× so với 6 mô hình thuần cấu trúc mà vẫn giữ 0 ghi đè luật cứng.',
    ],
  },
];

export const ONNX_MODELS = [
  {
    name: 'PDF-TransGraph v4.2 (Mô hình lõi nhị phân)',
    file: 'production/models/pdf_transgraph_v4.onnx',
    size: '3,60 MiB',
    params: '959.992 tham số',
    latency: '1,662 ms CPU',
    desc: 'Kiến trúc 4 phương thức phi rẽ nhánh (0 toán tử If/Loop/Scan, 14 đầu vào ONNX Opset 17). Nhiệt độ T* = 1,125508, ngưỡng quyết định 0,146149, sai lệch logit tối đa so với PyTorch chỉ 2,86 × 10⁻⁶.',
  },
  {
    name: 'PDFMultiLabelThreatNet v4 (8 nhóm hành vi)',
    file: 'production/models/multilabel_threat_net_v4.onnx',
    size: '3,84 MiB',
    params: '988.721 tham số',
    latency: '~2,04 ms CPU',
    desc: 'Ghép 3 vector cấu trúc + vector hợp nhất + 16 tín hiệu parser phụ (640-D -> 256-D residual) để dự đoán độc lập 8 nhóm hành vi độc hại ánh xạ trực tiếp sang MITRE ATT&CK.',
  },
  {
    name: 'PDFURILexicalHead v4 (Chấm điểm link URI)',
    file: 'production/models/uri_lexical_head_v4.onnx',
    size: '186,3 KiB',
    params: '46.977 tham số',
    latency: '< 0,2 ms CPU',
    desc: 'Mạng nơ-ron nhẹ chấm 36 đặc trưng từ vựng URL đã chuẩn hóa (ngưỡng t_low = 0,50, t_high = 0,991) rồi nạp vào vector ngữ nghĩa 28-D cho PDF-TransGraph.',
  },
];

export const TRAINING_STAGES = [
  {
    step: 'Giai đoạn 1 · Tiền huấn luyện tự giám sát (SSL)',
    meta: '6 epoch · 36.542 tệp (gồm cả 21.345 tệp chưa gán nhãn)',
    detail: 'Che ngẫu nhiên 25% đặc trưng tệp và 20% nút đồ thị để mạng tự khôi phục cấu trúc và căn chỉnh tương phản giữa nhánh bảng và nhánh đồ thị — tận dụng tối đa kho PDF thực tế không có nhãn.',
  },
  {
    step: 'Giai đoạn 2 · Tinh chỉnh có giám sát + Bootstrap arXiv + Đơn điệu',
    meta: '24 epoch · 15.197 tệp có nhãn · EMA teacher · 5 seeds (42–46)',
    detail: 'Tối ưu BCE kết hợp hàm phạt đơn điệu L_mono (Eq. 8) và kỹ thuật 236-node empirical filespec bootstrap: lấy mẫu có hoàn lại từ 236 nút filespec lành tính thật nối qua cạnh tham chiếu mã 7 (thay vì đệm vector 0 nối qua cạnh hành động mã 5), hạ báo nhầm arXiv LaTeX từ 10/10 xuống đúng 0/10.',
  },
  {
    step: 'Giai đoạn 3 · Căn chỉnh chú ý chéo 28-D & Hiệu chuẩn nhiệt độ',
    meta: '28 epoch (khóa cứng lõi cấu trúc) · Val_Calib 2.152 tệp',
    detail: 'Huấn luyện khối Semantic Cross-Attention 28 chiều với bất biến zero-activity 0 ULP, sau đó khớp nhiệt độ T* = 1,12551 (Eq. 7) và bảng Mondrian Conformal α = 0,01 (Eq. 9–10) trên tập Val_Calib hoàn toàn độc lập.',
  },
];

export const THESIS_EQUATIONS = [
  {
    num: 1,
    name: 'Đồ thị dị thể có hướng của tệp PDF',
    formulaHtml: 'G = (V, E, τ<sub>V</sub>, τ<sub>E</sub>, X)',
    thesisPage: 33,
    slideId: 7,
    analogyVi: 'Hãy hình dung tệp PDF như một sơ đồ đường ống: mỗi đối tượng (trang, hành động, script, tệp nhúng) là một nút trong V, mỗi mũi tên tham chiếu là một cạnh có hướng trong E, còn X là hồ sơ 23 chỉ số của từng nút.',
    symbols: [
      'G: Đồ thị đối tượng có hướng đại diện cho toàn bộ tài liệu PDF.',
      'V: Tập đỉnh được giữ lại (tối đa 200 đối tượng ưu tiên theo đường kích hoạt).',
      'E: Tập cạnh tham chiếu có hướng không có vòng tự trỏ.',
      'τ_V, τ_E: Hàm gán nhãn 9 loại nút (0–8) và 8 loại quan hệ cạnh (0–7).',
      'X: Ma trận đặc trưng số 23 chiều cho từng nút.',
    ],
    qaTip: 'Hỏi: Vì sao phải dùng đồ thị có hướng thay vì vô hướng? -> Vì mũi tên /Catalog → /OpenAction → /JS thể hiện chiều kích hoạt nhân quả; đảo ngược chiều sẽ làm mất bản chất ai gọi ai.',
  },
  {
    num: 2,
    name: 'Nón nhân quả ngược 8 bước tới nút kích hoạt',
    formulaHtml: 'd<sub>S</sub>(i) = min<sub>s∈S</sub> d<sub>G</sub>(i, s), &emsp; I<sub>S</sub>(i) = <b>1</b>[d<sub>S</sub>(i) ≤ 8]',
    thesisPage: 34,
    slideId: 7,
    analogyVi: 'Giống như truy vết nguồn nước chảy về vòi độc: nút i chỉ nằm trong “vùng nguy hiểm” (I_S = 1) nếu từ nó có đường đi có hướng tới ít nhất một nút kích hoạt s trong tối đa 8 bước. Nhồi 100 trang sạch ở nhánh khác sẽ có I_S = 0 nên không ảnh hưởng.',
    symbols: [
      'S: Tập các nút đích có khả năng kích hoạt thực thi (mã 3, 5, 7).',
      'd_G(i, s): Độ dài đường đi ngắn nhất có hướng từ nút i tới nút s.',
      'd_S(i): Khoảng cách ngắn nhất từ nút i tới nút đích gần nhất trong S.',
      'I_S(i): Cờ nhị phân bằng 1 nếu nút i thuộc nón nhân quả ≤ 8 bước, ngược lại bằng 0.',
    ],
    qaTip: 'Hỏi: Con số 8 bước lấy từ đâu? -> Đủ bao trùm toàn bộ chuỗi tham chiếu từ /Catalog qua /Pages, /Page, /Annots, /A tới /JS hoặc /URI thực tế mà vẫn khoanh vùng gọn để loại bỏ nhánh rác.',
  },
  {
    num: 3,
    name: 'Độ lệch cấu trúc hai chiều & quan hệ cạnh (SPD Bias)',
    formulaHtml: 'B<sub>ij</sub><sup>(ℓ,h)</sup> = b<sub>fwd</sub><sup>(ℓ,h)</sup>(d̄<sub>ij</sub>) + b<sub>rev</sub><sup>(ℓ,h)</sup>(d̄<sub>ji</sub>) + b<sub>edge</sub><sup>(ℓ,h)</sup>(r<sub>ij</sub>)',
    thesisPage: 37,
    slideId: 8,
    analogyVi: 'Transformer gốc coi mọi nút ngang hàng như một túi từ. Công thức (3) “vẽ bản đồ” vào đầu chú ý bằng 3 bảng tra cứu học được: từ i tới j xa mấy bước (đi), từ j về i xa mấy bước (về), và giữa i–j có cạnh trực tiếp loại gì.',
    symbols: [
      'B_ij^(ℓ,h): Độ lệch chú ý có hướng giữa nút i và j ở lớp ℓ, đầu h.',
      'd̄_ij, d̄_ji: Khoảng cách đường đi ngắn nhất chiều đi và chiều về (chặn trần ở nhóm 9).',
      'r_ij: Mã quan hệ cạnh trực tiếp từ i sang j (0 nếu không nối trực tiếp, 1–8 nếu có).',
      'b_fwd, b_rev, b_edge: Các bảng độ lệch vô hướng học được theo từng lớp và từng đầu.',
    ],
    qaTip: 'Hỏi: Khác gì Graphormer gốc? -> Graphormer gốc dùng đồ thị vô hướng (d_ij = d_ji); tách riêng chiều đi d̄_ij và chiều về d̄_ji giúp nhận ra quan hệ cha–con và chuỗi kích hoạt một chiều của PDF.',
  },
  {
    num: 4,
    name: 'Trọng số tự chú ý có hướng (Structure-Biased Attention)',
    formulaHtml: 'α<sub>ij</sub><sup>(ℓ,h)</sup> = softmax<sub>j</sub>( (q<sub>i</sub><sup>(ℓ,h)</sup> · k<sub>j</sub><sup>(ℓ,h)</sup>) / √d<sub>k</sub> + B<sub>ij</sub><sup>(ℓ,h)</sup> )',
    thesisPage: 38,
    slideId: 8,
    analogyVi: 'Mỗi nút i quyết định nên “lắng nghe” nút j nhiều hay ít dựa trên hai thứ cộng lại: nội dung hai nút giống/liên quan nhau đến đâu (q · k) cộng thêm vị trí cấu trúc trong đồ thị từ Công thức (3).',
    symbols: [
      'α_ij^(ℓ,h): Trọng số chú ý chuẩn hóa mà nút i dành cho nút j.',
      'q_i, k_j: Vector truy vấn (Query) của nút i và khóa (Key) của nút j.',
      '√d_k: Hệ số chuẩn hóa giữ phương sai tích vô hướng ổn định.',
      'B_ij^(ℓ,h): Độ lệch cấu trúc hai chiều lấy từ Công thức (3).',
    ],
    qaTip: 'Hỏi: Độ phức tạp tính toán có lớn không? -> Vì N bị chặn cứng tối đa 200 đỉnh, ma trận 200×200 chạy mất chưa đầy 1,7 ms trên CPU ONNX.',
  },
  {
    num: 5,
    name: 'Tóm tắt đồ thị có cổng & Định vị nút gây hại 1 lượt',
    formulaHtml: 'w<sub>i</sub> = softmax<sub>i</sub>(g<sub>gate</sub>(h<sub>i</sub>)), &emsp; e<sub>g</sub> = Proj<sub>128</sub>([ ∑<sub>i=1..N</sub> w<sub>i</sub> h<sub>i</sub> ∥ max<sub>i</sub> h<sub>i</sub> ∥ s<sub>12</sub> ])',
    thesisPage: 38,
    slideId: 8,
    analogyVi: 'Sau khi hiểu từng nút, mạng chấm cho mỗi nút một “điểm nổi bật” w_i rồi gom toàn bộ đồ thị về 1 vector 128 chiều e_g. Cũng chính trọng số w_i này chỉ thẳng nút nào đáng nghi nhất mà không phải chạy thêm thuật toán XAI nặng nào.',
    symbols: [
      'h_i: Vector ngữ cảnh 128 chiều cuối cùng của nút i.',
      'g_gate: Mạng cổng 2 lớp tanh chấm độ nổi bật của từng nút.',
      'w_i: Trọng số đọc chuẩn hóa (dùng luôn để định vị XAI đạt Hit@1 = 93,60%).',
      's_12: Vector 12 chiều log(1 + count) tóm tắt số lượng từng loại nút/cạnh.',
      'e_g: Vector nhúng 128 chiều đại diện cho cả nhánh đồ thị.',
    ],
    qaTip: 'Hỏi: Vì sao ghép thêm max pooling bên cạnh tổng có trọng số w_i? -> Tổng có trọng số nắm bức tranh mượt mà, còn max pooling giữ tín hiệu mạnh nhất ngay cả khi chỉ có đúng 1 nút độc hại giữa 199 nút sạch.',
  },
  {
    num: 6,
    name: 'Hợp nhất đa nhánh có mặt nạ & tương tác cặp Hadamard',
    formulaHtml: 'ẽ<sub>k</sub> = m<sub>k</sub> LayerNorm<sub>k</sub>(e<sub>k</sub>), &ensp; s = ∑ g<sub>k</sub> ẽ<sub>k</sub>, &ensp; p = (∑<sub>(u,v)∈P</sub> Proj<sub>pair</sub>(ẽ<sub>u</sub> ⊙ ẽ<sub>v</sub>)) / max(1, |P|), &ensp; e<sub>f</sub> = Proj<sub>out</sub>([s ∥ p])',
    thesisPage: 39,
    slideId: 8,
    analogyVi: 'Khi một tệp PDF bị hỏng một phần khiến thiếu nhánh đồ thị (m_g = 0), cổng mặt nạ tự tắt nhánh bị thiếu để không gây nhiễu. Với các nhánh đang có mặt, phép nhân từng phần tử ẽ_u ⊙ ẽ_v đo độ “đồng thanh” giữa cấu trúc đồ thị, nón hành động và thống kê tệp.',
    symbols: [
      'k ∈ {t, g, c}: Chỉ số 3 nhánh cấu trúc: Tabular (t), Graph (g), Action-IR (c).',
      'm_k: Cờ sẵn có (1 nếu nhánh trích xuất được, 0 nếu thiếu).',
      'g_k: Trọng số cổng softmax có che mặt nạ cho từng nhánh.',
      '⊙: Phép nhân từng phần tử (Hadamard) đo sự cộng hưởng giữa hai nhánh đang bật.',
      'e_f: Vector đặc trưng cấu trúc tổng hợp 128 chiều trước khi cộng độ dịch ngữ nghĩa 28-D.',
    ],
    qaTip: 'Hỏi: Điều gì xảy ra nếu PDF hỏng không trích được đồ thị? -> m_g = 0, mạng vẫn phân loại mượt mà bằng nhánh bảng 29-D (nhờ đó trên tập 912 PDF trích chưa trọn vẹn vẫn bắt 910/910 mã độc, 0 báo nhầm).',
  },
  {
    num: 7,
    name: 'Hiệu chuẩn xác suất bằng Co giãn Nhiệt độ (Temperature Scaling)',
    formulaHtml: 'p<sub>cal</sub>(y = 1 | x) = σ( z(e<sub>f</sub>) / T<sup>*</sup> ), &emsp; T<sup>*</sup> > 0',
    thesisPage: 40,
    slideId: 9,
    analogyVi: 'Mạng sâu hay bị “quá tự tin” (đẩy điểm sát 0 hoặc 1). Chia logit cho một hằng số dương duy nhất T* = 1,12551 giúp con số phần trăm phản ánh đúng xác suất thật ngoài đời mà không làm thay đổi thứ hạng sắp xếp tệp.',
    symbols: [
      'z(e_f): Điểm logit thô từ đầu phân loại nhị phân (đã cộng độ dịch ngữ nghĩa 28-D nếu có).',
      'T*: Nhiệt độ dương tối ưu trên 2.152 tệp Val_Calib (seed 42: T* = 1,12551).',
      'σ(·): Hàm sigmoid ánh xạ vào khoảng (0, 1).',
      'p_cal(y = 1 | x): Xác suất đã hiệu chuẩn rằng tài liệu x là độc hại.',
    ],
    qaTip: 'Hỏi: T* có làm thay đổi ROC-AUC hay thứ tự tệp không? -> Không, vì chia cho T* > 0 là phép biến đổi đơn điệu tăng nghiêm ngặt, chỉ làm đẹp độ tin cậy xác suất (ECE giảm còn 0,00127).',
  },
  {
    num: 8,
    name: 'Hàm phạt đơn điệu chống tấn công ghép nhánh sạch',
    formulaHtml: 'L<sub>mono</sub> = 𝔼<sub>y=1</sub>[ ( max( 0, stopgrad(σ(z<sub>G</sub>)) − σ(z<sub>G<sup>+</sup></sub>) ) )<sup>2</sup> ]',
    thesisPage: 41,
    slideId: 9,
    analogyVi: 'Nếu ta lấy một tệp mã độc G rồi ghép thêm trang sạch thành G+, xác suất độc hại không được phép tụt xuống! Nếu tụt, hàm phạt sẽ phạt bình phương phần bị tụt. Nhờ stopgrad khóa điểm gốc lại, mạng không thể gian lận bằng cách hạ thấp điểm gốc xuống để né phạt.',
    symbols: [
      'G, G+: Đồ thị mã độc gốc và phiên bản đã bị ghép thêm nhánh sạch thụ động.',
      'z_G, z_{G+}: Điểm logit dự đoán trên bản gốc và bản bị ghép nhánh.',
      'stopgrad(·): Khóa đạo hàm ở bản gốc để mạng buộc phải kéo điểm bản ghép G+ lên, không kéo điểm G xuống.',
      'L_mono: Tổn thất đơn điệu áp lên cả đầu hợp nhất lẫn đầu đồ thị phụ.',
    ],
    qaTip: 'Hỏi: Tại sao cần stopgrad trong L_mono? -> Nếu bỏ stopgrad, mạng có thể lách phạt bằng cách hạ điểm gốc σ(z_G) xuống cho bằng σ(z_{G+}), làm hỏng độ nhạy trên mẫu gốc.',
  },
  {
    num: 9,
    name: 'Điểm bất tương thích & Giá trị p có điều kiện theo lớp (Mondrian)',
    formulaHtml: 'A(x, y) = 1 − p<sub>cal</sub>(y | x), &emsp; u<sub>y</sub>(x) = ( 1 + |{ i ∈ I<sub>y</sub> : A(x<sub>i</sub>, y) ≥ A(x, y) }| ) / ( |I<sub>y</sub>| + 1 )',
    thesisPage: 44,
    slideId: 10,
    analogyVi: 'Ta đem tệp mới x đi so xem độ “lạ” A(x, y) của nó đứng thứ mấy so với hàng nghìn tệp cùng lớp đã biết trong kho chuẩn Val_Calib. Nếu tệp mới trông rất bình thường so với lớp sạch thì u₀(x) lớn; nếu trông rất kỳ quặc so với cả hai lớp thì cả u₀ và u₁ đều nhỏ.',
    symbols: [
      'A(x, y): Điểm bất tương thích (càng cao nghĩa là tệp x càng ít giống lớp y).',
      'I_y: Tập con các mẫu chuẩn trong Val_Calib có nhãn thật là y (tách riêng y = 0 và y = 1).',
      'u_y(x): Giá trị p-value Mondrian cho giả thuyết tệp x thuộc lớp y.',
      'Số +1 ở tử và mẫu: Đảm bảo bảo chứng thống kê hữu hạn mẫu chuẩn xác, không bao giờ chia cho 0.',
    ],
    qaTip: 'Hỏi: Tại sao dùng Mondrian (tách riêng từng lớp) thay vì Conformal gộp? -> Vì dữ liệu thực tế mất cân bằng lớp; Mondrian đảm bảo kiểm soát riêng tỷ lệ sai cho tệp sạch và tệp độc ở cùng mức α = 0,01.',
  },
  {
    num: 10,
    name: 'Tập dự đoán Conformal ở mức ý nghĩa α = 0,01',
    formulaHtml: 'C<sub>α</sub>(x) = { y ∈ {0, 1} : u<sub>y</sub>(x) > α }, &emsp; α = 0,01',
    thesisPage: 44,
    slideId: 10,
    analogyVi: 'Giống như hội đồng chấm điểm: lớp nào có độ thuyết phục u_y(x) vượt 1% thì được đưa vào tập kết quả. Nhờ vậy hệ thống biết nói “chắc chắn sạch” {0}, “chắc chắn độc” {1}, “phân vân vùng biên” {0, 1} hay “tệp quá lạ ngoài phân phối” ∅.',
    symbols: [
      'α = 0,01: Mức sai số mục tiêu từng lớp (tương ứng độ phủ danh nghĩa 99%).',
      '{0}: Tập đơn lành tính (CERTIFIED_BENIGN).',
      '{1}: Tập đơn độc hại (CERTIFIED_MALICIOUS).',
      '{0, 1}: Vùng biên không chắc chắn (AMBIGUOUS).',
      '∅: Tập rỗng — cảnh báo trượt phân phối OOD để kiểm tra bổ sung.',
    ],
    qaTip: 'Hỏi: Tập rỗng ∅ xảy ra khi nào? -> Khi một tệp vừa không giống tệp sạch chuẩn vừa không giống mã độc đã học (ví dụ tệp mã hóa hoặc định dạng lạ), giúp hệ thống từ chối đoán liều.',
  },
  {
    num: 11,
    name: 'Sai số Hiệu chuẩn Kỳ vọng 10 khoảng (10-Bin ECE)',
    formulaHtml: 'ECE = ∑<sub>m=1..10</sub> ( |B<sub>m</sub>| / n ) · | ȳ<sub>m</sub> − p̄<sub>m</sub> |',
    thesisPage: 49,
    slideId: 12,
    analogyVi: 'Chia các dự đoán từ 0% đến 100% thành 10 giỏ (mỗi giỏ rộng 10%). Nếu ở giỏ 80–90%, xác suất trung bình mô hình báo là 85% và tỷ lệ mã độc thật trong giỏ đó cũng đúng 85% thì sai số bằng 0. ECE càng gần 0 thì điểm % càng đáng tin.',
    symbols: [
      'B_m: Nhóm các tệp có xác suất dự đoán rơi vào khoảng thứ m (1..10).',
      'n: Tổng số tệp trong tập đánh giá.',
      'ȳ_m: Tỷ lệ mã độc thực tế trong nhóm B_m.',
      'p̄_m: Xác suất dự đoán trung bình của mô hình trong nhóm B_m.',
    ],
    qaTip: 'Hỏi: ECE của PDF-TransGraph đạt bao nhiêu? -> Chỉ 0,00127 trên tập kiểm thử nội bộ (cực sát 0, chứng tỏ xác suất sau hiệu chuẩn nhiệt độ rất trung thực).',
  },
];

export const THESIS_ALGORITHMS = [
  { code: 'Alg. B.1', page: 81, name: 'Chiếu đồ thị dị thể có hướng 200 đỉnh & Nón hành động', desc: 'Quét 3 parser có biên, chọn tối đa 200 đỉnh ưu tiên nhánh kích hoạt từ /Catalog, tính ma trận SPD hai chiều và 24-D ActionSubgraphIR.' },
  { code: 'Alg. B.2', page: 82, name: 'Suy luận hợp nhất 4 phương thức, Định vị Top-k & Conformal', desc: 'Chạy 1 lượt lan truyền thuận duy nhất không ghi đè luật cứng, trích xuất trọng số readout w_i và tập chứng nhận Mondrian C_α(x).' },
  { code: 'Alg. B.3', page: 83, name: 'Huấn luyện 2 giai đoạn, Bootstrap filespec & Phạt đơn điệu', desc: 'SSL 6 epoch + Supervised EMA 24 epoch với lấy mẫu 236 nút filespec cạnh mã 7 và hàm phạt L_mono chống nhồi trang.' },
  { code: 'Alg. B.4', page: 84, name: 'Phẫu thuật CDR pikepdf tại chỗ & Kiểm định hậu phẫu', desc: 'Duyệt ngăn xếp container có trần, cắt sạch trigger, giữ nguyên /Pages & /Contents, kiểm tra codec/QR/SSIM và quét lại độc lập.' },
  { code: 'Alg. D.1', page: 94, name: 'Mã hóa bước đi ngẫu nhiên có hướng 16 bước (RWSE)', desc: 'Tính đường chéo lũy thừa ma trận chuyển xác suất có hướng từ bước 1 đến 16 hoàn toàn bằng đại số tensor có biên.' },
  { code: 'Alg. D.2', page: 94, name: 'Chú ý chéo ngữ nghĩa 28-D phi rẽ nhánh + Mặt nạ zero-activity', desc: 'Nhân độ dịch logit với chỉ thị L1(sem[0..21]) > 10⁻⁶ giúp tương thích tuyệt đối ONNX Opset 17 (0 toán tử If) và bảo toàn 0 ULP khi im lặng.' },
  { code: 'Alg. D.3', page: 95, name: 'Suy luận 14-tensor ONNX & Quyết định Mondrian Conformal', desc: 'Đóng gói 14 tensor tĩnh cho ONNXRuntime CPU (sai lệch tối đa 1,83 × 10⁻⁶ so với PyTorch) kết hợp chấm p-value hai lớp.' },
  { code: 'Alg. D.4', page: 96, name: 'Cổng xác minh hậu CDR không trạng thái (Fail-Closed)', desc: 'Phát hành tệp sạch chỉ khi đồng thời đạt: 0 trigger sót, giữ > 80% dung lượng, khớp số trang, giữ nguyên chữ, SSIM chuẩn và quét lại BENIGN.' },
];

export const CONFORMAL_STATES = [
  { set: '{0}', name: 'CERTIFIED_BENIGN', tone: 'clean', desc: 'u₀(x) > 0,01 và u₁(x) ≤ 0,01. Hệ thống có bảo chứng thống kê 99% rằng tệp lành tính — đạt 99,63% trên 3.558 tệp sạch ngoài nguồn.' },
  { set: '{1}', name: 'CERTIFIED_MALICIOUS', tone: 'threat', desc: 'u₁(x) > 0,01 và u₀(x) ≤ 0,01. Chắc chắn độc hại — kích hoạt ngay khuyến nghị CDR hoặc cách ly cổng thư.' },
  { set: '{0, 1}', name: 'AMBIGUOUS (Vùng biên)', tone: 'warn', desc: 'Cả u₀ và u₁ đều > 0,01. Nằm gần ranh giới quyết định, đánh dấu cần kiểm tra kỹ hơn hoặc đẩy qua Tầng 2 nếu phù hợp.' },
  { set: '∅', name: 'DRIFT_OOD_EMPTY (Lệch phân phối)', tone: 'quarantine', desc: 'Cả u₀ và u₁ đều ≤ 0,01. Tệp trông lạ so với cả hai lớp đã học — từ chối đoán liều và chuyển kiểm tra thứ cấp.' },
];

export const XAI_VS_STATIC = [
  {
    side: 'Giải thích Mô hình (Model Attribution · XAI)',
    tone: 'accent',
    items: [
      'Báo cáo đúng những gì mạng nơ-ron thực sự dựa vào để ra quyết định.',
      'Trọng số đọc 1 lượt w_i định vị nút gây hại đạt Hit@1 = 93,60% dưới nút nhiễu và 12/12 (100%) trên mẫu đa sink thực tế.',
      'Hỗ trợ che khuất nhân quả trực tiếp (/api/xai/ablate) kèm 4 chỉ số trung thực: Fidelity, Comprehensiveness, Sparsity, Lipschitz.',
    ],
  },
  {
    side: 'Bằng chứng Tĩnh & Đồ thị Đối tượng (Static Evidence)',
    tone: 'teal',
    items: [
      'Liệt kê khách quan các dấu hiệu phát hiện được ở Bước 1–2: /OpenAction, /AA, /JS, /XFA, đường link URI, mã QR, lệch parser, codec.',
      'Hiển thị trực quan trên Tab 2 (Object Graph tương tác bằng vis-network) để chuyên viên pháp y lần theo đường đi /Catalog → /Action → /JS.',
      'Tuyệt đối không trộn lẫn hay giả danh luật tĩnh thành giải thích của AI.',
    ],
  },
];

export const TIER2_LAYERS = [
  { step: '1. Cổng chọn lọc', detail: 'Tầng 1 giữ vai trò người gác cổng: tệp đã bắt độc, tệp khóa mật khẩu và 92,20% tệp sạch thoát ngay không gọi OCR hay LLM.' },
  { step: '2. Render RAM 150 DPI', detail: 'Chỉ render tĩnh tối đa 2 trang bằng PyMuPDF thành ảnh trong bộ nhớ RAM — không bao giờ chạy trình đọc PDF hay thực thi script.' },
  { step: '3. ONNX RapidOCR', detail: 'Chạy PP-OCRv4 (rapidocr-onnxruntime) ngay trên CPU để trích văn bản nằm trong ảnh chụp hóa đơn, biển báo, số điện thoại gọi lại.' },
  { step: '4. Hàng rào chống Prompt Injection', detail: 'Tước ký tự điều khiển và bọc toàn bộ chữ trích xuất trong khối đánh dấu nonce ngẫu nhiên kèm chỉ thị nghiêm cấm thực thi lệnh từ tài liệu.' },
  { step: '5. Gọi 9Router không phiên', detail: 'Gọi cụm đa mô hình 9Router (malpdf-default) ở chế độ stateless JSON có cấu trúc, temperature = 0.' },
  { step: '6. Khóa đối chứng & Đóng an toàn', detail: 'Chỉ nâng lên MALICIOUS khi độ tin cậy ≥ 0,88 VÀ có tín hiệu tĩnh khách quan (số tổng đài, ảnh phủ trang + thanh toán, URI/QR lạ). Mọi lỗi mạng/timeout tự rơi an toàn về Tầng 1.' },
];

export const CDR_GATES = [
  '1. Chỉnh sửa nhị phân tại chỗ bằng pikepdf (mở trực tiếp dòng byte gốc, tuyệt đối không tạo PDF mới chép trang làm vỡ font/bố cục).',
  '2. Ngăn xếp duyệt lười có trần an toàn: tối đa 500.000 container, 2.500.000 phần tử, độ sâu 128 (bỏ qua con trỏ ngược /Parent, /P) để tránh treo trên tệp /StructTreeRoot lớn.',
  '3. Cắt đúng khóa kích hoạt (/OpenAction, /AA, /Names/JavaScript, /JS, /AcroForm/XFA, /Launch, /GoToR, /3D, /URI lừa đảo) và vỏ polyglot ngoài, giữ 100% /Pages, /Contents, font và link bình thường.',
  '4. Tái kiểm định hậu phẫu: 0 trigger còn sót, dung lượng giữ > 80% (thực tế ≥ 98,93%), số trang bằng nhau 100%, giữ 100% văn bản trích xuất, SSIM ảnh đạt 1,00 trên 8/8 mẫu độc.',
  '5. Quét lại bằng mạng nơ-ron không trạng thái (stateless rescan): chỉ mở nút tải về hoặc chuyển tiếp email khi bản sau phẫu thuật đạt BENIGN + CERTIFIED_BENIGN.',
];

export const LAB_PHASES = [
  { phase: 'Pha 1 · Khóa & Ủy quyền', detail: 'Chiếm khóa cycle.lock trên Windows, chuẩn bị gói công việc gắn cứng SHA-256 của manifest và cấu hình xuất JSON có biên.' },
  { phase: 'Pha 2 · Chụp Snapshot Tier-1', detail: 'Tắt sạch Lab.vmx (0 tệp .lck), kiểm tra mốc gốc “Clean LAB” còn nguyên, chụp snapshot tạm pre-job ở chế độ Host-only.' },
  { phase: 'Pha 3 · Ngắt toàn bộ mạng & Chạy Air-Gap', detail: 'Gạt tất cả card mạng VMware (ethernet0 NAT & ethernet1 Host-only) sang FALSE, tắt HGFS/copy-paste, khởi động nguội tự chạy lab run qua PTY và tự gỡ kích hoạt trước khi chạy.' },
  { phase: 'Pha 4 · Chứng cứ Hypervisor vmware.log', detail: 'Kiểm định nhật ký vmware.log phải có đúng 0 sự kiện VNET: MACVNetConnectToNetwork trong suốt phiên chạy rồi mới mở lại duy nhất mạng Host-only bị tường lửa iptables khóa 1 chiều.' },
  { phase: 'Pha 5 · Xuất JSON có biên & Hoàn nguyên', detail: 'Chỉ kéo về JSON số liệu UTF-8 (vượt qua bộ lọc lab_contract.text_failure, 0 tệp PDF gốc lên Windows), lưu khóa SHA-256 rồi hoàn nguyên sạch VM và xóa snapshot tạm.' },
];

export const DATASET_ROWS = [
  { cohort: 'Kho đồ thị nội bộ (TLSH ≥ 31)', count: '42.875 PDF', role: 'Train 36.542 (15.197 có nhãn + 21.345 SSL) · Val_Select 2.154 · Val_Calib 2.152 · Test 2.027', note: 'Khử rò rỉ mẫu gần trùng ở ngưỡng TLSH ≥ 31; 1.452 mẫu tranh chấp nhãn đưa sang chưa gán nhãn.' },
  { cohort: 'RIT-PDFMal-2026 (Đối chứng bảng)', count: '24.337 mẫu', role: 'Chứng minh chia ngẫu nhiên bị lạc quan giả tạo so với chia theo cụm vector giống nhau', note: 'Bảng 1 Chương 3.' },
  { cohort: 'Kho PDF sạch ngoài nguồn (6 nguồn)', count: '4.318 PDF (2.396 cụm TLSH)', role: '192 nhà xuất bản + 999 NapierOne + 3.127 kho lớn (2,05 GiB, gồm bài báo arXiv nhiều tệp nhúng)', note: 'Đánh giá báo nhầm ngoài đời thực; thêm 374 publisher & 100 veraPDF/PDF.js kiểm chuẩn.' },
  { cohort: 'Mã độc thực tế MalwareBazaar 2020–2026', count: '1.600 PDF (1.315 cụm TLSH)', role: '717,60 MiB trải 609 ngày, gồm 662 cụm hậu huấn luyện 2023–2026 (chạy air-gap REMnux)', note: '93 cụm active trigger, 972 cụm mồi URI/QR không script, 238 cụm mồi rỗng/mã hóa.' },
];

export const BENCHMARK_BARS = [
  {
    title: 'Giảm báo nhầm trên bài báo arXiv LaTeX đính kèm tệp',
    caption: 'Nhờ 236-node empirical filespec bootstrap (cạnh tham chiếu mã 7)',
    items: [
      { label: 'Zero-Pad Baseline (cạnh mã 5)', valueText: '10 / 10 (100% báo nhầm)', pct: 100, tone: 'err' },
      { label: 'PDF-TransGraph v4.2 (bootstrap mã 7)', valueText: '0 / 10 (0% báo nhầm)', pct: 3, tone: 'ok' },
    ],
  },
  {
    title: 'Bắt mã độc ngoài nguồn MalwareBazaar 2020–2026 (1.303 cụm TLSH)',
    caption: 'Độ nhạy thực tế vượt xa 6 mô hình thuần cấu trúc và bứt phá khi ghép Tầng 2 không sandbox',
    items: [
      { label: '6 mô hình thuần cấu trúc (GNN/XGB/MLP)', valueText: '4,34% – 8,60%', pct: 8.6, tone: 'muted' },
      { label: 'Tầng 1 đóng băng PDF-TransGraph v4.2', valueText: '33,38% (435/1.303 · 100% trigger)', pct: 33.4, tone: 'accent' },
      { label: 'Tầng 1 + Tầng 2 ONNX OCR & 9Router (mồi URI/QR)', valueText: '79,84% (776/972 mồi URI/QR)', pct: 79.8, tone: 'teal' },
      { label: 'Tầng 1 + Tầng 2 tổng thể (ROC-AUC 0,9126)', valueText: '68,38% (891/1.303 · 0,26% FPR)', pct: 68.4, tone: 'ok' },
    ],
  },
  {
    title: 'Tối ưu Web Streaming: Vừa tải lên vừa quét song song trên HF Space (4 × 320 KB PDF)',
    caption: 'Đo thực tế trực tiếp tại https://drstone113-malpdfdetection.hf.space (2 vCPU ONNX)',
    items: [
      { label: 'Tuần tự /api/scan cũ (1 tệp/lượt)', valueText: '2,566 s (1,00×)', pct: 100, tone: 'muted' },
      { label: 'Song song /api/scan (2 làn upload)', valueText: '1,510 s (nhanh 1,70×)', pct: 58.8, tone: 'accent' },
      { label: 'Song song /api/scan (4 làn in-flight)', valueText: '1,278 s (nhanh 2,01×)', pct: 49.8, tone: 'teal' },
      { label: 'Streaming /api/scan/batch (zero-spool)', valueText: '1,160 s (nhanh 2,21×)', pct: 45.2, tone: 'ok' },
    ],
  },
];

export const MASTER_METRICS_ROWS = [
  { group: 'RQ1 · Nội bộ (2.027 PDF)', metric: 'Accuracy 99,95% (2.026/2.027) · 0/898 FP · ECE 0,00127', note: '5-seed Macro-F1: 99,93% ± 0,02% · Nhồi B = 100 nhánh giữ 98,62% (215/218)' },
  { group: 'RQ2 · Sạch ngoài nguồn (4.318 PDF)', metric: '0,17% TLSH gộp (4/2.396) · 0,22% kho 3.127 PDF (7/3.127)', note: '0/10 arXiv LaTeX · 0/372 nhà xuất bản chuẩn · 99,71% chứng nhận {0}' },
  { group: 'RQ2 · Mã độc 2020–2026 (Tầng 1)', metric: '100% active trigger (93/93 TLSH) · 33,38% tổng (44,12% hậu-2022)', note: 'Gấp 3,88×–7,69× mô hình thuần cấu trúc · 1.586/1.586 khớp PyTorch–ONNX' },
  { group: 'RQ2 · Mở rộng Tầng 2 (4.727 PDF)', metric: '68,38% tổng (891/1.303) · 79,84% URI/QR · ROC-AUC 0,9126', note: '92,20% sạch không gọi LLM · FPR sạch 8/3.127 (0,26%) · +0 FP trên 1.228 TLSH' },
  { group: 'RQ3 · Conformal, XAI & CDR', metric: 'Conformal 99,63% sạch · Hit@1 = 93,60% · CDR SSIM = 1,00', note: 'CDR + quét lại 418,5 ms · Giữ ≥ 98,93% dung lượng · 100% văn bản' },
  { group: 'RQ3 · ONNX & Web Streaming', metric: '3 ONNX chỉ 7,62 MiB · 1,662 ms backbone · 134,4 ms SDK', note: 'Tăng tốc quét lô 4 PDF 1,70×–2,21× trên HF Space 2 vCPU không cần GPU' },
];

export const CODEBASE_MAP = [
  { area: 'Lõi Trích Xuất & Quét (PyTorch)', path: 'src/malpdf/scanner/ · extraction/ · static/', keyFiles: 'ingestion.py, engine.py, static_evidence.py, conformal.py, visual_ocr.py, tier2_triage.py, qr_scan.py, js_intent.py', desc: 'Đọc 3 parser có biên, dựng đồ thị 200 đỉnh, tính 28-D ngữ nghĩa, Mondrian Conformal và điều phối Tầng 2 OCR + 9Router.' },
  { area: 'Kiến Trúc Học Sâu & Huấn Luyện', path: 'src/malpdf/models/ · scripts/lab/', keyFiles: 'pdf_transgraph_v4.py, multilabel_threat_net_v4.py, uri_lexical_head_v4.py, train_eval_transgraph_v4.py', desc: 'Cài đặt PyTorch cho 3 mô hình chính cùng toàn bộ 6 mô hình đối chứng và kịch bản huấn luyện 5-seed CUDA.' },
  { area: 'Bản Chạy Thật ONNX & HF Space', path: 'production/', keyFiles: 'onnx_engine.py, onnx_taxonomy.py, web_service.py, app.py, sidecar_9router.py, 9router_space/hf_supervisor.mjs', desc: 'Triển khai 100% không cần PyTorch trên Docker CPU Basic; chạy thêm sidecar 9Router nội bộ trên 127.0.0.1:20128 với đồng bộ mã hóa AES-256-GCM.' },
  { area: 'Làm Sạch CDR & Cổng Email .eml', path: 'src/malpdf/cdr/ · src/malpdf/gateway/', keyFiles: 'cdr/engine.py (PDFDisarmer), gateway/mail_filter.py (MailGatewayFilter)', desc: 'Phẫu thuật byte gốc bằng pikepdf + đo SSIM từng trang và lọc thư chuẩn RFC 5322 (tự mở mật khẩu trong thân thư hoặc cách ly tệp khóa).' },
  { area: 'Giao Diện Web Song Ngữ & Streaming', path: 'src/malpdf/web/', keyFiles: 'http.py, store.py, app.py, templates/index.html, static/dashboard-{core,app,graph,ai,i18n,integrations}.js', desc: 'Đọc request.stream() không ghi đĩa tạm (zero-spool), băm SHA-256 & giải nén gzip tăng dần; frontend 2 làn tải + 4 làn quét song song, cô lập cookie theo phiên.' },
  { area: '5 Kênh Tích Hợp Doanh Nghiệp', path: 'src/malpdf/api_v1/ · guard_cli/ · daemons/ · integrations/', keyFiles: 'api_v1/router.py, webhook.py, siem_formats.py, guard_cli/runner.py, daemons/smtp_relay.py, icap_server.py, chrome_extension/', desc: 'Tất cả đều thuần ONNX không import torch: REST v1 + SIEM/SDK, CLI SARIF & watch-dir, Postfix SMTP, Squid ICAP, tiện ích Chrome MV3.' },
  { area: 'Lab REMnux Air-Gap & Bằng Chứng', path: 'scripts/lab/ · reports/experiments/', keyFiles: 'lab_auto_cycle.py, eval_external_malware_2020_2026.py, eval_tier2_9router_two_class.py, locked_methodology.json', desc: 'Tự động hóa 5 pha ngắt mạng REMnux và lưu trữ bất biến toàn bộ kết quả thực nghiệm kèm chữ ký SHA-256.' },
  { area: 'Luận Văn Niêm Phong & Bộ Demo', path: 'docs/luan_van_ctu/versions/v39/ · artifacts/demo_kit/', keyFiles: 'BaoCao_..._v39_EN.pdf (96p), Slide_..._v39_EN.pptx (19p), KICH_BAN_DEMO_CHI_TIET.md, DEMO_MANIFEST.json', desc: 'Phân cấp bất biến khóa SEALED_MANIFEST.json cùng 10 tệp demo thật đã xác minh sống 10/10 trên HF Space.' },
];

export const ENTERPRISE_CHANNELS = [
  { num: '01', name: 'Stateless REST API v1, SIEM & SDK', detail: 'Không cookie, CORS độc lập, hỗ trợ /api/v1/scan, /disarm, /gateway/inspect-eml, xuất 4 chuẩn SIEM (CEF, Syslog, OCSF, STIX), webhook ký HMAC-SHA256 chống SSRF (ghim IP toàn cục, cấm redirect 3xx), kèm SDK Python & JS.' },
  { num: '02', name: 'Guard CLI, SARIF 2.1.0 & Folder Watcher', detail: 'Lệnh malpdf guard-scan xuất báo cáo SARIF cho GitHub Code Scanning / GitLab CI, malpdf disarm và malpdf watch-dir giám sát thư mục hộp thư đến theo thời gian thực.' },
  { num: '03', name: 'Daemon SMTP Relay & ICAP/1.0 Proxy', detail: 'Chèn trực tiếp vào luồng thư Postfix (cổng 10025 → 10026) và tường lửa proxy Squid ICAP RFC 3507 (cổng 1344) ở chế độ disarm-relay hoặc reject fail-closed.' },
  { num: '04', name: 'Tiện Ích Trình Duyệt Chrome / Edge (MV3)', detail: 'Quyền tối thiểu, không lưu API key xuống ổ đĩa (chỉ dùng chrome.storage.session), kiểm tra đầu %PDF- và dung lượng ≤ 25 MiB trước khi gửi qua /api/v1/scan.' },
  { num: '05', name: 'Web Integrations & API Hub', detail: 'Tích hợp sẵn tại Tab 6 của giao diện web với trạng thái thực, xuất nhật ký phiên cô lập (BUG-010), kiểm thử chữ ký HMAC dry-run và mẫu lệnh sao chép nhanh.' },
];

export const FOUR_CONTRIBUTIONS = [
  {
    num: 'Đóng góp 1 · Bước 1–2',
    title: 'Bộ trích xuất tĩnh đa parser có biên (Extractor)',
    body: 'Gánh 97,35% thời lượng quét lõi: kết hợp pikepdf + pypdf + quét token thô bắt sai biệt parser, giải nén /ObjStm & khôi phục #XX có trần, giữ ưu tiên đường kích hoạt từ /Catalog trong 200 đỉnh và phân loại rõ trạng thái complete / partial / failed.',
    slideId: 18,
    thesisPage: 71,
  },
  {
    num: 'Đóng góp 2 · Bước 3–4',
    title: 'Kiến trúc PDF-TransGraph hợp nhất 4 phương thức (0 ghi đè luật)',
    body: 'Ghép Graphormer DAG có hướng, ActionSubgraphIR nón nhân quả bất biến 0 ULP trước ghép nhánh B = 100, bảng Regime-B và kênh 28-D chú ý chéo ngữ nghĩa cùng 236-node empirical filespec bootstrap (đưa báo nhầm arXiv từ 10 về 0).',
    slideId: 18,
    thesisPage: 71,
  },
  {
    num: 'Đóng góp 3 · Bước 5–6',
    title: 'Mondrian Conformal, Định vị XAI 1 lượt & CDR bảo toàn hiển thị trên ONNX 7,62 MiB',
    body: 'Cung cấp tập chứng nhận 4 trạng thái (α = 0,01), định vị nút gây hại Hit@1 = 93,60% không cần huấn luyện lại, phẫu thuật pikepdf đạt SSIM = 1,00 kèm quét lại bắt buộc, triển khai đa kênh (Web song song, .eml, REST v1, CLI, SMTP/ICAP, MV3).',
    slideId: 18,
    thesisPage: 72,
  },
  {
    num: 'Đóng góp 4 · Kiểm định & Mở rộng',
    title: 'Kỷ luật TLSH ≥ 31, đánh giá đa năm air-gap 2020–2026 & Tầng 2 OCR + LLM không sandbox',
    body: 'Chấm trung thực 4.318 PDF sạch và 1.600 PDF mã độc MalwareBazaar 2020–2026 trong REMnux ngắt mạng (100% active triggers), đồng thời chứng minh khả năng ghép chọn lọc Tầng 2 ONNX RapidOCR + 9Router (68,38% recall, 0,9126 ROC-AUC, 0,26% FPR) không cần dựng sandbox nặng.',
    slideId: 18,
    thesisPage: 72,
  },
];

export const LIMITATIONS_AND_FUTURE = {
  limitations: [
    'Trên tập mã độc MalwareBazaar 2020–2026, toàn bộ 868 ca Tầng 1 bỏ sót đều là mẫu không có exploit thực thi (636 mồi link tên miền bị lạm dụng/dưới ngưỡng và 232 tệp rỗng/mồi bìa/mã hóa); sau khi ghép Tầng 2 vẫn còn 412/1.303 cụm chủ yếu là tài liệu bìa bình thường đi kèm file .exe/.iso rời mà Tầng 2 cố tình giữ sạch để bảo vệ FPR doanh nghiệp.',
    'Trần 200 đỉnh và đặc trưng ngữ nghĩa cấp tài liệu vẫn góp phần vào 7/3.127 ca báo nhầm ngoài nguồn và độ biến động ở seed 45 (20/2.396).',
    'Seed 43 vẫn nhạy cảm dưới chế độ đảo dấu trọng số đọc w_i khi ghép nhánh B = 100.',
  ],
  future: [
    'Bổ sung nguồn dữ liệu URL ngoại tuyến, tín hiệu OCR nhận diện giả mạo thương hiệu và tái hiệu chuẩn Conformal định kỳ trong môi trường air-gap.',
    'Chưng cất vector nhúng AST 16–32 chiều gắn trực tiếp lên từng nút đích trong ngân sách CPU ≤ 5 ms.',
    'Áp mặt nạ nón nhân quả cứng, giám sát có dấu cho trọng số đọc nút và trọng số bảng không âm để đạt đơn điệu đại số tuyệt đối trên mọi seed.',
    'Kết hợp trạng thái tập rỗng ∅ của Mondrian với CDR đa bộ phân tích để khôi phục an toàn các tệp có cấu trúc container mơ hồ.',
  ],
};

export const QUICK_FLASHCARDS = [
  {
    q: '1. Vì sao không chạy thẳng PyTorch trên Hugging Face Space mà phải xuất sang ONNX?',
    a: 'Ba mô hình ONNX Opset 17 phi rẽ nhánh chỉ nặng tổng cộng 7,62 MiB (+22,33 MiB RAM), chạy lõi nhanh hơn PyTorch 3,31× trên CPU (1,662 ms so với 5,502 ms), không cần kéo gần 3 GB thư viện PyTorch/CUDA, khởi động tức thì trên gói CPU Basic và khớp PyTorch tuyệt đối 1.586/1.586 tệp thực tế (sai lệch tối đa 5,81 × 10⁻⁸).',
  },
  {
    q: '2. Vì sao giới hạn đồ thị ở 200 nút? Nếu PDF có 5.000 đối tượng thì có mất mã độc không?',
    a: 'Ma trận chú ý Graphormer có kích thước N × N nên chặn N ≤ 200 giữ tốc độ < 2 ms trên CPU. Để không bao giờ mất mã độc trong PDF lớn, bước chiếu đồ thị dành ưu tiên tuyệt đối cho đường đi kích hoạt từ /Catalog và các nút hành động/script/form/filespec trước khi lấy đến trang thường.',
  },
  {
    q: '3. Khác biệt giữa complete, partial và failed trong Bộ trích xuất (Extractor) là gì?',
    a: 'complete là đọc trọn vẹn trong giới hạn tài nguyên; partial là tệp bị hỏng cấu trúc, nén quá sâu hoặc chạm trần tài nguyên nhưng vẫn trích được một phần đặc trưng/đồ thị để chấm điểm kèm cờ thiếu dữ liệu; failed là tệp hỏng nặng hoặc khóa mật khẩu không thể đọc cấu trúc.',
  },
  {
    q: '4. Vì sao trong Tầng 1 phải bỏ hoàn toàn luật ghi đè cứng policy_fusion?',
    a: 'Luật OR-gate hậu kỳ ghi đè điểm mạng nơ-ron (như ép lên 88,5% khi thấy dấu hiệu tĩnh) gây mâu thuẫn với tập chứng nhận Mondrian Conformal và tạo hàng trăm ca báo nhầm trên tệp sạch (385 ca trên 3.127 PDF). Khi đưa thẳng 28-D ngữ nghĩa vào mạng qua Cross-Attention, toàn bộ PDF đọc được đều có một nguồn điểm hiệu chuẩn duy nhất (score_source = neural_calibrated), báo nhầm sạch giảm 98,18% còn 7/3.127.',
  },
  {
    q: '5. Vì sao kỹ thuật 236-node empirical filespec bootstrap lại xử lý dứt điểm lỗi arXiv?',
    a: 'Bài báo arXiv LaTeX thường đính kèm tệp nguồn qua nút /Filespec (loại 7) nối bằng cạnh tham chiếu thông thường (mã 7). Bản Zero-Pad cũ lại tạo mẫu giả bằng vector toàn số 0 nối qua cạnh hành động (mã 5), khiến mạng học nhầm hễ thấy nút loại 7 thật thì tưởng là độc hại (báo nhầm 10/10 arXiv). Khi lấy mẫu có hoàn lại từ đúng 236 nút filespec sạch thật nối cạnh mã 7, báo nhầm arXiv giảm về 0/10.',
  },
  {
    q: '6. Nhánh Tầng 2 ONNX OCR + 9Router có làm hệ thống bị chậm hoặc lệ thuộc LLM không?',
    a: 'Không. Tầng 1 đóng băng gác cổng nên 92,20% tệp sạch, 100% mã độc active trigger và tệp khóa mật khẩu không hề đụng tới OCR hay LLM. Chỉ ~7,8% ứng viên mồi ảnh/link mơ hồ mới đi qua Tầng 2 (~3 giây CPU); nếu mất mạng hoặc API lỗi, hệ thống tự rơi an toàn (fail-closed) về kết quả Tầng 1.',
  },
  {
    q: '7. Tại sao 9Router trên Hugging Face Space không bị mất tài khoản đăng nhập khi container khởi động lại?',
    a: 'Bộ giám sát production/9router_space/hf_supervisor.mjs nén và mã hóa cơ sở dữ liệu SQLite của 9Router bằng thuật toán AES-256-GCM (khóa dẫn xuất HKDF) rồi đồng bộ thành tệp state.enc lên một HF Dataset riêng tư (DrStone113/malpdf-9router-state). Khi Space khởi động lại, supervisor tự giải mã khôi phục toàn bộ trạng thái.',
  },
  {
    q: '8. Vì sao phải viết bộ đọc multipart zero-spool trong http.py thay vì dùng UploadFile mặc định?',
    a: 'UploadFile mặc định của FastAPI/Starlette ghi đệm qua SpooledTemporaryFile xuống ổ đĩa và đọc xong toàn bộ batch mới bắt đầu quét. Bộ đọc python_multipart.MultipartParser trên request.stream() giải nén gzip, băm SHA-256 tăng dần ngay trong RAM và kích hoạt quét part 1 ngay trong lúc part 2 vẫn đang tải lên, kết hợp 2 làn upload + 4 làn quét trên frontend giúp tăng tốc 1,70×–2,21×.',
  },
  {
    q: '9. Tại sao CDR bắt buộc phải dùng pikepdf sửa tại chỗ mà cấm tạo tệp PDF mới chép trang sang?',
    a: 'Tạo PDF mới hoặc rasterize sang ảnh sẽ phá vỡ font nhúng, làm mất khả năng tìm kiếm/copy văn bản và phình dung lượng. Sửa tại chỗ trên luồng byte gốc bằng pikepdf chỉ gắp đúng các khóa kích hoạt (/OpenAction, /AA, /JS, /XFA...) nên giữ trọn 100% số trang, 100% văn bản tìm kiếm được, ≥ 98,93% dung lượng và độ tương đồng ảnh SSIM = 1,00.',
  },
  {
    q: '10. Kẻ tấn công giấu lệnh Prompt Injection trong PDF có lừa được Tầng 2 không?',
    a: 'Không. Toàn bộ văn bản OCR bị lọc ký tự điều khiển và bọc trong khung dữ liệu đánh dấu nonce ngẫu nhiên kèm chỉ thị xem như dữ liệu không tin cậy; đồng thời phán quyết nâng lên MALICIOUS bắt buộc đi kèm tín hiệu tĩnh khách quan. Có sẵn tệp demo 03_bonus_qa/01_prompt_injection_resilient_toad_lure.pdf để chứng minh trực tiếp (vẫn bắt 94,55%).',
  },
  {
    q: '11. Máy Windows DEV có bao giờ chạm vào 1.600 tệp PDF mã độc MalwareBazaar không?',
    a: 'Tuyệt đối không (windows_original_pdf_count = 0). Toàn bộ 1.600 mẫu được tải qua container Linux riêng, truyền mã hóa CMS vào máy ảo REMnux, chạy trong chế độ ngắt toàn bộ card mạng (vmware.log xác minh 0 sự kiện VNET), chỉ xuất JSON số liệu đã kiểm lọc về Windows rồi hoàn nguyên về snapshot “Clean LAB”.',
  },
  {
    q: '12. Nếu phòng bảo vệ mất Wi-Fi hoặc mạng yếu thì demo xử lý thế nào?',
    a: 'Chuẩn bị 2 lớp bảo vệ: (1) phát 4G/5G từ điện thoại cho bản Hugging Face Space chính; (2) bật sẵn máy chủ dự phòng ngoại tuyến 127.0.0.1:8785 bằng script artifacts/demo_kit/start_local_fallback_server.ps1 chạy đúng lõi ONNX + RapidOCR cục bộ, mở sẵn ở Tab 2 trình duyệt để chuyển sang trong 1 giây.',
  },
];
