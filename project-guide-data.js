// Dữ liệu cho Sổ tay kiến trúc, thuật toán và thực nghiệm — MalPDF DeepDetection.
// Mọi số liệu đối khớp trực tiếp với bản luận văn chính thức (97 trang EN / 96 trang VI), 22 slide bảo vệ và bộ kịch bản demo.

export const GUIDE_TABS = [
  { id: 'overview', slug: 'tong-quan', label: '1. Tổng quan & mô phỏng' },
  { id: 'extractor', slug: 'trich-xuat', label: '2. Trích xuất & 4 kênh' },
  { id: 'ml-math', slug: 'may-hoc-11-cong-thuc', label: '3. Mô hình, tốc độ & công thức' },
  { id: 'post-cdr', slug: 'conformal-tier2-cdr', label: '4. Conformal, Tầng 2 & CDR' },
  { id: 'lab-exp', slug: 'du-lieu-thuc-nghiem', label: '5. Thực nghiệm & đối sánh' },
  { id: 'code-deploy', slug: 'ma-nguon-trien-khai', label: '6. Cấu trúc code & triển khai' },
  { id: 'mastery', slug: 'nho-nhanh', label: '7. Đóng góp & câu hỏi ôn' },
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
    summaryVi: 'Tài liệu sạch và bài báo khoa học arXiv thoát ngay ở lõi tĩnh Tầng 1 trong dưới 200 ms, không chạy OCR hay gọi LLM.',
    slideId: 15,
    thesisPage: 54,
    ttsVi: 'Với tài liệu khoa học sạch hoặc bài báo arXiv có tệp đính kèm hợp lệ, bộ trích xuất hoàn tất trong khoảng 180 mili-giây. Mạng PDF-TransGraph chấm 0,14 phần trăm lành tính nhờ lấy mẫu nút filespec thực nghiệm, tầng Mondrian Conformal chứng nhận tập đơn lành tính, tầng 2 OCR và LLM bỏ qua hoàn toàn nên không tốn chi phí gọi mô hình ngôn ngữ.',
    stages: {
      stage12: { state: 'clean', badge: 'Complete · ~180 ms', detail: 'Đọc đủ 2 trang, 0 khóa thực thi, 0 sai biệt parser. Với bài báo arXiv có /EmbeddedFile, cạnh tham chiếu được gán đúng mã 7.' },
      stage34: { state: 'clean', badge: '0,14% BENIGN · 1,66 ms', detail: '4 nhóm đặc trưng đồng thuận lành tính, xuất một xác suất đã hiệu chuẩn trực tiếp trên ONNX Opset 17.' },
      stage5: { state: 'clean', badge: 'Conformal {0}', detail: 'u₀(x) > 0,01 và u₁(x) ≤ 0,01 -> chứng nhận tập đơn {lành tính}. Không có nút kích hoạt nào nổi bật.' },
      tier2: { state: 'skipped', badge: 'Bỏ qua (0 OCR · 0 LLM)', detail: '92,20% tệp sạch thoát ngay tại đây, giữ độ trễ thấp và tránh phát sinh báo nhầm ngoài nguồn.' },
      stage6: { state: 'skipped', badge: 'Không cần làm sạch', detail: 'Giữ nguyên từng byte của tài liệu sạch.' },
      result: { state: 'clean', badge: 'An toàn · giao ngay', detail: 'Trả kết quả ngay trên Web (kể cả khi quét song song 4 tệp) hoặc cho qua cổng thư (PASSED).' },
    },
  },
  {
    id: 'active_graft',
    label: '2. Mã độc JS + nhồi 100 trang rác',
    fileHint: '02_active_trigger_js_openaction.pdf (317,3 KB · 5 khóa kích hoạt)',
    summaryVi: 'Dù bị ghép thêm B = 100 nhánh trang sạch để pha loãng, nón nhân quả 24-D vẫn giữ bất biến 0 ULP, chỉ đúng nút /OpenAction và /JS rồi làm sạch tại chỗ đạt SSIM 1,00.',
    slideId: 13,
    thesisPage: 56,
    ttsVi: 'Với tệp mang khóa kích hoạt OpenAction và JavaScript kể cả khi bị nhồi thêm 100 trang sạch, bộ trích xuất ưu tiên giữ đường đi hành động từ Catalog. Kênh ActionSubgraphIR chỉ nhìn trong nón nhân quả 8 bước nên không bị pha loãng. Tầng 1 bắt độc hại 100 phần trăm, trọng số w i chỉ đích danh nút gây hại, sau đó bộ CDR dùng pikepdf cắt sạch 5 khóa tại chỗ giữ nguyên 9.839 ký tự cùng SSIM 100 phần trăm và quét lại xác nhận về lành tính 0,14 phần trăm.',
    stages: {
      stage12: { state: 'active', badge: '5 khóa kích hoạt', detail: 'Tách ra /OpenAction, /AA, /Names/JavaScript và mã JS thực thi. Trần 200 đỉnh luôn ưu tiên giữ trọn nhánh hành động từ /Catalog.' },
      stage34: { state: 'threat', badge: '100,00% MALICIOUS', detail: 'ActionSubgraphIR chuẩn hóa theo nón nhân quả giữ sai lệch 0,0 ULP khi ghép nhánh thụ động. Kích hoạt 4 nhóm hành vi MITRE ATT&CK.' },
      stage5: { state: 'threat', badge: 'Conformal {1} · Hit@1', detail: 'Chứng nhận tập đơn {độc hại}. Tách bạch phần giải thích mô hình (trọng số đọc w_i định vị đúng nút kích hoạt) và bảng bằng chứng tĩnh.' },
      tier2: { state: 'skipped', badge: 'Bỏ qua (Tầng 1 đã bắt)', detail: 'Tầng 1 đã chặn chắc chắn 100% nên không cần gọi OCR hay LLM.' },
      stage6: { state: 'clean', badge: 'CDR gỡ 5 khóa · SSIM 1,00', detail: 'pikepdf sửa trực tiếp trên luồng byte gốc: giữ 2/2 trang, 9.839 ký tự, 99,84% dung lượng. Quét lại độc lập xác nhận 0,14% lành tính.' },
      result: { state: 'clean', badge: 'Đã làm sạch · mở tải', detail: 'Mở tải bản PDF sạch trên Web hoặc thay đính kèm sạch trong thư .eml (DISARMED_AND_QUARANTINED), lưu cách ly bản gốc.' },
    },
  },
  {
    id: 'uri_lure',
    label: '3. Mồi lừa đảo URI không script',
    fileHint: '03_phishing_uri_lure_tier1_28d.pdf (317,0 KB · 0 JavaScript)',
    summaryVi: 'Không có JavaScript hay mã khai thác, nhưng kênh ngữ nghĩa 28-D kết hợp mạng chấm điểm từ vựng URI chặn ngay ở Tầng 1 với xác suất 99,95%.',
    slideId: 15,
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
    summaryVi: 'Trường hợp khó của phân tích tĩnh: tệp chỉ chứa 1 bức ảnh hóa đơn giả không script, không link. Tầng 2 ONNX RapidOCR + 9Router bắt 94,55% trên CPU mà không cần sandbox.',
    slideId: 15,
    thesisPage: 45,
    ttsVi: 'Đây là tình huống khó khi kẻ tấn công chụp phẳng hóa đơn giả Norton 499 đô la thành ảnh bitmap, không chứa JavaScript và không có đường link nào. Tầng 1 chấm 0,14 phần trăm vì đồ thị không có trigger, nhưng bộ lọc cổng nhận ra trang ảnh thưa chữ nên đẩy chọn lọc lên Tầng 2. RapidOCR trên CPU đọc ra 265 ký tự kèm số tổng đài lừa gọi lại, bọc trong hàng rào nonce chống tiêm lệnh rồi gửi qua 9Router để nâng phán quyết lên độc hại 94,55 phần trăm mà không cần dựng sandbox.',
    stages: {
      stage12: { state: 'clean', badge: '0 JS · 0 URI · 1 ảnh phủ trang', detail: 'Không có khóa thực thi hay đường link nào trong cây đối tượng; ghi nhận chữ gốc = 0 và ảnh phủ > 85% diện tích trang.' },
      stage34: { state: 'clean', badge: 'Tầng 1: 0,14% (giữ nguyên)', detail: 'Lõi PDF-TransGraph đóng băng trả 0,14% đúng theo cấu trúc tĩnh, không bị bẻ cong bằng luật cứng.' },
      stage5: { state: 'active', badge: 'Đẩy chọn lọc sang Tầng 2', detail: 'Cổng chọn lọc nhận diện mẫu ảnh thưa chữ nghi vấn nên kích hoạt nhánh Tầng 2.' },
      tier2: { state: 'threat', badge: 'OCR 265 ký tự -> 94,55%', detail: 'PyMuPDF 150 DPI + ONNX RapidOCR đọc 265 ký tự và số gọi lại 1-888-555-0199 -> bọc nonce chống tiêm lệnh -> 9Router (độ tin cậy 0,99, callback_invoice_toad) + đối chứng tín hiệu tĩnh -> MALICIOUS.' },
      stage6: { state: 'skipped', badge: 'Không mở sandbox', detail: 'Xử lý trọn trong RAM trên CPU phổ thông mất ~1,3–3,1 giây, không khởi chạy trình đọc PDF.' },
      result: { state: 'threat', badge: 'MALICIOUS (94,55%)', detail: 'Hiển thị tách bạch điểm Tầng 1 (0,14%), văn bản OCR và kết quả kiểm tra ngữ nghĩa Tầng 2.' },
    },
  },
  {
    id: 'eml_encrypted',
    label: '5. Email .eml kèm PDF khóa mật khẩu',
    fileHint: '03_email_encrypted_no_password.eml & 04_..._with_password_in_body.eml',
    summaryVi: 'Cổng thư RFC 5322 thử tối đa 8 mật khẩu tường minh tách từ thân thư ngay trong RAM: mở được thì quét bình thường (PASSED), không có mật khẩu thì cách ly an toàn trong ~45 ms.',
    slideId: 18,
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
    title: '1. Đối chiếu 3 trình đọc đồng thời (Differential Parsing)',
    file: 'src/malpdf/scanner/ingestion.py · raw_forensic.py',
    points: [
      'Kết hợp pikepdf (lõi C++ QPDF), pypdf (Python thuần) và bộ quét token nhị phân thô.',
      'So sánh sai biệt giữa các trình đọc để phát hiện kỹ thuật giấu khóa hoặc chèn nhiều đuôi %%EOF giả (vẫn giữ 0 báo nhầm trên tệp ký số hợp lệ có 2 %%EOF).',
      'Giải nén luồng đối tượng /ObjStm có trần an toàn chống bom giải nén và khôi phục tên khóa làm rối dạng hex #XX.',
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
      '9 loại đỉnh (0–8): Catalog (0), Pages (1), Page (2), Action (3), JavaScript (4), Stream (5), Form/XFA (6), Filespec (7), đối tượng gián tiếp khác (8).',
      '8 loại cạnh cơ bản (0–7): tách bạch cạnh kích hoạt hành động (mã 5) khỏi cạnh tham chiếu tài liệu thông thường (mã 7).',
      'Tích hợp mã hóa bước đi ngẫu nhiên có hướng 16 bước (RWSE), bậc vào/ra, khoảng cách tới nút đích và ma trận đường đi ngắn nhất 2 chiều.',
    ],
  },
  {
    code: 'Kênh 2 · 24-D',
    name: 'ActionSubgraphIR (Nón nhân quả ≤ 8 bước)',
    dims: 'Vector cố định 24 chiều chuẩn hóa theo nón kích hoạt',
    why: 'Chống pha loãng khi bị ghép trang sạch: chỉ thống kê cấu trúc trên những đỉnh có đường đi có hướng tới nút kích hoạt trong ≤ 8 bước.',
    details: [
      'Tập nút đích S gồm các nút có khả năng kích hoạt thực thi theo ISO 32000-1 (mã 3, 5, 7).',
      'Các nhánh trang sạch ghép thêm ngoài nón nhân quả bị che bằng chỉ thị I_S(i) = 0 -> vector 24-D bất biến 0,0 ULP.',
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

export const ONNX_MODELS = [
  {
    name: 'PDF-TransGraph (Mạng đồ thị hợp nhất 4 kênh)',
    file: 'ONNX Opset 17 · 14 tensor tĩnh',
    size: '3,60 MiB',
    params: '959.992 tham số',
    latency: '1,662 ms CPU',
    desc: 'Mô hình nhị phân chính phi rẽ nhánh (0 toán tử If/Loop/Scan). Nhiệt độ T* = 1,12551, ngưỡng vận hành 0,14615, sai lệch logit tối đa so với PyTorch là 2,86 × 10⁻⁶.',
  },
  {
    name: 'Mạng đa nhãn 8 nhóm hành vi (MITRE ATT&CK)',
    file: 'ONNX Opset 17 · 8 đầu nhị phân độc lập',
    size: '3,84 MiB',
    params: '988.721 tham số',
    latency: '~2,04 ms CPU',
    desc: 'Ghép 3 vector cấu trúc, vector hợp nhất và 16 tín hiệu parser phụ (640-D -> 256-D residual) để phân loại 8 nhóm hành vi độc hại phục vụ giải thích pháp y.',
  },
  {
    name: 'Mạng chấm điểm từ vựng đường dẫn URI',
    file: 'ONNX Opset 17 · 36 đặc trưng URL',
    size: '186,3 KiB',
    params: '46.977 tham số',
    latency: '< 0,2 ms CPU',
    desc: 'Mạng nhẹ đánh giá 36 đặc trưng từ vựng URL đã chuẩn hóa (t_low = 0,50, t_high = 0,991) rồi nạp vào vector ngữ nghĩa 28-D cho PDF-TransGraph.',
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
  ],
};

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

export const THESIS_EQUATIONS = [
  {
    num: 1,
    name: 'Đồ thị dị thể có hướng của tệp PDF',
    formulaHtml: 'G = (V, E, τ<sub>V</sub>, τ<sub>E</sub>, X)',
    thesisPage: 33,
    slideId: 8,
    analogyVi: 'Mỗi đối tượng trong PDF (trang, hành động, script, tệp nhúng) là một đỉnh trong V, mỗi mũi tên tham chiếu là một cạnh có hướng trong E, còn X là hồ sơ 23 chỉ số của từng đỉnh.',
    symbols: [
      'G: Đồ thị đối tượng có hướng biểu diễn tài liệu PDF.',
      'V: Tập đỉnh được giữ lại (tối đa 200 đối tượng ưu tiên theo đường kích hoạt).',
      'E: Tập cạnh tham chiếu có hướng không có vòng tự trỏ.',
      'τ_V, τ_E: Hàm gán nhãn 9 loại đỉnh (0–8) và 8 loại quan hệ cạnh (0–7).',
      'X: Ma trận đặc trưng số 23 chiều cho từng đỉnh.',
    ],
    qaTip: 'Hỏi: Vì sao dùng đồ thị có hướng thay vì vô hướng? -> Vì mũi tên /Catalog → /OpenAction → /JS thể hiện chiều kích hoạt nhân quả; bỏ chiều đi sẽ làm lẫn lộn đối tượng gọi và đối tượng bị gọi.',
  },
  {
    num: 2,
    name: 'Nón nhân quả ngược 8 bước tới nút kích hoạt',
    formulaHtml: 'd<sub>S</sub>(i) = min<sub>s∈S</sub> d<sub>G</sub>(i, s), &emsp; I<sub>S</sub>(i) = <b>1</b>[d<sub>S</sub>(i) ≤ 8]',
    thesisPage: 34,
    slideId: 8,
    analogyVi: 'Một đỉnh i chỉ nằm trong vùng xét (I_S = 1) nếu từ nó có đường đi có hướng tới ít nhất một nút kích hoạt s trong tối đa 8 bước. Nhánh trang sạch ghép ở phía khác có I_S = 0 nên không làm loãng thống kê.',
    symbols: [
      'S: Tập nút đích có khả năng kích hoạt thực thi (mã 3, 5, 7).',
      'd_G(i, s): Độ dài đường đi ngắn nhất có hướng từ đỉnh i tới đỉnh s.',
      'd_S(i): Khoảng cách ngắn nhất từ đỉnh i tới nút đích gần nhất trong S.',
      'I_S(i): Cờ nhị phân bằng 1 nếu đỉnh i thuộc nón nhân quả ≤ 8 bước, ngược lại bằng 0.',
    ],
    qaTip: 'Hỏi: Con số 8 bước lấy từ đâu? -> Đủ bao trùm chuỗi tham chiếu thực tế từ /Catalog qua /Pages, /Page, /Annots, /A tới /JS hoặc /URI trong chuẩn PDF mà vẫn loại gọn nhánh trang trí.',
  },
  {
    num: 3,
    name: 'Độ lệch cấu trúc hai chiều và quan hệ cạnh (SPD Bias)',
    formulaHtml: 'B<sub>ij</sub><sup>(ℓ,h)</sup> = b<sub>fwd</sub><sup>(ℓ,h)</sup>(d̄<sub>ij</sub>) + b<sub>rev</sub><sup>(ℓ,h)</sup>(d̄<sub>ji</sub>) + b<sub>edge</sub><sup>(ℓ,h)</sup>(r<sub>ij</sub>)',
    thesisPage: 37,
    slideId: 9,
    analogyVi: 'Transformer chuẩn xem các nút ngang hàng nhau. Công thức (3) đưa cấu trúc đồ thị vào đầu chú ý bằng 3 bảng tra cứu học được: khoảng cách chiều đi (i → j), chiều về (j → i) và loại cạnh trực tiếp giữa hai nút.',
    symbols: [
      'B_ij^(ℓ,h): Độ lệch chú ý có hướng giữa đỉnh i và j ở lớp ℓ, đầu h.',
      'd̄_ij, d̄_ji: Khoảng cách đường đi ngắn nhất chiều đi và chiều về (chặn trần ở nhóm 9).',
      'r_ij: Mã quan hệ cạnh trực tiếp từ i sang j (0 nếu không nối trực tiếp, 1–8 nếu có).',
      'b_fwd, b_rev, b_edge: Các bảng độ lệch vô hướng học được theo lớp và theo đầu.',
    ],
    qaTip: 'Hỏi: Khác gì Graphormer gốc? -> Graphormer gốc dùng đồ thị vô hướng (d_ij = d_ji); tách riêng d̄_ij và d̄_ji giúp phân biệt chiều gọi thực thi với con trỏ ngược /Parent.',
  },
  {
    num: 4,
    name: 'Trọng số tự chú ý có hướng (Structure-Biased Attention)',
    formulaHtml: 'α<sub>ij</sub><sup>(ℓ,h)</sup> = softmax<sub>j</sub>( (q<sub>i</sub><sup>(ℓ,h)</sup> · k<sub>j</sub><sup>(ℓ,h)</sup>) / √d<sub>k</sub> + B<sub>ij</sub><sup>(ℓ,h)</sup> )',
    thesisPage: 38,
    slideId: 9,
    analogyVi: 'Mức độ đỉnh i chú ý tới đỉnh j phụ thuộc vào hai phần cộng lại: độ tương thích nội dung (q · k) cộng với độ lệch vị trí cấu trúc trong đồ thị từ Công thức (3).',
    symbols: [
      'α_ij^(ℓ,h): Trọng số chú ý chuẩn hóa mà đỉnh i dành cho đỉnh j.',
      'q_i, k_j: Vector truy vấn (Query) của đỉnh i và khóa (Key) của đỉnh j.',
      '√d_k: Hệ số chia giữ phương sai tích vô hướng ổn định.',
      'B_ij^(ℓ,h): Độ lệch cấu trúc hai chiều từ Công thức (3).',
    ],
    qaTip: 'Hỏi: Chi phí tính toán O(N²) có làm chậm CPU không? -> Không, vì N bị chặn cứng tối đa 200 đỉnh nên toàn bộ lượt suy luận chỉ mất 1,662 ms trên CPU ONNX.',
  },
  {
    num: 5,
    name: 'Tóm tắt đồ thị có cổng & định vị nút gây hại 1 lượt',
    formulaHtml: 'w<sub>i</sub> = softmax<sub>i</sub>(g<sub>gate</sub>(h<sub>i</sub>)), &emsp; e<sub>g</sub> = Proj<sub>128</sub>([ ∑<sub>i=1..N</sub> w<sub>i</sub> h<sub>i</sub> ∥ max<sub>i</sub> h<sub>i</sub> ∥ s<sub>12</sub> ])',
    thesisPage: 38,
    slideId: 9,
    analogyVi: 'Mạng chấm cho mỗi đỉnh trọng số nổi bật w_i rồi nén đồ thị về 1 vector 128 chiều e_g. Chính w_i được dùng trực tiếp để chỉ ra đối tượng đáng nghi mà không cần chạy thêm giải thuật XAI nhiều lượt.',
    symbols: [
      'h_i: Vector biểu diễn 128 chiều cuối cùng của đỉnh i.',
      'g_gate: Mạng cổng 2 lớp tanh chấm độ nổi bật của từng đỉnh.',
      'w_i: Trọng số đọc chuẩn hóa (đạt Hit@1 = 93,60% dưới nút nhiễu, 12/12 mẫu thực đa đích).',
      's_12: Vector 12 chiều log(1 + count) tóm tắt số lượng từng loại đỉnh và cạnh.',
      'e_g: Vector nhúng 128 chiều đại diện cho nhánh đồ thị.',
    ],
    qaTip: 'Hỏi: Vì sao ghép thêm max pooling bên cạnh tổng theo w_i? -> Tổng có trọng số nắm ngữ cảnh chung, còn max pooling giữ trọn tín hiệu cực đại ngay cả khi chỉ có 1 nút độc giữa 199 nút sạch.',
  },
  {
    num: 6,
    name: 'Hợp nhất đa nhánh có mặt nạ & tương tác cặp Hadamard',
    formulaHtml: 'ẽ<sub>k</sub> = m<sub>k</sub> LayerNorm<sub>k</sub>(e<sub>k</sub>), &ensp; s = ∑ g<sub>k</sub> ẽ<sub>k</sub>, &ensp; p = (∑<sub>(u,v)∈P</sub> Proj<sub>pair</sub>(ẽ<sub>u</sub> ⊙ ẽ<sub>v</sub>)) / max(1, |P|), &ensp; e<sub>f</sub> = Proj<sub>out</sub>([s ∥ p])',
    thesisPage: 39,
    slideId: 9,
    analogyVi: 'Khi PDF hỏng một phần khiến thiếu nhánh đồ thị (m_g = 0), mặt nạ tự tắt nhánh bị thiếu để không gây nhiễu. Với các nhánh còn lại, tích từng phần tử ẽ_u ⊙ ẽ_v đo mức tương hợp giữa đồ thị, nón hành động và đặc trưng tệp.',
    symbols: [
      'k ∈ {t, g, c}: Chỉ số 3 nhánh cấu trúc: bảng (t), đồ thị (g), Action-IR (c).',
      'm_k: Cờ sẵn có (1 nếu trích xuất được, 0 nếu thiếu).',
      'g_k: Trọng số cổng softmax có che mặt nạ cho từng nhánh.',
      '⊙: Phép nhân từng phần tử (Hadamard) đo cộng hưởng giữa các nhánh đang bật.',
      'e_f: Vector đặc trưng cấu trúc 128 chiều trước khi cộng độ dịch ngữ nghĩa 28-D.',
    ],
    qaTip: 'Hỏi: Nếu tệp hỏng không dựng được đồ thị thì sao? -> m_g = 0, mạng vẫn suy luận ổn định bằng nhánh bảng 29-D (trên 912 tệp trích chưa trọn vẹn bắt 910/910 mã độc, 0 báo nhầm).',
  },
  {
    num: 7,
    name: 'Hiệu chuẩn xác suất bằng co giãn nhiệt độ (Temperature Scaling)',
    formulaHtml: 'p<sub>cal</sub>(y = 1 | x) = σ( z(e<sub>f</sub>) / T<sup>*</sup> ), &emsp; T<sup>*</sup> > 0',
    thesisPage: 40,
    slideId: 10,
    analogyVi: 'Mạng nơ-ron hay đẩy xác suất quá sát 0 hoặc 1. Chia logit cho một hằng số dương T* = 1,12551 giúp con số phần trăm phản ánh sát tần suất sai thực tế mà không đổi thứ hạng mẫu.',
    symbols: [
      'z(e_f): Logit thô từ đầu phân loại nhị phân (đã cộng độ dịch ngữ nghĩa 28-D nếu kích hoạt).',
      'T*: Nhiệt độ tối ưu khớp trên 2.152 tệp hiệu chuẩn độc lập (seed 42: T* = 1,12551).',
      'σ(·): Hàm sigmoid ánh xạ vào khoảng (0, 1).',
      'p_cal(y = 1 | x): Xác suất đã hiệu chuẩn cho lớp độc hại.',
    ],
    qaTip: 'Hỏi: T* có làm đổi ROC-AUC hay thứ tự tệp không? -> Không, vì chia cho hằng số dương T* > 0 bảo toàn tuyệt đối thứ tự điểm, chỉ hạ sai số hiệu chuẩn ECE xuống 0,00117 (seed 42).',
  },
  {
    num: 8,
    name: 'Hàm phạt đơn điệu chống tấn công ghép nhánh sạch',
    formulaHtml: 'L<sub>mono</sub> = 𝔼<sub>y=1</sub>[ ( max( 0, stopgrad(σ(z<sub>G</sub>)) − σ(z<sub>G<sup>+</sup></sub>) ) )<sup>2</sup> ]',
    thesisPage: 41,
    slideId: 10,
    analogyVi: 'Khi lấy một tệp mã độc G rồi ghép thêm trang sạch thành G+, điểm độc hại không được giảm xuống; nếu giảm thì bị phạt bình phương phần tụt. Phép stopgrad khóa điểm gốc lại để mạng không hạ điểm gốc xuống né phạt.',
    symbols: [
      'G, G+: Đồ thị mã độc gốc và phiên bản bị ghép thêm nhánh sạch thụ động.',
      'z_G, z_{G+}: Logit dự đoán trên bản gốc và bản bị ghép nhánh.',
      'stopgrad(·): Khóa đạo hàm ở bản gốc để mạng buộc phải giữ cao điểm trên bản ghép G+.',
      'L_mono: Tổn thất đơn điệu áp cho cả đầu hợp nhất lẫn đầu đồ thị phụ.',
    ],
    qaTip: 'Hỏi: Vì sao cần stopgrad trong L_mono? -> Nếu bỏ stopgrad, tối ưu có thể lách phạt bằng cách kéo σ(z_G) xuống bằng σ(z_{G+}), làm giảm độ nhạy trên mẫu gốc.',
  },
  {
    num: 9,
    name: 'Điểm bất tương thích & giá trị p theo từng lớp (Mondrian)',
    formulaHtml: 'A(x, y) = 1 − p<sub>cal</sub>(y | x), &emsp; u<sub>y</sub>(x) = ( 1 + |{ i ∈ I<sub>y</sub> : A(x<sub>i</sub>, y) ≥ A(x, y) }| ) / ( |I<sub>y</sub>| + 1 )',
    thesisPage: 44,
    slideId: 10,
    analogyVi: 'So độ “lạ” A(x, y) của tệp mới x với toàn bộ tệp cùng lớp đã biết trong tập hiệu chuẩn 2.152 tệp. Tệp càng giống lớp y thì u_y(x) càng cao; tệp lạ với cả hai lớp thì cả u₀ và u₁ đều nhỏ.',
    symbols: [
      'A(x, y): Điểm bất tương thích (càng cao nghĩa là x càng ít giống lớp y).',
      'I_y: Tập mẫu hiệu chuẩn độc lập có nhãn thật là y (tính tách riêng y = 0 và y = 1).',
      'u_y(x): Giá trị p-value Mondrian cho giả thuyết tệp x thuộc lớp y.',
      'Hằng số +1 ở tử và mẫu: Đảm bảo bảo chứng thống kê hữu hạn mẫu chuẩn xác.',
    ],
    qaTip: 'Hỏi: Vì sao tách riêng từng lớp (Mondrian) thay vì gộp chung? -> Khi tỷ lệ tệp sạch và độc lệch nhau, tách lớp giúp khống chế độc lập tỷ lệ sai ở từng lớp cùng mức α = 0,01.',
  },
  {
    num: 10,
    name: 'Tập dự đoán Conformal ở mức ý nghĩa α = 0,01',
    formulaHtml: 'C<sub>α</sub>(x) = { y ∈ {0, 1} : u<sub>y</sub>(x) > α }, &emsp; α = 0,01',
    thesisPage: 44,
    slideId: 10,
    analogyVi: 'Lớp nào có giá trị p vượt 0,01 sẽ nằm trong tập đầu ra. Nhờ vậy hệ thống tách rõ 4 trạng thái: {lành tính}, {độc hại}, vùng biên {lành tính, độc hại} và tập rỗng ∅ khi trượt phân phối.',
    symbols: [
      'α = 0,01: Mức sai số mục tiêu từng lớp (độ phủ danh nghĩa 99%).',
      '{0}: Tập đơn chứng nhận lành tính.',
      '{1}: Tập đơn chứng nhận độc hại.',
      '{0, 1}: Vùng biên cần rà soát kỹ hơn.',
      '∅: Tập rỗng — từ chối đoán liều khi tệp lệch khỏi phân phối đã học.',
    ],
    qaTip: 'Hỏi: Khi nào xuất hiện tập rỗng ∅? -> Khi tệp mới không phù hợp với cả lớp sạch lẫn lớp độc đã học (ví dụ định dạng bất thường hoặc trượt phân phối), giúp định tuyến kiểm tra bổ sung.',
  },
  {
    num: 11,
    name: 'Sai số hiệu chuẩn kỳ vọng 10 khoảng (10-Bin ECE)',
    formulaHtml: 'ECE = ∑<sub>m=1..10</sub> ( |B<sub>m</sub>| / n ) · | ȳ<sub>m</sub> − p̄<sub>m</sub> |',
    thesisPage: 50,
    slideId: 14,
    analogyVi: 'Chia dải xác suất [0, 1] thành 10 khoảng đều nhau. Nếu trong khoảng 0,8–0,9, trung bình mô hình báo 0,85 và tỷ lệ mã độc thực tế cũng đúng 0,85 thì sai số bằng 0. ECE càng sát 0 thì xác suất đầu ra càng đáng tin.',
    symbols: [
      'B_m: Tập các tệp có xác suất dự đoán rơi vào khoảng thứ m (1..10).',
      'n: Tổng số tệp đánh giá.',
      'ȳ_m: Tỷ lệ mã độc thực tế trong khoảng B_m.',
      'p̄_m: Xác suất dự đoán trung bình của mô hình trong khoảng B_m.',
    ],
    qaTip: 'Hỏi: ECE của PDF-TransGraph đạt bao nhiêu? -> Seed 42 đạt 0,00117 (trung bình 5 seed 0,00160 ± 0,00053), sát đường chéo lý tưởng.',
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
  { set: '{0}', name: 'Chứng nhận lành tính', tone: 'clean', desc: 'u₀(x) > 0,01 và u₁(x) ≤ 0,01. Có bảo chứng thống kê 99% tệp sạch — đạt 99,63% trên 3.558 tệp sạch ngoài nguồn.' },
  { set: '{1}', name: 'Chứng nhận độc hại', tone: 'threat', desc: 'u₁(x) > 0,01 và u₀(x) ≤ 0,01. Xác nhận chắc chắn độc hại — kích hoạt đề xuất làm sạch CDR hoặc cách ly cổng thư.' },
  { set: '{0, 1}', name: 'Vùng biên chưa chắc chắn', tone: 'warn', desc: 'Cả u₀ và u₁ đều > 0,01. Nằm sát ranh giới quyết định, đánh dấu rà soát kỹ hơn hoặc chuyển Tầng 2 nếu đạt điều kiện.' },
  { set: '∅', name: 'Tập rỗng (lệch phân phối)', tone: 'quarantine', desc: 'Cả u₀ và u₁ đều ≤ 0,01. Tệp lạ so với cả hai lớp đã học — từ chối đoán liều và đẩy kiểm tra thứ cấp.' },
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
  { step: '6. Đối chứng tĩnh & đóng an toàn', detail: 'Chỉ nâng lên MALICIOUS khi độ tin cậy ≥ 0,88 và có tín hiệu tĩnh khách quan (số tổng đài, ảnh phủ trang kèm thanh toán, URI/QR lạ). Lỗi mạng hay timeout tự rơi về Tầng 1.' },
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
      { label: 'MLP phẳng (29 đặc trưng)', valueText: '26,15% (57 / 218)', pct: 26.2, tone: 'err' },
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
    caption: 'Đối chiếu với 3 mô hình thuần cấu trúc độc lập và đánh giá khi ghép thêm Tầng 2 OCR + LLM không cần sandbox',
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
  { group: 'RQ2 · Mở rộng Tầng 2 (4.727 PDF)', metric: '68,38% tổng (891/1.303) · 79,84% URI/QR · ROC-AUC 0,9126', note: '92,20% sạch không gọi LLM · FPR sạch 8/3.127 (0,26%) · +0 FP trên 1.228 TLSH' },
  { group: 'RQ3 · Conformal, XAI & CDR', metric: 'Conformal 99,63% sạch · Hit@1 = 93,60% · CDR SSIM = 1,00', note: 'CDR + quét lại 418,5 ms · Giữ ≥ 98,93% dung lượng · 100% văn bản' },
  { group: 'RQ3 · Tốc độ CPU & Streaming', metric: '3 ONNX 7,62 MiB · 1,662 ms lõi · 134,4 ms SDK · 5,03 PDF/s', note: 'Nhanh hơn 3,31× so với PyTorch CPU · Quét lô Web nhanh 1,70×–2,21×' },
];

export const CODEBASE_MAP = [
  { area: 'Lõi trích xuất và quét', path: 'src/malpdf/scanner/ · extraction/ · static/', keyFiles: 'ingestion.py, engine.py, static_evidence.py, conformal.py, visual_ocr.py, tier2_triage.py, qr_scan.py, js_intent.py', desc: 'Đọc 3 parser có biên, chiếu đồ thị 200 đỉnh, tổng hợp 28-D ngữ nghĩa, Mondrian Conformal và điều phối Tầng 2 OCR + 9Router.' },
  { area: 'Mô hình học sâu và huấn luyện', path: 'src/malpdf/models/ · scripts/lab/', keyFiles: 'Kiến trúc PDF-TransGraph, mạng 8 nhóm hành vi, mạng từ vựng URI, các baseline (GIN, XGBoost, LightGBM, MLP)', desc: 'Cài đặt PyTorch cho 3 mô hình trong hệ thống, bộ mô hình đối chứng và kịch bản huấn luyện 5 seed trên CUDA.' },
  { area: 'Bản chạy thật ONNX & HF Space', path: 'production/', keyFiles: 'onnx_engine.py, onnx_taxonomy.py, web_service.py, app.py, sidecar_9router.py, 9router_space/hf_supervisor.mjs', desc: 'Triển khai thuần ONNX Runtime không cần PyTorch trên Docker CPU; chạy sidecar 9Router nội bộ trên 127.0.0.1:20128 có đồng bộ AES-256-GCM.' },
  { area: 'Làm sạch CDR và cổng Email .eml', path: 'src/malpdf/cdr/ · src/malpdf/gateway/', keyFiles: 'cdr/engine.py, gateway/mail_filter.py', desc: 'Làm sạch trực tiếp trên luồng byte gốc bằng pikepdf kèm đo SSIM từng trang và lọc thư RFC 5322 (tự mở mật khẩu trong thân thư hoặc cách ly tệp khóa).' },
  { area: 'Giao diện Web song ngữ và streaming', path: 'src/malpdf/web/', keyFiles: 'http.py, store.py, app.py, templates/index.html, static/dashboard-{core,app,graph,ai,i18n,integrations}.js', desc: 'Đọc request.stream() trực tiếp trong RAM (zero-spool), băm SHA-256 và giải nén gzip tăng dần; frontend 2 làn tải + 4 làn quét song song, cô lập phiên bằng cookie riêng.' },
  { area: '5 kênh tích hợp doanh nghiệp', path: 'src/malpdf/api_v1/ · guard_cli/ · daemons/ · integrations/', keyFiles: 'api_v1/router.py, webhook.py, siem_formats.py, guard_cli/runner.py, daemons/smtp_relay.py, icap_server.py, chrome_extension/', desc: 'Tất cả chạy thuần ONNX không import torch: REST API v1 + SIEM/SDK, CLI SARIF & watch-dir, Postfix SMTP, Squid ICAP, tiện ích Chrome MV3.' },
  { area: 'Lab REMnux ngắt mạng & lưu chứng cứ', path: 'scripts/lab/ · reports/experiments/', keyFiles: 'lab_auto_cycle.py, eval_external_malware_2020_2026.py, eval_tier2_9router_two_class.py, locked_methodology.json', desc: 'Tự động hóa 5 pha ngắt mạng REMnux và lưu bất biến toàn bộ kết quả thực nghiệm kèm băm SHA-256.' },
  { area: 'Luận văn, Slide và bộ tệp Demo', path: 'docs/luan_van_ctu/ · artifacts/demo_kit/', keyFiles: 'Luận văn (97p EN / 96p VI), Slide bảo vệ (22p), KICH_BAN_DEMO_CHI_TIET.md, DEMO_MANIFEST.json', desc: 'Hồ sơ nộp bài khóa băm SHA-256 cùng 10 tệp demo đã kiểm thử trực tiếp 10/10 trên Hugging Face Space.' },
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
    title: 'Bộ trích xuất tĩnh đa parser có biên (Extractor)',
    body: 'Chiếm 97,35% thời lượng quét lõi: kết hợp pikepdf, pypdf và bộ quét token thô để bắt sai biệt parser, giải nén /ObjStm và khôi phục #XX có trần, giữ ưu tiên đường kích hoạt từ /Catalog trong 200 đỉnh và gắn rõ trạng thái complete / partial / failed.',
    slideId: 19,
    thesisPage: 72,
  },
  {
    num: 'Đóng góp 2 · Bước 3–4',
    title: 'Kiến trúc PDF-TransGraph hợp nhất 4 nhóm đặc trưng',
    body: 'Ghép Graphormer có hướng, ActionSubgraphIR nón nhân quả bất biến 0 ULP trước ghép nhánh B = 100 (99,08%), 29 đặc trưng cấp tệp và kênh ngữ nghĩa 28-D cùng kỹ thuật lấy mẫu 236 nút filespec sạch thật (đưa báo nhầm arXiv về 0/10).',
    slideId: 19,
    thesisPage: 72,
  },
  {
    num: 'Đóng góp 3 · Bước 5–6',
    title: 'Mondrian Conformal, định vị XAI 1 lượt và CDR trên ONNX 7,62 MiB',
    body: 'Cung cấp tập tin cậy 4 trạng thái (α = 0,01), định vị nút gây hại Hit@1 = 93,60% không cần huấn luyện lại (+0 ms), làm sạch pikepdf tại chỗ đạt SSIM = 1,00 kèm quét lại bắt buộc, chạy trên CPU phổ thông (1,662 ms lõi, 134,4 ms SDK).',
    slideId: 19,
    thesisPage: 72,
  },
  {
    num: 'Đóng góp 4 · Kiểm định & mở rộng',
    title: 'Tách tập TLSH ≥ 31, kiểm định đa năm 2020–2026 và Tầng 2 không sandbox',
    body: 'Đánh giá trên 4.318 PDF sạch và 1.600 PDF mã độc MalwareBazaar 2020–2026 trong REMnux ngắt mạng (100% mẫu có khóa kích hoạt), đồng thời chứng minh ghép chọn lọc Tầng 2 ONNX RapidOCR + 9Router (68,38% recall, 0,9126 ROC-AUC, 0,26% FPR) không cần sandbox.',
    slideId: 19,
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
