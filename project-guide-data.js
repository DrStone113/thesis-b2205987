// Dữ liệu cho Sổ tay kiến trúc, thuật toán và thực nghiệm — MalPDF DeepDetection.
// Mọi số liệu đối khớp trực tiếp với bản luận văn chính thức (97 trang EN / 96 trang VI), 25 slide bảo vệ (v58) và bộ kịch bản demo.

export const GUIDE_TABS = [
  { id: 'overview', slug: 'tong-quan', label: '1. Tổng quan & mô phỏng' },
  { id: 'extractor', slug: 'trich-xuat', label: '2. Trích xuất & 4 kênh' },
  { id: 'math', slug: 'cong-thuc-toan', label: '3. Công thức toán (20)' },
  { id: 'onnx', slug: 'onnx-toc-do', label: '4. ONNX Runtime & tốc độ' },
  { id: 'post-cdr', slug: 'conformal-tier2-cdr', label: '5. Conformal, Tầng 2 & CDR' },
  { id: 'lab-exp', slug: 'du-lieu-thuc-nghiem', label: '6. Thực nghiệm & đối sánh' },
  { id: 'code-deploy', slug: 'ma-nguon-trien-khai', label: '7. Cấu trúc code & triển khai' },
  { id: 'mastery', slug: 'nho-nhanh', label: '8. Đóng góp & câu hỏi ôn' },
  { id: 'full-script', slug: 'toan-bo-script', label: '9. Toàn bộ Script nói' },
];

export const HERO_KPIS = [
  { value: '42.875', label: 'Tập PDF TLSH ≥ 31', sub: 'Tách cụm chống rò rỉ mẫu gần trùng' },
  { value: '99,95%', label: 'Nội bộ (0 FP)', sub: '2.026/2.027 · B = 100 giữ 99,08%' },
  { value: '100% · 68,4%', label: 'Mã độc 2020–2026', sub: '93/93 trigger · Tầng 2: 0,913 AUC' },
  { value: '7,62 MiB', label: '3 mô hình ONNX CPU', sub: '1,66 ms lõi · 134,4 ms trọn gói' },
];

export const PROBLEM_PILLARS = [
  {
    tag: 'Khoảng trống 1 · Quét tĩnh phẳng',
    title: 'Đếm từ khóa và đặc trưng bảng dễ bị pha loãng',
    pain: 'Kẻ tấn công mã hóa tên khóa bằng hex (#XX), giấu đối tượng trong luồng nén /ObjStm hoặc ghép thêm 50–100 trang sạch (subtree grafting B = 100) làm tỷ lệ đặc trưng độc hại tụt dưới ngưỡng; trên thử nghiệm B = 100, MLP phẳng rớt xuống 26,15%, LightGBM còn 78,44%, XGBoost còn 89,91%.',
    solution: 'Bộ trích xuất 3 parser giải nén /ObjStm có biên và khôi phục #XX, kết hợp kênh 24-D ActionSubgraphIR tính trên nón nhân quả ≤ 8 bước nên ghép thêm B = 100 trang sạch không đổi vector (0,0 ULP), giữ độ nhạy 99,08% (216/218).',
    slideId: 3,
    thesisPage: 16,
  },
  {
    tag: 'Khoảng trống 2 · Đồ thị thuần cấu trúc',
    title: 'Chỉ nhìn hình dáng cây thì thiếu ngữ nghĩa nội dung và dễ báo nhầm đính kèm',
    pain: 'Các mô hình đồ thị thuần cấu trúc (như GIN hoặc đồ thị dị thường không giám sát) không đọc ngữ nghĩa script, URL hay ngữ cảnh tệp đính kèm: dễ báo nhầm bài báo khoa học arXiv có nhiều /EmbeddedFile hợp lệ và chỉ bắt được 4,34%–7,50% mã độc thực tế 2020–2026.',
    solution: 'Lấy mẫu thực nghiệm 236 nút filespec sạch thật nối cạnh tham chiếu mã 7 (đưa báo nhầm arXiv về 0/10), đồng thời ghép kênh ngữ nghĩa 28-D qua chú ý chéo giúp độ nhạy mã độc ngoài nguồn tăng 4,45×–7,69× so với 3 mô hình thuần cấu trúc độc lập.',
    slideId: 4,
    thesisPage: 18,
  },
  {
    tag: 'Khoảng trống 3 · Sandbox động nặng nề',
    title: 'Mở PDF trong trình đọc thật chậm, ngốn tài nguyên và bỏ lọt mồi không script',
    pain: 'Sandbox cần 5–30+ giây mỗi tệp cùng hàng trăm MB–GB RAM, phụ thuộc phiên bản trình đọc và vẫn bỏ lọt các mẫu lừa đảo chờ bấm chuột hoặc ảnh hóa đơn gọi điện thoại (TOAD).',
    solution: 'Chạy tĩnh 100% bằng 3 tệp ONNX 7,62 MiB trên CPU (1,662 ms lõi, 134,4 ms trọn gói), kèm tập tin cậy Mondrian Conformal, làm sạch tại chỗ bằng pikepdf (SSIM = 1,00) và nhánh Tầng 2 ONNX RapidOCR + 9Router chỉ kích hoạt chọn lọc khi cần.',
    slideId: 7,
    thesisPage: 31,
  },
];

export const PIPELINE_STAGES_META = [
  { key: 'stage12', code: 'Bước 1–2', name: 'Trích xuất 3 parser', file: 'src/malpdf/scanner/ingestion.py' },
  { key: 'stage34', code: 'Bước 3–4', name: 'PDF-TransGraph 4 kênh', file: 'production/onnx_engine.py' },
  { key: 'stage5', code: 'Bước 5', name: 'Conformal & XAI', file: 'src/malpdf/scanner/conformal.py' },
  { key: 'tier2', code: 'Tầng 2 (tùy chọn)', name: 'ONNX OCR + 9Router', file: 'src/malpdf/scanner/tier2_triage.py' },
  { key: 'stage6', code: 'Bước 6', name: 'CDR pikepdf & quét lại', file: 'src/malpdf/cdr/engine.py' },
  { key: 'result', code: 'Đầu ra', name: 'Phán quyết & giao tệp', file: 'production/web_service.py' },
];

export const PIPELINE_SCENARIOS = [
  {
    id: 'clean_arxiv',
    label: '1. PDF sạch / arXiv có đính kèm',
    fileHint: '01_clean_academic_paper.pdf (316,8 KB · 2 trang · 9.839 ký tự)',
    summaryVi: 'Tài liệu sạch và bài báo khoa học arXiv thoát ngay ở lõi tĩnh Tầng 1 trong khoảng 200 ms trên CPU cục bộ (204,3 ms trên mẫu demo 2 trang; trung vị 134,4 ms ở Bảng 19), không chạy OCR hay gọi LLM.',
    slideId: 16,
    thesisPage: 54,
    ttsVi: 'Với tài liệu khoa học sạch hoặc bài báo arXiv có tệp đính kèm hợp lệ, bộ trích xuất hoàn tất trong khoảng 200 mili-giây trên CPU cục bộ. Mạng PDF-TransGraph chấm xác suất độc hại chỉ 0,14 phần trăm nhờ lấy mẫu nút filespec thực nghiệm, tầng Mondrian Conformal chứng nhận tập đơn lành tính, tầng 2 OCR và LLM bỏ qua hoàn toàn nên không tốn chi phí gọi mô hình ngôn ngữ.',
    stages: {
      stage12: { state: 'clean', badge: 'Complete · ~204 ms', detail: 'Đọc đủ 2 trang, 0 khóa thực thi, 0 sai biệt pypdf–QPDF. Với bài báo arXiv có /EmbeddedFile, cạnh tham chiếu được gán đúng mã 7.' },
      stage34: { state: 'clean', badge: '0,14% rủi ro · BENIGN · 1,66 ms', detail: '4 nhóm đặc trưng đồng thuận lành tính, xuất xác suất độc hại đã hiệu chuẩn (0,14%) trực tiếp trên ONNX Opset 17.' },
      stage5: { state: 'clean', badge: 'Conformal {0}', detail: 'u₀(x) > 0,01 và u₁(x) ≤ 0,01 -> chứng nhận tập đơn {lành tính}. Không có nút kích hoạt nào nổi bật.' },
      tier2: { state: 'skipped', badge: 'Bỏ qua (0 OCR · 0 LLM)', detail: '92,20% tệp sạch thoát thẳng tại đây (chỉ 2,01% chạy RapidOCR cục bộ, 7,80% qua Tầng 2): FPR kho thô 8/3.127 (0,26%, +1 tệp so với Tầng 1) và FPR cụm TLSH 6/1.228 (0,49%, +0 cụm báo nhầm mới).' },
      stage6: { state: 'skipped', badge: 'Không cần làm sạch', detail: 'Giữ nguyên từng byte của tài liệu sạch.' },
      result: { state: 'clean', badge: 'An toàn · giao ngay', detail: 'Trả kết quả ngay trên Web (kể cả khi quét song song 4 tệp) hoặc cho qua cổng thư (PASSED).' },
    },
  },
  {
    id: 'active_graft',
    label: '2. Mã độc JS + nhồi 100 trang rác',
    fileHint: '02_active_trigger_js_openaction.pdf (317,3 KB · 5 khóa kích hoạt)',
    summaryVi: 'Dù bị ghép thêm B = 100 nhánh trang sạch để pha loãng, nón nhân quả 24-D vẫn giữ bất biến 0 ULP, chỉ đúng nút /OpenAction và /JS rồi làm sạch tại chỗ đạt SSIM 1,00.',
    slideId: 14,
    thesisPage: 56,
    ttsVi: 'Với tệp mang khóa kích hoạt OpenAction và JavaScript kể cả khi bị nhồi thêm 100 trang sạch, bộ trích xuất ưu tiên giữ đường đi hành động từ Catalog. Kênh ActionSubgraphIR chỉ nhìn trong nón nhân quả 8 bước nên không bị pha loãng. Tầng 1 bắt độc hại 100 phần trăm, trọng số w i chỉ đích danh nút gây hại, sau đó bộ CDR dùng pikepdf cắt sạch 5 khóa tại chỗ giữ nguyên 9.839 ký tự cùng SSIM 100 phần trăm và quét lại xác nhận điểm rủi ro giảm về 0,14 phần trăm (tập đơn lành tính).',
    stages: {
      stage12: { state: 'active', badge: '5 khóa kích hoạt', detail: 'Tách ra /OpenAction, /AA, /Names/JavaScript và mã JS thực thi. Trần 200 đỉnh luôn ưu tiên giữ trọn nhánh hành động từ /Catalog.' },
      stage34: { state: 'threat', badge: '100,00% MALICIOUS', detail: 'ActionSubgraphIR chuẩn hóa theo nón nhân quả giữ sai lệch 0,0 ULP khi ghép nhánh thụ động. Kích hoạt 4 nhóm hành vi MITRE ATT&CK.' },
      stage5: { state: 'threat', badge: 'Conformal {1} · Hit@1', detail: 'Chứng nhận tập đơn {độc hại}. Tách bạch phần giải thích mô hình (trọng số đọc w_i định vị đúng nút kích hoạt) và bảng bằng chứng tĩnh.' },
      tier2: { state: 'skipped', badge: 'Bỏ qua (Tầng 1 đã bắt)', detail: 'Tầng 1 đã chặn chắc chắn 100% nên không cần gọi OCR hay LLM.' },
      stage6: { state: 'clean', badge: 'CDR gỡ 5 khóa · SSIM 1,00', detail: 'pikepdf sửa trực tiếp trên luồng byte gốc: giữ 2/2 trang, 9.839 ký tự, 99,84% dung lượng. Quét lại độc lập xác nhận điểm độc hại chỉ còn 0,14% (tập đơn lành tính).' },
      result: { state: 'clean', badge: 'Đã làm sạch · mở tải', detail: 'Mở tải bản PDF sạch trên Web hoặc thay đính kèm sạch trong thư .eml (DISARMED_AND_QUARANTINED), lưu cách ly bản gốc.' },
    },
  },
  {
    id: 'uri_lure',
    label: '3. Mồi lừa đảo URI không script',
    fileHint: '03_phishing_uri_lure_tier1_28d.pdf (317,0 KB · 0 JavaScript)',
    summaryVi: 'Không có JavaScript hay mã khai thác, nhưng kênh ngữ nghĩa 28-D kết hợp mạng chấm điểm từ vựng URI chặn ngay ở Tầng 1 với xác suất 99,95%.',
    slideId: 16,
    thesisPage: 53,
    ttsVi: 'Với mồi lừa đảo chỉ gắn đường link URI mà không chứa JavaScript, các mô hình thuần cấu trúc cũ thường bỏ lọt. Trong hệ thống của chúng ta, mạng từ vựng URI nhẹ 186 kilobyte chấm điểm đường dẫn rồi đưa vào vector ngữ nghĩa 28 chiều qua cơ chế chú ý chéo, giúp ngay Tầng 1 bắt chính xác 99,95 phần trăm mà chưa cần gọi tới Tầng 2.',
    stages: {
      stage12: { state: 'active', badge: 'Tách liên kết URI', detail: 'Trích xuất liên kết /Annot/A/URI, kiểm tra giả mạo thương hiệu, dịch vụ rút gọn link và diện tích vùng phủ lớp bấm (≥ 35%).' },
      stage34: { state: 'threat', badge: '99,95% MALICIOUS', detail: 'Mạng từ vựng URI (36 đặc trưng) nạp tín hiệu vào vector 28-D -> chú ý chéo kéo logit vượt ngưỡng 14,61%.' },
      stage5: { state: 'threat', badge: 'Conformal {1}', detail: 'Chứng nhận tập đơn {độc hại}; gắn nhãn MITRE ATT&CK T1566.002 (Spearphishing Link).' },
      tier2: { state: 'skipped', badge: 'Bỏ qua (Tầng 1 đã bắt)', detail: 'Chặn ngay ở Tầng 1 với độ trễ < 250 ms, không tốn lượt gọi LLM.' },
      stage6: { state: 'clean', badge: 'CDR tước link lừa đảo', detail: 'Gỡ bỏ các action /URI nguy hiểm nhưng giữ nguyên liên kết học thuật và điều hướng hợp lệ.' },
      result: { state: 'threat', badge: 'Cảnh báo phishing', detail: 'Gắn nhãn liên kết lừa đảo và đề xuất làm sạch CDR trước khi mở đọc.' },
    },
  },
  {
    id: 'toad_image',
    label: '4. Hóa đơn ảnh TOAD (0 JS, 0 URI)',
    fileHint: '04_toad_invoice_ocr_llm_tier2.pdf (385,1 KB · 1 trang ảnh Norton 499 USD)',
    summaryVi: 'Điểm mù kinh điển của quét cấu trúc tĩnh: tệp chỉ là 1 bức ảnh chụp hóa đơn giả, không script, không đường link. Tầng 2 ONNX RapidOCR + 9Router bắt 94,55% ngay trên CPU mà không mở trình đọc PDF.',
    slideId: 12,
    thesisPage: 45,
    ttsVi: 'Đây là tình huống khó khi kẻ tấn công chụp phẳng hóa đơn giả Norton 499 đô la thành một tấm ảnh duy nhất, không có JavaScript và cũng không có đường link nào. Tầng 1 chấm 0,14 phần trăm vì cây đối tượng không có khóa kích hoạt, nhưng bộ lọc nhận ra trang ảnh quá ít chữ nên chuyển chọn lọc sang Tầng 2. RapidOCR trên CPU đọc ra 265 ký tự kèm số điện thoại lừa gọi lại, đóng khung văn bản trong thẻ dữ liệu ngẫu nhiên chống gài lệnh rồi đối chứng tín hiệu tĩnh qua 9Router để chốt độc hại 94,55 phần trăm mà không cần mở máy ảo sandbox.',
    stages: {
      stage12: { state: 'clean', badge: '0 JS · 0 URI · 1 ảnh phủ trang', detail: 'Không có khóa thực thi hay đường link nào trong cây đối tượng; ghi nhận chữ gốc = 0 và ảnh phủ > 85% diện tích trang.' },
      stage34: { state: 'clean', badge: 'Tầng 1: 0,14% (giữ nguyên)', detail: 'Lõi PDF-TransGraph đóng băng trả 0,14% đúng theo cấu trúc tĩnh, không bị bẻ cong bằng luật cứng.' },
      stage5: { state: 'active', badge: 'Đẩy chọn lọc sang Tầng 2', detail: 'Cổng chọn lọc nhận diện mẫu ảnh thưa chữ nghi vấn nên kích hoạt nhánh Tầng 2.' },
      tier2: { state: 'threat', badge: 'OCR 265 ký tự -> 94,55%', detail: 'PyMuPDF 150 DPI + ONNX RapidOCR đọc 265 ký tự và số gọi lại 1-888-555-0199 -> bọc nonce chống tiêm lệnh -> 9Router (độ tin cậy 0,99, callback_invoice_toad) + đối chứng tín hiệu tĩnh -> MALICIOUS.' },
      stage6: { state: 'skipped', badge: 'Thuần phân tích tĩnh', detail: 'Xử lý trọn trong RAM trên CPU phổ thông mất ~1,3–3,1 giây, không khởi chạy trình đọc PDF.' },
      result: { state: 'threat', badge: 'MALICIOUS (94,55%)', detail: 'Hiển thị tách bạch điểm Tầng 1 (0,14%), văn bản OCR và kết quả kiểm tra ngữ nghĩa Tầng 2.' },
    },
  },
  {
    id: 'eml_encrypted',
    label: '5. Email .eml kèm PDF khóa mật khẩu',
    fileHint: '03_email_encrypted_no_password.eml & 04_..._with_password_in_body.eml',
    summaryVi: 'Cổng thư RFC 5322 thử tối đa 8 mật khẩu tường minh tách từ thân thư ngay trong RAM: mở được thì quét bình thường (PASSED), không có mật khẩu thì cách ly an toàn trong ~45 ms.',
    slideId: 19,
    thesisPage: 45,
    ttsVi: 'Trên luồng thư điện tử chuẩn RFC 5322, nếu kẻ tấn công mã hóa PDF bằng mật khẩu AES-256 mà không cung cấp mật khẩu để che giấu nội dung, cổng thư không đoán bừa trên bản mã mà đóng an toàn và cách ly ngay trong 45 mili-giây. Ngược lại, nếu đơn vị gửi có ghi rõ mật khẩu trong nội dung thư, cổng thư tự tách mật khẩu, giải mã kiểm tra trong bộ nhớ rồi giao thư sạch bình thường.',
    stages: {
      stage12: { state: 'quarantine', badge: 'Khóa AES-256 (~45 ms)', detail: 'Phát hiện tệp PDF mã hóa cần mật khẩu. Bộ lọc thư quét tối đa 8 mẫu mật khẩu tường minh trong thân email.' },
      stage34: { state: 'skipped', badge: 'Không đoán trên bản mã', detail: 'Cổng vận hành khóa mật khẩu dừng suy luận trên ciphertext chưa giải mã thay vì ép mô hình đoán bừa.' },
      stage5: { state: 'quarantine', badge: 'Cảnh báo / cách ly', detail: 'Trên giao diện Web hiện cảnh báo vàng chưa kiểm tra được nội dung; trên cổng thư tự kích hoạt cách ly.' },
      tier2: { state: 'skipped', badge: 'Bỏ qua (an toàn)', detail: 'Không gửi dữ liệu mã hóa sang OCR hay LLM.' },
      stage6: { state: 'quarantine', badge: 'Thay tệp thông báo', detail: 'Không có mật khẩu: thay đính kèm bằng thông báo cách ly. Có mật khẩu “Ctu2026!Safe”: giải mã trong RAM -> quét sạch -> PASSED.' },
      result: { state: 'quarantine', badge: 'Cách ly / tự mở khóa', detail: 'Không mật khẩu -> QUARANTINED_PASSWORD_LOCKED (~45 ms). Có mật khẩu hợp lệ trong thân thư -> PASSED.' },
    },
  },
];

export const EXTRACTOR_PILLARS = [
  {
    title: '1. Trích xuất đa trình đọc & Đối chiếu trực tiếp pypdf – QPDF',
    file: 'src/malpdf/scanner/ingestion.py · static/evidence_v9.py · raw_forensic.py',
    points: [
      'Trong bộ quét trực tiếp (ingestion.py), pikepdf (lõi C++ QPDF) và pypdf đối chiếu trực tiếp số trang và khóa kích hoạt /Catalog kèm bộ quét token nhị phân thô C-regex, còn PyMuPDF (MuPDF) cung cấp góc nhìn thứ ba trong bộ trích xuất nghiên cứu đa parser và luồng dựng ảnh / OCR có trần.',
      'Bắt ngay sai lệch giữa các trình đọc khi kẻ tấn công giấu khóa độc hoặc chèn nhiều đuôi %%EOF giả (vẫn giữ 0 báo nhầm trên tệp ký số hợp lệ có 2 đuôi %%EOF).',
      'Giải nén luồng đối tượng /ObjStm dưới trần an toàn chống bom giải nén và giải mã tên khóa bị che giấu dạng mã hex #XX.',
    ],
  },
  {
    title: '2. Trần 200 đỉnh ưu tiên nhánh /Catalog',
    file: 'src/malpdf/extraction/',
    points: [
      'Giới hạn đồ thị ở tối đa 200 đỉnh nhưng luôn cấp chỗ trước cho đường đi từ /Catalog tới các nút hành động, script, form và tệp nhúng.',
      'Nhờ thứ tự ưu tiên này, ghép thêm 50–100 trang trắng không thể đẩy nút /OpenAction hay /JS ra khỏi đồ thị.',
      'Phân định rõ 3 trạng thái trích xuất: complete (đủ trong biên), partial (vượt trần/hỏng một phần nhưng còn bằng chứng) và failed (không đọc được).',
    ],
  },
  {
    title: '3. Phân tích cây cú pháp JS/XFA, codec và mã QR',
    file: 'js_semantics.py · js_intent.py · qr_scan.py',
    points: [
      'Giải rối nhiều vòng và dựng cây AST (Esprima) cho JavaScript, FormCalc, XFA XML để tách script biểu mẫu sạch khỏi mã khai thác/heap-spray.',
      'Kiểm tra luồng font và ảnh (JBIG2, JPX, SFNT Type1/CFF/WOFF, ICC) trong bộ nhớ streaming 96 MiB để bắt exploit không cần click mà không báo nhầm tài liệu dày.',
      'Giải mã QR có chọn lọc trên tối đa 6 trang bằng zxing-cpp và đo tỷ lệ vùng phủ lớp ảnh bấm chuột.',
    ],
  },
];

export const FOUR_MODALITIES = [
  {
    code: 'Kênh 1 · 23-D',
    name: 'Đồ thị dị thể có hướng (Graphormer DAG)',
    dims: 'N ≤ 200 đỉnh × 23 đặc trưng · 9 loại đỉnh · 8 quan hệ cạnh',
    why: 'Giữ nguyên mối liên kết nhân quả đối tượng nào gọi đối tượng nào trong PDF (ví dụ /Catalog → /OpenAction → /JS).',
    details: [
      '9 loại đỉnh chuẩn (0–8): Catalog (0), Pages (1), Page (2), Action (3), Annotation (4), Script (5 — gồm /JS và XFA script), Stream (6), Filespec (7), đối tượng gián tiếp khác (8).',
      '8 loại cạnh cơ bản (0–7): phân biệt rạch ròi cạnh kích hoạt hành động (mã 5) với cạnh tham chiếu tài liệu thông thường (mã 7).',
      'Mỗi đỉnh ghép 7 chỉ số vật lý/luồng byte với 16 xác suất quay về của bước đi ngẫu nhiên có hướng (RWSE), kèm bậc vào/ra, khoảng cách tới tập đích S và ma trận đường đi ngắn nhất hai chiều.',
    ],
  },
  {
    code: 'Kênh 2 · 24-D',
    name: 'ActionSubgraphIR (Nón nhân quả ≤ 8 bước)',
    dims: 'Vector cố định 24 chiều chuẩn hóa theo nón kích hoạt',
    why: 'Chống pha loãng khi bị ghép trang sạch: chỉ thống kê cấu trúc trên những đỉnh có đường đi có hướng tới nút kích hoạt trong ≤ 8 bước.',
    details: [
      'Tập nút đích có điều kiện S gồm Action (3), Script (5), và chỉ nhận thêm Filespec (7) khi trong tệp có sẵn Action hoặc Script.',
      'Hàng trăm trang sạch ghép thêm nằm ngoài vùng 8 bước này nhận cờ I_S(i) = 0 -> vector 24-D giữ nguyên từng bit (sai lệch 0,0 ULP).',
      'Giữ độ nhạy dưới tấn công ghép B = 100 ở mức 99,08% (216/218), trong khi MLP phẳng tụt xuống 26,15%.',
    ],
  },
  {
    code: 'Kênh 3 · 29-D',
    name: 'Đặc trưng thống kê cấp tệp (Tabular)',
    dims: '29 đặc trưng cấu trúc chuẩn hóa log-Robust',
    why: 'Nắm tổng quan toàn tệp (số trang, phân bố stream, entropy, bộ lọc, tỷ lệ đối tượng) và giữ dự phòng khi đồ thị bị thiếu.',
    details: [
      'Loại bỏ các cờ lỗi parser khỏi 29 đặc trưng để mạng không học đường tắt từ lỗi đọc tệp; chuẩn hóa log-center-scale khớp hoàn toàn trên tập huấn luyện.',
      'Tương tác cặp đôi (tích Hadamard) với nhánh đồ thị và nhánh Action-IR qua cổng trộn có mặt nạ (Công thức 6).',
    ],
  },
  {
    code: 'Kênh 4 · 28-D',
    name: 'Vector ngữ nghĩa hợp nhất (Cross-Attention)',
    dims: 'sem[0..27]: 22 kênh đe dọa chủ động + 6 kênh ngữ cảnh',
    why: 'Học kết hợp tín hiệu AST, URI và QR trực tiếp cùng ngữ cảnh đồ thị ngay trong mạng nơ-ron để xuất một xác suất rủi ro đã hiệu chuẩn thống nhất.',
    details: [
      '22 kênh đầu (0–21): điểm ý định AST JS/XFA, điểm mạng từ vựng URI và QR, /Launch /GoToR /3D, sai biệt parser, polyglot, bất thường codec và dấu hiệu tĩnh.',
      'Mặt nạ im lặng (zero-activity) không rẽ nhánh: khi tổng L1 của 22 kênh ≤ 10⁻⁶, độ dịch ngữ nghĩa bằng đúng 0 (0 ULP), giữ nguyên vẹn đầu ra cấu trúc.',
      'Giúp độ nhạy mã độc thực tế 2020–2026 tăng 4,45×–7,69× so với 3 mô hình thuần cấu trúc độc lập (GIN, XGBoost, Tabular MLP).',
    ],
  },
];

export const ONNX_ARCHITECTURE_PILLARS = [
  {
    badge: 'Khái niệm gốc',
    title: '1. ONNX và ONNX Runtime là gì?',
    body: 'ONNX (Open Neural Network Exchange) là định dạng trung gian đóng gói toàn bộ kiến trúc toán học và trọng số số thực float32 của mạng nơ-ron thành một đồ thị tính toán tĩnh dạng Protobuf (.onnx), độc lập khỏi thư viện huấn luyện PyTorch. ONNX Runtime (ORT) là bộ máy thực thi C++ biên dịch đồ thị đó trực tiếp xuống tập lệnh vector SIMD (AVX2 / AVX-512 / VNNI) trên CPU thông thường mà không cần GPU.',
    highlight: 'Loại bỏ hoàn toàn phụ thuộc ~2,5–3 GB của PyTorch/CUDA khi triển khai thực tế; toàn bộ 3 mô hình chỉ nặng 7,62 MiB và tốn thêm +22,33 MiB RAM (RSS).',
  },
  {
    badge: 'Đồ thị phi rẽ nhánh',
    title: '2. Vì sao bắt buộc dùng ONNX Opset 17 không rẽ nhánh (0 If / Loop / Scan)?',
    body: 'Khi dùng torch.onnx.export để xuất mạng đồ thị, nếu hàm forward() chứa câu lệnh điều kiện Python (như if len(nodes) == 0 hoặc if has_semantic), trình trace sẽ đóng băng cứng nhánh của mẫu thử hoặc sinh toán tử điều khiển động If/Loop ngăn cản việc gộp toán tử (Operator Fusion). Đề tài thay toàn bộ rẽ nhánh bằng đại số mặt nạ liên tục (cờ sẵn có m_k ∈ {0, 1}, mặt nạ im lặng m_eff ∈ {0, 1} và hằng số −10⁹ trên đỉnh đệm).',
    highlight: 'Đạt 0 toán tử If/Loop/Scan trong cả 3 tệp .onnx, giúp ONNX Runtime gộp chuỗi MatMul + Add + LayerNorm + GELU và tăng tốc lõi 3,31× (từ 5,502 ms trên PyTorch CPU xuống 1,662 ms trên ONNX CPU).',
  },
  {
    badge: 'Cắt tỉa & trục động',
    title: '3. Xử lý số đỉnh biến thiên N ≤ 200 và cắt tỉa đầu tiền huấn luyện SSL',
    body: 'Mỗi tệp PDF có số đỉnh giữ lại N khác nhau (0 ≤ N ≤ 200). Trước khi gọi ONNX, bước tiền xử lý NumPy/C tính ma trận đường đi ngắn nhất hai chiều SPD và bước đi ngẫu nhiên 16 bước RWSE rồi đóng gói theo trục động [batch_size, num_nodes]. Đồng thời, các đầu khôi phục chỉ dùng ở Pha 1 tự giám sát (SSL) được cắt bỏ khi xuất ONNX, chỉ giữ lại đúng các nhánh suy luận và 3 đầu phụ phục vụ chú ý chéo 28-D.',
    highlight: 'Giảm từ gần 1 triệu tham số lúc huấn luyện (chính xác 959.992) xuống 919.018 số thực float32 lưu trong tệp mạng chính (3,60 MiB), đồng thời xuất luôn trọng số định vị w_i và ma trận chú ý cạnh Φ ngay trong 1 lượt chạy.',
  },
  {
    badge: 'Bảo chứng số học',
    title: '4. Kiểm chứng tương đương số học PyTorch ↔ ONNX & Khóa SHA-256 Fail-Closed',
    body: 'Mọi phép toán bên trong đồ thị ONNX đều là đại số tensor hữu hạn tất định nên kết quả khớp sát bản gốc PyTorch tới sai số dấu phẩy động IEEE-754. Khi khởi động dịch vụ, bộ nạp đối chiếu mã băm SHA-256 của cả 3 tệp .onnx, tệp chuẩn hóa Median/IQR và bảng điểm hiệu chuẩn Mondrian Conformal trong onnx_manifest.json; nếu lệch dù 1 byte sẽ từ chối chạy (fail-closed).',
    highlight: 'Sai lệch logit tối đa 2,86 × 10⁻⁶; sai lệch xác suất trên 68 PDF kiểm chứng trực tiếp tối đa 1,826 × 10⁻⁹; khớp 1.586/1.586 tập quyết định Conformal trên mã độc MalwareBazaar thực tế (lệch tối đa 5,81 × 10⁻⁸).',
  },
];

export const ONNX_TENSOR_CONTRACT = [
  { idx: '01', dir: 'Đầu vào', name: 'tabular_features', shape: '[B, 29]', dtype: 'float32', role: '29 đặc trưng nội tại cấp tệp đã nén log có dấu sign(x)·ln(1+|x|) và chuẩn hóa Median/IQR (không chứa cờ lỗi parser).' },
  { idx: '02', dir: 'Đầu vào', name: 'action_ir_features', shape: '[B, 24]', dtype: 'float32', role: 'Vector 24 chiều ActionSubgraphIR thống kê mật độ đỉnh/cạnh và luồng bên trong nón nhân quả ≤ 8 bước tới tập đích S.' },
  { idx: '03', dir: 'Đầu vào', name: 'action_ir_active', shape: '[B, 1]', dtype: 'float32', role: 'Cờ khả dụng nhánh nón hành động m_c ∈ {0, 1} (bằng 1 khi đồ thị có đỉnh hợp lệ).' },
  { idx: '04', dir: 'Đầu vào', name: 'node_features', shape: '[B, N, 23]', dtype: 'float32', role: 'Ma trận đặc trưng đỉnh X: ghép 7 chỉ số kích thước/vật lý với 16 xác suất quay về của bước đi ngẫu nhiên có hướng RWSE.' },
  { idx: '05', dir: 'Đầu vào', name: 'node_types', shape: '[B, N]', dtype: 'int64', role: 'Mã loại đối tượng PDF τ_V ∈ {0..8}: Catalog (0), Pages (1), Page (2), Action (3), Annotation (4), Script (5), Stream (6), Filespec (7), Khác (8).' },
  { idx: '06', dir: 'Đầu vào', name: 'deg_features', shape: '[B, N, 2]', dtype: 'float32', role: 'Cặp bậc ra và bậc vào có hướng đã nén logarit [ln(1 + d_out), ln(1 + d_in)] của từng đỉnh.' },
  { idx: '07', dir: 'Đầu vào', name: 'node_pad_mask', shape: '[B, N]', dtype: 'float32', role: 'Mặt nạ đỉnh thực (1,0 cho đỉnh hợp lệ, 0,0 cho khe đệm); tự động suy ra cờ nhánh đồ thị m_g và che softmax bằng −10⁹.' },
  { idx: '08', dir: 'Đầu vào', name: 'spd', shape: '[B, N, N]', dtype: 'int64', role: 'Ma trận khoảng cách đường đi ngắn nhất có hướng d̄_ij ∈ {0..9} (chuyển vị spdᵀ cung cấp chiều ngược d̄_ji cho Công thức 3).' },
  { idx: '09', dir: 'Đầu vào', name: 'direct_rel', shape: '[B, N, N]', dtype: 'int64', role: 'Mã quan hệ cạnh trực tiếp r_ij ∈ {0..8} (0 là không nối trực tiếp; 1..8 ứng với 8 loại quan hệ tham chiếu cơ sở).' },
  { idx: '10', dir: 'Đầu vào', name: 'root_depth', shape: '[B, N]', dtype: 'int64', role: 'Độ sâu đường đi ngắn nhất từ nút gốc /Catalog tới từng đỉnh d_r(i) ∈ {0..9}.' },
  { idx: '11', dir: 'Đầu vào', name: 'sink_dist', shape: '[B, N]', dtype: 'int64', role: 'Khoảng cách có hướng ngắn nhất từ đỉnh i tới tập nút kích hoạt S: d̄_S(i) = min(d_S(i), 9) (Công thức 2).' },
  { idx: '12', dir: 'Đầu vào', name: 'summary_12', shape: '[B, 12]', dtype: 'float32', role: 'Vector tóm tắt toàn cục s_12 = ln(1 + count) cho 9 loại đỉnh, tổng số đỉnh, tổng số cạnh và số đỉnh cô lập (Công thức 5).' },
  { idx: '13', dir: 'Đầu vào', name: 'semantic_features', shape: '[B, 28]', dtype: 'float32', role: 'Vector ngữ nghĩa 28 chiều x_sem (22 kênh đe dọa AST JS/XFA, URI, QR, lệch parser, codec + 6 kênh ngữ cảnh xuất bản).' },
  { idx: '14', dir: 'Đầu vào', name: 'semantic_active', shape: '[B, 1]', dtype: 'float32', role: 'Cờ kích hoạt nhánh ngữ nghĩa m_sem ∈ {0, 1}; kết hợp chuẩn L1 của 22 kênh đầu để tạo mặt nạ im lặng 0 ULP.' },
  { idx: 'OUT 1', dir: 'Đầu ra', name: 'logits', shape: '[B]', dtype: 'float32', role: 'Điểm logit hợp nhất z_uni; đưa qua Công thức (7) σ(z_uni / T*) với T* = 1,12551 để ra xác suất độc hại đã hiệu chuẩn.' },
  { idx: 'OUT 2', dir: 'Đầu ra', name: 'attn_weights', shape: '[B, 3]', dtype: 'float32', role: 'Trọng số cổng hợp nhất 3 nhánh cấu trúc (g_t, g_g, g_c) ở Công thức (6), cho biết mô hình tin vào nhánh nào hơn.' },
  { idx: 'OUT 3', dir: 'Đầu ra', name: 'pair_attn', shape: '[B, N, N]', dtype: 'float32', role: 'Ma trận chú ý cặp đỉnh Φ tổng hợp từ các đầu Graphormer, dùng trích độ nổi bật của từng cạnh có hướng α_{u→v}.' },
  { idx: 'OUT 4', dir: 'Đầu ra', name: 'node_attn', shape: '[B, N]', dtype: 'float32', role: 'Trọng số cổng đọc đỉnh w_i ở Công thức (5) (∑ w_i = 1), dùng xếp hạng Top-k định vị nút gây hại ngay trong 1 lượt chạy (+0 ms).' },
];

export const ONNX_MODELS = [
  {
    name: 'PDF-TransGraph (Mạng đồ thị hợp nhất 4 kênh)',
    file: 'pdf_transgraph_v4.onnx · Opset 17 · 14 đầu vào → 4 đầu ra',
    size: '3,60 MiB',
    params: 'Gần 1 triệu tham số (959.992; 919.018 xuất ONNX)',
    latency: '1,662 ms CPU',
    desc: 'Mô hình nhị phân chính phi rẽ nhánh (0 toán tử If/Loop/Scan). Nhiệt độ T* = 1,12551, ngưỡng vận hành 0,14615, sai lệch logit tối đa so với PyTorch là 2,86 × 10⁻⁶.',
  },
  {
    name: 'Mạng đa nhãn 8 nhóm hành vi (MITRE ATT&CK)',
    file: 'multilabel_threat_net_v4.onnx · Opset 17 · 13 đầu vào → 2 đầu ra',
    size: '3,84 MiB',
    params: 'Gần 1 triệu tham số (988.721)',
    latency: '~2,04 ms CPU',
    desc: 'Ghép 3 vector cấu trúc, vector hợp nhất và 16 tín hiệu đo kiểm parser (640-D -> 256-D residual) để chấm đồng thời 8 đầu hành vi MITRE độc lập và 1 logit kiểm chứng phụ.',
  },
  {
    name: 'Mạng chấm điểm từ vựng đường dẫn URI',
    file: 'uri_lexical_head_v4.onnx · Opset 17 · 1 đầu vào → 1 đầu ra',
    size: '186,3 KiB',
    params: '~47 nghìn tham số (46.977)',
    latency: '< 0,2 ms CPU',
    desc: 'Mạng nhẹ đánh giá 36 đặc trưng từ vựng URL thuần chuỗi (t_low = 0,50, t_high = 0,991) để nạp vào vector ngữ nghĩa 28-D và phục vụ bộ tước link lừa đảo CDR.',
  },
];

export const SPEED_BREAKDOWN = {
  envNote: 'Đo trên CPU Intel Core i5-14400F, tắt GPU, batch = 1, 2 luồng ONNX Runtime (không dùng PyTorch).',
  stages: [
    {
      label: 'Mạng chính PDF-TransGraph (ONNX CPU)',
      value: '1,662 ms',
      detail: 'Nhanh hơn 3,31× so với 5,502 ms trên PyTorch cùng phần cứng; sai lệch logit tối đa 2,86 × 10⁻⁶.',
    },
    {
      label: 'Trọn 3 mạng ONNX + Mondrian Conformal',
      value: '3,87 ms (2,65%)',
      detail: 'Chiếm đúng 2,65% thời gian quét lõi; bộ trọng số 7,62 MiB chỉ tốn thêm +22,33 MiB RAM.',
    },
    {
      label: 'Trích xuất 3 parser + đồ thị + AST/QR',
      value: '133,6 ms (97,35%)',
      detail: 'Nút thắt duy nhất là đọc và giải nén PDF; tổng thời gian quét SDK từ byte thô trung vị 134,4 ms (141,7 ms trên mẫu nhồi B = 100).',
    },
    {
      label: 'Cổng thư .eml · CDR · Quét lô 4 nhân',
      value: '144,6 ms · 418,5 ms · 5,03 PDF/s',
      detail: 'Lọc thư sạch 144,6 ms (cách ly tệp khóa mật khẩu 41,8 ms); CDR + quét lại 418,5 ms; quét 3.127 PDF (2,05 GiB) đạt 5,03 PDF/giây.',
    },
  ],
  fairComparisons: [
    {
      peer: 'So với công cụ đếm từ khóa (PDFiD ~5–20 ms) & cây phẳng (XGBoost < 1 ms sau trích xuất)',
      text: 'Họ nhanh hơn ở khâu đếm thô vì không giải nén luồng /ObjStm và không dựng đồ thị tham chiếu, đổi lại dễ bỏ lọt mã nén và tụt mạnh khi bị nhồi trang sạch (MLP còn 26,15%, LightGBM 78,44%). Phần AI đồ thị của hệ thống thực tế chỉ cộng thêm 3,87 ms sau bước giải mã PDF bắt buộc.',
    },
    {
      peer: 'So với đồ thị chạy LLM trên từng đối tượng (PDFObj2Vec-GIN, ACM CCS 2025)',
      text: 'Chạy BERT để nhúng mọi từ điển font, tọa độ và bảng màu thụ động khiến chi phí CPU phình lớn theo số object. Hệ thống chỉ giữ các đỉnh ưu tiên từ /Catalog và xử lý phần mạng trong 1,662 ms.',
    },
    {
      peer: 'So với Sandbox mở trình đọc thật (5–30+ giây/tệp, tốn hàng trăm MB–GB RAM)',
      text: 'Nhanh hơn hàng chục đến hàng trăm lần, đủ đặt chặn trực tiếp (inline) trên cổng thư và web. Khi bật Tầng 2 OCR + LLM, 92,20% tệp sạch vẫn thoát ngay ở Tầng 1 (~134 ms, 0 gọi LLM); chỉ ~7,8% tệp mồi ảnh/link nghi vấn mới tốn ~1,3–3,1 giây trên CPU.',
    },
  ],
  algorithmicReasons: [
    {
      title: '1. Cắt đồ thị ưu tiên /Catalog (N ≤ 200) & co nón ≤ 8 bước',
      detail: 'Tự chú ý Transformer có độ phức tạp O(N²). Khóa cứng trần 200 đỉnh ưu tiên nhánh hành động giữ ma trận chú ý tối đa 200 × 200 dù PDF gốc có hàng nghìn object trang trí, không làm mất đường thực thi.',
    },
    {
      title: '2. Định vị đối tượng nghi vấn trong 1 lượt chạy xuôi (+0 ms)',
      detail: 'Thay vì chạy lặp hàng trăm lần che/nhiễu kiểu SHAP hay LIME, hệ thống lấy thẳng trọng số cổng đọc w_i ở Công thức (5) ngay trong lượt suy luận 1,662 ms để chỉ đúng nút gây hại (93,60%–100% Hit@1).',
    },
    {
      title: '3. Mặt nạ đại số phi rẽ nhánh cho ONNX Opset 17 (tăng tốc 3,31×)',
      detail: 'Thay câu lệnh if/else bằng mặt nạ liên tục (zero-activity 0 ULP và cờ m_k), loại sạch toán tử If/Loop/Scan để ONNX Runtime gộp toán tử vector hóa AVX2 trên CPU.',
    },
    {
      title: '4. Duyệt container lười có biên khi làm sạch pikepdf CDR',
      detail: 'Chỉ duyệt các từ điển/mảng và bỏ qua con trỏ ngược /Parent, /P, nhờ đó làm sạch được tệp dày 122.400 phần tử mảng trong 0,42–0,60 giây ngay trên RAM mà không render lại trang.',
    },
    {
      title: '5. Cổng lọc Tầng 1 chặn trước & luồng streaming zero-spool',
      detail: 'Chỉ chạy OCR tối đa 2 trang cho đúng ứng viên ảnh thưa chữ (2,01% tệp sạch dùng OCR), đồng thời trên Web vừa nhận byte upload vừa quét song song 2 làn mà không ghi tệp tạm (nhanh hơn 1,70×–2,21×).',
    },
    {
      title: '6. Bước nhảy C-Regex trên luồng cú pháp & Bộ đệm mã hóa DAG theo lô (nhanh 3,24× trên PDF lớn)',
      detail: 'Thay vòng lặp duyệt từng byte trên hàng nghìn đối tượng và luồng /ObjStm bằng biểu thức chính quy C tiền biên dịch, đồng thời lưu đệm ma trận SPD/RWSE theo chữ ký đồ thị khi chạy lô XAI occlusion, hạ thời gian quét cuốn luận văn 97 trang (8.846 object) trên Hugging Face Space từ 10.048 ms xuống 3.099 ms với sai lệch 0,0 ULP.',
    },
  ],
};

export const AUX_ONNX_CONTRACTS = [
  {
    model: 'multilabel_threat_net_v4.onnx (3,84 MiB · Opset 17)',
    inputs: '13 tensor: 12 tensor cấu trúc dùng chung với PDF-TransGraph (tabular_features [B,29] … summary_12 [B,12]) + aux_telemetry_features [B,16] float32 (16 chỉ số đo kiểm parser/script/URI/codec đã chặn biên).',
    outputs: '2 tensor: label_logits [B,8] float32 (8 đầu hành vi MITRE ATT&CK nhị phân độc lập) và mal_logit [B] float32 (đầu kiểm chứng độc hại phụ).',
  },
  {
    model: 'uri_lexical_head_v4.onnx (186,3 KiB · Opset 17)',
    inputs: '1 tensor: uri_features [B,36] float32 (36 đặc trưng từ vựng đường dẫn URL thuần chuỗi đã nén log có dấu & chuẩn hóa Median/IQR: entropy tên miền, độ sâu nhãn phụ, chữ số/ký tự lạ, TLD rủi ro, giả mạo thương hiệu).',
    outputs: '1 tensor: logits [B] float32 (điểm logit từ vựng từng URL; đi qua sigmoid hiệu chuẩn so với ngưỡng kép t_low = 0,50 và t_high = 0,991 để nạp vào kênh ngữ nghĩa 28-D và bộ tước link CDR).',
  },
];

export const TRAINING_STAGES = [
  {
    step: 'Giai đoạn 1 · Tiền huấn luyện tự giám sát (SSL)',
    meta: '6 epoch · 36.542 tệp (gồm 21.345 tệp chưa gán nhãn)',
    detail: 'Che ngẫu nhiên 25% đặc trưng tệp và 20% nút đồ thị để mạng tự khôi phục cấu trúc và căn chỉnh tương phản giữa nhánh bảng với nhánh đồ thị, tận dụng kho PDF không nhãn.',
  },
  {
    step: 'Giai đoạn 2 · Tinh chỉnh có giám sát, lấy mẫu đính kèm & phạt đơn điệu',
    meta: '24 epoch · 15.197 tệp có nhãn · EMA teacher · 5 seed (42–46)',
    detail: 'Tối ưu BCE kết hợp hàm phạt đơn điệu L_mono (Công thức 8) và lấy mẫu có hoàn lại từ 236 nút filespec sạch thật nối cạnh tham chiếu mã 7 (thay vì đệm vector 0 nối cạnh hành động mã 5), loại sạch 10/10 ca báo nhầm trên bài báo arXiv.',
  },
  {
    step: 'Giai đoạn 3 · Căn chỉnh chú ý chéo 28-D & hiệu chuẩn xác suất',
    meta: '28 epoch (khóa cứng lõi cấu trúc) · 2.152 tệp hiệu chuẩn độc lập',
    detail: 'Huấn luyện khối chú ý chéo ngữ nghĩa 28 chiều với bất biến zero-activity 0 ULP, sau đó khớp nhiệt độ T* = 1,12551 (Công thức 7) và bảng Mondrian Conformal α = 0,01 (Công thức 9–10) trên tập hiệu chuẩn độc lập.',
  },
];

export const MATH_FLOW_STEPS = [
  {
    stage: 'Chặng 1 · Chuẩn hóa & Đồ thị đầu vào',
    refs: 'Nền (A, B) + CT (1, 2)',
    summary: 'Từ luồng byte PDF, nén log-IQR 29 đặc trưng tệp, tính bước đi ngẫu nhiên có hướng 16 bước (RWSE), dựng đồ thị dị thể G ≤ 200 đỉnh và xác định nón nhân quả ngược ≤ 8 bước I_S(i) tới tập nút kích hoạt S.',
  },
  {
    stage: 'Chặng 2 · Mã hóa 3 nhánh cấu trúc & Định vị w_i',
    refs: 'Nền (C) + CT (3, 4, 5)',
    summary: 'Nhánh bảng khai triển Fourier 4 tần số; nhánh đồ thị chạy 3 lớp Graphormer có thiên lệch khoảng cách hai chiều B_ij^(ℓ,h) rồi nén qua cổng đọc w_i (vừa tạo vector đồ thị e_g vừa định vị ngay nút độc Top-k).',
  },
  {
    stage: 'Chặng 3 · Hợp nhất Hadamard & Chú ý chéo 28-D',
    refs: 'CT (6) + Nền (D)',
    summary: 'Trộn 3 nhánh cấu trúc có mặt nạ m_k kèm tích tương tác cặp ẽ_u ⊙ ẽ_v ra e_f và logit nền z_struct; sau đó cộng độ dịch ngữ nghĩa 28-D bị chặn Δz = 16·tanh(δ/16) nhân mặt nạ im lặng 0 ULP.',
  },
  {
    stage: 'Chặng 4 · Huấn luyện chống nhồi trang & Hiệu chuẩn',
    refs: 'Nền (F) + CT (7, 8)',
    summary: 'Huấn luyện với giáo viên EMA thích ứng β_t và hàm phạt đơn điệu bất đối xứng L_mono (có stopgrad) để ghép trang sạch không làm tụt điểm độc; chia logit cho nhiệt độ T* = 1,12551 để hiệu chuẩn xác suất.',
  },
  {
    stage: 'Chặng 5 · Tập tin cậy Conformal, 2 Mạng phụ & Kiểm định đầu ra',
    refs: 'CT (9, 10, 11) + Nền (E, G, H, I)',
    summary: 'Tính p-value từng lớp Mondrian u_y(x) để xuất tập dự đoán 4 trạng thái C_{0,01}(x); chạy song song mạng đa nhãn 8 hành vi MITRE (640-D → 256-D) và mạng từ vựng URI 36-D; đánh giá ECE 10 khoảng, Grad × h, SSIM ≥ 0,95 và tách cụm TLSH ≥ 31.',
  },
];

export const THESIS_EQUATIONS = [
  {
    num: 1,
    group: 'Biểu diễn đồ thị & Nón nhân quả',
    name: 'Đồ thị dị thể có hướng của tệp PDF',
    formulaHtml: 'G = (V, E, τ<sub>V</sub>, τ<sub>E</sub>, X)',
    thesisPage: 33,
    slideId: 8,
    analogyVi: 'Hãy hình dung tệp PDF như một sơ đồ nối dây: mỗi hộp đối tượng (trang văn bản, chú thích bấm chuột, lệnh tự chạy, đoạn script, tệp đính kèm) là một đỉnh trong V, mỗi mũi tên trỏ từ hộp này sang hộp kia là một cạnh có hướng trong E, còn X là bảng hồ sơ 23 con số mô tả từng đỉnh.',
    whyDesignVi: 'Không thể dùng đồ thị vô hướng không phân loại đỉnh, vì theo chuẩn PDF, một đối tượng /Action (loại 3) chỉ tự chạy khi có mũi tên có hướng từ /Catalog (loại 0) hoặc /Annotation (loại 4) gọi tới nó; đồng thời bản chất một nút Script (loại 5) khác hoàn toàn một nút Page (loại 2), luồng dữ liệu Stream (loại 6) hay nút đính kèm thụ động Filespec (loại 7).',
    workedExampleVi: 'Ví dụ trên tệp luận văn 97 trang (8.846 đối tượng thô): bộ chiếu ưu tiên giữ lại |V| = N = 181 đỉnh tính từ gốc /Catalog (gồm /Catalog loại 0, /Pages loại 1, 29 đỉnh /Page loại 2, các chú thích liên kết /Annot loại 4, các luồng nội dung /Stream loại 6 và 1 đỉnh /Filespec loại 7 nối qua cạnh tham chiếu thường mã 7), tạo ma trận X kích thước 181 × 23.',
    symbols: [
      'G: Đồ thị đối tượng dị thể có hướng biểu diễn tài liệu PDF.',
      'V: Tập đỉnh được giữ lại theo 3 tầng ưu tiên (|V| = N ≤ 200).',
      'E ⊆ V × V: Tập cạnh tham chiếu có hướng (|E| ≤ 40.000, không chứa khuyên tự trỏ).',
      'τ_V: V → {0,…,8}: Hàm gán nhãn 9 loại đối tượng PDF.',
      'τ_E: E → {0,…,7}: Hàm gán nhãn 8 loại quan hệ cạnh cơ sở (tách cạnh hành động mã 5 khỏi tham chiếu thường mã 7).',
      'X ∈ ℝ^(N×23): Ma trận đặc trưng đỉnh (7 chỉ số kích thước/cờ vật lý + 16 bước đi ngẫu nhiên RWSE).',
    ],
    qaTip: 'Hỏi: Vì sao dùng đồ thị có hướng thay vì vô hướng? -> Vì mũi tên /Catalog → /OpenAction → /JS thể hiện chiều kích hoạt nhân quả; bỏ chiều đi sẽ làm lẫn lộn đối tượng gọi thực thi với con trỏ ngược /Parent.',
  },
  {
    num: 2,
    group: 'Biểu diễn đồ thị & Nón nhân quả',
    name: 'Nón nhân quả ngược 8 bước tới nút kích hoạt',
    formulaHtml: 'd<sub>S</sub>(i) = min<sub>s∈S</sub> d<sub>G</sub>(i, s), &emsp; I<sub>S</sub>(i) = <b>1</b>[d<sub>S</sub>(i) ≤ 8]',
    thesisPage: 34,
    slideId: 8,
    analogyVi: 'Từ tập các nút có khả năng phát nổ S, ta dò ngược mũi tên tối đa 8 bước để khoanh vùng “nón nhân quả”. Chỉ những đỉnh nằm trong nón (I_S(i) = 1) mới được đưa vào thống kê ActionSubgraphIR 24 chiều; hàng trăm trang sạch ghép thêm ở nhánh khác có I_S(i) = 0 nên bị loại sạch.',
    whyDesignVi: 'Các đặc trưng thống kê toàn đồ thị (như tỷ lệ nút độc / tổng số nút) sẽ tiến về 0 khi kẻ tấn công nhồi thêm B = 100 trang sạch. Khóa phép cộng chỉ trên các đỉnh thỏa I_S(i) = 1 kèm quy tắc nạp có điều kiện vào S (nút /Filespec chỉ vào S khi trong V có sẵn nút Action hoặc Script) vừa đạt bất biến 0,0 ULP trước nhồi trang, vừa giữ an toàn cho bài báo LaTeX đính kèm thụ động.',
    workedExampleVi: 'Ví dụ mẫu mã độc 02_active_trigger: chuỗi /Catalog (đỉnh 0, loại 0) → /OpenAction (đỉnh 3, loại 3) → /JS (đỉnh 4, loại 5 thuộc S) có khoảng cách d_S = 2, 1, 0 (đều ≤ 8) nên cả 3 đều có I_S = 1. Khi kẻ tấn công ghép thêm 100 trang sạch nối từ /Pages, từ các trang đó không có mũi tên nào dẫn tới /JS (d_S = +∞ > 8 ⇒ I_S = 0), nên vector 24-D giữ nguyên từng bit (sai lệch 0,0 ULP).',
    symbols: [
      'S ⊆ V: Tập nút đích thực thi có điều kiện (gồm mọi đỉnh Action/Script; chỉ nhận thêm Filespec khi tồn tại ít nhất một đỉnh Action hoặc Script).',
      'd_G(i, s): Độ dài đường đi có hướng ngắn nhất từ đỉnh i tới đỉnh đích s (bằng +∞ nếu không tới được).',
      'd_S(i): Khoảng cách có hướng ngắn nhất từ đỉnh i tới tập kích hoạt S (khi đưa vào mạng được chặn trần d̄_S(i) = min(d_S(i), 9)).',
      '1[·]: Hàm chỉ thị nhận giá trị 1 nếu mệnh đề trong ngoặc đúng và 0 nếu sai.',
      'I_S(i) ∈ {0, 1}: Cờ xác định đỉnh i có nằm trong nón nhân quả ngược bán kính H = 8 hay không.',
    ],
    qaTip: 'Hỏi: Con số 8 bước lấy từ đâu? -> Đủ bao trùm chuỗi tham chiếu thực tế dài nhất từ /Catalog qua /Pages → /Page → /Annots → /Widget → /AA → /Action → /JS trong chuẩn PDF mà vẫn cắt gọn toàn bộ nhánh trang trí.',
  },
  {
    num: 3,
    group: 'Mạng Graphormer có hướng & Cổng đọc',
    name: 'Độ lệch cấu trúc hai chiều và quan hệ cạnh (Directional SPD Bias)',
    formulaHtml: 'B<sub>ij</sub><sup>(ℓ,h)</sup> = b<sub>fwd</sub><sup>(ℓ,h)</sup>(d̄<sub>ij</sub>) + b<sub>rev</sub><sup>(ℓ,h)</sup>(d̄<sub>ji</sub>) + b<sub>edge</sub><sup>(ℓ,h)</sup>(r<sub>ij</sub>)',
    thesisPage: 37,
    slideId: 9,
    analogyVi: 'Transformer thông thường coi các đỉnh như một túi từ không có thứ tự nối dây. Công thức (3) bơm bản đồ đường đi của PDF trực tiếp vào từng đầu chú ý thông qua 3 bảng tra cứu học được: từ i đi tới j bao xa, từ j quay lại i bao xa, và hai đỉnh nối trực tiếp bằng loại cạnh gì.',
    whyDesignVi: 'Graphormer truyền thống thiết kế cho phân tử hóa học vô hướng nên d_ij = d_ji (chỉ có 1 bảng khoảng cách). Trên PDF, chiều đi /Catalog → /OpenAction mang ý nghĩa kích hoạt hoàn toàn ngược với con trỏ ngược /Page → /Parent → /Pages; tách riêng hai bảng b_fwd(d̄_ij) và b_rev(d̄_ji) ở từng lớp ℓ ∈ {1,2,3} và đầu h ∈ {1,2,3,4} cho phép một đầu chuyên dò xuôi dòng thực thi và đầu khác chuyên dò ngược ngữ cảnh cha.',
    workedExampleVi: 'Ví dụ đỉnh i là /Catalog và đỉnh j là nút /JS (cách 2 bước xuôi /Catalog → /OpenAction → /JS, không có đường quay ngược): khi đó d̄_ij = 2, d̄_ji = 9 (không tới được), r_ij = 0 (không nối trực tiếp). Đầu chú ý tra 3 con số vô hướng b_fwd(2) + b_rev(9) + b_edge(0) (ví dụ +1,85 − 0,40 + 0,00 = +1,45) để cộng ưu tiên mạnh cho cặp (/Catalog, /JS).',
    symbols: [
      'B_ij^(ℓ,h) ∈ ℝ: Độ lệch chú ý cấu trúc có hướng từ đỉnh i sang đỉnh j tại lớp ℓ ∈ {1,2,3}, đầu h ∈ {1,2,3,4}.',
      'd̄_ij = min(d_G(i, j), 9): Khoảng cách đường đi ngắn nhất chiều đi i → j (nhóm 9 đại diện cho > 8 bước hoặc không có đường đi).',
      'd̄_ji = min(d_G(j, i), 9): Khoảng cách đường đi ngắn nhất chiều ngược j → i.',
      'r_ij ∈ {0,…,8}: Mã cạnh trực tiếp từ i sang j (0 nếu không có cạnh trực tiếp; 1..8 ứng với τ_E(i,j) + 1).',
      'b_fwd^(ℓ,h), b_rev^(ℓ,h), b_edge^(ℓ,h): Các bảng tham số vô hướng học được riêng cho mỗi lớp và mỗi đầu chú ý.',
    ],
    qaTip: 'Hỏi: Khác gì Graphormer gốc và GNN truyền thông điệp (GIN)? -> Khác Graphormer gốc ở chỗ bất đối xứng hai chiều (d̄_ij ≠ d̄_ji), và vượt GIN ở chỗ chỉ cần 1 lớp là đỉnh /Catalog nhìn thấy trực tiếp đỉnh /JS cách nhiều bước mà không bị nghẽn cổ chai (over-squashing).',
  },
  {
    num: 4,
    group: 'Mạng Graphormer có hướng & Cổng đọc',
    name: 'Trọng số tự chú ý toàn cục có thiên lệch cấu trúc',
    formulaHtml: 'α<sub>ij</sub><sup>(ℓ,h)</sup> = softmax<sub>j</sub>( (q<sub>i</sub><sup>(ℓ,h)</sup> · k<sub>j</sub><sup>(ℓ,h)</sup>) / √d<sub>k</sub> + B<sub>ij</sub><sup>(ℓ,h)</sup> )',
    thesisPage: 38,
    slideId: 9,
    analogyVi: 'Mỗi đỉnh i phát đi một câu hỏi q_i và so khớp với thẻ khóa k_j của mọi đỉnh j khác; điểm khớp nội dung (q_i · k_j)/√d_k được cộng thẳng với điểm quan hệ đường đi B_ij rồi chuẩn hóa softmax thành tỷ lệ phần trăm chú ý α_ij.',
    whyDesignVi: 'Chia cho √d_k = √32 ≈ 5,657 giữ cho phương sai của tích vô hướng không phình lớn làm bão hòa hàm softmax (tránh triệt tiêu đạo hàm). Với các vị trí đệm (vượt quá số đỉnh thực N của tệp), trước khi lấy softmax mạng cộng mặt nạ −10⁹ để α_ij trên khe đệm bằng đúng 0.',
    workedExampleVi: 'Ví dụ với chiều ẩn 128 chia đều cho 4 đầu chú ý ⇒ d_k = 32. Nếu tích nội dung q_i · k_j = 6,8 ⇒ 6,8 / √32 = +1,20; cộng thêm thiên lệch đường đi B_ij = +1,45 ở Công thức (3) được logit chú ý +2,65, cao vượt trội so với một trang văn bản không liên quan (logit −0,90), giúp α_ij tập trung năng lượng vào đúng mắt xích độc hại.',
    symbols: [
      'α_ij^(ℓ,h) ∈ [0, 1]: Trọng số chú ý chuẩn hóa mà đỉnh i phân bổ cho đỉnh j (∑_{j=1..N} α_ij^(ℓ,h) = 1).',
      'q_i^(ℓ,h), k_j^(ℓ,h) ∈ ℝ^32: Vector truy vấn (Query) và khóa (Key) chiếu tuyến tính từ trạng thái đỉnh sau Pre-LayerNorm.',
      'd_k = 32: Chiều không gian của mỗi đầu chú ý (128 / 4 đầu = 32).',
      'B_ij^(ℓ,h): Thiên lệch cấu trúc có hướng từ Công thức (3).',
    ],
    qaTip: 'Hỏi: Độ phức tạp O(N²) của tự chú ý toàn cục có làm nghẽn CPU không? -> Không, nhờ bước chiếu ưu tiên khóa cứng N ≤ 200 nên ma trận chú ý tối đa chỉ 200 × 200 = 40.000 phần tử, chạy trọn 3 lớp trong 1,662 ms trên CPU.',
  },
  {
    num: 5,
    group: 'Mạng Graphormer có hướng & Cổng đọc',
    name: 'Gộp đồ thị có cổng đọc & Định vị đối tượng gây hại 1 lượt',
    formulaHtml: 'w<sub>i</sub> = softmax<sub>i</sub>(g<sub>gate</sub>(h<sub>i</sub>)), &emsp; e<sub>g</sub> = Proj<sub>128</sub>([ ∑<sub>i=1..N</sub> w<sub>i</sub> h<sub>i</sub> ∥ max<sub>1≤i≤N</sub> h<sub>i</sub> ∥ s<sub>12</sub> ])',
    thesisPage: 38,
    slideId: 9,
    analogyVi: 'Để nén N đỉnh (số lượng thay đổi tùy tệp) thành đúng 1 vector 128 chiều e_g, mạng dùng cổng g_gate chấm điểm nổi bật w_i cho từng đỉnh, rồi ghép chung 3 góc nhìn: trung bình có trọng số theo w_i, đỉnh cực đại từng chiều (max-pooling) và bản kiểm kê quy mô đồ thị 12 chiều s_12.',
    whyDesignVi: 'Nếu chỉ lấy trung bình đều (mean pooling), 1 nút độc sẽ bị chìm nghỉm giữa 199 nút trang sạch. Sự kết hợp giữa tổng có trọng số ∑ w_i h_i + cực đại max_i h_i giúp giữ trọn gai tín hiệu độc đơn lẻ, đồng thời chính vector trọng số w_i trở thành thước đo định vị đối tượng pháp y có sẵn ngay trong 1 lượt chạy xuôi (+0 ms, không cần huấn luyện lại hay chạy lặp SHAP/LIME).',
    workedExampleVi: 'Kiểm tra chiều kích thước khớp tuyệt đối: tổng chú ý ∑ w_i h_i có 128 chiều; cực đại max_i h_i có 128 chiều; vector kiểm kê logarit s_12 có 12 chiều ⇒ ghép nối [128 ∥ 128 ∥ 12] = 268 chiều, đi qua lớp tuyến tính Proj_128 + LayerNorm + GELU tạo ra đúng e_g ∈ ℝ^128. Trên mẫu thực tế có 12–16 liên kết nhiễu, đỉnh có w_i lớn nhất chỉ trúng nút gây hại đạt Hit@1 = 93,60% (12/12 mẫu đa đích thực).',
    symbols: [
      'h_i ∈ ℝ^128: Biểu diễn ngữ cảnh cuối cùng của đỉnh i sau 3 lớp Graphormer.',
      'g_gate: Mạng cổng 2 lớp dùng hàm kích hoạt tanh chấm điểm quan trọng cho từng đỉnh thực.',
      'w_i ∈ [0, 1]: Trọng số đọc chuẩn hóa trên các đỉnh hợp lệ (∑_{i=1..N} w_i = 1), dùng xếp hạng Top-k nút nghi vấn.',
      's_12 ∈ ℝ^12: Vector ln(1 + đếm) gồm 9 loại đỉnh, tổng số đỉnh, tổng số cạnh và số đỉnh cô lập.',
      '∥: Phép ghép nối vector (128 + 128 + 12 = 268 chiều) trước khi chiếu về e_g ∈ ℝ^128.',
    ],
    qaTip: 'Hỏi: Vì sao phải ghép thêm s_12 vào trước Proj_128? -> Vì cả softmax pooling lẫn max pooling đều bất biến theo quy mô (không phân biệt đồ thị 3 đỉnh hay 180 đỉnh); s_12 trả lại thông tin quy mô logarit cho bộ phân loại.',
  },
  {
    num: 6,
    group: 'Hợp nhất đa nhánh & Hiệu chuẩn xác suất',
    name: 'Hợp nhất đa nhánh có mặt nạ khả dụng & Tương tác cặp Hadamard',
    formulaHtml: 'ẽ<sub>k</sub> = m<sub>k</sub> LayerNorm<sub>k</sub>(e<sub>k</sub>), &ensp; s = ∑<sub>k∈{t,g,c}</sub> g<sub>k</sub> ẽ<sub>k</sub>, &ensp; p = (∑<sub>(u,v)∈P</sub> Proj<sub>pair</sub>(ẽ<sub>u</sub> ⊙ ẽ<sub>v</sub>)) / max(1, |P|), &ensp; e<sub>f</sub> = Proj<sub>out</sub>([s ∥ p])',
    thesisPage: 39,
    slideId: 9,
    analogyVi: 'Ba chuyên gia cấu trúc — cấp tệp (t), đồ thị (g) và nón hành động (c) — cùng họp lại. Nếu PDF bị hỏng cú pháp nặng không dựng được đồ thị (m_g = m_c = 0), mặt nạ tự động tắt hẳn các nhánh khuyết để không bơm rác vào mạng; khi có từ 2 nhánh trở lên, tích từng phần tử ẽ_u ⊙ ẽ_v đo sự đồng thuận chéo giữa chúng.',
    whyDesignVi: 'Nhiều bộ phân tích tĩnh bị sập hoặc đoán sai khi gặp mã độc cố ý làm hỏng bảng xref khiến đồ thị rỗng. Nhân m_k ngay sau LayerNorm đảm bảo nhánh vắng mặt bằng đúng vector 0, cổng softmax có mặt nạ g_k dồn 100% trọng số về nhánh bảng còn sống (g_t = 1), và mẫu số max(1, |P|) ngăn lỗi chia cho 0 khi tập cặp nhánh hoạt động P rỗng — giữ đồ thị ONNX hoàn toàn không cần lệnh if.',
    workedExampleVi: 'Trường hợp 1 (tệp bình thường đủ cả 3 nhánh m_t = m_g = m_c = 1): tập cặp P = {(t,g), (t,c), (g,c)} có |P| = 3 cặp tương tác, mẫu số max(1, 3) = 3. Trường hợp 2 (tệp mã độc hỏng cấu trúc không có đồ thị: m_t = 1, m_g = m_c = 0): |P| = 0 ⇒ p = 0 / max(1, 0) = 0, s = 1·ẽ_t, mạng suy giảm an toàn về nhánh bảng (bắt đúng 910/910 mã độc trích xuất chưa trọn vẹn ở Bảng 3.3, 0 báo nhầm).',
    symbols: [
      'k ∈ {t, g, c}: Chỉ số 3 nhánh cấu trúc: bảng cấp tệp (t), đồ thị (g) và nón nhân quả Action-IR (c).',
      'm_k ∈ {0, 1}: Mặt nạ khả dụng của nhánh k (m_c = 1 khi và chỉ khi m_g = 1).',
      'ẽ_k ∈ ℝ^128: Biểu diễn nhánh k đã chuẩn hóa LayerNorm và triệt tiêu về 0 nếu khuyết.',
      'g_k ∈ [0, 1]: Trọng số cổng softmax có che mặt nạ (g_k = 0 khi m_k = 0, tổng các nhánh bật bằng 1).',
      'P = {(u,v) ∈ {(t,g),(t,c),(g,c)} : m_u = m_v = 1}: Tập các cặp nhánh cùng hoạt động.',
      '⊙: Phép nhân từng phần tử (Hadamard) đo mức cộng hưởng đặc trưng giữa hai nhánh.',
      'e_f ∈ ℝ^128: Vector hợp nhất cấu trúc 128 chiều (chiếu từ [s ∥ p] ∈ ℝ^256).',
    ],
    qaTip: 'Hỏi: Tích Hadamard ẽ_u ⊙ ẽ_v mang lại lợi ích gì hơn so với chỉ cộng tuyến tính s = ∑ g_k ẽ_k? -> Phép cộng s chỉ lấy trung bình từng nhánh rời rạc, còn ẽ_u ⊙ ẽ_v bắt trực tiếp tương tác bậc hai (ví dụ: entropy cấp tệp cao ĐỒNG THỜI nằm đúng trong nón nhân quả 8 bước).',
  },
  {
    num: 7,
    group: 'Hợp nhất đa nhánh & Hiệu chuẩn xác suất',
    name: 'Hiệu chuẩn xác suất hậu nghiệm bằng co giãn nhiệt độ (Temperature Scaling)',
    formulaHtml: 'p<sub>cal</sub>(y = 1 ∣ x) = σ( z(e<sub>f</sub>) / T<sup>*</sup> ), &emsp; T<sup>*</sup> > 0',
    thesisPage: 40,
    slideId: 11,
    analogyVi: 'Mạng sâu hiện đại thường “tự tin thái quá” (đẩy điểm logit ra rất xa khiến xác suất dính sát 0% hoặc 100%). Chia logit cho một hằng số nhiệt độ dương T* = 1,12551 giúp kéo xác suất về đúng tần suất rủi ro thực tế ngoài đời để phục vụ tầng Conformal.',
    whyDesignVi: 'Khác với Platt Scaling hai tham số hay Isotonic Regression có thể làm xáo trộn nhẹ hoặc quá khớp, chia cho đúng một vô hướng dương duy nhất T* > 0 là phép biến đổi đồng biến nghiêm ngặt: bảo toàn 100% thứ hạng mọi tệp PDF (ROC-AUC và PR-AUC giữ nguyên tuyệt đối), không làm thay đổi mô hình đã đóng băng mà vẫn tối ưu hàm hợp lý cực đại (NLL) trên tập hiệu chuẩn.',
    workedExampleVi: 'Giả sử tệp x có logit hợp nhất z = 2,251: nếu chưa hiệu chuẩn thì σ(2,251) = 1 / (1 + e^(−2,251)) = 90,47%. Sau khi chia nhiệt độ T* = 1,12551 (khớp trên 2.152 PDF hiệu chuẩn độc lập): z / T* = 2,000 ⇒ p_cal(y = 1 | x) = σ(2,000) = 88,08% (và xác suất lành tính p_cal(y = 0 | x) = 1 − 0,8808 = 11,92%). Với tệp sạch có z = −7,38 ⇒ p_cal = σ(−7,38 / 1,12551) = 0,14%.',
    symbols: [
      'z(e_f) ∈ ℝ: Điểm logit hợp nhất đầu ra (bằng đúng logit cấu trúc ở 0 ULP khi kênh ngữ nghĩa 28-D không có sự kiện kích hoạt).',
      'T* > 0: Hệ số nhiệt độ tối ưu cực tiểu hóa Binary NLL trên 2.152 tệp hiệu chuẩn (seed 42: T* = 1,12551).',
      'σ(u) = 1 / (1 + e^(−u)): Hàm logistic sigmoid ánh xạ số thực sang khoảng mở (0, 1).',
      'p_cal(y = 1 | x): Xác suất độc hại đã hiệu chuẩn (so với ngưỡng vận hành τ = 0,14615).',
    ],
    qaTip: 'Hỏi: Tại sao ngưỡng quyết định τ lại là 0,14615 (14,61%) chứ không phải 0,50? -> τ được chọn tự động trên tập hiệu chuẩn tại trung điểm của khoảng phẳng F1-macro rộng nhất trong (0; 0,50], ưu tiên bắt sát mã độc trong khi vẫn giữ 0/898 báo nhầm nội bộ.',
  },
  {
    num: 8,
    group: 'Huấn luyện bền vững chống nhồi trang',
    name: 'Hàm phạt đơn điệu bất đối xứng chống tấn công ghép nhánh sạch',
    formulaHtml: 'L<sub>mono</sub> = 𝔼<sub>y=1</sub>[ ( max( 0, stopgrad(σ(z<sub>G</sub>)) − σ(z<sub>G<sup>+</sup></sub>) ) )<sup>2</sup> ]',
    thesisPage: 41,
    slideId: 11,
    analogyVi: 'Nguyên lý đơn điệu của bài toán: về mặt bản chất, một tệp đã chứa mã khai thác G thì khi kẻ tấn công chèn thêm các trang văn bản sạch để tạo thành G+, mã độc bên trong vẫn còn nguyên. Trong lúc huấn luyện, hễ điểm dự đoán tụt xuống thấp hơn mốc gốc là mạng chịu phạt bình phương phần độ tụt đó để hạn chế pha loãng (còn bất biến đại số cứng trên mọi nhánh là hướng phát triển tiếp theo).',
    whyDesignVi: 'Có 2 chi tiết toán học sống còn: (1) Hàm bản lề một phía max(0, ·) chỉ phạt khi điểm bản ghép G+ TỤT THẤP HƠN bản gốc G (nếu điểm G+ giữ nguyên hoặc cao hơn thì phạt bằng 0); (2) Toán tử chặn đạo hàm stopgrad(·) khóa cứng mốc σ(z_G) như một hằng số mục tiêu — nếu thiếu stopgrad, thuật toán hạ gradient sẽ “ăn gian” bằng cách kéo tụt luôn điểm của tệp mã độc gốc z_G xuống thấp cho bằng z_{G+} để L_mono = 0, phá hỏng độ nhạy phát hiện!',
    workedExampleVi: 'Ví dụ trong lúc huấn luyện trên một mẫu mã độc (y = 1): bản gốc được chấm σ(z_G) = 0,96 (khóa stopgrad). Nếu sau khi ghép 64 đỉnh sạch thành G+, mạng bị loãng và chỉ chấm σ(z_{G+}) = 0,76 ⇒ độ tụt là 0,96 − 0,76 = 0,20 > 0 ⇒ chịu phạt L_mono = (0,20)² = 0,04, ép đạo hàm chỉ đẩy z_{G+} tăng lên. Ngược lại nếu σ(z_{G+}) = 0,97 ≥ 0,96 ⇒ max(0, −0,01) = 0 ⇒ không phạt.',
    symbols: [
      'G, G+: Đồ thị mã độc gốc và biến thể đã bị ghép thêm các cây con / đỉnh lành tính thụ động.',
      'z_G, z_{G+}: Điểm logit dự đoán trên đồ thị gốc và đồ thị bị ghép nhánh.',
      '𝔼_{y=1}[·]: Kỳ vọng tính trên các mẫu huấn luyện có nhãn thật là độc hại (y = 1; với y = 0 có hạng tử đối xứng chặn tăng điểm giả).',
      'stopgrad(·): Toán tử ngắt lan truyền ngược đạo hàm qua nhánh điểm gốc.',
      'L_mono: Tổn thất đơn điệu cộng vào hàm mục tiêu cho cả đầu hợp nhất lẫn đầu phụ nhánh đồ thị.',
    ],
    qaTip: 'Hỏi: Đã có nón nhân quả 8 bước ở Công thức (2) rồi, vì sao vẫn cần thêm L_mono ở Công thức (8)? -> Vì Công thức (2) giữ bất biến cho nhánh Action-IR 24-D, còn nhánh Graphormer toàn cục và nhánh bảng 29-D vẫn nhìn thấy tổng số trang tăng lên; hàm phạt L_mono trong lúc huấn luyện dạy cổng hợp nhất hạn chế hạ điểm khi quy mô tệp phình to.',
  },
  {
    num: 9,
    group: 'Định lượng bất định Mondrian Conformal & Đánh giá',
    name: 'Điểm bất tương thích & Trị số p theo từng lớp (Mondrian p-value)',
    formulaHtml: 'A(x, y) = 1 − p<sub>cal</sub>(y ∣ x), &emsp; u<sub>y</sub>(x) = ( 1 + |{ i ∈ I<sub>y</sub> : A(x<sub>i</sub>, y) ≥ A(x, y) }| ) / ( |I<sub>y</sub>| + 1 )',
    thesisPage: 44,
    slideId: 11,
    analogyVi: 'Để kiểm tra giả thuyết “tệp mới x thuộc lớp y”, ta đo độ lệch A(x, y) rồi đếm xem trong kho mẫu chuẩn cùng lớp I_y đã biết chắc nhãn có bao nhiêu phần trăm mẫu còn “lạ hơn hoặc lạ bằng” tệp x. Tỷ lệ phần trăm đó chính là trị số p-value u_y(x).',
    whyDesignVi: 'Gọi là Mondrian (phân hoạch theo lớp) vì tập hiệu chuẩn 2.152 tệp được chia tách thành kho lành I_0 (|I_0| = 1.023 tệp) và kho độc I_1 (|I_1| = 1.129 tệp). Dưới giả thiết khả hoán trong từng lớp (within-class exchangeability), tập dự đoán C_α(x) bao phủ nhãn thật với xác suất P(Y ∈ C_α(X) | Y = y) ≥ 1 − α = 99% độc lập cho từng lớp y ∈ {0, 1} bất chấp mất cân bằng lớp (cho phép từ chối phán cứng qua tập {0, 1} hoặc ∅; lưu ý khi dữ liệu trượt phân phối mạnh như mã độc mới xuất hiện sau huấn luyện thì giả thiết khả hoán không còn giữ nguyên). Số hạng +1 ở tử và mẫu tính cả tệp x đang xét và đảm bảo u_y(x) > 0.',
    workedExampleVi: 'Thay số thực tế với tệp sạch có p_cal(y = 1 | x) = 0,0014 (tức p_cal(y = 0 | x) = 0,9986): (1) Xét lớp Lành y = 0: độ lạ A(x, 0) = 1 − 0,9986 = 0,0014 (rất thấp); giả sử trong 1.023 tệp lành chuẩn có 890 tệp có A ≥ 0,0014 ⇒ u_0(x) = (1 + 890) / (1.023 + 1) = 891 / 1.024 = 0,870 > 0,01 (chấp nhận lớp 0). (2) Xét lớp Độc y = 1: độ lạ A(x, 1) = 1 − 0,0014 = 0,9986 (cực kỳ lạ so với mã độc); trong 1.129 tệp độc chuẩn chỉ có 0 tệp nào lạ đến mức đó ⇒ u_1(x) = (1 + 0) / (1.129 + 1) = 1 / 1.130 = 0,00088 ≤ 0,01 (bác bỏ lớp 1).',
    symbols: [
      'y ∈ {0, 1}: Nhãn giả thuyết đang kiểm định (0 = lành tính, 1 = độc hại).',
      'A(x, y) = 1 − p_cal(y | x): Điểm bất tương thích (cụ thể A(x, 0) = p_cal(y = 1 | x) và A(x, 1) = 1 − p_cal(y = 1 | x)).',
      'I_y: Tập chỉ số các tệp trong tập hiệu chuẩn độc lập mang nhãn thật y (|I_0| = 1.023, |I_1| = 1.129).',
      'u_y(x) ∈ (0, 1]: Trị số p Mondrian hữu hạn mẫu đo độ phù hợp của x đối với lớp y.',
    ],
    qaTip: 'Hỏi: Định lý Conformal có cần giả sử xác suất của mạng tuân theo phân phối chuẩn Gauss không? -> Hoàn toàn không (distribution-free): bảo chứng độ phủ theo lớp P(Y ∈ C_α(X) | Y = y) ≥ 1 − α đúng trong mẫu hữu hạn với mọi phân phối miễn là thỏa tính khả hoán trong từng lớp y.',
  },
  {
    num: 10,
    group: 'Định lượng bất định Mondrian Conformal & Đánh giá',
    name: 'Tập dự đoán Mondrian Conformal 4 trạng thái ở mức α = 0,01',
    formulaHtml: 'C<sub>α</sub>(x) = { y ∈ {0, 1} : u<sub>y</sub>(x) > α }, &emsp; α = 0,01',
    thesisPage: 44,
    slideId: 11,
    analogyVi: 'Giữ lại tất cả các nhãn lớp y có p-value u_y(x) vượt ngưỡng ý nghĩa α = 0,01 (tương ứng độ tin cậy danh nghĩa 99%). Thay vì ép mô hình lúc nào cũng phải phán 1 trong 2 nhãn, tập C_α(x) cho phép mô hình tự biết khi nào nó chắc chắn và khi nào tệp nằm ngoài vùng hiểu biết.',
    whyDesignVi: 'Một ngưỡng cắt nhị phân đơn thuần không thể phân biệt giữa “tệp nằm ở ranh giới lưỡng lự 50/50” với “tệp dị dạng trượt phân phối chưa từng gặp”. Vì u_0(x) và u_1(x) được kiểm định độc lập với α = 0,01, phép lọc {y : u_y(x) > 0,01} tự nhiên sinh ra đúng 2² = 4 tổ hợp vận hành rõ nghĩa cho cổng bảo mật doanh nghiệp.',
    workedExampleVi: 'Từ ví dụ ở Công thức (9) có u_0(x) = 0,870 > 0,01 và u_1(x) = 0,00088 ≤ 0,01 ⇒ C_{0,01}(x) = {0} (tập đơn Lành tính). Thực nghiệm quan sát được: trên 2.027 tệp kiểm thử nội bộ, cả 1.980/1.980 tập đơn đều chuẩn xác (47 tệp vào tập rỗng); trên 3.558 tệp sạch ngoài nguồn, tỷ lệ tập đơn {lành tính} quan sát được là 3.545/3.558 (99,63%, chỉ 7 = 0,20% nhầm tập đơn độc hại và 6 tệp từ chối); trên MalwareBazaar có 29/1.303 cụm trượt phân phối rơi vào tập rỗng ∅ để chuyển kiểm tra thứ cấp.',
    symbols: [
      'α = 0,01: Mức sai số mục tiêu tối đa cho từng lớp (tương ứng bảo chứng độ phủ danh nghĩa 1 − α = 99%).',
      'C_α(x) = {0}: Tập đơn chứng nhận lành tính (cho qua an toàn).',
      'C_α(x) = {1}: Tập đơn chứng nhận độc hại (chặn / đưa vào làm sạch CDR).',
      'C_α(x) = {0, 1}: Tập kép vùng biên mơ hồ (cả hai lớp đều chưa thể bác bỏ).',
      'C_α(x) = ∅: Tập rỗng lệch phân phối ngoại lai (bác bỏ cả hai lớp đã học -> cảnh báo kiểm tra bổ sung).',
    ],
    qaTip: 'Hỏi: Tại sao một tệp chỉ có một xác suất p_cal mà lại sinh ra được tập rỗng ∅? -> Khi p_cal rơi vào khe hẹp ở giữa nơi các mẫu sạch hiệu chuẩn đều có điểm thấp hơn hẳn (u_0 ≤ 0,01) VÀ các mẫu độc hiệu chuẩn lại đều có điểm cao hơn hẳn (u_1 ≤ 0,01), cả hai giả thuyết đều bị bác bỏ ở mức 99%!',
  },
  {
    num: 11,
    group: 'Định lượng bất định Mondrian Conformal & Đánh giá',
    name: 'Sai số hiệu chuẩn kỳ vọng 10 khoảng (10-Bin ECE)',
    formulaHtml: 'ECE = ∑<sub>m=1..10</sub> ( |B<sub>m</sub>| / n ) · | ȳ<sub>m</sub> − p̄<sub>m</sub> |',
    thesisPage: 50,
    slideId: 15,
    analogyVi: 'Thước đo xem con số phần trăm mô hình báo ra có “nói lời giữ lấy lời” hay không: chia đoạn [0%, 100%] thành 10 ngăn đều nhau (0–10%, …, 90–100%), so độ chênh giữa tỷ lệ mã độc thật ȳ_m và xác suất trung bình mô hình báo p̄_m trong từng ngăn rồi tính trung bình có trọng số theo số lượng tệp.',
    whyDesignVi: 'ROC-AUC chỉ đo khả năng xếp hạng cao-thấp (nếu nén hết xác suất về [0,49; 0,51] thì ROC-AUC vẫn bằng 0,999 dù độ lớn xác suất bị biến dạng). ECE 10 khoảng là phép kiểm chứng gộp trên tập kiểm thử nội bộ (n = 2.027) để xác nhận xác suất sau hiệu chuẩn nhiệt độ bám sát tần suất thực nghiệm trong từng khoảng xác suất, bổ trợ cho cơ chế cắt ngưỡng xếp hạng hữu hạn mẫu của Mondrian Conformal.',
    workedExampleVi: 'Giả sử đánh giá n = 2.027 tệp: ngăn B_1 [0; 0,1) chứa |B_1| = 898 tệp với xác suất báo trung bình p̄_1 = 0,0015 và tỷ lệ độc thực tế ȳ_1 = 1/898 = 0,0011 ⇒ đóng góp sai số (898 / 2.027)·|0,0011 − 0,0015| = 0,00018. Cộng đủ 10 ngăn, PDF-TransGraph đạt ECE = 0,00117 ở seed 42 (trung bình 5 seed: 0,00160 ± 0,00053, tức lệch trung bình chỉ ~0,16 điểm phần trăm!).',
    symbols: [
      'm ∈ {1,…,10}: Chỉ số 10 khoảng xác suất có độ rộng đều 0,1 trên đoạn [0, 1].',
      'B_m: Tập con các tệp kiểm thử có xác suất dự đoán rơi vào khoảng thứ m (khoảng rỗng |B_m| = 0 đóng góp 0).',
      'n = ∑_{m=1..10} |B_m|: Tổng số tệp trong tập đánh giá.',
      'ȳ_m: Tỷ lệ mẫu mang nhãn thật độc hại (y = 1) bên trong khoảng B_m.',
      'p̄_m: Trung bình cộng xác suất độc hại p_cal mà mô hình dự đoán cho các tệp trong B_m.',
    ],
    qaTip: 'Hỏi: ECE = 0,00117 liên hệ thế nào với bảo chứng Mondrian Conformal? -> ECE là thước đo kiểm chứng độ khớp xác suất gộp 10 ngăn trên tập kiểm thử nội bộ (n = 2.027). Còn bảo chứng độ phủ tập nhãn danh nghĩa ≥ 99% của Mondrian Conformal dựa trên điều kiện khả hoán trong từng lớp (quan sát thực nghiệm đạt 97,68% = 1.980/2.027 độ phủ tập nội bộ với 100% tập đơn chính xác, và tỷ lệ nhận tập đơn {lành tính} quan sát trên tập sạch ngoài nguồn đạt 99,63% = 3.545/3.558).',
  },
];

export const FOUNDATIONAL_FORMULAS = [
  {
    code: 'Nền (A)',
    name: 'Nén Log có dấu & Chuẩn hóa bền vững Median / IQR (29 đặc trưng cấp tệp)',
    formulaHtml: 'u<sub>j</sub> = sign(x<sub>j</sub>) · ln(1 + |x<sub>j</sub>|), &emsp; x̃<sub>j</sub> = ( u<sub>j</sub> − Med<sub>train,j</sub> ) / max( IQR<sub>train,j</sub>, 1<sub>IQR=0</sub> )',
    whereRef: 'Mục 2.3 (tr. 35) & Thuật toán B.1 (tr. 82)',
    slideId: 8,
    thesisPage: 35,
    meaningVi: 'Các phép đo vật lý của PDF (dung lượng luồng, số lượng đối tượng, chiều dài script) có phân phối đuôi rất nặng — tệp thường vài chục KB nhưng tệp sách/báo cáo dày tới hàng chục MB. Phép nén log có dấu kéo dải giá trị trải hàng triệu đơn vị về thang logarit mượt mà cho cả số dương lẫn số âm, sau đó trừ đi trung vị (P50) và chia cho khoảng tứ phân vị IQR = P75 − P25 khớp duy nhất trên tập huấn luyện (điền 0 sau chuẩn hóa nếu thiếu).',
    exampleVi: 'Ví dụ một tệp có kích thước luồng giải nén x = 3.500.000 byte: nếu đưa thô vào mạng nơ-ron sẽ làm nổ gradient; qua ln(1 + 3.500.000) ≈ 15,07, trừ trung vị tập train (ví dụ 10,20) và chia IQR (ví dụ 2,40) cho ra x̃ ≈ +2,03 hoàn toàn ổn định trong vùng làm việc của hàm kích hoạt GELU.',
  },
  {
    code: 'Nền (B)',
    name: 'Mã hóa cấu trúc bước đi ngẫu nhiên có hướng 16 bước (16-Step Directed RWSE)',
    formulaHtml: 'P<sub>ij</sub> = A<sub>ij</sub> / d<sub>out</sub>(i) &ensp;(P<sub>ii</sub> = 1 khi d<sub>out</sub>(i) = 0), &emsp; R<sub>i,k</sub> = clip( (P<sup>k</sup>)<sub>ii</sub>, 0, 1 ), &ensp; k = 1,…,16',
    whereRef: 'Mục 2.3 (tr. 35) & Thuật toán D.1 (tr. 94)',
    slideId: 8,
    thesisPage: 94,
    meaningVi: 'Cung cấp 16 trong tổng số 23 đặc trưng của mỗi đỉnh (X ∈ ℝ^(N×23)): đo xác suất một hạt xuất phát từ đỉnh i đi ngẫu nhiên theo chiều mũi tên tham chiếu quay trở lại đúng đỉnh i sau k = 1..16 bước. Nó giúp từng đỉnh tự nhận biết vai trò hình học cục bộ của mình (nằm ở lá cuối, nằm trên cây phân nhánh một chiều hay nằm trong chu trình tham chiếu vòng tạo bởi đối tượng từ điển trỏ chéo).',
    exampleVi: 'Nếu đỉnh i là nút lá /JS cuối chuỗi thực thi không trỏ đi đâu nữa (bậc ra d_out(i) = 0): nhờ quy tắc khuyên tự nối hấp thụ P_ii = 1, đường chéo (P^k)_ii = 1 với mọi k = 1..16. Ngược lại nếu đỉnh i là nút /Catalog chỉ trỏ xuôi một chiều xuống cây không có vòng lặp, xác suất quay về (P^k)_ii = 0 với mọi k, tách biệt hoàn toàn nút gốc nguồn với nút đích hấp thụ!',
  },
  {
    code: 'Nền (C)',
    name: 'Khai triển tuần hoàn Fourier 4 tần số học được cho đặc trưng bảng',
    formulaHtml: 'φ<sub>j</sub>(x̃<sub>j</sub>) = [ x̃<sub>j</sub>, sin(2π f<sub>j,1</sub> x̃<sub>j</sub>),…,sin(2π f<sub>j,4</sub> x̃<sub>j</sub>), cos(2π f<sub>j,1</sub> x̃<sub>j</sub>),…,cos(2π f<sub>j,4</sub> x̃<sub>j</sub>) ] ∈ ℝ<sup>9</sup>',
    whereRef: 'Mục 2.4.1 (tr. 37) & Thuật toán B.2 (tr. 83)',
    slideId: 9,
    thesisPage: 37,
    meaningVi: 'Mạng MLP truyền thống mắc “thiên lệch tần số thấp” (spectral bias) nên học các ngưỡng cắt sắc trên dữ liệu bảng kém hơn cây quyết định XGBoost. Bằng cách mở rộng từng đặc trưng đã chuẩn hóa x̃_j qua 4 tần số học được f_{j,1..4} thành 9 kênh tuần hoàn [x̃, sin, cos], rồi chiếu tuyến tính riêng từng đặc trưng sang 8 kênh (29 × 8 = 232 chiều → 128 chiều + 2 khối phần dư Pre-LN GELU), nhánh bảng học được ranh giới ngưỡng sắc bén mà vẫn khả vi hoàn toàn để hợp nhất với Graphormer.',
    exampleVi: 'Kiểm tra số chiều trong code & luận văn: 29 đặc trưng × 9 kênh Fourier → mỗi đặc trưng qua lớp Linear(9 → 8) tạo 29 × 8 = 232 chiều → chiếu Linear(232 → 128) → 2 khối Residual (128 → 256 → 128) xuất ra vector nhánh bảng e_t ∈ ℝ^128.',
  },
  {
    code: 'Nền (D)',
    name: 'Chú ý chéo ngữ nghĩa 28-D, Độ dịch chặn biên & Mặt nạ im lặng 0-ULP',
    formulaHtml: 'Δz = 16 · tanh( δ(u) / 16 ) ∈ (−16, 16), &ensp; m<sub>eff</sub> = <b>1</b>[m<sub>sem</sub> > 0,5] · <b>1</b>[ ∑<sub>j=0..21</sub> |x<sub>sem</sub>[j]| > 10<sup>−6</sup> ], &ensp; z<sub>uni</sub> = z<sub>struct</sub> + m<sub>eff</sub> · g<sub>sem</sub> · Δz',
    whereRef: 'Mục 2.4.1 (tr. 39–40) & Thuật toán D.2 (tr. 95)',
    slideId: 9,
    thesisPage: 95,
    meaningVi: 'Giải thích cơ chế kết hợp 28 tín hiệu ngữ nghĩa (AST JS/XFA, điểm mạng từ vựng URI, QR, lệch parser) vào lõi cấu trúc mà KHÔNG dùng luật cứng ghi đè: vector 28-D tạo truy vấn e_sem chú ý chéo qua 3 nhánh cấu trúc [e_t, e_g, e_c] tạo vector ngữ cảnh chung u ∈ ℝ^416 (ghép e_f [128] + e_sem [128] + c_struct [128] + x_sem [28] + 4 xác suất cấu trúc tách đạo hàm [4] = 416 chiều). Hàm 16·tanh(δ/16) chặn biên độ dịch trong (−16, +16) để không một tín hiệu nhiễu đơn lẻ nào làm tràn số logit, còn mặt nạ đại số m_eff đảm bảo khi 22 kênh đe dọa đầu bằng 0 thì phần cộng thêm bằng đúng 0.0 (khớp 0 ULP với lõi cấu trúc và xuất thẳng sang ONNX phi rẽ nhánh).',
    exampleVi: 'Trên tệp bài báo học thuật sạch (22 kênh đe dọa bằng 0): tổng L1 = 0 ≤ 10⁻⁶ ⇒ m_eff = 0 ⇒ z_uni = z_struct + 0 = z_struct chính xác tới từng bit (0 ULP). Trên tệp mồi lừa đảo URI không có JS (z_struct = −3,20 nhưng kênh URI lexical báo 0,995): m_eff = 1, cổng g_sem = 0,94, Δz = +11,8 ⇒ z_uni = −3,20 + 0,94 × 11,8 = +7,89 ⇒ p_cal = 99,91% (bắt gọn mồi link không script!).',
  },
  {
    code: 'Nền (E)',
    name: 'Quy gán đạo hàm có dấu Grad × h & 4 chỉ số kiểm chứng giải thích XAI',
    formulaHtml: 's<sub>i</sub><sup>(grad)</sup> = ( ∂z / ∂h<sub>i</sub> )<sup>⊤</sup> h<sub>i</sub>, &emsp; Δp<sub>comp</sub> = p(G) − p(G \\ V<sub>top-k</sub>), &emsp; Δp<sub>fid</sub> = p(G) − p(G<sub>only top-k</sub>)',
    whereRef: 'Mục 2.4.1 (tr. 39) & Mục 3.6.2 (tr. 62)',
    slideId: 18,
    thesisPage: 62,
    meaningVi: 'Bên cạnh trọng số cổng đọc một lượt w_i (Công thức 5, dùng trực tiếp trên ONNX không cần đạo hàm), trong nghiên cứu offline luận văn đối chứng thêm điểm quy gán đạo hàm có hướng Grad × h (tích vô hướng giữa vector đạo hàm của logit theo biểu diễn đỉnh h_i với chính h_i, loại bỏ các nút đóng góp âm cho lớp độc). Trên bản triển khai ONNX, khi người dùng bấm kiểm thử che khuất nhân quả (occlusion XAI), hệ thống đo 4 chỉ số định lượng: Fidelity (giữ lại Top-k giữ được bao nhiêu quyết định), Comprehensiveness drop (bỏ Top-k làm xác suất độc sụt bao nhiêu), Sparsity (độ cô đọng giải thích) và Lipschitz stability (độ ổn định trước nhiễu nhỏ).',
    exampleVi: 'Khi thử che (ablate) nút /OpenAction và nút /JS trên mẫu mã độc 02_active_trigger: xác suất độc hại sụt từ 100,00% xuống 0,14% ⇒ Comprehensiveness drop Δp_comp ≈ 0,9986 (chứng minh nhân quả mạng thực sự kết luận độc hại dựa vào đúng cặp nút đó chứ không đoán mò theo kích thước tệp).',
  },
  {
    code: 'Nền (F)',
    name: 'Giáo viên trung bình trượt mũ thích ứng (Step-Adaptive EMA Teacher)',
    formulaHtml: 'β<sub>t</sub> = min( 0,99, &ensp; 1 − 1 / (t + 2) ), &emsp; θ<sub>EMA</sub><sup>(t)</sup> = β<sub>t</sub> θ<sub>EMA</sub><sup>(t−1)</sup> + (1 − β<sub>t</sub>) θ<sup>(t)</sup>',
    whereRef: 'Mục 2.4.2 (tr. 41) & Thuật toán B.3 (tr. 84)',
    slideId: 9,
    thesisPage: 41,
    meaningVi: 'Nếu cố định hệ số trượt β = 0,999 ngay từ bước cập nhật đầu tiên t = 1, trọng số giáo viên θ_EMA sẽ bị kẹt rất lâu ở trọng số khởi tạo ngẫu nhiên ban đầu. Công thức thích ứng β_t = min(0,99; 1 − 1/(t + 2)) cho phép ở những bước đầu β_t nhỏ (t = 1 ⇒ β_1 = 2/3; t = 8 ⇒ β_8 = 0,90) để giáo viên bắt nhịp nhanh theo mô hình học sinh, sau đó từ bước t ≥ 98 tự động bão hòa ở 0,99 nhằm làm mượt nhiễu mini-batch và chống quá khớp.',
    exampleVi: 'Cuối mỗi epoch, chính bộ trọng số giáo viên θ_EMA này được chấm trên tập chọn mô hình D_val (2.154 tệp) theo tiêu chí hợp thành (PR-AUC + độ bền ghép nhánh − 0,05 × BCE) trước khi đóng băng để xuất sang tệp .onnx.',
  },
  {
    code: 'Nền (G)',
    name: 'Độ tương đồng cấu trúc ảnh SSIM (Hậu kiểm CDR) & Khoảng cách băm cục bộ TLSH ≥ 31',
    formulaHtml: 'SSIM(I<sub>0</sub>, I<sub>1</sub>) = [ (2μ<sub>0</sub>μ<sub>1</sub> + c<sub>1</sub>)(2σ<sub>01</sub> + c<sub>2</sub>) ] / [ (μ<sub>0</sub><sup>2</sup> + μ<sub>1</sub><sup>2</sup> + c<sub>1</sub>)(σ<sub>0</sub><sup>2</sup> + σ<sub>1</sub><sup>2</sup> + c<sub>2</sub>) ] ≥ 0,95, &emsp; d<sub>TLSH</sub>(A, B) ≥ 31',
    whereRef: 'Mục 2.7 (tr. 45), Mục 3.1 (tr. 47) & Thuật toán B.4 (tr. 85)',
    slideId: 19,
    thesisPage: 45,
    meaningVi: 'Hai thước đo bảo chứng tính trung thực ở hai đầu hệ thống: (1) SSIM so sánh độ sáng trung bình (μ), độ tương phản phương sai (σ²) và hiệp phương sai cấu trúc (σ_01) giữa ảnh render 84 DPI trước và sau khi pikepdf gỡ khóa độc — bắt buộc SSIM ≥ 0,95 trên trang không phải lớp phủ lừa đảo (thực nghiệm 8/8 mẫu độc đạt SSIM = 1,0000 tuyệt đối); (2) Khoảng cách băm nhạy cục bộ TLSH gom mọi biến thể PDF gần trùng nhau (d_TLSH < 31) vào cùng một cụm trước khi chia train/val/cal/test trên toàn bộ 42.875 PDF để không một biến thể chỉnh sửa nhẹ nào vừa nằm ở tập học vừa lọt sang tập thi.',
    exampleVi: 'Khi khử độc mẫu 02_active_trigger_js_openaction.pdf: pikepdf cắt 5 khóa thực thi trong RAM, văn bản giữ nguyên 9.839/9.839 ký tự, dung lượng giữ 99,84%, ảnh trang trước và sau khớp từng điểm ảnh ⇒ μ_0 = μ_1, σ_0² = σ_1² = σ_01 ⇒ SSIM = 1,00.',
  },
  {
    code: 'Nền (H)',
    name: 'Mạng đa nhãn 8 nhóm hành vi MITRE ATT&CK (Multi-Label Residual Query Head · 640-D → 256-D)',
    formulaHtml: 'h = h<sub>0</sub> + f<sub>res</sub>(h<sub>0</sub>) ∈ ℝ<sup>256</sup>, &ensp; h<sub>0</sub> = Proj<sub>256</sub>([e<sub>f</sub> ∥ e<sub>t</sub> ∥ m<sub>g</sub>e<sub>g</sub> ∥ m<sub>c</sub>e<sub>c</sub> ∥ e<sub>aux</sub>]), &ensp; z<sub>k</sub> = (w<sub>k</sub><sup>⊤</sup>h + b<sub>k</sub>) + γ<sub>k</sub>(q<sub>k</sub><sup>⊤</sup>h) + β<sub>k</sub>, &ensp; k = 1,…,8',
    whereRef: 'Mục 2.4.3 (tr. 42) & Tệp multilabel_threat_net_v4.onnx (3,84 MiB)',
    slideId: 9,
    thesisPage: 42,
    meaningVi: 'Mô hình ONNX thứ hai chạy song song để giải thích “tệp độc theo cơ chế hành vi nào” mà không làm nhiễu điểm nhị phân chính: ghép 5 vector 128 chiều (vector hợp nhất e_f, nhánh bảng e_t, nhánh đồ thị có mặt nạ m_g e_g, nhánh nón nhân quả m_c e_c và nhánh 16 tín hiệu đo kiểm e_aux) thành 640 chiều, nén qua thân Residual 256 chiều rồi chấm điểm đồng thời 8 đầu nhị phân độc lập kết hợp chiếu tuyến tính với 8 vector truy vấn nhãn học được q_k (không dùng softmax cạnh tranh vì 1 PDF mã độc có thể vừa tự kích hoạt /OpenAction vừa chạy JS làm rối vừa mở link lừa đảo).',
    exampleVi: 'Trên mẫu 02_active_trigger_js_openaction.pdf: 4/8 đầu hành vi vượt ngưỡng hiệu chuẩn riêng của từng nhãn (Tự kích hoạt khi mở, Thực thi mã JavaScript/XFA, Che giấu/Làm rối cấu trúc, Tương tác biểu mẫu chủ động), khớp chính xác với 5 khóa thực thi bị CDR gỡ bỏ.',
  },
  {
    code: 'Nền (I)',
    name: 'Mạng chấm điểm từ vựng đường dẫn URI 36 chiều & Cổng ngưỡng kép (URI Lexical Residual MLP)',
    formulaHtml: 'x<sub>0</sub> = SiLU(LN(W<sub>in</sub> u<sub>36</sub>)), &ensp; x<sub>1</sub> = x<sub>0</sub> + LN<sub>2</sub>(W<sub>2</sub> SiLU(LN<sub>1</sub>(W<sub>1</sub> x<sub>0</sub>))), &ensp; p<sub>uri</sub> = σ( w<sub>head</sub><sup>⊤</sup> SiLU(LN<sub>neck</sub>(W<sub>neck</sub> x<sub>1</sub>)) / T<sub>uri</sub> )',
    whereRef: 'Mục 2.3.4 (tr. 36) & Tệp uri_lexical_head_v4.onnx (186,3 KiB)',
    slideId: 8,
    thesisPage: 36,
    meaningVi: 'Mô hình ONNX thứ ba siêu nhẹ (46.977 tham số, < 0,2 ms CPU) chấm điểm từng đường dẫn URL trích từ /Annot/A/URI, văn bản luồng nén hoặc mã QR dựa trên 36 đặc trưng từ vựng thuần chuỗi đã chuẩn hóa Median/IQR (không gửi truy vấn DNS hay mở kết nối mạng ra ngoài!). Thân Residual SiLU 128 → 128 → nút thắt cổ chai 64 → 1 xuất xác suất p_uri đi qua hai mốc ngưỡng: t_low = 0,50 nạp tín hiệu cảnh báo vào vector ngữ nghĩa 28-D cho PDF-TransGraph cân nhắc cùng bố cục trang, và t_high = 0,991 đánh dấu link lừa đảo mức chắc chắn cao để bộ CDR tước bỏ chính xác mà vẫn giữ nguyên liên kết học thuật DOI/trường đại học.',
    exampleVi: 'Ví dụ URL học thuật https://doi.org/10.1145/... đạt p_uri ≈ 0,002 < t_low (giữ nguyên 100%), trong khi URL giả mạo đăng nhập trên mẫu 03_phishing_uri_lure đạt p_uri = 0,996 > t_high = 0,991, đẩy xác suất hợp nhất Tầng 1 lên 99,95% mà không cần một dòng JavaScript nào.',
  },
];

export const THESIS_ALGORITHMS = [
  { code: 'Alg. B.1', page: 82, name: 'Chiếu đồ thị dị thể có hướng 200 đỉnh và nón hành động', desc: 'Quét 3 parser có biên, chọn tối đa 200 đỉnh ưu tiên nhánh kích hoạt từ /Catalog, tính ma trận SPD hai chiều và 24-D ActionSubgraphIR.' },
  { code: 'Alg. B.2', page: 83, name: 'Suy luận hợp nhất 4 nhóm đặc trưng, định vị Top-k và Conformal', desc: 'Chạy 1 lượt xuôi duy nhất để tính điểm hiệu chuẩn, trích trọng số đọc w_i và tập chứng nhận Mondrian C_α(x).' },
  { code: 'Alg. B.3', page: 84, name: 'Huấn luyện tự giám sát, lấy mẫu filespec và phạt đơn điệu', desc: 'SSL 6 epoch + tinh chỉnh EMA 24 epoch với lấy mẫu 236 nút filespec sạch cạnh mã 7 và hàm phạt L_mono.' },
  { code: 'Alg. B.4', page: 85, name: 'Làm sạch CDR bằng pikepdf tại chỗ và kiểm định toàn vẹn', desc: 'Duyệt ngăn xếp container có trần, gỡ sạch khóa kích hoạt, giữ /Pages và /Contents, kiểm tra codec/QR/SSIM và quét lại.' },
  { code: 'Alg. D.1', page: 94, name: 'Mã hóa bước đi ngẫu nhiên có hướng 16 bước (RWSE)', desc: 'Tính đường chéo lũy thừa ma trận chuyển xác suất có hướng từ bước 1 đến 16 bằng phép toán tensor có biên.' },
  { code: 'Alg. D.2', page: 95, name: 'Chú ý chéo ngữ nghĩa 28-D phi rẽ nhánh và mặt nạ im lặng', desc: 'Nhân độ dịch logit với chỉ thị L1(sem[0..21]) > 10⁻⁶ giúp tương thích ONNX Opset 17 (0 toán tử If) và giữ 0 ULP khi im lặng.' },
  { code: 'Alg. D.3', page: 96, name: 'Suy luận 14 tensor ONNX và tập quyết định Mondrian', desc: 'Đóng gói 14 tensor tĩnh cho ONNX Runtime CPU (sai lệch tối đa 2,86 × 10⁻⁶ so với PyTorch) kèm chấm p-value hai lớp.' },
  { code: 'Alg. D.4', page: 97, name: 'Cổng xác minh hậu CDR không trạng thái (Fail-Closed)', desc: 'Chỉ phát hành tệp sạch khi đồng thời đạt: 0 trigger sót, giữ > 80% dung lượng, khớp số trang, giữ 100% văn bản, SSIM chuẩn và quét lại lành tính.' },
];

export const CONFORMAL_STATES = [
  { set: '{0}', name: 'Tập đơn lành tính', tone: 'clean', desc: 'u₀(x) > 0,01 và u₁(x) ≤ 0,01. Ở α = 0,01, dưới giả thiết khả hoán trong từng lớp, tập dự đoán chứa nhãn thật tối thiểu 99%; thực nghiệm trên 3.558 tệp sạch ngoài nguồn đạt tỷ lệ đơn trị lành tính 99,63% (3.545 tệp, chỉ 0,20% = 7 tệp nhầm độc và 6 tệp từ chối).' },
  { set: '{1}', name: 'Tập đơn độc hại', tone: 'threat', desc: 'u₁(x) > 0,01 và u₀(x) ≤ 0,01. Chốt một nhãn độc hại ở mức tin cậy cao — kích hoạt khử độc pikepdf CDR hoặc cách ly cổng thư (đúng 100% trên 1.980/1.980 dự đoán đơn trị nội bộ).' },
  { set: '{0, 1}', name: 'Tập hai nhãn (vùng biên)', tone: 'warn', desc: 'Cả u₀ và u₁ đều > 0,01. Chưa thể bác bỏ lớp nào ở mức α = 0,01 -> đánh dấu rà soát kỹ hơn hoặc chuyển sang Tầng 2 chọn lọc.' },
  { set: '∅', name: 'Tập rỗng (mẫu biến đổi lạ)', tone: 'quarantine', desc: 'Cả u₀ và u₁ đều ≤ 0,01. Khác thường so với cả hai lớp đã học — chủ động từ chối phán cứng (tách an toàn 47 tệp sát biên nội bộ và 29 cụm mã độc biến đổi MalwareBazaar).' },
];

export const XAI_VS_STATIC = [
  {
    side: 'Giải thích mô hình (Model Attribution · XAI)',
    tone: 'accent',
    items: [
      'Phản ánh đúng những gì mạng nơ-ron thực sự dựa vào khi tính điểm.',
      'Trọng số đọc 1 lượt w_i định vị đúng nút gây hại đạt Hit@1 = 93,60% giữa các link nhiễu (12/12 mẫu thực đa đích; trung bình 5 seed thực tế 96,67%).',
      'Hỗ trợ che khuất nhân quả trực tiếp (/api/xai/ablate) kèm 4 chỉ số kiểm chứng: Fidelity, Comprehensiveness, Sparsity, Lipschitz.',
    ],
  },
  {
    side: 'Bằng chứng tĩnh và đồ thị đối tượng (Static Evidence)',
    tone: 'teal',
    items: [
      'Liệt kê khách quan các dấu hiệu trích xuất ở Bước 1–2: /OpenAction, /AA, /JS, /XFA, đường link URI, mã QR, lệch parser, bất thường codec.',
      'Vẽ đồ thị đối tượng tương tác (vis-network) giúp kiểm tra trực tiếp đường đi /Catalog → /Action → /JS.',
      'Tách biệt hoàn toàn, không trộn luật tĩnh thành lời giải thích của mạng học sâu.',
    ],
  },
];

export const TIER2_LAYERS = [
  { step: '1. Cổng chọn lọc Tầng 1', detail: 'Tầng 1 đóng băng gác cổng: tệp đã bắt độc, tệp khóa mật khẩu và 92,20% tệp sạch thoát ngay không gọi OCR hay LLM.' },
  { step: '2. Render tĩnh trong RAM', detail: 'Dùng PyMuPDF xuất ảnh tĩnh tối đa 2 trang ở 150 DPI ngay trong RAM — không mở trình đọc PDF hay chạy script.' },
  { step: '3. ONNX RapidOCR trên CPU', detail: 'Đọc văn bản nằm trong ảnh chụp hóa đơn, biển báo và số điện thoại gọi lại trực tiếp trên CPU bằng thư viện rapidocr-onnxruntime.' },
  { step: '4. Hàng rào chống Prompt Injection', detail: 'Lọc bỏ ký tự điều khiển và bọc văn bản trích xuất trong khung đánh dấu nonce ngẫu nhiên kèm chỉ thị cấm thực thi lệnh từ nội dung PDF.' },
  { step: '5. Gọi 9Router không phiên', detail: 'Gọi cụm đa mô hình 9Router (malpdf-default) ở chế độ stateless, trả JSON có lược đồ cứng với temperature = 0.' },
  { step: '6. Đối chứng tĩnh & đóng an toàn', detail: 'Chỉ nâng lên MALICIOUS khi độ tin cậy ≥ 0,78 và có tín hiệu tĩnh khách quan (số tổng đài, ảnh phủ trang kèm thanh toán, URI/QR lạ). Lỗi mạng hay timeout tự rơi về Tầng 1.' },
];

export const CDR_GATES = [
  '1. Sửa nhị phân tại chỗ bằng pikepdf trên dòng byte gốc, không tạo PDF mới chép trang để tránh vỡ font và sai bố cục.',
  '2. Ngăn xếp duyệt lười có trần an toàn: tối đa 500.000 container, 2.500.000 phần tử, độ sâu 128 (bỏ qua con trỏ ngược /Parent, /P) để tránh treo trên cây /StructTreeRoot lớn.',
  '3. Tước đúng khóa kích hoạt (/OpenAction, /AA, /Names/JavaScript, /JS, /AcroForm/XFA, /Launch, /GoToR, /3D, /URI lừa đảo) và vỏ polyglot ngoài, giữ 100% /Pages, /Contents, font và link bình thường.',
  '4. Tái kiểm định sau làm sạch: 0 trigger sót, giữ > 80% dung lượng (thực tế ≥ 98,93%), khớp số trang 100%, giữ nguyên 100% văn bản, SSIM ảnh đạt 1,00 trên 8/8 mẫu độc.',
  '5. Quét lại không trạng thái: chỉ mở tải tệp sạch hoặc giao thư khi bản sau làm sạch đạt kết quả lành tính và chứng nhận tập đơn {0}.',
];

export const LAB_PHASES = [
  { phase: 'Pha 1 · Khóa tiến trình & nạp manifest', detail: 'Chiếm khóa cycle.lock trên Windows, chuẩn bị gói công việc gắn SHA-256 của danh sách mẫu và cấu hình xuất JSON có biên.' },
  { phase: 'Pha 2 · Chụp snapshot dự phòng', detail: 'Tắt sạch Lab.vmx (0 tệp .lck), xác nhận mốc gốc “Clean LAB” nguyên vẹn rồi chụp snapshot tạm trước khi chạy.' },
  { phase: 'Pha 3 · Ngắt mạng & chạy air-gap', detail: 'Tắt toàn bộ card mạng VMware (NAT và Host-only), tắt chia sẻ thư mục/clipboard, khởi động nguội tự chạy kịch bản quét trong VM.' },
  { phase: 'Pha 4 · Kiểm chứng nhật ký hypervisor', detail: 'Kiểm tra vmware.log phải có đúng 0 sự kiện kết nối mạng VNET trong suốt phiên chạy rồi mới mở lại duy nhất mạng Host-only bị tường lửa khóa 1 chiều.' },
  { phase: 'Pha 5 · Xuất JSON & hoàn nguyên VM', detail: 'Chỉ kéo về JSON số liệu UTF-8 (0 tệp PDF gốc chạm Windows), ghi khóa SHA-256 rồi hoàn nguyên sạch VM và xóa snapshot tạm.' },
];

export const DATASET_ROWS = [
  { cohort: 'Kho đồ thị nội bộ (TLSH ≥ 31)', count: '42.875 PDF', role: 'Huấn luyện 36.542 (15.197 có nhãn + 21.345 SSL) · Chọn mô hình 2.154 · Hiệu chuẩn 2.152 · Kiểm thử 2.027', note: 'Tách cụm ở ngưỡng TLSH ≥ 31 chống rò rỉ; 1.452 mẫu tranh chấp nhãn chuyển sang chưa gán nhãn.' },
  { cohort: 'RIT-PDFMal-2026 (Đối chứng bảng)', count: '24.337 mẫu', role: 'Chứng minh chia ngẫu nhiên gây lạc quan giả so với tách cụm theo vector giống nhau', note: 'Bảng đối chứng đầu Chương 3 (Logistic, Decision Tree, Random Forest, Naïve Bayes, XGBoost).' },
  { cohort: 'Kho PDF sạch ngoài nguồn (6 nguồn)', count: '4.318 PDF (2.396 cụm TLSH)', role: '192 nhà xuất bản + 999 NapierOne + 3.127 kho lớn (2,05 GiB, gồm bài báo arXiv nhiều tệp nhúng)', note: 'Đánh giá báo nhầm ngoài đời thực; thêm 374 publisher và 100 tệp chuẩn veraPDF/PDF.js.' },
  { cohort: 'Mã độc thực tế MalwareBazaar 2020–2026', count: '1.600 PDF (1.315 cụm TLSH)', role: '717,60 MiB trải 609 ngày, gồm 662 cụm hậu huấn luyện 2023–2026 (quét air-gap REMnux)', note: '93 cụm active trigger, 972 cụm mồi URI/QR không script, 238 cụm mồi rỗng/mã hóa.' },
];

export const BENCHMARK_BARS = [
  {
    title: 'Độ bền khi bị nhồi B = 100 nhánh trang sạch (218 đồ thị mã độc — RQ1)',
    caption: 'So sánh trực tiếp với các mô hình học máy phẳng trên cùng tập dữ liệu tách chuẩn TLSH ≥ 31',
    items: [
      { label: 'MLP phẳng (29 đặc trưng)', valueText: '26,15% (57 / 218)', pct: 26.15, tone: 'err' },
      { label: 'LightGBM', valueText: '78,44% (171 / 218)', pct: 78.4, tone: 'muted' },
      { label: 'XGBoost', valueText: '89,91% (196 / 218)', pct: 89.9, tone: 'accent' },
      { label: 'PDF-TransGraph (nón nhân quả ≤ 8 bước)', valueText: '99,08% (216 / 218 · 25/25 PDF thực)', pct: 99.1, tone: 'ok' },
    ],
  },
  {
    title: 'Báo nhầm trên 3.127 PDF sạch & định vị nút độc giữa 6–16 link nhiễu (RQ2 & RQ3)',
    caption: 'So sánh với bộ quét luật tĩnh cứng (PDFiD/chữ ký), quy tắc cấu trúc d_S = 0 và mạng đồ thị GIN',
    items: [
      { label: 'Quét luật tĩnh cứng — tỷ lệ báo nhầm sạch', valueText: '12,31% báo nhầm (385 / 3.127)', pct: 100, tone: 'err' },
      { label: 'PDF-TransGraph — tỷ lệ báo nhầm sạch', valueText: '0,22% báo nhầm (7 / 3.127 · 0/10 arXiv)', pct: 3, tone: 'ok' },
      { label: 'Định vị Hit@1 (mẫu nhiều link nhiễu): Quy tắc d_S = 0', valueText: '36,20% Hit@1', pct: 36.2, tone: 'muted' },
      { label: 'Định vị Hit@1 (mẫu nhiều link nhiễu): GIN Grad × h', valueText: '40,89% Hit@1', pct: 40.9, tone: 'accent' },
      { label: 'Định vị Hit@1 (mẫu nhiều link nhiễu): PDF-TransGraph w_i', valueText: '93,60% Hit@1 (12/12 PDF thực)', pct: 93.6, tone: 'teal' },
    ],
  },
  {
    title: 'Bắt mã độc ngoài nguồn MalwareBazaar 2020–2026 (1.303 cụm TLSH — RQ2)',
    caption: 'Đối chiếu với 3 mô hình thuần cấu trúc độc lập và đánh giá khi ghép thêm Tầng 2 OCR + LLM chọn lọc',
    items: [
      { label: '3 mô hình thuần cấu trúc (GIN / XGBoost / Tabular MLP)', valueText: '4,34% – 7,50%', pct: 7.5, tone: 'muted' },
      { label: 'Tầng 1 tĩnh PDF-TransGraph (hợp nhất 4 nhóm đặc trưng)', valueText: '33,38% (435/1.303 · 100% mẫu có khóa kích hoạt)', pct: 33.4, tone: 'accent' },
      { label: 'Tầng 1 + Tầng 2 OCR & LLM (nhóm mồi URI/QR)', valueText: '79,84% (776/972 mồi URI/QR)', pct: 79.8, tone: 'teal' },
      { label: 'Tầng 1 + Tầng 2 tổng thể (0,26% báo nhầm sạch)', valueText: '68,38% (891/1.303 · ROC-AUC 0,9126)', pct: 68.4, tone: 'ok' },
    ],
  },
  {
    title: 'Tối ưu luồng tải lên & quét song song trên Hugging Face Space (4 × 320 KB PDF)',
    caption: 'Đo trực tiếp trên môi trường triển khai CPU (2 vCPU ONNX, không ghi tệp tạm xuống đĩa)',
    items: [
      { label: 'Quét tuần tự /api/scan (1 tệp/lượt)', valueText: '2,566 s (1,00×)', pct: 100, tone: 'muted' },
      { label: 'Song song /api/scan (2 làn upload)', valueText: '1,510 s (nhanh 1,70×)', pct: 58.8, tone: 'accent' },
      { label: 'Song song /api/scan (4 làn in-flight)', valueText: '1,278 s (nhanh 2,01×)', pct: 49.8, tone: 'teal' },
      { label: 'Streaming /api/scan/batch (zero-spool RAM)', valueText: '1,160 s (nhanh 2,21×)', pct: 45.2, tone: 'ok' },
    ],
  },
];

export const MASTER_METRICS_ROWS = [
  { group: 'RQ1 · Nội bộ (2.027 PDF)', metric: 'Accuracy 99,95% (2.026/2.027) · 0/898 FP · ECE 0,00117', note: '5-seed Macro-F1: 99,93% ± 0,03% · Nhồi B = 100 giữ 99,08% (216/218)' },
  { group: 'RQ2 · Sạch ngoài nguồn (4.318 PDF)', metric: '0,17% TLSH gộp (4/2.396) · 0,22% kho 3.127 PDF (7/3.127)', note: '0/10 arXiv LaTeX · 0/372 nhà xuất bản chuẩn · 99,71% chứng nhận {0}' },
  { group: 'RQ2 · Mã độc 2020–2026 (Tầng 1)', metric: '100% active trigger (93/93 TLSH) · 33,38% tổng (44,12% hậu-2022)', note: 'Gấp 4,45×–7,69× mô hình thuần cấu trúc · 1.586/1.586 khớp PyTorch–ONNX' },
  { group: 'RQ2 · Mở rộng Tầng 2 (4.727 PDF)', metric: '68,38% tổng (891/1.303) · 79,84% URI/QR · ROC-AUC 0,9126', note: '92,20% sạch không gọi LLM · FPR thô 8/3.127 (0,26%, +1 tệp) · FPR cụm TLSH 6/1.228 (0,49%, +0 cụm mới)' },
  { group: 'RQ3 · Conformal, XAI & CDR', metric: 'Conformal 99,63% sạch · Hit@1 = 93,60% · CDR SSIM = 1,00', note: 'CDR + quét lại 418,5 ms · Giữ ≥ 98,93% dung lượng · 100% văn bản' },
  { group: 'RQ3 · Tốc độ CPU & Streaming', metric: '3 ONNX 7,62 MiB · 1,662 ms lõi · 134,4 ms SDK · 5,03 PDF/s', note: 'Nhanh hơn 3,31× so với PyTorch CPU · Quét lô Web nhanh 1,70×–2,21×' },
];

export const CODEBASE_MAP = [
  { area: 'Lõi trích xuất và quét', path: 'src/malpdf/scanner/ · extraction/ · static/', keyFiles: 'ingestion.py, engine.py, static_evidence.py, conformal.py, visual_ocr.py, tier2_triage.py, qr_scan.py, js_intent.py', desc: 'Đối chiếu trực tiếp pypdf–QPDF + C-regex trong bộ quét (kèm MuPDF ở bộ trích xuất 3 parser & dựng trang OCR), chiếu đồ thị 200 đỉnh, 28-D ngữ nghĩa, Mondrian Conformal và điều phối Tầng 2.' },
  { area: 'Mô hình học sâu và huấn luyện', path: 'src/malpdf/models/ · scripts/lab/', keyFiles: 'Kiến trúc PDF-TransGraph, mạng 8 nhóm hành vi, mạng từ vựng URI, các baseline (GIN, XGBoost, LightGBM, MLP)', desc: 'Cài đặt PyTorch cho 3 mô hình trong hệ thống, bộ mô hình đối chứng và kịch bản huấn luyện 5 seed trên CUDA.' },
  { area: 'Bản chạy thật ONNX & HF Space', path: 'production/', keyFiles: 'onnx_engine.py, onnx_taxonomy.py, web_service.py, app.py, sidecar_9router.py, 9router_space/hf_supervisor.mjs', desc: 'Triển khai thuần ONNX Runtime không cần PyTorch trên Docker CPU; chạy sidecar 9Router nội bộ trên 127.0.0.1:20128 có đồng bộ AES-256-GCM.' },
  { area: 'Làm sạch CDR và cổng Email .eml', path: 'src/malpdf/cdr/ · src/malpdf/gateway/', keyFiles: 'cdr/engine.py, gateway/mail_filter.py', desc: 'Làm sạch trực tiếp trên luồng byte gốc bằng pikepdf kèm đo SSIM từng trang và lọc thư RFC 5322 (tự mở mật khẩu trong thân thư hoặc cách ly tệp khóa).' },
  { area: 'Giao diện Web song ngữ và streaming', path: 'src/malpdf/web/', keyFiles: 'http.py, store.py, app.py, templates/index.html, static/dashboard-{core,app,graph,ai,i18n,integrations}.js', desc: 'Đọc request.stream() trực tiếp trong RAM (zero-spool), băm SHA-256 và giải nén gzip tăng dần; frontend 2 làn tải + 4 làn quét song song, cô lập phiên bằng cookie riêng.' },
  { area: '5 kênh tích hợp doanh nghiệp', path: 'src/malpdf/api_v1/ · guard_cli/ · daemons/ · integrations/', keyFiles: 'api_v1/router.py, webhook.py, siem_formats.py, guard_cli/runner.py, daemons/smtp_relay.py, icap_server.py, chrome_extension/', desc: 'Tất cả chạy thuần ONNX không import torch: REST API v1 + SIEM/SDK, CLI SARIF & watch-dir, Postfix SMTP, Squid ICAP, tiện ích Chrome MV3.' },
  { area: 'Lab REMnux ngắt mạng & lưu chứng cứ', path: 'scripts/lab/ · reports/experiments/', keyFiles: 'lab_auto_cycle.py, eval_external_malware_2020_2026.py, eval_tier2_9router_two_class.py, locked_methodology.json', desc: 'Tự động hóa 5 pha ngắt mạng REMnux và lưu bất biến toàn bộ kết quả thực nghiệm kèm băm SHA-256.' },
  { area: 'Luận văn, Slide và bộ tệp Demo', path: 'docs/luan_van_ctu/ · artifacts/demo_kit/', keyFiles: 'Luận văn (97p EN / 96p VI), Slide bảo vệ (25p · v58), KICH_BAN_DEMO_CHI_TIET.md, DEMO_MANIFEST.json', desc: 'Hồ sơ nộp bài khóa băm SHA-256 kèm 13 tệp JSON thực nghiệm bấm mở trực tiếp và 10 tệp demo đã kiểm thử 10/10 trên Hugging Face Space.' },
];

export const ENTERPRISE_CHANNELS = [
  { num: '01', name: 'Stateless REST API v1, SIEM và SDK', detail: 'Không cookie, CORS độc lập, hỗ trợ /api/v1/scan, /disarm, /gateway/inspect-eml, xuất 4 chuẩn SIEM (CEF, Syslog, OCSF, STIX), webhook ký HMAC-SHA256 chống SSRF (ghim IP toàn cục, cấm redirect 3xx), kèm SDK Python & JS.' },
  { num: '02', name: 'Guard CLI, SARIF 2.1.0 và theo dõi thư mục', detail: 'Lệnh malpdf guard-scan xuất báo cáo SARIF cho GitHub Code Scanning / GitLab CI, malpdf disarm và malpdf watch-dir giám sát thư mục hộp thư đến theo thời gian thực.' },
  { num: '03', name: 'Daemon SMTP Relay và ICAP/1.0 Proxy', detail: 'Chèn trực tiếp vào luồng thư Postfix (cổng 10025 → 10026) và proxy Squid ICAP RFC 3507 (cổng 1344) ở chế độ tự làm sạch hoặc chặn đóng an toàn.' },
  { num: '04', name: 'Tiện ích trình duyệt Chrome / Edge (MV3)', detail: 'Quyền tối thiểu, không lưu API key xuống ổ đĩa (chỉ dùng chrome.storage.session), kiểm tra đầu %PDF- và dung lượng ≤ 25 MiB trước khi gọi /api/v1/scan.' },
  { num: '05', name: 'Trang Integrations và API Hub trên Web', detail: 'Hiển thị trạng thái thực các kênh tích hợp, hỗ trợ xuất nhật ký phiên cô lập, kiểm thử chữ ký HMAC dry-run và sao chép nhanh lệnh curl/SDK.' },
];

export const FOUR_CONTRIBUTIONS = [
  {
    num: 'Đóng góp 1 · Bước 1–2',
    title: 'Bộ trích xuất tĩnh đa parser & đối chiếu sai biệt có biên',
    body: 'Chiếm 97,35% thời lượng quét lõi: đối chiếu trực tiếp pypdf với pikepdf (QPDF) kèm quét token thô C-regex trong bộ quét (phối hợp cùng PyMuPDF ở bộ trích xuất nghiên cứu 3 parser và dựng ảnh trang), giải nén /ObjStm và khôi phục #XX có trần, giữ ưu tiên đường kích hoạt từ /Catalog trong 200 đỉnh và gắn rõ trạng thái complete / partial / failed.',
    slideId: 20,
    thesisPage: 72,
  },
  {
    num: 'Đóng góp 2 · Bước 3–4',
    title: 'Kiến trúc PDF-TransGraph hợp nhất 4 nhóm đặc trưng',
    body: 'Ghép Graphormer có hướng, ActionSubgraphIR nón nhân quả bất biến 0 ULP trước ghép nhánh B = 100 (99,08%), 29 đặc trưng cấp tệp và kênh ngữ nghĩa 28-D cùng kỹ thuật lấy mẫu 236 nút filespec sạch thật (đưa báo nhầm arXiv về 0/10).',
    slideId: 20,
    thesisPage: 72,
  },
  {
    num: 'Đóng góp 3 · Bước 5–6',
    title: 'Mondrian Conformal, định vị XAI 1 lượt và CDR trên ONNX 7,62 MiB',
    body: 'Cung cấp tập tin cậy 4 trạng thái (α = 0,01), định vị nút gây hại Hit@1 = 93,60% không cần huấn luyện lại (+0 ms), làm sạch pikepdf tại chỗ đạt SSIM = 1,00 kèm quét lại bắt buộc, chạy trên CPU phổ thông (1,662 ms lõi, 134,4 ms SDK).',
    slideId: 20,
    thesisPage: 72,
  },
  {
    num: 'Đóng góp 4 · Kiểm định & mở rộng',
    title: 'Tách tập TLSH ≥ 31, kiểm định đa năm 2020–2026 và Tầng 2 không sandbox',
    body: 'Đánh giá trên 4.318 PDF sạch và 1.600 PDF mã độc MalwareBazaar 2020–2026 trong REMnux ngắt mạng (100% mẫu có khóa kích hoạt), đồng thời chứng minh ghép chọn lọc Tầng 2 ONNX RapidOCR + 9Router (68,38% recall, 0,9126 ROC-AUC; FPR thô 8/3.127 = 0,26% [+1 tệp] và FPR cụm TLSH 6/1.228 = 0,49% [+0 cụm mới]) ở chế độ phân tích tĩnh.',
    slideId: 20,
    thesisPage: 72,
  },
];

export const LIMITATIONS_AND_FUTURE = {
  limitations: [
    'Trên tập mã độc MalwareBazaar 2020–2026, toàn bộ 868 ca Tầng 1 bỏ sót đều là mẫu không có exploit thực thi (636 mồi link tên miền bị lạm dụng/dưới ngưỡng và 232 tệp rỗng/mồi bìa/mã hóa); sau khi ghép Tầng 2 vẫn còn 412/1.303 cụm chủ yếu là tài liệu bìa bình thường đi kèm file .exe/.iso rời mà Tầng 2 chủ động giữ sạch để bảo vệ FPR doanh nghiệp.',
    'Trần 200 đỉnh và đặc trưng ngữ nghĩa cấp tài liệu vẫn góp phần vào 7/3.127 ca báo nhầm ngoài nguồn và độ biến động ở seed 45 (20/2.396).',
    'Seed 43 vẫn nhạy cảm dưới chế độ đảo dấu trọng số đọc w_i khi ghép nhánh B = 100.',
  ],
  future: [
    'Chưng cất nhánh Tầng 2 OCR + LLM thành mô hình phân loại gọn chạy cục bộ trên CPU, kết hợp nguồn dữ liệu URL ngoại tuyến và tái hiệu chuẩn Conformal định kỳ cho môi trường ngắt mạng.',
    'Chưng cất vector nhúng AST 16–32 chiều gắn trực tiếp lên từng nút đích trong ngân sách CPU ≤ 5 ms.',
    'Áp mặt nạ nón nhân quả cứng, giám sát có dấu cho trọng số đọc nút và trọng số bảng không âm để đạt đơn điệu đại số tuyệt đối trên mọi seed.',
    'Kết hợp trạng thái tập rỗng ∅ của Mondrian với CDR đa bộ phân tích để khôi phục an toàn các tệp có cấu trúc container mơ hồ.',
  ],
};

export const QUICK_FLASHCARDS = [
  {
    q: '1. Vì sao chạy ONNX Runtime thay vì PyTorch trực tiếp trên máy chủ?',
    a: 'Ba mô hình ONNX Opset 17 phi rẽ nhánh chỉ nặng tổng cộng 7,62 MiB (+22,33 MiB RAM), chạy lõi nhanh hơn PyTorch 3,31× trên CPU (1,662 ms so với 5,502 ms), không cần kéo gần 3 GB thư viện PyTorch/CUDA và khớp PyTorch 1.586/1.586 tệp thực tế (sai lệch tối đa 5,81 × 10⁻⁸).',
  },
  {
    q: '2. Tốc độ 134,4 ms/tệp nhanh hay chậm so với các công cụ khác, và tốc độ đến từ đâu?',
    a: 'Nhanh hơn sandbox động hàng chục đến hàng trăm lần (5–30+ giây) và nhẹ hơn hướng chạy BERT trên từng object (PDFObj2Vec-GIN). So với đếm từ khóa kiểu PDFiD (~10 ms), ta chậm hơn khâu đọc vì phải giải nén /ObjStm và dựng AST/đồ thị (133,6 ms), còn riêng 3 mạng AI + Conformal chỉ tốn 3,87 ms nhờ chặn N ≤ 200 đỉnh, định vị 1 lượt w_i và đồ thị ONNX không rẽ nhánh.',
  },
  {
    q: '3. Vì sao chặn đồ thị ở 200 đỉnh? PDF vài nghìn đối tượng có mất mã độc không?',
    a: 'Ma trận tự chú ý có kích thước N × N nên khóa trần N ≤ 200 giữ tốc độ suy luận < 2 ms trên CPU. Để không bỏ sót mã độc trong tệp dày, bước chiếu đồ thị chọn đỉnh theo 3 tầng ưu tiên tuyệt đối cho đường đi từ /Catalog tới các nút hành động, script, form và tệp nhúng trước khi lấy trang thường.',
  },
  {
    q: '4. Khác biệt giữa complete, partial và failed trong bộ trích xuất là gì?',
    a: 'complete là đọc đủ trong giới hạn tài nguyên; partial là tệp hỏng một phần hoặc vượt trần tài nguyên nhưng vẫn còn đặc trưng/đồ thị để chấm điểm kèm cờ thiếu dữ liệu; failed là tệp hỏng nặng hoặc khóa mật khẩu không thể đọc cấu trúc.',
  },
  {
    q: '5. Vì sao tích hợp 28 chỉ số ngữ nghĩa vào thẳng PDF-TransGraph tốt hơn bộ quét luật tĩnh độc lập?',
    a: 'Bộ quét chữ ký tĩnh độc lập dễ bật cảnh báo ngay khi thấy từ khóa /JS, /EmbeddedFile hay địa chỉ IP ví dụ nên tạo tới 385/3.127 ca báo nhầm (12,31%) trên tài liệu chuẩn (RFC, arXiv, NIST). Khi đưa 28 chỉ số AST/URI/QR vào chú ý chéo bên trong PDF-TransGraph, mạng tự cân nhắc chúng cùng ngữ cảnh đồ thị trong một xác suất hiệu chuẩn chung và hạ báo nhầm 98,18% xuống còn 7/3.127 (0,22%).',
  },
  {
    q: '6. Kỹ thuật lấy mẫu 236 nút filespec sạch giải quyết lỗi báo nhầm bài báo arXiv thế nào?',
    a: 'Bài báo arXiv LaTeX đính kèm mã nguồn qua nút /Filespec (loại 7) nối bằng cạnh tham chiếu thông thường (mã 7). Nếu tăng cường dữ liệu bằng cách đệm vector 0 nối qua cạnh hành động (mã 5), mạng sẽ hiểu nhầm mọi nút loại 7 thật là độc hại (báo nhầm 10/10 arXiv). Lấy mẫu có hoàn lại từ 236 nút filespec sạch thật nối cạnh mã 7 kéo báo nhầm arXiv về 0/10.',
  },
  {
    q: '7. Nhánh Tầng 2 ONNX OCR + 9Router có làm chậm hệ thống hay lệ thuộc LLM không?',
    a: 'Không. Tầng 1 đóng băng gác cổng nên 92,20% tệp sạch, 100% mã độc có khóa kích hoạt và tệp khóa mật khẩu không gọi OCR hay LLM. Chỉ ~7,8% ứng viên mồi ảnh/link nghi vấn mới qua Tầng 2 (~1,3–3,1 giây trên CPU); khi mất mạng hoặc API lỗi, hệ thống tự rơi an toàn về kết quả Tầng 1.',
  },
  {
    q: '8. Vì sao 9Router trên Hugging Face Space không mất phiên đăng nhập khi restart?',
    a: 'Tiến trình giám sát hf_supervisor.mjs nén và mã hóa SQLite của 9Router bằng AES-256-GCM (khóa HKDF) thành state.enc rồi đồng bộ lên một HF Dataset riêng tư. Khi container khởi động lại, hệ thống tự giải mã khôi phục nguyên trạng thái.',
  },
  {
    q: '9. Cơ chế đọc multipart zero-spool trong http.py cải thiện tốc độ web thế nào?',
    a: 'Thay vì ghi đệm xuống ổ đĩa qua SpooledTemporaryFile và chờ tải xong cả lô mới quét, bộ đọc MultipartParser trên request.stream() giải nén gzip, băm SHA-256 ngay trong RAM và quét tệp 1 song song lúc tệp 2 đang truyền lên; kết hợp 2 làn tải + 4 làn quét giúp tăng tốc 1,70×–2,21×.',
  },
  {
    q: '10. Tại sao CDR phải sửa tại chỗ bằng pikepdf thay vì render lại sang PDF mới?',
    a: 'Render lại sang ảnh hoặc tạo PDF mới chép trang dễ làm vỡ font nhúng, mất khả năng tìm/copy chữ và tăng dung lượng. Sửa tại chỗ trên dòng byte gốc chỉ gỡ đúng khóa kích hoạt nên giữ 100% số trang, 100% văn bản, ≥ 98,93% dung lượng và SSIM = 1,00.',
  },
  {
    q: '11. Kẻ tấn công chèn lệnh Prompt Injection trong PDF có lừa được Tầng 2 không?',
    a: 'Không. Văn bản OCR bị lọc ký tự điều khiển và bọc trong khung dữ liệu đánh dấu nonce ngẫu nhiên kèm chỉ thị cấm thực thi lệnh từ tài liệu; phán quyết nâng lên MALICIOUS bắt buộc có tín hiệu tĩnh đối chứng. Mẫu 03_bonus_qa/01_prompt_injection_resilient_toad_lure.pdf đã xác minh thực tế vẫn bắt 94,55%.',
  },
  {
    q: '12. Nếu phòng bảo vệ mất Wi-Fi hoặc mạng yếu thì demo dự phòng thế nào?',
    a: 'Có 2 lớp dự phòng: (1) phát 4G/5G cho bản Hugging Face Space chính; (2) bật sẵn máy chủ cục bộ 127.0.0.1:8785 bằng artifacts/demo_kit/start_local_fallback_server.ps1 chạy đúng lõi ONNX + RapidOCR offline để chuyển tab trong 1 giây.',
  },
];


export const AI_ARCH_DELTAS = [
  {
    axis: '1. Biểu diễn đỉnh & độ phức tạp CPU',
    prior: 'PDFObj2Vec-GIN [24] (CCS\'25) chạy mô hình ngôn ngữ nặng trên từng đối tượng (>90% phông chữ vô hại); MLP / GBDT [27, 28] bỏ mất cấu trúc cạnh.',
    ours: '23 đặc trưng cấu trúc O(1) + bước đi ngẫu nhiên có hướng 16 bước (RWSE [39]) trong trần N ≤ 200 đỉnh ưu tiên từ /Catalog (CT 1 & Nền B).',
    proof: '1,662 ms suy luận ONNX trên CPU (nhanh gấp 3,31× PyTorch), gói lõi 3,60 MiB (gần 1 triệu tham số — chính xác 959.992), 0 GPU.',
  },
  {
    axis: '2. Tự chú ý có hướng & chống ghép trang (RQ1)',
    prior: 'Graphormer gốc [38] (NeurIPS\'21) dùng khoảng cách vô hướng đối xứng; GIN [31] (ICLR\'19) trộn láng giềng 1 bước; ML phẳng bị pha loãng khi ghép trang.',
    ours: 'Thiên lệch 3 thành phần b_fwd(d_ij) + b_rev(d_ji) + b_edge(r_ij) (CT 3–4) + nón nhân quả Action-IR 24 chiều ≤ 8 bước (CT 2) + phạt đơn điệu L_mono (CT 8).',
    proof: 'Giữ 99,08% ở B = 100 (216/218; 99,63% tại 0,5% FPR; 25/25 PDF ghép byte thật) so với 26,15% MLP, 78,44% LGBM, 89,91% XGB. Cắt bỏ Action-IR làm F1 tụt còn 0,99800.',
  },
  {
    axis: '3. Đính kèm hợp pháp & giảm báo động giả trên bài báo (RQ2)',
    prior: 'VAPD [23] (USENIX\'25) học đồ thị 1 lớp sạch nên báo nhầm gói bài báo arXiv đa tệp; tăng cường đính kèm giả gây lệch phân phối (10/10 lỗi arXiv).',
    ours: 'Tập đích S có điều kiện (chỉ nhận filespec khi đi kèm action/script) + lấy mẫu thực nghiệm 236 đỉnh filespec lành thực tế nối qua cạnh tham chiếu mã 7.',
    proof: 'Xóa sạch 10/10 ca báo nhầm arXiv LaTeX; kéo FPR cụm TLSH ngoài nguồn xuống 0,17% (4/2.396) so với 1,17% (28/2.396) của GIN [31].',
  },
  {
    axis: '4. Hợp nhất ngữ nghĩa AST / URI / QR không luật cứng',
    prior: 'Đồ thị thuần cấu trúc bỏ sót mồi URI/QR không script (<8% MalwareBazaar); bộ quét luật tĩnh độc lập [8] báo nhầm tới 12,31% (385/3.127).',
    ours: 'Chú ý chéo 28 chiều (AST JS/XFA + mạng từ vựng URI 36 chiều + mã QR + sai biệt parser) kèm mặt nạ triệt nhiễu 0-ULP phi rẽ nhánh (Nền D & I).',
    proof: 'Giảm 98,18% báo nhầm kho 3.127 PDF (385 → 7 = 0,22%) và tăng 4,45×–7,69× độ nhạy mã độc thực tế Tầng 1 (33,38%; ghép Tầng 2 đạt 68,38%, AUC 0,913).',
  },
  {
    axis: '5. Định vị XAI 1 lượt & độ tin cậy Mondrian (RQ3)',
    prior: 'Ngưỡng cắt đơn ép phán quyết trên mẫu lạ; chỉ báo d_S = 0 (36,2%) và đạo hàm hậu kiểm GIN Grad×h [31] (40,9%) sụt mạnh khi có 6–16 link sạch gây nhiễu.',
    ours: 'Tầng đọc kép cổng chú ý + cực đại xuất w_i ngay trong 1 lượt chạy xuôi (CT 5) + hiệu chuẩn nhiệt độ T* + Mondrian Conformal theo lớp α = 0,01 (CT 9–10).',
    proof: '93,60% Hit@1 khi trộn nhiễu (+52,7 điểm % so với GIN, 12/12 PDF đa đích thật, 0 ms backward); 100% đơn trị đúng (1.980/1.980) và chứng nhận sạch 99,63% ngoài nguồn.',
  },
];

export const PROVENANCE_LEDGER = [
  {
    slides: 'Slide 4–5 · Bảng 5 công trình (2016–2025)',
    origin: 'Trích dẫn đặc tính kỹ thuật từ 5 bài báo hội nghị bình duyệt gốc: Carmony [16] (NDSS\'16), Chen [20] (USENIX\'20), TRANSCENDENT [21] (IEEE S&P\'22), VAPD [23] (USENIX\'25), PDFObj2Vec [24] (ACM CCS\'25).',
    protocol: 'Đối chiếu định tính từ bài báo gốc — tuyệt đối không trộn số liệu độ chính xác khác tập dữ liệu (Bảng 3, tr. 26 PDF EN / tr. 25 PDF VI).',
  },
  {
    slides: 'Slide 13 · Kiểm tra rò rỉ 24.337 bản ghi',
    origin: 'Bộ dữ liệu công khai RIT-PDFMal-2026 của Alani & Damiani (IEEE Access 2026 [13]).',
    protocol: 'Tác giả tự chạy lại 5 mô hình phẳng dưới 2 chế độ chia ngẫu nhiên vs. gom cụm chống rò rỉ (Bảng 8, tr. 47).',
  },
  {
    slides: 'Slide 13–15, 17–18 · Tập nội bộ 42.875 PDF (2.027 test, 912 lỗi)',
    origin: 'Contagio [45], Zenodo [29], DARPA SafeDocs [32] + 1.256 PDF sạch bổ sung; tách cụm TLSH ≥ 31 [46].',
    protocol: '100% baseline (MLP, XGBoost [27], LightGBM [28], GIN + tĩnh [31]) tự huấn luyện và chấm trên đúng cùng phân vùng (5 seed 42–46, khóa SHA-256 ở Bảng C.5).',
  },
  {
    slides: 'Slide 13, 16, 17, 19 · Tập sạch ngoài nguồn 4.318 PDF (2,05 GiB)',
    origin: 'veraPDF, Mozilla PDF.js, NapierOne (999) + 3.127 PDF lưu trữ thực từ RFC Editor (997), arXiv (868), Federal Register (990), NIST (193), NASA (55), US Copyright (24).',
    protocol: 'Quét thật 100% luồng byte trong máy ảo REMnux ngắt mạng (0 sự kiện VNET trong vmware.log); đối sánh cùng tập với Luật tĩnh [8] và GIN [31].',
  },
  {
    slides: 'Slide 13, 16, 17 · Mã độc thực tế 1.600 PDF (2020–2026)',
    origin: 'Kho mã độc thực tế abuse.ch MalwareBazaar giai đoạn 2020–2026 (717,60 MiB, 1.303 cụm TLSH chấm trực tiếp, 662 cụm hậu huấn luyện 2023–2026).',
    protocol: 'Quét ngắt mạng trên REMnux cho cả MLP (4,34%), GIN [31] (6,95%), XGBoost [27] (7,50%), Tầng 1 (33,38% · 93/93 khóa độc) và Tầng 1+2 (68,38% · khớp 1.586/1.586 ONNX).',
  },
  {
    slides: 'Slide 13, 14, 18, 19 · 80 PDF đối chứng byte & tốc độ CPU',
    origin: '68 PDF đa hệ điều hành (đã gồm 25 PDF ghép byte thật B = 1..100 và 8 mẫu CDR) cộng 12 PDF đa đích độc lập chứa 6–16 link sạch; đo trên Intel Core i5-14400F (thuần CPU).',
    protocol: 'Chạy đối chứng trực tiếp PyTorch FP32 vs. ONNX Runtime 1.31.1 (68/68 khớp tuyệt đối; khóa SHA-256 tại Phụ lục C, Bảng C.5).',
  },
];
