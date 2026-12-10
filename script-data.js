// Natural academic podium defense script (23 slides, 4 live demos, 13 Q&As) — v43 EN + VI
// Polite academic 'we' register (zero 'you'/'your'), idiomatic Vietnamese ('em' / 'Quý Thầy Cô'), TTS-clean symbols
// Synced verbatim with BaoCao_LuanVan_B2205987_TheoHuongDanThay_v43_EN.pdf (97p) / v43_VI.pdf (96p) and Slide_BaoVe_..._v43_{EN,VI}.pdf (23p)

export const SLIDE_SCRIPTS = [
  {
    "id": 1,
    "timeRange": "00:00 – 00:18",
    "targetSec": 18,
    "thesisPdfPage": 1,
    "thesisLabel": "Cover",
    "titleEn": "Official CTU Title Slide",
    "titleVi": "Trang bìa — Chào Hội đồng & Giới thiệu đề tài",
    "stageCueVi": "Đứng thẳng, nhìn đều Quý Thầy Cô, chào rõ ràng rồi đọc tên đề tài chậm rãi, không nhắc số liệu.",
    "intuitionVi": "Trang bìa theo đúng mẫu hai cột của Trường Đại học Cần Thơ: chỉ chào Hội đồng và nêu tên đề tài thật đĩnh đạc, không nhồi số liệu hay kết quả lên trang bìa.",
    "segments": [
      {
        "en": "Good afternoon, respected members of the Evaluation Committee, and our advisor, Dr. Thai Minh Tuan. My name is Thach Nguyen Khang, Student ID B2205987.",
        "vi": "Dạ em kính chào Quý Thầy Cô trong Hội đồng đánh giá luận văn và Thầy hướng dẫn TS. Thái Minh Tuấn. Em là Thạch Nguyễn Khang, mã số sinh viên B2205987."
      },
      {
        "en": "Today we are honored to present our graduation thesis, Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Hôm nay em xin phép trình bày luận văn tốt nghiệp với đề tài Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
      }
    ],
    "thesisPdfPageVi": 1
  },
  {
    "id": 2,
    "timeRange": "00:18 – 00:23",
    "targetSec": 5,
    "thesisPdfPage": 6,
    "thesisLabel": "TOC · p. iv",
    "titleEn": "Outline (< 5s)",
    "titleVi": "Bố cục 8 phần bài báo cáo (Lướt gọn dưới 5 giây)",
    "stageCueVi": "Đưa tay nhẹ về màn hình, nói gọn đúng một câu rồi bấm ngay sang Slide 3, không đọc lại từng mục 1 đến 8.",
    "intuitionVi": "Đúng dặn dò của Thầy hướng dẫn: Hội đồng nhìn lướt bố cục 8 phần rất nhanh, nên em chỉ nói gọn một câu chuyển mạch trong dưới 5 giây để dành trọn thời lượng cho phần chuyên môn.",
    "segments": [
      {
        "en": "With our eight-part outline on screen, we now move directly into the core research problem.",
        "vi": "Bố cục tám phần đã hiển thị trên màn hình, em xin đi ngay vào phần đặt vấn đề."
      }
    ],
    "thesisPdfPageVi": 6
  },
  {
    "id": 3,
    "timeRange": "00:23 – 01:05",
    "targetSec": 42,
    "thesisPdfPage": 15,
    "thesisLabel": "Part 1 · p. 1",
    "titleEn": "1) Problem Statement",
    "titleVi": "1) Đặt vấn đề: Vì sao đếm từ khóa phẳng thất bại khi ghép trang sạch?",
    "stageCueVi": "Chỉ vào đường màu nâu cam nối Catalog -> Action -> Script trên sơ đồ bên trái, sau đó lướt qua bốn ý bên phải.",
    "intuitionVi": "Ví dụ đời sống: kẻ tấn công giấu một công tắc kích nổ ngay sau cửa chính rồi xây thêm 100 căn phòng trống sạch sẽ bao quanh. Nếu chỉ đếm tỷ lệ phòng sạch thì thấy 99% bình thường nên cho qua, nhưng sợi dây nối trực tiếp từ cửa chính tới công tắc nổ không hề thay đổi.",
    "segments": [
      {
        "en": "Most people treat a PDF like a flat printed page, yet internally it is a directed network where scripts and automatic actions sit beside ordinary pages.",
        "vi": "Phần lớn người dùng xem PDF như một trang văn bản phẳng, nhưng bên trong nó là một mạng lưới đối tượng có hướng, nơi các đoạn mã lệnh và hành động tự chạy nằm ngay cạnh những trang nội dung bình thường."
      },
      {
        "en": "When an attacker grafts a hundred clean pages onto one file, flat keyword counters dilute until the file looks clean, even though the Catalog-to-Action-to-Script path never changes.",
        "vi": "Khi kẻ tấn công chèn thêm cả trăm trang sạch vào tệp, các bộ đếm từ khóa trên toàn tài liệu bị loãng đi khiến tệp trông như tài liệu lành tính, dù đường kích hoạt từ Catalog qua Action tới Script vẫn còn nguyên vẹn."
      },
      {
        "en": "Meanwhile, legitimate academic archives bundle source files that confuse simple scanners, and running files in a dynamic viewer takes seconds while missing static URI or QR lures.",
        "vi": "Cùng lúc đó, các bài báo khoa học hợp pháp thường đính kèm mã nguồn khiến những bộ quét đơn giản dễ báo nhầm, còn mở từng tệp trong trình đọc động lại mất nhiều giây mà vẫn bỏ lọt đường dẫn lừa đảo hay mã QR tĩnh."
      }
    ],
    "thesisPdfPageVi": 15
  },
  {
    "id": 4,
    "timeRange": "01:05 – 01:48",
    "targetSec": 43,
    "thesisPdfPage": 22,
    "thesisLabel": "Sec. 1.2 · p. 8",
    "titleEn": "2) History of Problem-Solving",
    "titleVi": "2) Lịch sử giải quyết bài toán: 5 nhóm phương pháp (2016–2025)",
    "stageCueVi": "Gom năm dòng bảng thành ba nhóm phương pháp thay vì đọc từng ô, rồi chốt ở khoảng trống nghiên cứu phía dưới.",
    "intuitionVi": "Tưởng tượng kiểm tra bưu kiện theo ba cách cũ: mở hộp ra chạy thử trong phòng kín (sandbox) thì quá lâu; chỉ cân trọng lượng và đếm từ khóa thì bị đánh lừa khi nhét thêm giấy báo; còn đọc từng tờ giấy bằng mô hình ngôn ngữ lớn lại tốn sức vào hàng trăm tờ phông chữ vô hại.",
    "segments": [
      {
        "en": "Before designing our system, we reviewed five detection families published from 2016 to 2025.",
        "vi": "Trước khi thiết kế hệ thống, em đã khảo sát năm nhóm phương pháp tiêu biểu công bố trong giai đoạn 2016 đến 2025."
      },
      {
        "en": "Carmony hooks Adobe Reader at runtime and takes seconds per file. Chen extracts flat tree paths and TRANSCENDENT adds conformal rejection, yet both lose cross-references or dilute under added pages.",
        "vi": "Đầu tiên, Carmony móc trực tiếp vào trình đọc Adobe Reader lúc mở tệp nên tốn nhiều giây mỗi tệp. Kế đến, Chen trích các đường cây phẳng còn TRANSCENDENT bổ sung bước từ chối conformal, nhưng cả hai đều làm mất các liên kết chéo hoặc bị loãng đặc trưng khi chèn thêm trang sạch."
      },
      {
        "en": "In 2025, VAPD raises false alarms on clean academic attachment bundles, while PDFObj2Vec runs a heavy language model over every object, spending CPU cycles on passive fonts. No prior static method meets all five requirements on a standard CPU.",
        "vi": "Đến năm 2025, VAPD lại báo nhầm trên các gói bài báo có tệp đính kèm hợp pháp, còn PDFObj2Vec chạy mô hình ngôn ngữ nặng lên mọi đối tượng PDF, kể cả hàng trăm đối tượng phông chữ thụ động. Nhìn chung, chưa có phương pháp tĩnh nào trước đây đáp ứng đồng thời cả năm yêu cầu trên CPU phổ thông."
      }
    ],
    "thesisPdfPageVi": 22
  },
  {
    "id": 5,
    "timeRange": "01:48 – 02:30",
    "targetSec": 42,
    "thesisPdfPage": 18,
    "thesisLabel": "Part 1 · p. 4",
    "titleEn": "3) Objectives and Research Questions",
    "titleVi": "3) Mục tiêu nghiên cứu, Phạm vi tĩnh & 3 Câu hỏi (RQ1–RQ3)",
    "stageCueVi": "Nêu rõ phạm vi nhận dạng ở thanh trên cùng rồi đi đều từ RQ1 xuống RQ3.",
    "intuitionVi": "Chốt rõ ranh giới ngay từ đầu để Hội đồng dễ theo dõi: đề tài giải bài toán quét tĩnh trên CPU cho các tệp PDF chứa chuỗi kích hoạt đối tượng hoặc đường link/mã QR lừa đảo, xoay quanh đúng 3 câu hỏi: bền khi bị nhồi trang (RQ1), phân biệt mã độc với đính kèm hợp lệ (RQ2), và đo độ chắc chắn + chỉ đúng chỗ độc + làm sạch nguyên vẹn trong vài mili-giây (RQ3).",
    "segments": [
      {
        "en": "Our thesis addresses static detection on standard CPUs for untrusted PDFs carrying object-graph trigger chains or embedded URI and QR phishing lures. This scope defines three research questions.",
        "vi": "Đề tài tập trung nhận dạng tĩnh trên CPU phổ thông cho các tệp PDF chứa chuỗi kích hoạt trên đồ thị đối tượng hoặc các đường dẫn URI và mã QR lừa đảo nhúng sẵn. Phạm vi này dẫn ra ba câu hỏi nghiên cứu."
      },
      {
        "en": "RQ1 asks how a static representation sustains recall behind up to 100 grafted benign branches without executing the file.",
        "vi": "Thứ nhất, RQ1 đặt câu hỏi làm sao biểu diễn tĩnh vẫn giữ được độ nhạy phát hiện khi mã độc bị giấu sau tới 100 nhánh trang sạch ghép thêm mà không cần mở chạy tệp."
      },
      {
        "en": "RQ2 asks how we separate real trigger chains and static lures from legitimate external attachments at a low false-positive rate. RQ3 asks how one system provides calibrated uncertainty, trigger localization, and lossless recovery in CPU milliseconds.",
        "vi": "Thứ hai, RQ2 hỏi cách phân biệt chuỗi kích hoạt độc hại và liên kết lừa đảo với các tệp đính kèm hợp pháp ngoài nguồn ở mức báo nhầm thấp. Thứ ba, RQ3 hỏi làm sao đánh giá độ chắc chắn của dự đoán, chỉ ra đúng đối tượng nghi ngờ và gỡ mã độc giữ nguyên nội dung trong vài mili-giây trên CPU."
      }
    ],
    "thesisPdfPageVi": 18
  },
  {
    "id": 6,
    "timeRange": "02:30 – 03:08",
    "targetSec": 38,
    "thesisPdfPage": 31,
    "thesisLabel": "Sec. 2.1 · p. 17",
    "titleEn": "4) System Design · Overall Six-Stage Pipeline",
    "titleVi": "4) Thiết kế hệ thống: Quy trình phân tích & làm sạch 6 bước",
    "stageCueVi": "Di tay mượt từ Bước 1 bên trái sang Bước 6 bên phải trên sơ đồ toàn khung.",
    "intuitionVi": "Hãy hình dung hệ thống giống một dây chuyền soi hành lý sân bay có 6 trạm khép kín: Trạm 1–2 mở gói byte PDF trong RAM và chụp X-quang theo 4 lớp thông tin khác nhau; Trạm 3–4 dùng AI chấm một điểm rủi ro kèm khoanh đúng món đồ khả nghi; Trạm 5 báo rõ ca nào chắc chắn hay ca nào cần giữ lại xem thêm; còn Trạm 6 gỡ riêng vật nguy hiểm mà vẫn trả lại nguyên vẹn tài liệu cho người dùng.",
    "segments": [
      {
        "en": "To address all three questions in one workflow, we built the six-stage static analysis pipeline shown here.",
        "vi": "Để trả lời cả ba câu hỏi trong cùng một quy trình, em xây dựng chuỗi phân tích và làm sạch PDF tĩnh gồm sáu bước như trên hình."
      },
      {
        "en": "Stages 1 and 2 parse raw PDF bytes in memory across three parsers to extract file statistics, a directed object graph, a local trigger cone, and script or link features.",
        "vi": "Ở Bước 1 và Bước 2, hệ thống đọc trực tiếp luồng byte PDF trong RAM bằng ba trình phân tích độc lập để rút ra bốn nhóm đặc trưng: thống kê toàn tệp, đồ thị đối tượng có hướng, vùng lân cận quanh nút kích hoạt và đặc trưng mã lệnh hay đường dẫn."
      },
      {
        "en": "Stage 3 feeds all four inputs into PDF-TransGraph to predict a calibrated malware score and rank suspicious objects. Stage 4 classifies threat behaviors, Stage 5 quantifies certainty with Mondrian Conformal sets, and Stage 6 removes active triggers in place.",
        "vi": "Bước 3 đưa cả bốn nhóm đặc trưng này vào PDF-TransGraph để tính xác suất độc hại đã hiệu chuẩn và xếp hạng mức độ đáng ngờ của từng đối tượng. Song song với phân loại hành vi ở Bước 4, Bước 5 dùng Mondrian Conformal để đánh giá độ chắc chắn của kết quả và tách riêng các ca khó, còn Bước 6 gỡ bỏ trực tiếp các đối tượng kích hoạt trên tệp gốc."
      }
    ],
    "thesisPdfPageVi": 31
  },
  {
    "id": 7,
    "timeRange": "03:08 – 03:48",
    "targetSec": 40,
    "thesisPdfPage": 33,
    "thesisLabel": "Sec. 2.3 · p. 19",
    "titleEn": "4) System Design · Multi-Parser Extraction & Directed Graph",
    "titleVi": "4) Thiết kế hệ thống · Bộ trích xuất 3 bộ đọc & Đồ thị có hướng",
    "stageCueVi": "Chỉ sơ đồ đồ thị bên trái, nhấn mạnh quy tắc chọn tập nút kích hoạt S ở ý thứ ba bên phải.",
    "intuitionVi": "Giống như khi nhận một hồ sơ đáng ngờ mà nhờ 3 giám định viên độc lập cùng đọc để xem kẻ gian có giấu trang kẹp giữa hay không. Khi vẽ sơ đồ 200 đỉnh, nút hành động và script luôn được giữ chỗ ưu tiên, còn tệp đính kèm chỉ bị đưa vào diện kích hoạt khi tài liệu thực sự có script hay hành động đi kèm — nhờ đó bài báo LaTeX sạch không bị hiểu nhầm.",
    "segments": [
      {
        "en": "Zooming into Stages 1 and 2, our extractor cross-checks pypdf, QPDF, and MuPDF in memory under 45-second and 1.5-gigabyte bounds, keeping measured zeros distinct from missing parser fields.",
        "vi": "Đi sâu vào Bước 1 và Bước 2, bộ trích xuất đối chiếu ba thư viện pypdf, QPDF và MuPDF ngay trong RAM với giới hạn 45 giây và 1,5 GB, giữ tách biệt giá trị đo được bằng 0 với trường dữ liệu bị thiếu khi bộ đọc gặp lỗi."
      },
      {
        "en": "Each file maps to a directed graph of up to 200 priority vertices across 9 types and 8 edge codes, contracting passive containers across up to 8 hops.",
        "vi": "Mỗi tài liệu được dựng thành đồ thị có hướng tối đa 200 đỉnh ưu tiên với 9 loại đối tượng và 8 loại liên kết, đồng thời rút gọn các nút chứa trung gian không có mã thực thi qua tối đa 8 bước."
      },
      {
        "en": "When forming active sink set S, actions and scripts always enter S, whereas attachments enter only when an action or script exists, keeping passive LaTeX source bundles clean.",
        "vi": "Khi xác định tập nút kích hoạt S, các nút hành động và script luôn được đưa vào S, nhưng tệp đính kèm chỉ được tính khi tài liệu có sẵn hành động hay script đi kèm. Nhờ quy tắc này, các bài báo LaTeX chỉ đính kèm mã nguồn thông thường sẽ không bị khoanh vùng nhầm là nhánh thực thi."
      }
    ],
    "thesisPdfPageVi": 33
  },
  {
    "id": 8,
    "timeRange": "03:48 – 04:28",
    "targetSec": 40,
    "thesisPdfPage": 36,
    "thesisLabel": "Sec. 2.4.1 · p. 22",
    "titleEn": "4) System Design · Unified PDF-TransGraph Architecture",
    "titleVi": "4) Thiết kế hệ thống · Kiến trúc hợp nhất PDF-TransGraph",
    "stageCueVi": "Chỉ bốn luồng đầu vào bên trái nối qua ba tầng Graphormer và khối chú ý chéo 28 chiều.",
    "intuitionVi": "Thay vì chạy một mô hình khổng lồ đọc từng dòng chữ trong tệp, PDF-TransGraph chỉ gói gọn trong một tệp ONNX 3,60 MiB (~960 nghìn tham số). Mạng đi theo sơ đồ đường đi hai chiều giữa các đối tượng để xem nút gốc có nối tới mã lệnh không, đồng thời kết hợp 28 chỉ số AST/URI/QR qua lớp chú ý chéo (tự tắt hoàn toàn khi tệp không có dấu hiệu lạ).",
    "segments": [
      {
        "en": "Stage 3 feeds all four feature inputs into PDF-TransGraph, a compact 959,992-parameter network exported to a single 3.60-megabyte ONNX file.",
        "vi": "Bước 3 đưa cả bốn nhóm đặc trưng vào mạng PDF-TransGraph chỉ gồm 959.992 tham số, được đóng gói gọn trong một tệp ONNX nặng 3,60 megabyte."
      },
      {
        "en": "Three Graphormer layers encode forward distance, reverse distance, and edge type between objects, keeping the short Catalog-to-Script path clear even when benign pages are added.",
        "vi": "Ba tầng Graphormer mã hóa khoảng cách chiều đi, chiều ngược và loại cạnh trực tiếp giữa các đối tượng, nhờ đó đường nối ngắn từ Catalog tới Script luôn rõ nét dù tệp bị ghép thêm nhiều trang sạch."
      },
      {
        "en": "Combining an attention gate with max pooling gives per-object weights w_i to pinpoint triggers in one pass, while 28-D cross-attention integrates AST, URI, and QR cues directly into the final score.",
        "vi": "Ở tầng đọc ra, việc kết hợp cổng chú ý với lớp lấy cực đại cung cấp ngay trọng số từng đối tượng w_i để chỉ ra nút đáng ngờ chỉ trong một lượt chạy xuôi, còn khối chú ý chéo 28 chiều đưa các tín hiệu AST, URI và QR tham gia trực tiếp vào điểm dự đoán cuối cùng."
      }
    ],
    "thesisPdfPageVi": 36
  },
  {
    "id": 9,
    "timeRange": "04:28 – 05:10",
    "targetSec": 42,
    "thesisPdfPage": 41,
    "thesisLabel": "Sec. 2.4.2 · p. 27",
    "titleEn": "4) System Design · Training, Calibration & In-Place CDR",
    "titleVi": "4) Thiết kế hệ thống · Huấn luyện, Hiệu chuẩn Conformal & CDR tại chỗ",
    "stageCueVi": "Đi qua ba mục bên phải song song với sơ đồ quyết định và làm sạch tệp bên trái.",
    "intuitionVi": "Quá trình rèn mô hình giống huấn luyện chó nghiệp vụ: trước hết cho làm quen kho tài liệu không nhãn, sau đó học nhận mã độc kèm thử thách nhồi trang sạch và cho ngửi đúng 236 mẫu đính kèm LaTeX thật để không sủa nhầm bài báo khoa học. Ra quyết định xong, Mondrian Conformal đóng dấu độ chắc chắn và pikepdf gỡ đúng nút độc trực tiếp trên tệp gốc.",
    "segments": [
      {
        "en": "Training proceeds through 6 self-supervised masked epochs, 24 monotonic epochs against benign grafting, and 28 semantic alignment epochs.",
        "vi": "Quá trình huấn luyện đi qua ba chặng: 6 epoch tiền huấn luyện tự giám sát trên dữ liệu chưa gán nhãn, 24 epoch huấn luyện kèm phạt đơn điệu chống ghép nhánh sạch, và 28 epoch căn chỉnh nhánh ngữ nghĩa."
      },
      {
        "en": "To recognize legitimate attachments cleanly, we sample directly from 236 real benign training attachment vertices connected over code-7 reference edges.",
        "vi": "Để mô hình phân biệt đúng tệp đính kèm hợp pháp, em lấy mẫu trực tiếp từ 236 đỉnh đính kèm sạch có thật trong tập huấn luyện nối qua cạnh tham chiếu thông thường mã 7."
      },
      {
        "en": "After scoring, Mondrian Conformal sets separate class thresholds at alpha equals 0.01 to certify clear results or abstain on uncertain files. Confirmed threats undergo bounded in-place pikepdf trigger removal followed by a fresh stateless rescan.",
        "vi": "Sau bước chấm điểm, Mondrian Conformal đặt ngưỡng riêng cho từng lớp ở mức alpha bằng 0,01 để xác nhận những kết quả đủ tin cậy và tách riêng các ca sát biên. Với tệp xác định độc hại, thư viện pikepdf gỡ bỏ trực tiếp các khóa kích hoạt trên tệp gốc rồi chạy quét lại độc lập trước khi trả tệp cho người dùng."
      }
    ],
    "thesisPdfPageVi": 41
  },
  {
    "id": 10,
    "timeRange": "05:10 – 05:48",
    "targetSec": 38,
    "thesisPdfPage": 45,
    "thesisLabel": "Sec. 2.7 · p. 31",
    "titleEn": "4) System Design · Technology Stack & Sandbox-Free Tier-2",
    "titleVi": "4) Thiết kế hệ thống · Công nghệ lõi CPU & Tầng 2 không sandbox",
    "stageCueVi": "Quét ngang dải A ở nửa trên cho lõi CPU, rồi chỉ dải B ở nửa dưới cho cơ chế Tầng 2 tùy chọn không cần sandbox.",
    "intuitionVi": "Kiến trúc chia rõ hai dải độc lập: Dải A là lõi chạy thuần CPU siêu nhẹ (3 tệp ONNX chỉ 7,62 MiB, không cần GPU hay sandbox) lo trọn hơn 92% lưu lượng hằng ngày; Dải B là nhánh mở rộng tùy chọn chỉ bật lên với nhóm ảnh hóa đơn thưa chữ đáng ngờ để chạy OCR cục bộ và hỏi LLM, lỗi mạng tự quay về Dải A.",
    "segments": [
      {
        "en": "Band A shows our stateless CPU deployment stack requiring no GPU and no PyTorch runtime. Three ONNX models totaling 7.62 megabytes power our FastAPI workbench, email gateway, and Python SDK.",
        "vi": "Dải A phía trên là hệ thống chạy thuần CPU, không cần GPU và không phụ thuộc PyTorch. Ba mô hình ONNX nặng tổng cộng 7,62 megabyte vận hành đồng bộ giao diện web FastAPI, cổng lọc thư điện tử và bộ SDK Python."
      },
      {
        "en": "Band B shows an optional sandbox-free Tier-2 path for scriptless image or QR lures.",
        "vi": "Dải B phía dưới là nhánh Tầng 2 tùy chọn không cần sandbox dành cho các tệp lừa đảo dạng ảnh chụp hay mã QR không có script."
      },
      {
        "en": "Confident clean documents exit immediately with zero OCR and zero LLM calls, while uncertain image or link candidates escalate to local ONNX OCR and a nonce-fenced LLM check, falling back safely to Tier-1 on any error.",
        "vi": "Những tài liệu sạch rõ ràng thoát thẳng ngay lập tức mà không gọi OCR hay LLM; chỉ những tệp thưa chữ, thuần ảnh hoặc có liên kết nghi vấn mới chuyển qua bộ đọc ONNX OCR cục bộ và bước kiểm tra LLM bọc mã nonce ngẫu nhiên, và nếu mất mạng hay quá thời gian sẽ tự quay về kết quả của Tầng 1."
      }
    ],
    "thesisPdfPageVi": 45
  },
  {
    "id": 11,
    "timeRange": "05:48 – 06:28",
    "targetSec": 40,
    "thesisPdfPage": 47,
    "thesisLabel": "Sec. 3.1 · p. 33",
    "titleEn": "5) Experimental Setup & Leak-Free Datasets",
    "titleVi": "5) Môi trường thực nghiệm & Bộ dữ liệu chống rò rỉ (TLSH ≥ 31)",
    "stageCueVi": "Chỉ thanh cấu hình phần cứng phía trên rồi lướt qua năm dòng tập dữ liệu kiểm định chống rò rỉ.",
    "intuitionVi": "Công bố minh bạch máy huấn luyện (RTX 5060 Ti 8 GiB) tách rời hoàn toàn máy đo tốc độ chạy thật (CPU phổ thông Core i5-14400F, 0 GPU, cùng máy ảo REMnux ngắt mạng hoàn toàn). Dữ liệu được chia cụm theo khoảng cách TLSH ≥ 31 để không bao giờ có hai tệp gần giống nhau nằm ở cả tập học lẫn tập kiểm thử.",
    "segments": [
      {
        "en": "Before results, we summarize our setup and leak-free datasets. Models trained on an RTX 5060 Ti GPU, while all runtime tests ran on an Intel Core i5-14400F CPU and an air-gapped REMnux VM.",
        "vi": "Trước khi vào phần kết quả, em tóm tắt môi trường thực nghiệm và bộ dữ liệu chống rò rỉ. Các mô hình được huấn luyện trên GPU RTX 5060 Ti, còn toàn bộ phép đo vận hành chạy trên CPU Intel Core i5-14400F và máy ảo REMnux ngắt mạng hoàn toàn."
      },
      {
        "en": "Because random splits leak near-duplicates, we clustered 42,875 internal PDFs at TLSH distance at least 31 and fit scalers strictly on training data, paired with 912 degraded holdout files.",
        "vi": "Do chia ngẫu nhiên rất dễ làm lọt tệp gần trùng sang tập kiểm thử, em gom cụm 42.875 tệp nội bộ theo khoảng cách TLSH từ 31 trở lên và chỉ khớp bộ chuẩn hóa trên tập huấn luyện, đi kèm 912 tệp bị lỗi cấu trúc một phần."
      },
      {
        "en": "Externally, we combined 4,318 clean documents from arXiv, government, and RFC archives with 1,600 wild 2020 to 2026 MalwareBazaar PDFs across 1,315 TLSH clusters and 105 live controls.",
        "vi": "Ngoài nguồn, em ghép 4.318 tài liệu sạch từ arXiv, cơ quan chính phủ và RFC cùng 1.600 tệp mã độc thực tế MalwareBazaar giai đoạn 2020 đến 2026 thuộc 1.315 cụm TLSH, bổ sung thêm 105 tệp kiểm chứng trực tiếp ở cấp byte."
      }
    ],
    "thesisPdfPageVi": 47
  },
  {
    "id": 12,
    "timeRange": "06:28 – 07:08",
    "targetSec": 40,
    "thesisPdfPage": 56,
    "thesisLabel": "Sec. 3.4 · p. 42",
    "titleEn": "5) Evaluation (RQ1) · Benign Subtree-Grafting Resilience",
    "titleVi": "5) Đánh giá RQ1 · Độ bền khi ghép B = 100 nhánh sạch",
    "stageCueVi": "Chỉ khoảng cách mở rộng giữa đường xanh phẳng ở trên và các đường đối chứng rơi dần ở dưới, rồi nhấn mạnh con số 25/25 tệp thật.",
    "intuitionVi": "Bài kiểm tra nhồi 100 trang sạch (RQ1): giống bài toán giấu công tắc nổ sau 100 phòng trống ở Slide 3. Các mô hình dạng bảng phẳng bị pha loãng mạnh (MLP tụt xuống 26,15%, LightGBM còn 78,44%, XGBoost còn 89,91%), còn PDF-TransGraph chỉ tập trung vào vùng nón 8 bước quanh nút kích hoạt nên giữ vững 99,08% và bắt 25/25 tệp PDF ghép byte thật.",
    "segments": [
      {
        "en": "Turning to RQ1, we graft up to 100 benign branches onto 218 malicious graphs and compare strictly against external peer models.",
        "vi": "Với câu hỏi RQ1, em ghép tối đa 100 nhánh trang sạch vào 218 đồ thị mã độc và so sánh thẳng với các mô hình độc lập khác."
      },
      {
        "en": "At B equals 100, flat Tabular MLP drops to 26.15 percent recall, LightGBM falls to 78.44 percent, and XGBoost drops to 89.91 percent.",
        "vi": "Tại mức ghép 100 nhánh, mạng phẳng MLP cấp tệp tụt xuống chỉ còn 26,15%, LightGBM giảm còn 78,44% và XGBoost còn 89,91%."
      },
      {
        "en": "PDF-TransGraph holds 216 out of 218 detections, or 99.08 percent, at both thresholds and catches all 25 out of 25 live byte-grafted PDFs. Although GIN matches operating recall, its 0.5 percent FPR threshold causes 1.17 percent external false alarms and weak localization.",
        "vi": "Trong khi đó, PDF-TransGraph giữ vững 216 trên 218 tức 99,08% ở cả hai ngưỡng và bắt trọn 25 trên 25 tệp PDF ghép byte thật. Dù GIN đạt mức tương đương ở ngưỡng vận hành, ngưỡng 0,5% FPR của nó lại gây 1,17% báo nhầm ngoài nguồn và định vị kém hơn nhiều."
      }
    ],
    "thesisPdfPageVi": 56
  },
  {
    "id": 13,
    "timeRange": "07:08 – 07:48",
    "targetSec": 40,
    "thesisPdfPage": 50,
    "thesisLabel": "Sec. 3.3.1 · p. 36",
    "titleEn": "5) Evaluation (RQ2) · Internal Classification vs. Peer Models",
    "titleVi": "5) Đánh giá (RQ2): Độ ổn định 5 seed & Chịu khuyết đồ thị",
    "stageCueVi": "Quét qua dòng tô nổi cuối bảng rồi nhấn mạnh sai số hiệu chuẩn ECE và khả năng dự phòng khi thiếu đồ thị.",
    "intuitionVi": "Kiểm tra độ ổn định qua 5 lần huấn luyện độc lập (5 seed 42–46) và thử thách bịt mắt cắt bỏ đồ thị: PDF-TransGraph đứng đầu cả về Macro-F1 (0,99930) lẫn sai số hiệu chuẩn ECE (0,00160, nhỏ hơn XGBoost 3,8 lần). Khi cố tình che cả hai nhánh đồ thị kèm nhiễu, nhánh cấp tệp dự phòng vẫn bắt được 217/219 tệp độc (99,09%).",
    "segments": [
      {
        "en": "Evaluating RQ2 internally on 2,027 test PDFs across five seeds, PDF-TransGraph leads external peer models with 0.99930 macro-F1 and 0.999999 PR-AUC.",
        "vi": "Đánh giá RQ2 trên 2.027 tệp kiểm thử nội bộ qua 5 seed độc lập, PDF-TransGraph dẫn đầu các mô hình đối chiếu với F1-macro đạt 0,99930 và PR-AUC đạt 0,999999."
      },
      {
        "en": "Canonical seed 42 reaches 99.95 percent accuracy with zero false alarms across 898 benign files. Five-seed calibration error drops 49.0 percent versus LightGBM and 73.7 percent versus XGBoost, while catching all 910 out of 910 degraded threats.",
        "vi": "Ở seed 42 chính thức, độ chính xác đạt 99,95% với không một ca báo nhầm nào trên 898 tệp sạch. Trung bình trên 5 seed, sai số hiệu chuẩn ECE giảm 49,0% so với LightGBM và 73,7% so với XGBoost, đồng thời bắt đủ cả 910 trên 910 tệp độc có cấu trúc hỏng một phần."
      },
      {
        "en": "The graph branch carries 60.2 percent fusion weight, yet withholding both graph inputs under noise still catches 217 out of 219 threats, or 99.09 percent.",
        "vi": "Nhánh đồ thị chiếm 60,2% trọng số hợp nhất, nhưng ngay cả khi ẩn đồng thời hai đầu vào đồ thị kèm gây nhiễu, mô hình vẫn giữ được 217 trên 219 mẫu độc, tức 99,09%."
      }
    ],
    "thesisPdfPageVi": 50
  },
  {
    "id": 14,
    "timeRange": "07:48 – 08:38",
    "targetSec": 50,
    "thesisPdfPage": 53,
    "thesisLabel": "Sec. 3.3.2 · p. 39",
    "titleEn": "5) Evaluation (RQ2) · Out-of-Source Benign & Wild Malware Audit",
    "titleVi": "5) Đánh giá RQ2 · Kiểm định sạch ngoài nguồn & Mã độc thực tế 2020–2026",
    "stageCueVi": "Đối chiếu khung A (giảm báo nhầm sạch từ 385 xuống 7) với khung B (độ nhạy mã độc thực tế tăng từ 4–7% lên 33,4% rồi 68,4%).",
    "intuitionVi": "Thử lửa ngoài đời thực trên 4.318 tệp sạch và 1.600 mã độc MalwareBazaar 2020–2026 không hề học trước: báo nhầm sạch giảm 98,18% so với luật tĩnh (từ 385 còn 7/3.127), xóa sạch 10/10 ca báo nhầm arXiv. Trên mã độc thực tế, Tầng 1 bắt 100% mẫu có khóa kích hoạt và vượt 3 mô hình cấu trúc ngoài 4,45–7,69 lần; ghép thêm Tầng 2 OCR + LLM kéo độ nhạy tổng lên 68,38% mà 92,20% tệp sạch vẫn không cần gọi LLM.",
    "segments": [
      {
        "en": "Next, we evaluate RQ2 out of source without retraining. Empirical attachment bootstrapping clears all 10 arXiv LaTeX bundles offline at 0.17 percent pooled TLSH FPR. Across 3,127 air-gapped benign PDFs, Tier-1 cuts standalone static rule alerts by 98.18 percent from 385 down to 7 files, or 0.22 percent.",
        "vi": "Tiếp theo là kiểm định RQ2 ngoài nguồn mà không huấn luyện lại. Kỹ thuật lấy mẫu đính kèm thực nghiệm xóa sạch 10 ca báo nhầm trên các gói LaTeX arXiv với tỷ lệ báo nhầm gộp 0,17% theo cụm TLSH. Trên 3.127 tệp sạch chạy ngắt mạng, Tầng 1 kéo giảm 98,18% cảnh báo giả so với bộ quét luật tĩnh độc lập, từ 385 xuống chỉ còn 7 tệp, tức 0,22%."
      },
      {
        "en": "Across 1,303 wild MalwareBazaar TLSH clusters, peer structural models catch only 4.34 to 7.50 percent, whereas Tier-1 catches 100 percent of active triggers and lifts wild recall to 33.38 percent.",
        "vi": "Trên 1.303 cụm mã độc MalwareBazaar, ba mô hình cấu trúc độc lập chỉ bắt được từ 4,34% đến 7,50%, trong khi Tầng 1 bắt trọn 100% các mẫu mang khóa kích hoạt thực thi và nâng độ nhạy tổng lên 33,38%."
      },
      {
        "en": "Adding optional sandbox-free Tier-2 keeps 92.2 percent of clean files zero-LLM at 0.26 percent FPR while lifting wild recall to 891 clusters, or 68.38 percent, at 0.913 ROC-AUC.",
        "vi": "Khi ghép thêm Tầng 2 tùy chọn không cần sandbox, 92,2% tệp sạch vẫn thoát thẳng không gọi LLM với tỷ lệ báo nhầm 0,26%, trong khi độ nhạy mã độc thực tế tăng lên 891 cụm tức 68,38%, đạt ROC-AUC 0,913."
      }
    ],
    "thesisPdfPageVi": 53
  },
  {
    "id": 15,
    "timeRange": "08:38 – 09:15",
    "targetSec": 37,
    "thesisPdfPage": 60,
    "thesisLabel": "Sec. 3.6.1 · p. 46",
    "titleEn": "5) Evaluation (RQ3) · Class-Conditional Mondrian Conformal",
    "titleVi": "5) Đánh giá RQ3 · Kiểm soát bất định Mondrian Conformal",
    "stageCueVi": "Chỉ hai cụm cột nội bộ và ngoài nguồn ở hình bên trái rồi tóm gọn ba con số chứng nhận bên phải.",
    "intuitionVi": "Hiểu nôm na Mondrian Conformal giống biển báo đèn giao thông 4 trạng thái có bảo chứng toán học 99%: xanh là chắc chắn sạch, đỏ là chắc chắn độc, vàng là mấp mé ranh giới, còn rỗng (∅) là tệp quá lạ so với mọi thứ từng học — hệ thống chủ động xin ý kiến kiểm tra thêm thay vì đoán liều, giúp giữ sạch 99,63% trên 3.558 tệp ngoài nguồn.",
    "segments": [
      {
        "en": "Turning to RQ3 uncertainty control at alpha equals 0.01, Mondrian Conformal reaches 100 percent accuracy on all 1,980 internal singletons while routing 47 boundary files to empty abstention.",
        "vi": "Sang RQ3 về kiểm soát độ chắc chắn ở mức alpha bằng 0,01, Mondrian Conformal đạt độ chính xác 100% trên toàn bộ 1.980 tệp kết luận rõ một nhãn trong tập kiểm thử nội bộ và tách an toàn 47 tệp sát biên sang nhóm chưa kết luận."
      },
      {
        "en": "Across 3,558 external benign PDFs, it certifies 99.63 percent as benign with only 7 malicious singletons, or 0.20 percent, well below the 1 percent error budget.",
        "vi": "Trên 3.558 tệp sạch ngoài nguồn, tầng này xác nhận lành tính cho 99,63% tệp và chỉ gắn nhầm độc 7 tệp tức 0,20%, thấp xa mức trần sai số 1%."
      },
      {
        "en": "Under wild malware drift, it routes 29 distribution-shifted clusters to abstention, reaching 48.09 percent post-2022 non-benign interception.",
        "vi": "Khi gặp mã độc thực tế biến đổi theo thời gian, cơ chế này tự động đẩy 29 cụm lệch phân phối sang diện rà soát thêm, nâng mức chặn không lọt sạch ở giai đoạn sau năm 2022 lên 48,09%."
      }
    ],
    "thesisPdfPageVi": 59
  },
  {
    "id": 16,
    "timeRange": "09:15 – 09:50",
    "targetSec": 35,
    "thesisPdfPage": 61,
    "thesisLabel": "Sec. 3.6.2 · p. 47",
    "titleEn": "5) Evaluation (RQ3) · Zero-Retraining Trigger Localization",
    "titleVi": "5) Đánh giá RQ3 · Định vị đối tượng kích hoạt không cần huấn luyện lại",
    "stageCueVi": "Chỉ bước nhảy từ 36,20% và 40,89% lên 93,60% ở bảng và biểu đồ, chốt kết quả 12/12 tệp PDF đa đích thực tế.",
    "intuitionVi": "Giống như bác sĩ không chỉ nói 'bệnh nhân có bệnh' mà chỉ thẳng vị trí khối u trên phim chụp. Khi kẻ tấn công rải 6–16 chú thích nhiễu quanh tệp, luật cấu trúc chỉ đoán trúng 36,20% và gradient trên GIN đạt 40,89%, còn trọng số đọc w_i của PDF-TransGraph chỉ đúng ngay đối tượng kích hoạt ở 93,60% mẫu (và 12/12 tệp đa đích thật) trong cùng một lượt suy luận.",
    "segments": [
      {
        "en": "Continuing RQ3 on explainability, we evaluate trigger localization when files include 6 to 16 benign distractor annotations.",
        "vi": "Tiếp tục RQ3 về khả năng chỉ ra đúng đối tượng gây hại, em đánh giá độ chính xác định vị khi mỗi tệp chứa thêm từ 6 đến 16 chú thích đường dẫn hợp lệ đi kèm để gây nhiễu."
      },
      {
        "en": "The structural heuristic drops to 36.20 percent Hit at 1, and GIN gradient attribution reaches only 40.89 percent due to neighborhood over-smoothing.",
        "vi": "Cách xếp hạng theo luật cấu trúc đơn giản tụt xuống chỉ còn 36,20% Hit@1, còn quy gán gradient trên GIN chỉ đạt 40,89% do hiện tượng làm trơn lân cận."
      },
      {
        "en": "Without retraining or object-level labels, our one-pass readout gate w_i reaches 93.60 percent on mixed sinks at seed 42 and locates all 12 out of 12 live multi-sink PDFs. Five-seed validation selection averages 88.70% internally, 78.92 percent on mixed sinks, and 96.67% live.",
        "vi": "Không cần gán nhãn từng nút hay huấn luyện lại, trọng số đọc một lượt w_i đạt 93,60% ở seed 42 và định vị trúng trọn 12 trên 12 tệp đa đích thực tế. Chọn chế độ đọc trên tập xác thực giúp trung bình 5 seed đạt 88,70% nội bộ, 78,92% trên tập trộn nhiễu và 96,67% trên tệp thật."
      }
    ],
    "thesisPdfPageVi": 60
  },
  {
    "id": 17,
    "timeRange": "09:50 – 10:35",
    "targetSec": 45,
    "thesisPdfPage": 65,
    "thesisLabel": "Sec. 3.6.4 · p. 51",
    "titleEn": "5) Evaluation (RQ3) · CPU Speed, Algorithmic Trade-Off & CDR",
    "titleVi": "5) Đánh giá RQ3 · Tốc độ CPU từ thiết kế thuật toán & CDR SSIM 1,00",
    "stageCueVi": "Nhấn rõ tốc độ đến từ thiết kế thuật toán chứ không phải mẹo phần cứng, rồi đối chiếu bảng 4 nhóm phương pháp bên phải và kết quả làm sạch SSIM 1,00.",
    "intuitionVi": "Chứng minh tốc độ nhanh là nhờ thuật toán gọn chứ không gian lận phần cứng hay bỏ bớt dữ liệu: chặn đồ thị ở 200 đỉnh, dùng 23 đặc trưng nhẹ thay vì chạy mô hình ngôn ngữ từng nút, xuất ONNX không nhánh nhanh hơn PyTorch 3,31 lần và không phải khởi động máy ảo sandbox — cả gói 3 mô hình chỉ chiếm 7,62 MiB và làm sạch CDR giữ độ giống ảnh SSIM 1,00.",
    "segments": [
      {
        "en": "Completing RQ3 on speed and recovery, our efficiency comes directly from algorithmic choices on identical CPU hardware. Bounding graphs at 200 nodes, using constant-time structural features, exporting a 3.60-megabyte branchless ONNX model for 3.31 times speedup, and avoiding per-node language models or VM sandboxes keep neural cost minimal.",
        "vi": "Khép lại RQ3 về tốc độ và làm sạch, hiệu năng CPU của hệ thống đến trực tiếp từ năm lựa chọn thuật toán trên cùng phần cứng: khóa trần đồ thị 200 đỉnh, dùng đặc trưng cấu trúc thời gian hằng số, xuất tệp ONNX 3,60 megabyte nhanh gấp 3,31 lần và tránh chạy mô hình ngôn ngữ từng nút hay dựng máy ảo sandbox."
      },
      {
        "en": "Backbone inference takes 1.66 milliseconds, and all three ONNX heads plus Conformal take 3.87 milliseconds, just 2.65 percent of scan time.",
        "vi": "Lượt suy luận mạng chính chỉ tốn 1,66 mili-giây, còn cả ba mô hình ONNX kèm Conformal mất 3,87 mili-giây tức 2,65% thời gian quét."
      },
      {
        "en": "End-to-end SDK scanning takes 134.4 milliseconds, four CPU workers sustain 5.03 PDFs per second, and in-place CDR cleans all 8 live threats at SSIM 1.00 in 418.5 milliseconds.",
        "vi": "Quét trọn gói qua SDK đạt trung vị 134,4 mili-giây, bốn luồng CPU xử lý đạt 5,03 tệp mỗi giây, và khâu làm sạch tại chỗ bằng pikepdf gỡ bỏ mã độc thành công trên cả 8 trên 8 tệp thử nghiệm thật với độ giống trang SSIM bằng 1,00 trong trung vị 418,5 mili-giây."
      }
    ],
    "thesisPdfPageVi": 64
  },
  {
    "id": 18,
    "timeRange": "10:35 – 11:08",
    "targetSec": 33,
    "thesisPdfPage": 67,
    "thesisLabel": "Table 22 · p. 53",
    "titleEn": "6) Main Functions and Deployment Modes",
    "titleVi": "6) Chức năng chính & 4 chế độ triển khai trên CPU",
    "stageCueVi": "Lướt theo chiều kim đồng hồ qua 4 khối chức năng triển khai thực tế.",
    "intuitionVi": "Từ cùng một lõi ONNX nhẹ không cần PyTorch, hệ thống đóng gói sẵn 4 cánh cửa sử dụng thực tế: thư viện SDK/CLI nhúng trong bộ nhớ, ứng dụng Web & API song ngữ, cổng lọc thư điện tử tự động mở hoặc cách ly tệp khóa mật khẩu, và các dịch vụ nền SMTP/ICAP kèm tiện ích trình duyệt Chrome.",
    "segments": [
      {
        "en": "From this stateless engine, we built four deployment modes for standard CPUs.",
        "vi": "Từ cùng một lõi xử lý gọn nhẹ này, em hoàn thiện bốn chế độ triển khai thực tế trên máy chủ chỉ có CPU."
      },
      {
        "en": "Our Python SDK and CLI scan raw bytes in memory with zero disk writes. Our bilingual FastAPI workbench supports concurrent folder uploads and scanning, separated XAI and static evidence views, and one-click CDR.",
        "vi": "Thứ nhất là bộ SDK Python và dòng lệnh quét trực tiếp luồng byte trong RAM không ghi tệp tạm. Thứ hai là giao diện web FastAPI song ngữ Việt Anh hỗ trợ vừa tải vừa quét song song cả thư mục, tách bạch thẻ giải thích mô hình với bằng chứng tĩnh và nút làm sạch tệp một chạm."
      },
      {
        "en": "Our inline email gateway clears clean mail in 144.6 milliseconds and cleans weaponized attachments in 693.1 milliseconds, while optional Tier-2 triage handles scriptless image lures with safe fallback to Tier-1.",
        "vi": "Thứ ba là cổng lọc thư chuẩn RFC 5322 cho thư sạch đi qua trong 144,6 mili-giây và làm sạch đính kèm độc hại trong 693,1 mili-giây. Thứ tư là nhánh Tầng 2 tùy chọn xử lý các mồi lừa đảo dạng ảnh và tự quay về Tầng 1 nếu gặp lỗi kết nối."
      }
    ],
    "thesisPdfPageVi": 66
  },
  {
    "id": 19,
    "timeRange": "11:08 – 11:38",
    "targetSec": 30,
    "thesisPdfPage": 68,
    "thesisLabel": "Sec. 3.6.5 · p. 54",
    "titleEn": "6) System Interface · Threat Detection & Lossless CDR Workbench",
    "titleVi": "6) Giao diện hệ thống thực tế · Phân tích XAI & Làm sạch CDR",
    "stageCueVi": "Chỉ ảnh màn hình A bên trái cho phần giải thích XAI/Conformal, rồi chỉ ảnh màn hình B bên phải cho phần đối chiếu trang trước–sau làm sạch CDR.",
    "intuitionVi": "Ảnh chụp thật từ giao diện ứng dụng đang chạy: bên trái tách bạch rõ điểm của mô hình AI, nhãn Conformal và 4 nhóm hành vi MITRE khỏi bảng dấu hiệu tĩnh để người xem không bị nhầm lẫn; bên phải cho thấy thao tác làm sạch giữ nguyên 100% văn bản, số trang và hình ảnh SSIM = 1,00.",
    "segments": [
      {
        "en": "Here we show two actual screens from our live bilingual workbench.",
        "vi": "Trên màn hình là hai ảnh chụp thực tế từ giao diện phân tích song ngữ của hệ thống."
      },
      {
        "en": "On the left, analysts review the calibrated score, Mondrian Conformal set, and MITRE behavior heads kept separate from raw static indicators, with Top-k localized objects available in the Structure Graph tab.",
        "vi": "Bên trái, người vận hành xem xác suất đã hiệu chuẩn, tập Mondrian Conformal và các nhóm hành vi MITRE được tách bạch khỏi dấu hiệu tĩnh thô, còn danh sách đối tượng nghi ngờ Top-k nằm ngay ở tab Đồ thị cấu trúc."
      },
      {
        "en": "On the right, analysts compare original and cleaned pages side by side at SSIM 1.00 before downloading a verified clean PDF with selectable text preserved.",
        "vi": "Bên phải, người dùng đối chiếu trực tiếp hai trang trước và sau khi làm sạch với độ giống SSIM bằng 1,00 trước khi tải về tệp sạch vẫn bôi đen, tìm chữ và giữ nguyên phông chữ gốc."
      }
    ],
    "thesisPdfPageVi": 67
  },
  {
    "id": 20,
    "timeRange": "11:38 – 12:12",
    "targetSec": 34,
    "thesisPdfPage": 72,
    "thesisLabel": "Part 3 · p. 58",
    "titleEn": "7) Conclusion · Core Pipeline Contributions",
    "titleVi": "7) Kết luận · 4 đóng góp cốt lõi xuyên suốt quy trình",
    "stageCueVi": "Đọc chậm, chắc, rõ ràng từng đóng góp từ Bước 1 (Extractor) đến Bước 4 (Kiểm định ngoài nguồn & Tầng 2).",
    "intuitionVi": "Tóm trọn 4 mắt xích đóng góp nối liền từ đầu đến cuối quy trình: mở đầu bằng Bộ trích xuất 3 thư viện không sập tiến trình (Bước 1–2), tiếp đến mạng 4 đầu vào PDF-TransGraph + lấy mẫu 236 nút đính kèm (Bước 3–4), lõi ONNX 7,62 MiB kết hợp Conformal + định vị 1 lượt + làm sạch SSIM 1,00 (Bước 5–6), và bộ kiểm định chống rò rỉ TLSH ≥ 31 kèm Tầng 2 không sandbox.",
    "segments": [
      {
        "en": "To summarize, our thesis delivers four end-to-end pipeline contributions on standard CPUs.",
        "vi": "Tổng kết lại, luận văn đóng góp bốn kết quả xuyên suốt từ khâu trích xuất đến kiểm định thực tế trên CPU phổ thông."
      },
      {
        "en": "First, a zero-crash three-parser RAM extractor with eight-hop contraction and conditional sink set S. Second, unified four-input PDF-TransGraph with 236-node benign attachment bootstrapping and 28-D semantic cross-attention.",
        "vi": "Thứ nhất là bộ trích xuất ba trình phân tích trong RAM không sập tiến trình, kèm rút gọn 8 bước và tập nút kích hoạt có điều kiện S giúp tránh báo nhầm đính kèm sạch. Thứ hai là mạng bốn đầu vào PDF-TransGraph kết hợp lấy mẫu 236 đỉnh đính kèm thực và chú ý chéo ngữ nghĩa 28 chiều."
      },
      {
        "en": "Third, a 7.62-megabyte CPU ONNX runtime uniting Mondrian sets, one-pass w_i localization, and SSIM 1.00 CDR. Fourth, a leak-free TLSH-at-least-31 benchmark over 4,318 benign and 1,600 wild PDFs plus sandbox-free Tier-2 reaching 68.38 percent wild recall at 0.26 percent FPR.",
        "vi": "Thứ ba là lõi chạy ONNX trên CPU chỉ 7,62 megabyte tích hợp tập tin cậy Mondrian, định vị một lượt w_i và làm sạch CDR đạt SSIM 1,00. Thứ tư là chuẩn kiểm định chống rò rỉ TLSH từ 31 trở lên trên 4.318 tệp sạch và 1.600 tệp mã độc thực tế cùng nhánh Tầng 2 không sandbox đạt độ nhạy 68,38% với chỉ 0,26% báo nhầm."
      }
    ],
    "thesisPdfPageVi": 71
  },
  {
    "id": 21,
    "timeRange": "12:12 – 12:42",
    "targetSec": 30,
    "thesisPdfPage": 73,
    "thesisLabel": "Part 3 II · p. 59",
    "titleEn": "7) Limitations and Future Work",
    "titleVi": "7) Hạn chế hiện tại & Hướng phát triển tiếp theo",
    "stageCueVi": "Ghép từng hạn chế bên trái thẳng sang hướng khắc phục tương ứng bên phải.",
    "intuitionVi": "Nhìn thẳng 3 điểm còn hạn chế gắn liền từng hướng cải tiến cụ thể: (1) 412/1.303 cụm mồi ảnh/tên miền sạch tinh vi vẫn cần chưng cất Tầng 2 về mô hình CPU cục bộ; (2) giới hạn 200 đỉnh và đặc trưng cấp tệp mở hướng gộp phân cấp gắn thẳng vào từng nút; (3) độ nhạy dấu của seed 43 ở B = 100 dẫn tới hướng ràng buộc trọng số không âm và hiệu chuẩn định kỳ.",
    "segments": [
      {
        "en": "Three concrete limitations guide future work. First, 412 out of 1,303 wild decoys remain subtle visual or benign-domain lures after Tier-2, motivating offline distillation into a local CPU ONNX model.",
        "vi": "Em nhìn nhận thẳng ba hạn chế hiện tại để làm cơ sở phát triển tiếp. Thứ nhất, 412 trên 1.303 cụm mồi lừa đảo tinh vi về hình ảnh hoặc tên miền sạch vẫn chưa bắt hết ngay cả sau Tầng 2, mở ra hướng chưng cất tri thức Tầng 2 thành mô hình ONNX chạy cục bộ trên CPU."
      },
      {
        "en": "Second, graphs cap at 200 nodes with document-level semantics, motivating sparse hierarchical pooling and node-aligned URI and image features.",
        "vi": "Thứ hai, đồ thị hiện giới hạn ở 200 đỉnh ưu tiên và ngữ nghĩa gộp ở cấp tài liệu, nên hướng tới cần bổ sung gộp phân cấp thưa và gắn đặc trưng URI hay ảnh trực tiếp lên từng đỉnh."
      },
      {
        "en": "Third, seed 43 shows readout gate sign sensitivity at B equals 100, motivating non-negative salience constraints and rolling Conformal recalibration.",
        "vi": "Thứ ba, seed 43 còn nhạy về dấu ở cổng định vị khi ghép 100 nhánh, dẫn đến hướng ràng buộc trọng số không âm và hiệu chuẩn lại Conformal định kỳ."
      }
    ],
    "thesisPdfPageVi": 72
  },
  {
    "id": 22,
    "timeRange": "12:42 – 13:02",
    "targetSec": 20,
    "thesisPdfPage": 68,
    "thesisLabel": "Sec. 3.6.5 · p. 54",
    "titleEn": "8) Live System Demonstration",
    "titleVi": "8) Lộ trình minh họa trực tiếp hệ thống (4 kịch bản thật)",
    "stageCueVi": "Tóm gọn đúng 4 kịch bản demo trước khi chuyển sang trình duyệt đã mở sẵn.",
    "intuitionVi": "Điểm nhanh 4 tình huống sắp trình diễn trực tiếp trên máy: làm sạch tệp đa khóa kích hoạt, kiểm chứng 0 báo nhầm trên bài báo khoa học sạch, bắt hóa đơn ảnh không script qua Tầng 2 OCR + LLM và quét song song thư mục hỗn hợp kèm cổng thư điện tử.",
    "segments": [
      {
        "en": "We will now demonstrate four workflows live on real files. First, we clean a multi-trigger PDF with XAI and lossless CDR, then confirm zero false alarms on a clean academic paper. Next, we catch a scriptless image phishing lure via sandbox-free Tier-2 and stream a mixed folder concurrently.",
        "vi": "Tiếp theo em xin trình diễn trực tiếp bốn tình huống trên tệp thật: bắt và làm sạch nguyên vẹn tệp đa khóa kích hoạt, kiểm chứng không báo nhầm trên bài báo khoa học sạch, bắt mồi hóa đơn ảnh không script qua Tầng 2 không sandbox và tải quét song song thư mục hỗn hợp."
      }
    ],
    "thesisPdfPageVi": 67
  },
  {
    "id": 23,
    "timeRange": "13:02 – 13:15",
    "targetSec": 13,
    "thesisPdfPage": 72,
    "thesisLabel": "Part 3 · p. 58",
    "titleEn": "Closing & Transition to Live Demo",
    "titleVi": "Lời cảm ơn Hội đồng & Chuyển sang phần Demo trực tiếp",
    "stageCueVi": "Mỉm cười nhẹ, cúi đầu chào cảm ơn Quý Thầy Cô rồi mở tab hệ thống trực tiếp.",
    "intuitionVi": "Khép lại phần trình bày một cách trang trọng, ngắn gọn, gửi lời cảm ơn Hội đồng cùng Thầy hướng dẫn TS. Thái Minh Tuấn rồi chuyển ngay sang phần trình diễn trực tiếp trên hệ thống thật.",
    "segments": [
      {
        "en": "We sincerely thank the Evaluation Committee and our advisor, Dr. Thai Minh Tuan, for listening. We will now run our brief live demonstration and welcome the Committee's questions.",
        "vi": "Dạ em xin chân thành cảm ơn Quý Thầy Cô trong Hội đồng và Thầy hướng dẫn TS. Thái Minh Tuấn đã lắng nghe. Sau đây em xin phép thực hiện phần minh họa ngắn và rất mong nhận được góp ý cùng câu hỏi của Quý Thầy Cô ạ."
      }
    ],
    "thesisPdfPageVi": 71
  }
];

export const DEMO_SCRIPTS = [
  {
    "id": "demo-1",
    "durationLabel": "~2.5 phút",
    "titleEn": "1. Multi-Trigger Threat + XAI + Lossless CDR",
    "titleVi": "1. Bắt tệp đa khóa kích hoạt, XAI & Làm sạch CDR nguyên vẹn",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/02_active_trigger_js_openaction.pdf` -> Chỉ nhãn `MALICIOUS`, tập `{malicious}`, thẻ Model Attribution tách biệt Static Evidence & tab Structure Graph -> Qua tab CDR Disarm bấm Disarm -> Chỉ SSIM `1.00`, `9,839` ký tự và lượt quét lại về `{benign}`.",
    "segments": [
      {
        "en": "On screen is our live CPU ONNX workbench in English mode. First, we upload a real weaponized PDF carrying active triggers.",
        "vi": "Trên màn hình là giao diện hệ thống chạy trực tiếp lõi CPU ONNX ở chế độ Tiếng Anh. Trước tiên em tải lên một tệp PDF chứa nhiều khóa kích hoạt thật."
      },
      {
        "en": "Our engine immediately flags the file as malicious at 100 percent probability, certifies singleton malicious under Mondrian Conformal, and activates four MITRE ATT&CK behavior heads. We keep Model Attribution separate from Static Evidence and the interactive Structure Graph so analysts inspect neural salience weights alongside the OpenAction and JavaScript objects.",
        "vi": "Hệ thống lập tức cảnh báo độc hại ở mức 100%, xác nhận tập đơn độc hại và bật bốn nhóm hành vi MITRE ATT&CK. Phần trọng số giải thích của mạng nơ-ron được tách biệt khỏi bằng chứng tĩnh và đồ thị cấu trúc để người phân tích kiểm tra đúng đối tượng OpenAction và JavaScript gây hại."
      },
      {
        "en": "Moving to the CDR Disarm tab, clicking Disarm strips five active triggers directly from the original bytes while preserving both pages, all 9,839 searchable characters, 99.84 percent of file size, and SSIM 1.00 visual fidelity. Before unlocking download, our backend runs a fresh stateless ONNX rescan confirming singleton benign certification.",
        "vi": "Chuyển sang tab CDR Disarm, thao tác Disarm gỡ bỏ năm khóa kích hoạt trực tiếp trên luồng byte gốc nhưng vẫn giữ trọn cả hai trang, 9.839 ký tự tìm kiếm được, 99,84% dung lượng và độ giống trang SSIM bằng 1,00. Trước khi mở nút tải về, máy chủ tự chạy một lượt quét độc lập xác nhận bản sạch đã đạt tập đơn lành tính."
      }
    ]
  },
  {
    "id": "demo-2",
    "durationLabel": "~1.2 phút",
    "titleEn": "2. Academic LaTeX Attachment Bundle & Instant Bilingual Switch",
    "titleVi": "2. Kiểm chứng gói tài liệu sạch / LaTeX & Chuyển ngôn ngữ EN/VI tức thì",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/01_clean_academic_paper.pdf` -> Chỉ độ trễ `< 200 ms`, `{benign}`, Tầng 2 không kích hoạt -> Bấm nút chuyển ngôn ngữ `EN/VI` và bật lại `EN`.",
    "segments": [
      {
        "en": "Next, we scan a clean multi-page academic paper to verify fast benign handling.",
        "vi": "Tiếp theo em quét một bài báo khoa học sạch nhiều trang để kiểm chứng tốc độ xử lý tệp lành tính."
      },
      {
        "en": "In under 200 milliseconds, our engine scores the document near zero, certifies singleton benign, and keeps Tier-2 completely inactive, confirming that clean documents exit immediately on our static ONNX path with zero OCR and zero LLM calls. Toggling the language button at top right switches the entire workbench cleanly between English and Vietnamese without reloading or losing results.",
        "vi": "Dưới 200 mili-giây, hệ thống chấm điểm sát 0, xác nhận tập đơn lành tính và không hề gọi Tầng 2, cho thấy tài liệu sạch thoát thẳng mà không tốn lượt OCR hay LLM nào. Nút đổi ngôn ngữ ở góc phải trên chuyển mượt giữa Tiếng Anh và Tiếng Việt mà không tải lại trang hay mất kết quả đang xem."
      }
    ]
  },
  {
    "id": "demo-3",
    "durationLabel": "~1.5 phút",
    "titleEn": "3. Scriptless Image Phishing Lure via Sandbox-Free Tier-2",
    "titleVi": "3. Bắt mồi hóa đơn ảnh không script qua Tầng 2 ONNX OCR & LLM không sandbox",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/04_toad_invoice_ocr_llm_tier2.pdf` -> Chỉ Tầng 1 `0.14%` (không có script/link) -> Quan sát Tầng 2 chạy RapidOCR đọc 265 ký tự và gọi LLM nâng lên `MALICIOUS` (`94.55%`) trong `3.07 s` trên CPU.",
    "segments": [
      {
        "en": "To show modular composability without a dynamic PDF sandbox, we upload a scriptless, linkless rasterized callback-invoice lure.",
        "vi": "Để minh họa khả năng ghép Tầng 2 mà không cần sandbox động, em tải lên một tệp hóa đơn lừa đảo dạng ảnh không chứa script và không có đường link."
      },
      {
        "en": "Frozen Tier-1 finishes in milliseconds at 0.14 percent because no object-graph trigger exists, then selectively routes this sparse image-only file to Tier-2. Local ONNX OCR extracts 265 characters and the callback phone lure, and our nonce-fenced LLM router escalates the verdict to malicious at 94.55 percent confidence in 3.07 seconds on CPU.",
        "vi": "Tầng 1 chấm xong trong vài mili-giây ở mức 0,14% vì tệp không có khóa kích hoạt đồ thị, rồi chuyển chọn lọc tệp ảnh thưa chữ này sang Tầng 2. Bộ đọc ONNX OCR cục bộ trích 265 ký tự kèm số điện thoại mồi, và bước kiểm tra LLM bọc mã nonce nâng kết luận lên độc hại với độ tin cậy 94,55% chỉ trong 3,07 giây trên CPU."
      }
    ]
  },
  {
    "id": "demo-4",
    "durationLabel": "~1.5 phút",
    "titleEn": "4. Concurrent Streaming Batch Triage & Inline Email Gateway",
    "titleVi": "4. Tải quét song song lô tệp hỗn hợp & Cổng lọc thư .eml",
    "clicksVi": "Chọn cả 4 tệp `artifacts/demo_kit/01_pdf_scanner/01..04` xem vừa tải vừa quét song song, rồi mở tab Email Gateway minh họa `01_email_clean_bulletin.eml` (`~145 ms`) và `03_email_encrypted_no_password.eml` cách ly an toàn (`42 ms`).",
    "segments": [
      {
        "en": "Finally, we upload a mixed batch of clean and malicious PDFs simultaneously. Because uploads and scanning stream concurrently rather than blocking sequentially, per-file verdicts, Conformal badges, and millisecond CPU timings arrive live as each file finishes. On the Email Gateway tab, clean RFC 5322 messages clear in roughly 145 milliseconds while encrypted password-locked PDFs without a password fail closed into quarantine in 42 milliseconds.",
        "vi": "Cuối cùng em tải đồng thời một lô gồm cả tệp sạch và tệp độc. Nhờ vừa tải lên vừa quét song song chứ không chờ tuần tự, kết quả từng tệp, nhãn Conformal và độ trễ mili-giây hiện lên ngay khi từng tệp xử lý xong. Ở tab Email Gateway, thư sạch đi qua trong khoảng 145 mili-giây, còn tệp khóa mật khẩu không có mật khẩu đi kèm được chuyển cách ly an toàn trong 42 mili-giây."
      }
    ]
  }
];

export const QA_SCRIPTS = [
  {
    "id": "q1",
    "code": "Q1",
    "thesisPdfPage": 54,
    "refLabel": "Chapter 3 · Sec. 3.3.2, Table 15, Table 23 & Table C.5",
    "questionEn": "How does the frozen model perform on real out-of-source wild malicious PDFs, and how does optional sandbox-free Tier-2 OCR and LLM triage address scriptless lure drift?",
    "questionVi": "Mô hình đóng băng hoạt động ra sao trên tệp PDF mã độc thực tế ngoài nguồn, và Tầng 2 OCR cộng LLM không cần sandbox cải thiện độ nhạy mồi lừa đảo không script như thế nào?",
    "intuitionVi": "Đánh giá 1.600 tệp MalwareBazaar 2020–2026 (1.315 cụm TLSH, 1.303 chấm trực tiếp, 662 hậu 2022) trên REMnux ngắt mạng không huấn luyện lại: Tầng 1 bắt trọn 100% khóa kích hoạt (93/93 TLSH) và 33,38% tổng (435/1.303), cao gấp 4,45–7,69 lần so với 3 mô hình cấu trúc độc lập (4,34%–7,50%). Ghép chọn lọc Tầng 2 ONNX OCR + LLM không cần sandbox giữ 92,20% tệp sạch không gọi LLM (FPR 8/3.127 = 0,26%, không tăng ca nhầm TLSH), nâng độ nhạy mồi URI/QR lên 79,84% và tổng mã độc lên 891/1.303 (68,38%, ROC-AUC 0,9126, PR-AUC 0,9267).",
    "segments": [
      {
        "en": "We appreciate that question from the Committee. We evaluated 1,600 multi-year 2020 to 2026 MalwareBazaar raw malicious PDFs spanning 609 submission days inside our air-gapped REMnux VM with zero retraining, zero threshold tuning, and 1,586 out of 1,586 exact PyTorch-to-ONNX parity. Deduplicating at TLSH distance at least 31 yielded 1,315 disjoint clusters, with 1,303 live-scored including 662 strictly post-training 2023 to 2026 clusters.",
        "vi": "Dạ em cảm ơn câu hỏi của Quý Thầy Cô ạ. Đề tài đánh giá 1.600 tệp PDF mã độc MalwareBazaar giai đoạn 2020 đến 2026 trải dài 609 ngày ngay trong máy ảo REMnux ngắt mạng, hoàn toàn không huấn luyện lại, không chỉnh ngưỡng và khớp tuyệt đối 1.586 trên 1.586 giữa PyTorch và ONNX. Khi khử trùng lặp ở ngưỡng TLSH từ 31 trở lên thu được 1.315 cụm độc lập, trong đó 1.303 cụm chấm trực tiếp gồm 662 cụm hoàn toàn hậu huấn luyện giai đoạn 2023 đến 2026."
      },
      {
        "en": "On active executable triggers such as JavaScript, OpenAction, Launch, XFA, and embedded files, frozen Tier-1 caught 100 percent, covering all 93 TLSH clusters and all 113 raw files. On 972 scriptless URI and QR lures, external peer structural models caught just 4.34 to 7.50 percent, while Tier-1's 28-D cross-attention lifted wild recall 4.45 to 7.69 times to 33.38 percent overall (435 out of 1,303) and 44.12 percent after 2022 at 0.8638 ROC-AUC.",
        "vi": "Trên nhóm có khóa thực thi như JavaScript, OpenAction, Launch, XFA và tệp nhúng, Tầng 1 bắt trọn 100% gồm cả 93 cụm TLSH và 113 tệp gốc. Trên 972 mồi URI và mã QR không script, ba mô hình cấu trúc độc lập bên ngoài chỉ bắt được 4,34% đến 7,50%, còn tầng chú ý chéo 28 chiều của Tầng 1 nâng độ nhạy thực tế lên gấp 4,45 đến 7,69 lần đạt 33,38% tổng thể (435 trên 1.303) và 44,12% sau năm 2022 với ROC-AUC đạt 0,8638."
      },
      {
        "en": "To handle the 868 remaining triggerless misses without introducing a slow dynamic PDF sandbox, we evaluated an optional selective Tier-2 ONNX OCR plus hosted multi-model LLM cascade across all 3,127 benign and 1,600 wild PDFs. Fully 92.20 percent of benign PDFs stayed on the zero-LLM fast-path, holding benign FPR at 8 out of 3,127 (0.26 percent) and 6 out of 1,228 TLSH (zero added false positives), while URI and QR lure recall jumped from 34.57 to 79.84 percent, overall wild recall reached 891 out of 1,303 (68.38 percent), ROC-AUC rose from 0.8060 to 0.9126, and PR-AUC reached 0.9267.",
        "vi": "Để xử lý 868 ca không có khóa kích hoạt còn lại mà không cần dựng sandbox trình đọc động chậm chạp, đề tài kiểm chứng tầng mở rộng tùy chọn gồm ONNX OCR cục bộ kết hợp bộ định tuyến LLM trên toàn bộ 3.127 tệp sạch và 1.600 tệp mã độc. Có tới 92,20% tệp sạch đi thẳng ở Tầng 1 không gọi LLM, giữ báo nhầm sạch ở 8 trên 3.127 (0,26%) và 6 trên 1.228 cụm TLSH (không tăng ca nhầm nào), đồng thời nâng độ nhạy mồi URI và QR từ 34,57% lên 79,84%, kéo tổng độ nhạy lên 891 trên 1.303 (68,38%), ROC-AUC từ 0,8060 lên 0,9126 và PR-AUC đạt 0,9267 ạ."
      }
    ],
    "thesisPdfPageVi": 54
  },
  {
    "id": "q2",
    "code": "Q2",
    "thesisPdfPage": 62,
    "refLabel": "Chapter 3 · Table 20 & Alg. B.2",
    "questionEn": "Why did raw readout weights w_i drop on seeds 43 and 46 before validation mode selection, and does selecting the mode leak test data?",
    "questionVi": "Vì sao trọng số đọc thô w_i tụt trên seed 43 và 46 trước khi chọn chế độ trên tập xác thực, và bước chọn chế độ đó có gây rò rỉ dữ liệu kiểm thử không?",
    "intuitionVi": "Hoàn toàn không rò rỉ tập kiểm thử vì chế độ đọc chỉ chọn trên 2.154 tệp xác thực. Do chỉ giám sát nhãn nhị phân cấp tệp và tầng đọc ghép hai đường song song (chú ý có trọng số + max pooling), các seed 42, 44, 45 đặt đỉnh chú ý thẳng vào nút độc, seed 46 đặt ở nút gốc Catalog, còn seed 43 đẩy nút độc qua nhánh max pooling. Chọn một trong bốn chế độ đọc cố định trên tập xác thực nâng trung bình 5 seed lên 88,70% nội bộ và 96,67% trên 12 tệp đa đích thật.",
    "segments": [
      {
        "en": "Zero test leakage occurs, because the held-out test split is never touched when choosing the readout mode.",
        "vi": "Dạ hoàn toàn không có rò rỉ tập kiểm thử nào ạ, vì tập kiểm thử bị khóa tách biệt và không bao giờ được đụng tới khi chọn chế độ đọc."
      },
      {
        "en": "Training supervises only document-level binary labels, while readout combines attention-weighted pooling with channel-wise max pooling. Because linear projections permit sign symmetries, seeds 42, 44, and 45 place peak attention directly on the trigger vertex while seed 46 peaks one step above on Catalog, and seed 43 routes trigger spikes through max pooling while using the attention gate to pool benign background.",
        "vi": "Quá trình huấn luyện chỉ giám sát nhãn nhị phân ở cấp tài liệu, trong khi tầng đọc kết hợp gộp có trọng số chú ý song song với gộp cực đại theo từng kênh. Do các phép chiếu tuyến tính có tính đối xứng dấu, seed 42, 44 và 45 đặt đỉnh chú ý thẳng vào nút kích hoạt, seed 46 đặt đỉnh cao hơn một bước ở nút Catalog, còn seed 43 đẩy tín hiệu kích hoạt qua nhánh max pooling và dùng cổng chú ý để gom nền lành tính."
      },
      {
        "en": "Selecting among four fixed one-pass readout modes strictly on the 2,154-file validation split with zero retraining lifts five-seed mean Hit at 1 from 58.52 to 88.70 percent internally and 96.67 percent on live multi-sink PDFs, while we transparently document seed 43's sensitivity at B equals 100 in Table 20.",
        "vi": "Việc chọn một trong bốn chế độ đọc một lượt cố định hoàn toàn trên 2.154 tệp xác thực mà không huấn luyện lại đã nâng trung bình 5 seed từ 58,52% lên 88,70% trên tập nội bộ và 96,67% trên các tệp PDF đa đích thực tế, đồng thời đề tài ghi nhận minh bạch độ nhạy dấu của seed 43 ở B = 100 tại Bảng 20 ạ."
      }
    ],
    "thesisPdfPageVi": 61
  },
  {
    "id": "q3",
    "code": "Q3",
    "thesisPdfPage": 81,
    "refLabel": "Appendix A · Table A.6 & Alg. D.2",
    "questionEn": "Without a per-node language model like PDFObj2Vec, how do 23 structural vertex features distinguish benign app.alert() scripts from scriptless phishing URIs or QR lures?",
    "questionVi": "Không dùng mô hình ngôn ngữ riêng cho từng nút như PDFObj2Vec, 23 đặc trưng cấu trúc đỉnh phân biệt script vô hại app.alert() với đường link lừa đảo hay mã QR không script bằng cách nào?",
    "intuitionVi": "Hơn 90% đối tượng PDF là phông chữ và tọa độ trang thụ động, chạy mô hình ngôn ngữ trên từng đỉnh sẽ tốn hàng trăm mili-giây CPU. Thay vào đó, đề tài giữ 23 đặc trưng cấu trúc đỉnh kết hợp vector ngữ nghĩa 28 chiều (AST JS/XFA, 36 đặc trưng từ vựng URL, QR, độ lệch parser) qua chú ý chéo: script lành như `app.alert()` cho điểm AST thấp nên không báo nhầm, còn link lừa đảo và mã QR bật đúng kênh ngữ nghĩa, bắt 37/37 mẫu kiểm chứng và tăng độ nhạy mã độc thực tế gấp tới 7,69 lần trong 1,66 ms.",
    "segments": [
      {
        "en": "Running a language model over every PDF object spends most CPU time encoding passive fonts and page coordinates. Keeping vertex features compact at 23 structural dimensions and pairing them with our 28-D semantic evidence vector through cross-attention holds ONNX forward time to 1.66 milliseconds.",
        "vi": "Dạ việc chạy mô hình ngôn ngữ lên từng đối tượng PDF sẽ đốt phần lớn thời gian CPU để mã hóa phông chữ và tọa độ trang thụ động. Giữ đặc trưng đỉnh gọn ở 23 chiều cấu trúc và ghép với vector bằng chứng ngữ nghĩa 28 chiều qua chú ý chéo giúp giữ thời gian suy luận ONNX ở mức 1,66 mili-giây."
      },
      {
        "en": "When a PDF contains harmless utility scripts such as a simple app.alert dialog or layout-only XFA forms, the AST channels in our 28-D vector stay low-risk, keeping predicted probability near zero with zero false alarms on benign script verification fixtures.",
        "vi": "Khi tệp PDF chứa đoạn mã tiện ích vô hại như hộp thoại app.alert đơn giản hoặc biểu mẫu XFA thuần bố cục, các kênh cây cú pháp AST trong vector 28 chiều giữ mức rủi ro thấp, nhờ đó xác suất dự đoán sát 0 và không gây báo nhầm nào trên bộ kiểm chứng script lành tính."
      },
      {
        "en": "Conversely, scriptless phishing links and embedded QR lures activate our 36-feature lexical URI scorer and lure-context channels, catching all 37 out of 37 controlled real threats and lifting wild recall up to 7.69 times over peer structural baselines. Whenever active event channels 0 through 21 have zero L1 norm, our branchless mask guarantees exact structural identity.",
        "vi": "Ngược lại, liên kết lừa đảo không script và mã QR nhúng kích hoạt bộ chấm từ vựng URI 36 đặc trưng cùng các kênh ngữ cảnh mồi nhử, bắt trọn 37 trên 37 mối đe dọa thực tế đối chứng và nâng độ nhạy mã độc thực tế gấp tới 7,69 lần so với các mô hình cấu trúc độc lập khác. Khi 22 kênh sự kiện từ 0 đến 21 có chuẩn L1 bằng 0, mặt nạ không nhánh bảo đảm giữ nguyên tuyệt đối đầu ra cấu trúc ạ."
      }
    ],
    "thesisPdfPageVi": 80
  },
  {
    "id": "q4",
    "code": "Q4",
    "thesisPdfPage": 87,
    "refLabel": "Appendix B · Algs. B.1/B.3 & Table C.2",
    "questionEn": "Why does PDF-TransGraph hold 216/218 (99.08%) recall at B = 100 while Tabular MLP drops to 26.15%, yet still lose one boundary graph instead of achieving 100% algebraic invariance?",
    "questionVi": "Vì sao PDF-TransGraph giữ được 216/218 (99,08%) ở B = 100 trong khi Tabular MLP tụt xuống 26,15%, nhưng vẫn hụt một đồ thị sát biên thay vì đạt bất biến đại số 100%?",
    "intuitionVi": "Giữ 99,08% (và 25/25 tệp PDF ghép byte thật) nhờ ba cơ chế: Action-IR cô lập vùng nón 8 bước, thiên lệch đường đi ngắn nhất giữ khoảng cách Catalog–Script bất biến, và hàm phạt đơn điệu. Đúng một đồ thị sát biên tụt từ 217 xuống 216 vì Softmax chuẩn hóa trên tối đa 200 đỉnh và nhánh tệp 29 chiều thấy tổng trang tăng; muốn bất biến đại số tuyệt đối 100% cần mặt nạ âm vô cực cứng ngoài vùng nón như đã nêu ở Hướng phát triển.",
    "segments": [
      {
        "en": "Three mechanisms sustain 99.08 percent grafted recall and 25 out of 25 live byte-grafted detections: Action-IR isolates the 8-hop causal cone around active sinks, shortest-path attention biases preserve the short Catalog-to-Script distance, and our asymmetric monotonicity penalty discourages score drops under grafting.",
        "vi": "Dạ ba cơ chế cùng giữ vững 99,08% độ nhạy khi ghép nhánh và bắt trọn 25 trên 25 tệp PDF ghép byte thật: Action-IR cô lập vùng nón nhân quả 8 bước quanh nút kích hoạt, thiên lệch đường đi ngắn nhất bảo toàn khoảng cách ngắn từ Catalog tới Script, và hàm phạt đơn điệu bất đối xứng ngăn điểm dự đoán tụt xuống khi ghép thêm trang sạch."
      },
      {
        "en": "One borderline graph shifts from 217 to 216 at seed 42's operating threshold because Softmax attention still normalizes across all retained vertices up to 200 while the 29-D file branch observes higher total page and object counts. At the matched 0.5 percent FPR threshold, the five-seed mean reaches 99.63 percent, achieving 218 out of 218 on seeds 43 and 45.",
        "vi": "Có đúng một đồ thị sát biên dịch chuyển từ 217 xuống 216 ở ngưỡng vận hành của seed 42 vì Softmax vẫn chuẩn hóa trên toàn bộ các đỉnh giữ lại tới trần 200 trong khi nhánh cấp tệp 29 chiều nhìn thấy tổng số trang và đối tượng tăng lên. Tại ngưỡng đối sánh 0,5% FPR, trung bình 5 seed đạt 99,63%, bắt trọn 218 trên 218 ở seed 43 và 45."
      },
      {
        "en": "Strict 100 percent algebraic invariance would require hard negative-infinity attention masks outside the causal cone paired with non-negative weights on additive count features, which we outline in Future Work.",
        "vi": "Tính bất biến đại số tuyệt đối 100% đòi hỏi mặt nạ chú ý âm vô cực cứng ngoài vùng nón kết hợp trọng số không âm cho các đặc trưng đếm cộng dồn, nội dung mà em đã nêu rõ trong phần Hướng phát triển ạ."
      }
    ],
    "thesisPdfPageVi": 86
  },
  {
    "id": "q5",
    "code": "Q5",
    "thesisPdfPage": 43,
    "refLabel": "Chapter 2 · Table 6 & Chapter 3 · Table 17",
    "questionEn": "How does empirical attachment bootstrapping over 236 real benign training filespec nodes eliminate arXiv LaTeX false positives compared with unbootstrapped augmentation?",
    "questionVi": "Kỹ thuật lấy mẫu thực nghiệm trên 236 đỉnh filespec sạch thật trong tập huấn luyện loại bỏ báo nhầm trên gói bài báo LaTeX arXiv như thế nào so với tăng cường dữ liệu chưa lấy mẫu?",
    "intuitionVi": "Gói bài báo arXiv nhúng tệp `.tex`/`.bib` thật dưới dạng đỉnh filespec loại 7 nối qua cạnh tham chiếu chung mã 7. Trong nghiên cứu cắt bỏ thành phần Bảng 17 (Mục 3.5), dùng vector đính kèm rỗng giả lập đặt lên cạnh hành động mã 5 tạo lệch phân phối khiến 10/10 gói arXiv báo nhầm; lấy mẫu trực tiếp từ đúng 236 đỉnh đính kèm sạch có thật trên cạnh mã 7 xóa sạch lệch phân phối và đưa báo nhầm về 0/10 mà không thêm tham số nào.",
    "segments": [
      {
        "en": "Scientific LaTeX bundles from arXiv embed real source and bibliography files as filespec vertices of type 7. Across our fixed training split, all 236 genuine benign filespec vertices connect via generic reference links carrying edge code 7.",
        "vi": "Dạ các gói bài báo LaTeX từ arXiv nhúng tệp mã nguồn và tài liệu tham khảo thật dưới dạng đỉnh filespec loại 7. Trên toàn bộ tập huấn luyện cố định của đề tài, cả 236 đỉnh filespec sạch có thật đều liên kết qua cạnh tham chiếu chung mang mã 7."
      },
      {
        "en": "In our Section 3.5 component ablation, synthetic empty-feature attachment vectors placed on action edges of code 5 created a sharp feature-and-edge distribution mismatch that caused 10 out of 10 arXiv LaTeX bundles to alert falsely.",
        "vi": "Trong nghiên cứu cắt bỏ thành phần ở Mục 3.5, việc dùng các vector đính kèm rỗng giả lập đặt lên cạnh hành động mã 5 đã tạo ra sự lệch phân phối đặc trưng và cạnh rõ rệt khiến 10 trên 10 gói bài báo LaTeX arXiv bị báo nhầm."
      },
      {
        "en": "Bootstrapping with replacement directly from those 236 real benign filespec vectors over code-7 edges removed the mismatch completely and lowered arXiv false alarms from 10 down to 0 with zero added model parameters, as documented in Tables 6 and 17.",
        "vi": "Việc lấy mẫu có hoàn lại trực tiếp từ đúng 236 vector filespec sạch có thật nối qua cạnh mã 7 đã xóa sạch sự lệch phân phối này và kéo báo nhầm arXiv từ 10 xuống 0 mà không tăng thêm tham số nào, như trình bày tại Bảng 6 và Bảng 17 ạ."
      }
    ],
    "thesisPdfPageVi": 43
  },
  {
    "id": "q6",
    "code": "Q6",
    "thesisPdfPage": 60,
    "refLabel": "Chapter 3 · Fig. 20, Table 23 & Table C.1",
    "questionEn": "Since Temperature Scaling already lowers ECE to 0.001595 (T* = 1.12551), why is class-conditional Mondrian Conformal Prediction still necessary?",
    "questionVi": "Khi Temperature Scaling đã kéo sai số hiệu chuẩn ECE xuống 0,001595 (T* = 1,12551), vì sao hệ thống vẫn cần thêm dự đoán Mondrian Conformal theo từng lớp?",
    "intuitionVi": "Temperature Scaling chỉ căn chỉnh xác suất trung bình trên dữ liệu quen phân phối nhưng vẫn buộc cắt ngưỡng cứng nhị phân. Mondrian Conformal cấp bảo đảm sai số mẫu hữu hạn 1% riêng từng lớp và cho phép tách các ca sát biên hay trượt phân phối sang tập hai nhãn hoặc tập rỗng: đạt 100% trên 1.980 ca kết luận rõ nội bộ, xác nhận lành tính 99,63% trên 3.558 tệp sạch ngoài nguồn (chỉ 0,20% nhầm độc) và đẩy 29 cụm mã độc trượt phân phối sang rà soát thêm.",
    "segments": [
      {
        "en": "Temperature Scaling and Mondrian Conformal serve two distinct operational roles. Temperature Scaling calibrates average predicted probabilities on in-distribution documents, yet still outputs a single point score forcing a binary decision even on unfamiliar files.",
        "vi": "Dạ Temperature Scaling và Mondrian Conformal đảm nhiệm hai vai trò vận hành khác nhau ạ. Temperature Scaling hiệu chuẩn xác suất trung bình trên tài liệu quen phân phối, nhưng vẫn chỉ xuất ra một con số đơn buộc phải cắt ngưỡng nhị phân ngay cả trên tệp lạ."
      },
      {
        "en": "Class-conditional Mondrian Conformal delivers finite-sample 1 percent error guarantees separately for benign and malicious classes and gives gateways a principled abstention signal via a two-label set on boundary ambiguity or an empty set under out-of-distribution drift.",
        "vi": "Mondrian Conformal theo từng lớp cung cấp bảo đảm sai số mẫu hữu hạn 1% độc lập cho lớp lành tính và lớp độc hại, đồng thời mang lại tín hiệu tách lọc có cơ sở cho cổng mạng thông qua tập hai nhãn khi tệp nằm sát biên hoặc tập rỗng khi gặp trượt phân phối."
      },
      {
        "en": "Empirically, it achieves 100 percent accuracy across all 1,980 internal singletons, certifies 99.63 percent of 3,558 external benign PDFs with just 0.20 percent malicious singletons, and routes 29 drifted wild malware clusters safely to abstention.",
        "vi": "Trên thực nghiệm, cơ chế này đạt chính xác 100% trên toàn bộ 1.980 kết luận một nhãn nội bộ, xác nhận lành tính 99,63% trên 3.558 tệp sạch ngoài nguồn với chỉ 0,20% nhầm độc, và chuyển an toàn 29 cụm mã độc trượt phân phối sang diện rà soát thêm ạ."
      }
    ],
    "thesisPdfPageVi": 59
  },
  {
    "id": "q7",
    "code": "Q7",
    "thesisPdfPage": 58,
    "refLabel": "Chapter 3 · Table 17 & Algs. B.1/B.2",
    "questionEn": "What happens if an attacker corrupts the XRef table or crafts malformed PDF syntax so parsers cannot construct an object graph?",
    "questionVi": "Điều gì xảy ra nếu kẻ tấn công cố tình phá hỏng bảng mục lục XRef hoặc tạo cú pháp PDF lỗi khiến bộ đọc không dựng được đồ thị đối tượng?",
    "intuitionVi": "Hệ thống không sập và không bị mù nhờ ba lớp bảo vệ: bộ trích xuất 3 thư viện đọc chạy trong trần 45 giây / 1,5 GB ghi nhận lỗi cú pháp an toàn và lấy độ lệch giữa các trình đọc làm dấu hiệu; khi không dựng được đồ thị, mặt nạ khả dụng tự chuyển 100% quyết định sang nhánh 29 đặc trưng tệp (đã bỏ cờ lỗi parser tránh học lối tắt); ở Bảng 17 khi ẩn sạch hai nhánh đồ thị kèm nhiễu vẫn bắt 217/219 (99,09%) với 0 ca sập trên gần 48.000 tệp.",
    "segments": [
      {
        "en": "Our scanner neither crashes nor turns blind, because three resilience layers guard extraction and scoring end to end.",
        "vi": "Dạ bộ quét của đề tài không bị sập và cũng không bị mù, nhờ ba lớp bảo vệ độ bền từ khâu trích xuất đến khâu chấm điểm ạ."
      },
      {
        "en": "First, our bounded differential extractor, representing 97.35 percent of core runtime, runs pypdf, QPDF, and MuPDF in memory under 45-second and 1,536-megabyte limits, classifying malformed files cleanly as partial or failed with zero crashes while recording parser disagreements as evasion cues.",
        "vi": "Thứ nhất, bộ trích xuất đối chiếu có giới hạn chiếm 97,35% thời lượng cốt lõi chạy đồng thời pypdf, QPDF và MuPDF trong RAM dưới trần 45 giây và 1.536 megabyte, phân loại tệp lỗi cú pháp gọn gàng thành trạng thái một phần hoặc lỗi mà không gặp ca sập nào, đồng thời ghi nhận sai biệt giữa các thư viện làm dấu hiệu lẩn tránh."
      },
      {
        "en": "Second, whenever graph extraction fails, our availability mask zeros both graph and Action-IR gates and routes 100 percent of scoring to the 29-D file branch, which excludes parser-error flags to avoid shortcut bias. In Table 17, withholding both graph channels under noise still catches 217 out of 219 threats (99.09 percent), with zero worker crashes across all 42,875 internal, 3,127 archive, and 1,600 wild PDFs.",
        "vi": "Thứ hai, mỗi khi dựng đồ thị thất bại, mặt nạ khả dụng khóa cả cổng đồ thị lẫn Action-IR về 0 và chuyển 100% quyết định sang nhánh 29 đặc trưng tệp vốn đã loại bỏ cờ lỗi bộ đọc để tránh học lối tắt. Tại Bảng 17, ngay cả khi che khuất đồng thời hai nhánh đồ thị kèm nhiễu vẫn bắt được 217 trên 219 mối đe dọa (99,09%), với 0 ca sập tiến trình trên toàn bộ 42.875 tệp nội bộ, 3.127 tệp lưu trữ và 1.600 tệp mã độc thực tế ạ."
      }
    ],
    "thesisPdfPageVi": 58
  },
  {
    "id": "q8",
    "code": "Q8",
    "thesisPdfPage": 35,
    "refLabel": "Chapter 2 · Sec. 2.3.2, Chapter 3 · Sec. 3.6.3 & Appendix C · Table C.3",
    "questionEn": "Why integrate the 28 semantic indicators (JS AST, lexical URI, QR) inside PDF-TransGraph via cross-attention rather than relying on standalone static signature rules, and how does this affect false alarms on the 3,127-PDF archive?",
    "questionVi": "Vì sao đề tài tích hợp 28 chỉ số ngữ nghĩa (AST JavaScript, từ vựng URI, mã QR) vào bên trong PDF-TransGraph qua chú ý chéo thay vì dùng bộ quét chữ ký tĩnh độc lập, và điều này giảm báo nhầm trên kho 3.127 tệp ra sao?",
    "intuitionVi": "Bộ quét chữ ký tĩnh độc lập hay bật cảnh báo ngay khi thấy từ khóa `/JS`, `/EmbeddedFile` hoặc mẫu địa chỉ IP/URL mà thiếu ngữ cảnh cấu trúc, nên trên 3.127 tài liệu tiêu chuẩn sạch (RFC, arXiv, NIST, NASA...) gây tới 385 ca báo nhầm (12,31%). Khi mã hóa 28 chỉ số AST, URI, QR và sai biệt parser thành vector liên tục đi qua tầng chú ý chéo bên trong PDF-TransGraph, mạng tự cân nhắc chúng cùng ngữ cảnh đồ thị trong một xác suất hiệu chuẩn chung, kéo giảm 98,18% báo nhầm xuống còn 7/3.127 (0,22%) mà vẫn giữ 68/68 mẫu đối chứng và 100% khóa kích hoạt thực tế.",
    "segments": [
      {
        "en": "Standalone static signature scanners flag raw script keys, embedded files, or IP and URL patterns without structural or publication context. Across our 3,127 clean archive PDFs from RFC Editor, arXiv, NIST, NASA, the Federal Register, and the U.S. Copyright Office, standalone static rules triggered 385 false alarms (12.31 percent) because technical standards routinely print RFC 5737 example IP addresses and academic papers bundle LaTeX source files.",
        "vi": "Dạ các bộ quét chữ ký tĩnh độc lập thường bật cảnh báo ngay khi gặp khóa script thô, tệp nhúng hay mẫu địa chỉ IP và URL mà không xét ngữ cảnh cấu trúc hay nguồn xuất bản. Trên 3.127 tài liệu lưu trữ sạch từ RFC Editor, arXiv, NIST, NASA, Công báo Liên bang và Văn phòng Bản quyền Hoa Kỳ, bộ luật tĩnh độc lập gây tới 385 ca báo nhầm (12,31%) vì tài liệu chuẩn kỹ thuật thường in địa chỉ IP ví dụ theo RFC 5737 và bài báo học thuật hay đính kèm mã nguồn LaTeX."
      },
      {
        "en": "Instead of applying hard signature rules outside the model, we encode 28 AST, lexical URI, QR, and parser-differential indicators as a bounded continuous vector that attends directly across PDF-TransGraph's structural embeddings inside one calibrated forward pass.",
        "vi": "Thay vì áp các quy tắc chữ ký cứng bên ngoài mô hình, đề tài mã hóa 28 chỉ số AST, từ vựng URI, mã QR và sai biệt giữa các trình đọc thành một vector liên tục có biên đi qua tầng chú ý chéo trực tiếp lên các vector cấu trúc của PDF-TransGraph trong cùng một lượt tính hiệu chuẩn."
      },
      {
        "en": "Weighing semantic signals jointly with object-graph reachability and publication context cuts archive false alarms by 98.18 percent from 385 down to 7 out of 3,127 files (0.22 percent), while keeping 68 out of 68 live verification accuracy and 100 percent recall (113 out of 113) on wild active triggers.",
        "vi": "Nhờ cân nhắc tín hiệu ngữ nghĩa cùng với đường đi trên đồ thị đối tượng và ngữ cảnh tài liệu, báo nhầm trên kho lưu trữ giảm 98,18% từ 385 xuống còn 7 trên 3.127 tệp (0,22%), trong khi vẫn giữ trọn 68 trên 68 độ chính xác kiểm chứng trực tiếp và 100% độ nhạy (113 trên 113) trên nhóm mã độc có khóa kích hoạt thực tế ạ."
      }
    ],
    "thesisPdfPageVi": 35
  },
  {
    "id": "q9",
    "code": "Q9",
    "thesisPdfPage": 85,
    "refLabel": "Appendix B · Alg. B.4 & Table C.4",
    "questionEn": "Why perform in-place pikepdf CDR instead of rasterizing PDF pages into flat images?",
    "questionVi": "Vì sao mô-đun CDR làm sạch trực tiếp trên tệp gốc bằng pikepdf thay vì chuyển toàn bộ trang PDF sang ảnh phẳng?",
    "intuitionVi": "Chuyển trang sang ảnh phẳng làm mất khả năng bôi đen, mất tìm kiếm chữ, nhòe nét chữ vector và phình dung lượng. Làm sạch trực tiếp trên tệp gốc bằng pikepdf chỉ gỡ đúng các khóa thực thi, giữ nguyên văn bản và phông chữ với khoảng 99% dung lượng và SSIM bằng 1,00, đồng thời giữ độ an toàn nhờ bước hậu kiểm kiểm tra lại phông, codec ảnh, tệp ghép, mã QR và quét ONNX độc lập về tập đơn `{benign}` trước khi mở tải.",
    "segments": [
      {
        "en": "Rasterizing pages into bitmaps destroys selectable and searchable text, degrades vector typography, breaks internal links, and inflates file size.",
        "vi": "Dạ chuyển trang sang ảnh bitmap phẳng làm mất hoàn toàn văn bản có thể bôi đen và tìm kiếm, làm nhòe nét chữ vector, hỏng liên kết nội bộ và làm phình dung lượng tệp."
      },
      {
        "en": "In-place pikepdf CDR updates the original byte stream directly under strict container budgets, removing executable keys such as OpenAction, JavaScript, XFA, Launch, GoToR, 3D, and deceptive URIs while retaining roughly 99 percent of bytes and SSIM 1.00.",
        "vi": "Làm sạch tại chỗ bằng pikepdf cập nhật trực tiếp luồng byte gốc dưới ngân sách duyệt khung chứa nghiêm ngặt, chỉ gỡ các khóa thực thi như OpenAction, JavaScript, XFA, Launch, GoToR, 3D và URI lừa đảo trong khi giữ khoảng 99% dung lượng byte và độ giống hình ảnh SSIM bằng 1,00."
      },
      {
        "en": "To guarantee safety comparable to rasterization, every cleaned copy passes a fail-closed post-CDR gate reinspecting fonts, JBIG2 and JPX codecs, polyglots, and QR payloads alongside a fresh stateless ONNX rescan that must certify singleton benign before release.",
        "vi": "Để bảo đảm độ an toàn tương đương hướng chuyển ảnh phẳng, mọi bản sạch đều phải vượt qua bước hậu kiểm đóng an toàn kiểm tra lại phông chữ, bộ giải mã JBIG2 và JPX, tệp ghép đa định dạng và mã QR cùng một lượt quét ONNX độc lập bắt buộc xác nhận tập đơn lành tính trước khi cho tải về ạ."
      }
    ],
    "thesisPdfPageVi": 84
  },
  {
    "id": "q10",
    "code": "Q10",
    "thesisPdfPage": 67,
    "refLabel": "Chapter 3 · Tables 22 & 23 & Table D.2",
    "questionEn": "Can this system deploy directly on CPU-only university, enterprise, or e-government mail gateways without GPU acceleration?",
    "questionVi": "Hệ thống này có thể triển khai trực tiếp trên cổng thư trường học, doanh nghiệp hoặc dịch vụ công chỉ có CPU mà không cần GPU không?",
    "intuitionVi": "Dạ hoàn toàn triển khai trực tiếp được ạ: gói thực thi không cần GPU hay PyTorch, cả 3 tệp ONNX chỉ nặng 7,62 MiB (+22,33 MiB RAM), nạp lạnh trong 178,8 ms, toàn bộ phần AI + Conformal tốn 3,87 ms (2,65% thời gian quét), quét SDK 134,4 ms, lọc thư sạch 144,6 ms, làm sạch CDR + quét lại 418,5 ms và đạt 5,03 tệp/giây (~18.000 tệp/giờ) trên 4 luồng CPU Intel Core i5-14400F.",
    "segments": [
      {
        "en": "Yes, the production package targets commodity CPU gateways with zero GPU and zero PyTorch runtime dependency.",
        "vi": "Dạ hoàn toàn triển khai trực tiếp được ạ, vì gói vận hành nhắm thẳng cổng thư CPU phổ thông với 0 GPU và không phụ thuộc thư viện PyTorch."
      },
      {
        "en": "On an Intel Core i5-14400F CPU, all three ONNX models total 7.62 megabytes on disk, cold-load in 178.8 milliseconds, and add 22.33 megabytes of RAM. Backbone inference takes 1.662 milliseconds, while all three models plus Conformal take 3.87 milliseconds, or 2.65 percent of core scan time.",
        "vi": "Đo thực tế trên CPU Intel Core i5-14400F, cả ba mô hình ONNX chỉ nặng tổng cộng 7,62 megabyte trên đĩa, nạp lạnh trong 178,8 mili-giây và tăng thêm 22,33 megabyte RAM. Suy luận mạng chính tốn 1,662 mili-giây, còn cả ba mô hình kèm Conformal mất 3,87 mili-giây tức 2,65% thời gian quét cốt lõi."
      },
      {
        "en": "Median end-to-end latency is 134.4 milliseconds in our SDK, 144.6 milliseconds on clean emails, and 418.5 milliseconds for full in-place CDR plus rescanning, sustaining 5.03 PDFs per second across four CPU workers, or over 18,000 files per hour.",
        "vi": "Độ trễ trung vị đầu-cuối đạt 134,4 mili-giây trên SDK, 144,6 mili-giây cho luồng thư sạch và 418,5 mili-giây cho trọn bước làm sạch CDR tại chỗ kèm quét lại, duy trì 5,03 tệp mỗi giây trên bốn luồng CPU hay hơn 18.000 tài liệu mỗi giờ ạ."
      }
    ],
    "thesisPdfPageVi": 66
  },
  {
    "id": "q11",
    "code": "Q11",
    "thesisPdfPage": 65,
    "refLabel": "Chapter 1 · Sec. 1.2.4, Chapter 2 · Sec. 2.4.1 & Chapter 3 · Sec. 3.6.4",
    "questionEn": "How does the system achieve 1.66 ms neural inference and 134.4 ms end-to-end CPU scanning fairly from algorithmic design rather than hardware tricks, and how does it compare with external detection paradigms?",
    "questionVi": "Hệ thống đạt tốc độ 1,66 ms suy luận và 134,4 ms quét đầu-cuối trên CPU công bằng từ thiết kế thuật toán ra sao thay vì mẹo phần cứng, và so sánh thế nào với các hướng tiếp cận khác?",
    "intuitionVi": "Toàn bộ tốc độ đến từ năm lựa chọn thuật toán minh bạch trên cùng phần cứng CPU, không gian lận hay cắt bỏ đầu vào: (1) trần 200 đỉnh ưu tiên chặn độ phức tạp chú ý ở tối đa 40.000 cặp; (2) dùng 23 đặc trưng cấu trúc thời gian hằng số thay vì chạy BERT trên từng đối tượng; (3) xuất ONNX Opset 17 không nhánh nhanh gấp 3,31 lần PyTorch với sai lệch dưới 2,86e-6; (4) định vị một lượt từ `w_i` không cần lan truyền ngược gradient; và (5) không mở máy ảo sandbox trình đọc. So với các hướng ngoài ở Mục 3.6.4, luật tĩnh/GBDT chấm nhanh hơn chút nhưng tụt xuống 26–89% khi ghép nhánh và không có định vị hay CDR, còn sandbox động và GNN kèm mô hình ngôn ngữ mất hàng trăm mili-giây đến nhiều giây mỗi tệp trên CPU.",
    "segments": [
      {
        "en": "Every speedup in our system comes strictly from algorithmic and representation complexity reductions evaluated on identical CPU hardware with zero GPU acceleration, zero quantization shortcuts, and zero input skipping.",
        "vi": "Dạ mọi mức tăng tốc trong hệ thống đều đến thuần túy từ tối ưu thuật toán và độ phức tạp biểu diễn, được đo trên cùng phần cứng CPU với 0 GPU, không lượng tử hóa rút bớt độ chính xác và không bỏ qua đầu vào ạ."
      },
      {
        "en": "Five concrete design choices drive that efficiency: capping the priority graph at 200 vertices bounds quadratic self-attention to at most 40,000 pairs; replacing per-node language models with constant-time 23-D structural descriptors eliminates hundreds of milliseconds spent encoding passive fonts; exporting a 3.60-megabyte branchless Opset 17 ONNX graph cuts Python dispatch overhead by 3.31 times over PyTorch while preserving floating-point parity within 2.86e-6; computing single-pass Top-k localization from w_i avoids gradient backpropagation; and avoiding dynamic reader sandboxes removes multi-second VM startup costs.",
        "vi": "Năm lựa chọn thiết kế cụ thể tạo nên hiệu năng đó: khóa trần đồ thị ưu tiên ở 200 đỉnh chặn độ phức tạp tự chú ý bậc hai ở tối đa 40.000 cặp; thay mô hình ngôn ngữ trên từng đối tượng bằng 23 đặc trưng cấu trúc thời gian hằng số giúp tránh hàng trăm mili-giây đọc phông chữ thụ động; xuất tệp ONNX Opset 17 không nhánh nặng 3,60 megabyte giảm chi phí gọi Python nhanh gấp 3,31 lần PyTorch với sai lệch dấu phẩy động dưới 2,86e-6; định vị Top-k một lượt từ w_i tránh lan truyền ngược gradient; và không chạy sandbox trình đọc động giúp loại bỏ nhiều giây khởi tạo máy ảo."
      },
      {
        "en": "Against external paradigms in Section 3.6.4, flat static rules or GBDTs run slightly faster during scoring yet dilute to 26.15 to 89.91 percent under grafting and offer no localization or CDR, whereas dynamic sandboxes and per-node language-model GNNs incur hundreds of CPU milliseconds to multiple seconds per file. PDF-TransGraph delivers grafting resilience, calibrated uncertainty, localization, and lossless CDR inside 134.4 milliseconds end to end.",
        "vi": "So với các nhóm phương pháp ngoài tại Mục 3.6.4, luật tĩnh phẳng hay cây GBDT chấm nhanh hơn một chút nhưng tụt xuống 26,15% đến 89,91% khi bị ghép nhánh và không có định vị hay CDR, trong khi sandbox động và GNN dùng mô hình ngôn ngữ từng đỉnh tốn hàng trăm mili-giây đến nhiều giây mỗi tệp trên CPU. PDF-TransGraph mang lại đồng thời độ bền ghép nhánh, bất định hiệu chuẩn, định vị và CDR nguyên vẹn trọn gói trong 134,4 mili-giây ạ."
      }
    ],
    "thesisPdfPageVi": 64
  },
  {
    "id": "q12",
    "code": "Q12",
    "thesisPdfPage": 88,
    "refLabel": "Appendix C · Table C.5 & Live Terminal",
    "questionEn": "How can the Committee verify that all five-seed runs and the air-gapped 3,127-PDF benign and 1,600-PDF wild malware scans were genuinely executed rather than estimated?",
    "questionVi": "Hội đồng có thể kiểm chứng bằng cách nào rằng toàn bộ kết quả 5 seed cùng hai đợt quét ngắt mạng 3.127 PDF sạch và 1.600 PDF mã độc đều được chạy thật chứ không phải ước lượng?",
    "intuitionVi": "Mọi bảng và biểu đồ đều sinh tự động từ các tệp JSON bất biến trong `reports/experiments/` có mã băm SHA-256 đủ 64 ký tự tại Bảng C.5. Các đợt quét 3.127 tệp sạch, 1.600 tệp mã độc và 4.727 tệp OCR Tầng 2 trong REMnux đều có nhật ký `vmware.log` chứng minh 0 kết nối mạng trong suốt quá trình chạy, và em đã mở sẵn cửa sổ PowerShell trên máy thuyết trình để đối chiếu trực tiếp khi Quý Thầy Cô yêu cầu.",
    "segments": [
      {
        "en": "Every quantitative table and chart in our thesis is built programmatically from immutable JSON experiment directories under reports/experiments/, with each file indexed by its full 64-character SHA-256 digest in Appendix C, Table C.5.",
        "vi": "Dạ mọi bảng số liệu và biểu đồ định lượng trong luận văn đều được dựng bằng mã nguồn từ các thư mục thí nghiệm JSON bất biến trong reports/experiments/, với từng tệp được lập chỉ mục bằng mã băm SHA-256 đủ 64 ký tự tại Phụ lục C, Bảng C.5 ạ."
      },
      {
        "en": "Furthermore, the 3,127-PDF benign archive scan, the 1,600-PDF 2020 to 2026 MalwareBazaar wild scan, and the 4,727-PDF Tier-2 visual and OCR extraction on REMnux all ran inside hypervisor-verified offline cycles whose vmware.log receipts confirm zero virtual network connections during execution.",
        "vi": "Hơn nữa, đợt quét 3.127 tệp lưu trữ sạch, đợt quét 1.600 tệp mã độc MalwareBazaar giai đoạn 2020 đến 2026 và đợt trích xuất ảnh cùng OCR Tầng 2 cho 4.727 tệp trên REMnux đều chạy trong các chu trình ngoại tuyến kiểm chứng ở tầng ảo hóa với biên nhận vmware.log xác nhận 0 kết nối mạng ảo trong suốt quá trình chạy."
      },
      {
        "en": "We have a PowerShell terminal ready on the presentation laptop to display the raw five-seed summary, air-gapped REMnux JSON logs, Tier-2 metrics, and CPU ONNX benchmark records live on screen upon request.",
        "vi": "Em đã mở sẵn cửa sổ PowerShell ngay trên máy thuyết trình để hiển thị trực tiếp tệp JSON tổng hợp 5 seed, toàn bộ nhật ký REMnux ngắt mạng, số liệu Tầng 2 và bản ghi đo hiệu năng CPU ONNX lên màn hình bất cứ khi nào Quý Thầy Cô yêu cầu ạ."
      }
    ],
    "thesisPdfPageVi": 87
  },
  {
    "id": "q13",
    "code": "Q13",
    "thesisPdfPage": 70,
    "refLabel": "Chapter 2 · Sec. 2.7 & Chapter 3 · Sec. 3.3.2, Sec. 3.6.5, Table 23",
    "questionEn": "How does the optional Tier-2 ONNX OCR and hosted LLM cascade defend against prompt injection, hallucinations, and sandbox costs while keeping benign false alarms low?",
    "questionVi": "Tầng 2 tùy chọn kết hợp ONNX OCR và bộ định tuyến LLM phòng chống tiêm lệnh (prompt injection), ảo giác mô hình và tránh chi phí sandbox cồng kềnh bằng cách nào mà vẫn giữ báo nhầm sạch thấp?",
    "intuitionVi": "Tầng 2 chỉ là lớp mở rộng tùy chọn bọc ngoài Tầng 1 đóng băng (92,20% tệp sạch thoát ngay ở Tầng 1 nên không tốn sandbox hay LLM). Bốn rào chắn kỹ thuật chống tiêm lệnh và ảo giác: lọc ký tự điều khiển và bọc văn bản/OCR trong khối đánh dấu nonce ngẫu nhiên; gọi không giữ phiên bằng JSON chuẩn ở `temperature = 0`; chỉ nâng cảnh báo khi độ tin cậy từ 0,88 trở lên kèm đối chứng dấu hiệu tĩnh khách quan; và tự quay về kết quả Tầng 1 khi có lỗi mạng hay quá hạn.",
    "segments": [
      {
        "en": "Tier-2 operates strictly as an optional sandbox-free composability layer around our frozen Tier-1 ONNX backbone rather than replacing it. Because 92.20 percent of archive benign PDFs exit immediately on Tier-1 (only 2.01 percent trigger local ONNX OCR and 7.80 percent reach Tier-2), gateways avoid spinning up heavy reader sandboxes or paying LLM latency on clean documents.",
        "vi": "Dạ Tầng 2 vận hành thuần túy như một lớp mở rộng mô-đun không cần sandbox bọc quanh lõi ONNX Tầng 1 đóng băng chứ không thay thế nó. Nhờ 92,20% tệp lưu trữ sạch thoát ngay ở Tầng 1 (chỉ 2,01% gọi ONNX OCR cục bộ và 7,80% đi tới Tầng 2), cổng mạng tránh phải dựng sandbox trình đọc nặng nề và không tốn độ trễ LLM trên tài liệu sạch."
      },
      {
        "en": "Four guardrails prevent prompt injection and hallucinated alerts: untrusted PDF text and OCR transcripts are stripped of control tokens and wrapped inside random nonce-delimited data blocks with explicit ignore-instructions rules; every request runs statelessly in structured JSON mode at temperature zero; promotions require at least 0.88 semantic confidence paired with objective static corroboration such as non-authoritative URLs, QR payloads, or embedded brand and callback cues; and any network, timeout, or schema error falls back safely to the frozen Tier-1 verdict.",
        "vi": "Bốn hàng rào kỹ thuật ngăn chặn tiêm lệnh và cảnh báo ảo giác: văn bản PDF cùng kết quả OCR bị lọc sạch ký tự điều khiển và bọc trong khối dữ liệu đánh dấu nonce ngẫu nhiên kèm luật cấm thực thi chỉ dẫn từ dữ liệu; mọi yêu cầu chạy không giữ phiên ở chế độ JSON chuẩn với temperature bằng 0; chỉ nâng cảnh báo khi độ tin cậy ngữ nghĩa từ 0,88 trở lên kèm đối chứng dấu hiệu tĩnh khách quan như URL không chính chủ, mã QR hoặc dấu hiệu thương hiệu và số gọi lại; và mọi lỗi mạng, quá hạn hay sai lược đồ đều quay an toàn về kết quả Tầng 1 gốc."
      },
      {
        "en": "Across all 4,727 real PDFs, this held benign FPR at 8 out of 3,127 (0.26 percent) and 6 out of 1,228 TLSH clusters (zero added false positives) while lifting wild recall to 891 out of 1,303 (68.38 percent, 0.9126 ROC-AUC) and catching a live triggerless bitmap invoice lure in 3.07 seconds on CPU.",
        "vi": "Trên toàn bộ 4.727 tệp thực tế, thiết kế này giữ báo nhầm sạch ở 8 trên 3.127 (0,26%) và 6 trên 1.228 cụm TLSH (không tăng ca nhầm nào), đồng thời nâng độ nhạy mã độc thực tế lên 891 trên 1.303 (68,38%, ROC-AUC 0,9126) và bắt thành công mẫu hóa đơn ảnh không khóa kích hoạt trong 3,07 giây trên CPU ạ."
      }
    ],
    "thesisPdfPageVi": 69
  }
];
