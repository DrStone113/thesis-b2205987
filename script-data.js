// Natural, concise podium defense script (23 slides, 4 live demos, 13 Q&As) — v47 EN + VI
// Opening gratitude right after greeting, <= 22-word sentences, polite academic 'we' register, idiomatic Vietnamese
// Synced verbatim with Slide_BaoVe_..._v47_{EN,VI}.pptx/.pdf (23p) and BaoCao_LuanVan_..._v47_{EN,VI}.pdf (97p/96p)

export const SLIDE_SCRIPTS = [
  {
    "id": 1,
    "timeRange": "00:00 – 00:18",
    "targetSec": 18,
    "thesisPdfPage": 1,
    "thesisPdfPageVi": 1,
    "thesisLabel": "Cover",
    "titleEn": "Official CTU Title Slide",
    "titleVi": "Trang bìa · Chào & Cảm ơn Hội đồng",
    "stageCueVi": "Đứng thẳng, nhìn đều Quý Thầy Cô, chào buổi chiều rồi cảm ơn Hội đồng và Thầy hướng dẫn ngay lập tức trước khi giới thiệu tên và đề tài.",
    "intuitionVi": "Bốn nhịp mở đầu thật tự nhiên: (1) Chào buổi chiều Hội đồng & Thầy Tuấn -> (2) Cảm ơn Quý Thầy Cô đã dành thời gian đến dự -> (3) Giới thiệu tên + MSSV -> (4) Đọc chậm, rõ tên đề tài. Không nhắc số liệu hay kết quả ở trang bìa.",
    "segments": [
      {
        "en": "Good afternoon, respected members of the Evaluation Committee, and our advisor, Dr. Thai Minh Tuan. Thank you very much for taking the time to attend our defense this afternoon.",
        "vi": "Dạ em kính chào Quý Thầy Cô trong Hội đồng đánh giá luận văn và Thầy hướng dẫn TS. Thái Minh Tuấn. Em xin chân thành cảm ơn Quý Thầy Cô đã dành thời gian đến dự buổi bảo vệ chiều nay."
      },
      {
        "en": "My name is Thach Nguyen Khang, Student ID B2205987. Today we present Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Em là Thạch Nguyễn Khang, mã số sinh viên B2205987. Hôm nay em xin trình bày luận văn Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
      }
    ]
  },
  {
    "id": 2,
    "timeRange": "00:18 – 00:23",
    "targetSec": 5,
    "thesisPdfPage": 6,
    "thesisPdfPageVi": 6,
    "thesisLabel": "TOC · p. iv",
    "titleEn": "Outline (< 5s)",
    "titleVi": "Bố cục 8 phần (Lướt gọn dưới 5 giây)",
    "stageCueVi": "Đưa tay nhẹ về màn hình, nói gọn đúng một câu dưới 5 giây rồi bấm ngay sang Slide 3, không đọc lại từng mục.",
    "intuitionVi": "Hội đồng lướt bố cục 8 phần rất nhanh nên chỉ cần đúng một câu nối tự nhiên để vào thẳng bài toán.",
    "segments": [
      {
        "en": "Our talk follows eight short parts, starting right away with the core problem.",
        "vi": "Bài trình bày gồm tám phần ngắn gọn, em xin đi ngay vào phần đặt vấn đề."
      }
    ]
  },
  {
    "id": 3,
    "timeRange": "00:23 – 00:58",
    "targetSec": 35,
    "thesisPdfPage": 15,
    "thesisPdfPageVi": 15,
    "thesisLabel": "Part 1 · p. 1",
    "titleEn": "1) Problem Statement",
    "titleVi": "1) Đặt vấn đề · Vì sao ghép trang sạch đánh lừa bộ quét cũ?",
    "stageCueVi": "Chỉ vào đường nối Catalog -> Action -> Script bên trái, rồi chốt nhanh ba ý bên phải.",
    "intuitionVi": "Ví dụ đời sống: kẻ xấu đặt một công tắc kích nổ ngay sau cửa chính rồi xây thêm 100 phòng trống sạch sẽ bao quanh. Nếu chỉ đếm tỷ lệ phòng sạch thì thấy 99% bình thường nên cho qua, nhưng sợi dây nối từ cửa chính tới công tắc nổ không hề đổi.",
    "segments": [
      {
        "en": "A PDF looks like a flat page, yet underneath it is a directed graph linking scripts beside ordinary content.",
        "vi": "Nhìn ngoài thì PDF giống trang giấy phẳng, nhưng bên trong là đồ thị có hướng nối các đoạn mã ngay cạnh trang thường."
      },
      {
        "en": "When attackers append a hundred clean pages, flat keyword counters dilute, while the Catalog-to-Script trigger path stays untouched.",
        "vi": "Khi kẻ tấn công ghép thêm cả trăm trang sạch, bộ đếm từ khóa bị loãng đi, còn đường kích hoạt từ Catalog tới Script vẫn nguyên vẹn."
      },
      {
        "en": "Meanwhile, naive rules flag clean academic papers with attachments, and dynamic sandboxes take seconds while missing static link lures.",
        "vi": "Trong khi đó, luật tĩnh đơn giản hay báo nhầm bài báo có tệp đính kèm, còn sandbox động mất nhiều giây mà vẫn bỏ lọt link lừa đảo tĩnh."
      }
    ]
  },
  {
    "id": 4,
    "timeRange": "00:58 – 01:33",
    "targetSec": 35,
    "thesisPdfPage": 22,
    "thesisPdfPageVi": 22,
    "thesisLabel": "Sec. 1.2 · p. 8",
    "titleEn": "2) History of Problem-Solving",
    "titleVi": "2) Lịch sử nghiên cứu · 3 nhóm chính (2016–2025)",
    "stageCueVi": "Gom năm dòng bảng thành ba nhóm phương pháp thay vì đọc từng ô, rồi chốt gọn ở thanh khoảng trống phía dưới.",
    "intuitionVi": "Nhớ đúng 3 nhóm cũ: (1) Chạy thử trong trình đọc (Carmony) thì chậm; (2) Đếm đặc trưng phẳng (Chen, TRANSCENDENT) thì loãng khi chèn trang sạch; (3) Đồ thị gần đây (VAPD, PDFObj2Vec) thì hoặc báo nhầm bài báo sạch, hoặc đốt nặng CPU đọc phông chữ.",
    "segments": [
      {
        "en": "Prior work from 2016 to 2025 falls into three clear groups.",
        "vi": "Các nghiên cứu từ 2016 đến 2025 chia thành ba nhóm chính."
      },
      {
        "en": "Dynamic hooks like Carmony run slowly, while flat models like Chen and TRANSCENDENT dilute when clean pages are added.",
        "vi": "Hướng động như Carmony phải mở trình đọc nên chậm, còn hướng phẳng như Chen và TRANSCENDENT dễ bị pha loãng khi chèn trang sạch."
      },
      {
        "en": "Recent graph systems like VAPD and PDFObj2Vec either flag clean papers or spend heavy CPU time on passive fonts. No prior static system solves all five needs on a standard CPU.",
        "vi": "Các hệ thống đồ thị gần đây như VAPD hay PDFObj2Vec lại hay báo nhầm bài báo sạch hoặc tốn nặng CPU đọc phông chữ thụ động. Chưa có phương pháp tĩnh nào đáp ứng đủ năm yêu cầu trên CPU phổ thông."
      }
    ]
  },
  {
    "id": 5,
    "timeRange": "01:33 – 02:08",
    "targetSec": 35,
    "thesisPdfPage": 18,
    "thesisPdfPageVi": 18,
    "thesisLabel": "Part 1 · p. 4",
    "titleEn": "3) Objectives and Research Questions",
    "titleVi": "3) Mục tiêu, Phạm vi tĩnh & 3 Câu hỏi (RQ1–RQ3)",
    "stageCueVi": "Nêu rõ phạm vi quét tĩnh ở thanh trên, rồi đi mạch lạc từ RQ1 xuống RQ3.",
    "intuitionVi": "Nhớ 3 từ khóa của 3 câu hỏi: RQ1 = Bền khi nhồi 100 trang sạch; RQ2 = Phân biệt mã độc với đính kèm sạch, ít báo nhầm; RQ3 = Đo độ chắc chắn + chỉ đúng chỗ độc + gỡ sạch trong vài mili-giây.",
    "segments": [
      {
        "en": "Our scope is static CPU detection of PDFs carrying object triggers or static link and QR lures.",
        "vi": "Đề tài tập trung phát hiện tĩnh trên CPU cho các tệp PDF mang chuỗi kích hoạt đồ thị hoặc mồi link và mã QR."
      },
      {
        "en": "RQ1 asks how a static model keeps high recall behind up to 100 grafted clean pages. RQ2 asks how we tell real threats apart from clean academic attachments with very few false alarms.",
        "vi": "RQ1 đặt vấn đề làm sao giữ độ nhạy khi mã độc bị giấu sau tới 100 trang sạch ghép thêm. RQ2 hỏi cách phân biệt mã độc thật với bài báo có tệp đính kèm hợp pháp ở mức báo nhầm thấp."
      },
      {
        "en": "RQ3 asks how we add calibrated certainty, trigger focus, and clean file recovery in milliseconds.",
        "vi": "RQ3 hỏi làm sao đo độ chắc chắn, chỉ đúng chỗ độc và khôi phục tệp sạch trong vài mili-giây."
      }
    ]
  },
  {
    "id": 6,
    "timeRange": "02:08 – 02:40",
    "targetSec": 32,
    "thesisPdfPage": 31,
    "thesisPdfPageVi": 31,
    "thesisLabel": "Sec. 2.1 · p. 17",
    "titleEn": "4) System Design · Six-Stage Pipeline",
    "titleVi": "4) Thiết kế hệ thống · Quy trình phòng vệ 6 bước",
    "stageCueVi": "Đưa tay theo sơ đồ từ Bước 1 bên trái sang Bước 6 bên phải thật mượt.",
    "intuitionVi": "Ví như dây chuyền soi hành lý 6 trạm ở sân bay: Trạm 1–2 mở gói byte PDF trong RAM vẽ sơ đồ liên kết; Trạm 3–4 chấm điểm rủi ro, chỉ đúng món khả nghi và gắn nhãn hành vi; Trạm 5 báo ca nào chắc chắn hay cần giữ xem thêm; Trạm 6 gỡ riêng vật nguy hiểm rồi trả nguyên vẹn tài liệu.",
    "segments": [
      {
        "en": "Here is our six-stage static defense pipeline built around those three questions.",
        "vi": "Đây là quy trình phòng vệ tĩnh sáu bước được thiết kế cho ba câu hỏi trên."
      },
      {
        "en": "Stages 1 and 2 parse raw bytes in RAM with three readers to build the object graph and semantic cues. Stage 3 scores the file and ranks suspicious objects in PDF-TransGraph.",
        "vi": "Bước 1 và 2 đọc trực tiếp byte PDF trong RAM bằng ba thư viện để dựng đồ thị đối tượng và rút tín hiệu ngữ nghĩa. Bước 3 dùng PDF-TransGraph chấm điểm rủi ro và xếp hạng đối tượng đáng ngờ."
      },
      {
        "en": "Stage 4 tags threat behaviors, Stage 5 certifies certainty with Mondrian Conformal, and Stage 6 removes active triggers in place.",
        "vi": "Bước 4 gắn nhãn hành vi đe dọa, Bước 5 đo độ chắc chắn bằng Mondrian Conformal và Bước 6 gỡ khóa kích hoạt ngay trên tệp gốc."
      }
    ]
  },
  {
    "id": 7,
    "timeRange": "02:40 – 03:12",
    "targetSec": 32,
    "thesisPdfPage": 33,
    "thesisPdfPageVi": 33,
    "thesisLabel": "Sec. 2.3 · p. 19",
    "titleEn": "4) System Design · Multi-Parser Extraction & Graph",
    "titleVi": "4) Thiết kế hệ thống · Trích xuất 3 bộ đọc & Đồ thị",
    "stageCueVi": "Chỉ sơ đồ đồ thị bên trái, nhấn mạnh ý cuối về cách tránh báo nhầm bài báo LaTeX.",
    "intuitionVi": "Giống 3 giám định viên cùng đọc một hồ sơ trong RAM để không sập máy khi gặp tệp hỏng. Đồ thị rút gọn tối đa 200 đỉnh; tệp đính kèm chỉ bị đưa vào danh sách kích hoạt khi tài liệu thực sự có script hay hành động đi kèm.",
    "segments": [
      {
        "en": "In Stages 1 and 2, we cross-check pypdf, QPDF, and MuPDF in memory so malformed files never crash the scanner.",
        "vi": "Ở Bước 1 và 2, hệ thống đối chiếu ba thư viện pypdf, QPDF và MuPDF ngay trong RAM để tệp lỗi cú pháp không làm sập bộ quét."
      },
      {
        "en": "We build a directed graph capped at 200 priority nodes, contracting passive containers across up to eight hops.",
        "vi": "Mỗi tệp được rút thành đồ thị tối đa 200 đỉnh ưu tiên, gom gọn các nút trung gian vô hại qua tối đa tám bước."
      },
      {
        "en": "Attachments enter active sink set S only when a script or action is present, keeping clean LaTeX papers safe.",
        "vi": "Tệp đính kèm chỉ đưa vào tập kích hoạt S khi tài liệu có sẵn script hay hành động đi kèm, giúp giữ sạch các bài báo LaTeX."
      }
    ]
  },
  {
    "id": 8,
    "timeRange": "03:12 – 03:44",
    "targetSec": 32,
    "thesisPdfPage": 36,
    "thesisPdfPageVi": 36,
    "thesisLabel": "Sec. 2.4.1 · p. 22",
    "titleEn": "4) System Design · Unified PDF-TransGraph",
    "titleVi": "4) Thiết kế hệ thống · Kiến trúc PDF-TransGraph",
    "stageCueVi": "Chỉ bốn đầu vào bên trái đi qua ba tầng Graphormer và khối chú ý chéo 28 chiều.",
    "intuitionVi": "Mạng gọn nhẹ chỉ 3,6 MB ONNX: 3 tầng Graphormer nhớ khoảng cách 2 chiều nên nhìn xuyên qua hàng trăm trang sạch, cổng đọc xuất trọng số w_i chỉ đúng chỗ độc trong 1 lượt, còn chú ý chéo 28 chiều gộp thêm tín hiệu script, link và mã QR.",
    "segments": [
      {
        "en": "Stage 3 feeds all four inputs into PDF-TransGraph, a compact model exported as a 3.6-megabyte ONNX file.",
        "vi": "Bước 3 đưa cả bốn đầu vào vào mạng PDF-TransGraph gọn nhẹ, xuất ra một tệp ONNX chỉ nặng 3,6 megabyte."
      },
      {
        "en": "Three Graphormer layers track forward and reverse path distances so the short Catalog-to-Script link stays clear behind grafted pages.",
        "vi": "Ba tầng Graphormer ghi nhận khoảng cách hai chiều giữa các đối tượng để đường nối ngắn từ Catalog tới Script luôn rõ nét dù bị ghép thêm trang."
      },
      {
        "en": "One readout pass yields object weights w_i, while 28-D cross-attention blends script, URI, and QR cues into one score.",
        "vi": "Một lượt đọc xuất ngay trọng số từng đối tượng w_i, còn chú ý chéo 28 chiều gộp tín hiệu script, URI và QR vào chung một điểm số."
      }
    ]
  },
  {
    "id": 9,
    "timeRange": "03:44 – 04:16",
    "targetSec": 32,
    "thesisPdfPage": 41,
    "thesisPdfPageVi": 41,
    "thesisLabel": "Sec. 2.4.2 · p. 27",
    "titleEn": "4) System Design · Training, Conformal & CDR",
    "titleVi": "4) Thiết kế hệ thống · Huấn luyện, Conformal & CDR",
    "stageCueVi": "Đi gọn qua ba ý bên phải song song với sơ đồ quyết định và khôi phục tệp bên trái.",
    "intuitionVi": "Nhớ 3 bước hậu trường: (1) Huấn luyện 3 chặng + cho học 236 đỉnh đính kèm sạch thật để không báo nhầm bài báo; (2) Mondrian Conformal tách ca khó ở mức sai số 1%; (3) pikepdf gỡ thẳng khóa độc rồi quét lại độc lập.",
    "segments": [
      {
        "en": "Training runs in three steps: self-supervised pretraining, grafting-resilient optimization, and semantic alignment.",
        "vi": "Mô hình được huấn luyện qua ba chặng: tự giám sát, tối ưu chống ghép trang sạch và căn chỉnh nhánh ngữ nghĩa."
      },
      {
        "en": "To avoid false alarms on real papers, we bootstrap directly from 236 benign training attachments on normal reference edges.",
        "vi": "Để không báo nhầm bài báo sạch, em lấy mẫu trực tiếp từ 236 đỉnh đính kèm thật trong tập huấn luyện trên cạnh tham chiếu thường."
      },
      {
        "en": "After scoring, Mondrian Conformal sets per-class bounds at alpha 0.01 to flag uncertain files. Confirmed threats then go through in-place pikepdf trigger removal and a fresh rescan.",
        "vi": "Sau khi chấm điểm, Mondrian Conformal đặt ngưỡng từng lớp ở mức alpha 0,01 để tách riêng các ca chưa chắc chắn. Tệp độc hại được pikepdf gỡ khóa kích hoạt trực tiếp rồi quét lại độc lập."
      }
    ]
  },
  {
    "id": 10,
    "timeRange": "04:16 – 04:46",
    "targetSec": 30,
    "thesisPdfPage": 45,
    "thesisPdfPageVi": 45,
    "thesisLabel": "Sec. 2.7 · p. 31",
    "titleEn": "4) System Design · Stack & Sandbox-Free Tier-2",
    "titleVi": "4) Thiết kế hệ thống · Lõi CPU & Tầng 2 không sandbox",
    "stageCueVi": "Chỉ Dải A ở trên cho lõi CPU siêu nhẹ, rồi chỉ Dải B ở dưới cho nhánh Tầng 2 tùy chọn.",
    "intuitionVi": "Hai dải tách bạch: Dải A là lõi thuần CPU 7,62 MB lo trọn hơn 92% lưu lượng sạch hằng ngày; Dải B là nhánh tùy chọn chỉ gọi OCR + LLM cho các tệp hóa đơn ảnh đáng ngờ, gặp lỗi mạng tự quay về Dải A.",
    "segments": [
      {
        "en": "Band A is our CPU core: three ONNX files totaling 7.62 megabytes run with no GPU and no PyTorch.",
        "vi": "Phía trên, Dải A là lõi chạy thuần CPU gồm ba tệp ONNX nặng tổng cộng 7,62 megabyte, không cần GPU hay PyTorch."
      },
      {
        "en": "Below it, Band B adds an optional sandbox-free Tier-2 path for scriptless image or QR lures.",
        "vi": "Phía dưới, Dải B là nhánh Tầng 2 tùy chọn không cần sandbox dành cho các mồi lừa đảo dạng ảnh hay mã QR không có script."
      },
      {
        "en": "Clean files exit right away with zero LLM calls. Only sparse image suspects use local OCR and a fenced LLM check, falling back to Tier-1 on errors.",
        "vi": "Tệp sạch rõ ràng thoát thẳng ngay lập tức, không tốn lượt LLM nào. Chỉ những tệp ảnh đáng ngờ mới qua OCR cục bộ và kiểm tra LLM bọc mã nonce, gặp lỗi tự quay về Tầng 1."
      }
    ]
  },
  {
    "id": 11,
    "timeRange": "04:46 – 05:18",
    "targetSec": 32,
    "thesisPdfPage": 47,
    "thesisPdfPageVi": 47,
    "thesisLabel": "Sec. 3.1 · p. 33",
    "titleEn": "5) Experimental Setup & Datasets",
    "titleVi": "5) Môi trường thực nghiệm & Bộ dữ liệu chống rò rỉ",
    "stageCueVi": "Chỉ thanh phần cứng ở trên, rồi điểm nhanh ba con số dữ liệu chính: 42.875 nội bộ, 4.318 sạch ngoài nguồn, 1.600 mã độc thực.",
    "intuitionVi": "Nhớ đúng 3 điểm: Train trên RTX 5060 Ti nhưng đo vận hành 100% trên CPU Core i5 + REMnux ngắt mạng; gom cụm TLSH >= 31 để không lọt bản sao giữa train/test; và kiểm định ngoài nguồn hai lớp (4.318 sạch + 1.600 MalwareBazaar 2020–2026).",
    "segments": [
      {
        "en": "We train on an RTX 5060 Ti, then measure every runtime scan on a Core i5 CPU and air-gapped REMnux.",
        "vi": "Mô hình huấn luyện trên GPU RTX 5060 Ti, còn toàn bộ thực nghiệm đo trên CPU Core i5 phổ thông và máy ảo REMnux ngắt mạng."
      },
      {
        "en": "To prevent leakage, we cluster 42,875 internal PDFs at TLSH distance 31 or higher and fit scalers only on training data.",
        "vi": "Để chống rò rỉ dữ liệu, em gom cụm 42.875 tệp nội bộ theo ngưỡng TLSH từ 31 trở lên và chỉ khớp chuẩn hóa trên tập huấn luyện."
      },
      {
        "en": "Outside training, we test on 4,318 clean documents, 1,600 MalwareBazaar files from 2020 to 2026, and 105 live control PDFs.",
        "vi": "Ngoài nguồn, em kiểm định trên 4.318 tài liệu sạch, 1.600 mã độc MalwareBazaar giai đoạn 2020 đến 2026 và 105 mẫu đối chứng cấp byte."
      }
    ]
  },
  {
    "id": 12,
    "timeRange": "05:18 – 05:48",
    "targetSec": 30,
    "thesisPdfPage": 56,
    "thesisPdfPageVi": 56,
    "thesisLabel": "Sec. 3.4 · p. 42",
    "titleEn": "5) Evaluation (RQ1) · Grafting Resilience",
    "titleVi": "5) Đánh giá (RQ1) · Độ bền ghép 100 nhánh trang sạch",
    "stageCueVi": "Chỉ các đường mô hình phẳng tụt dốc trên đồ thị so với đường 99,08% phẳng lì phía trên và ba ô KPI bên phải.",
    "intuitionVi": "Khi nhồi 100 trang sạch: MLP rớt thảm xuống 26%, LightGBM 78%, XGBoost 90%, còn PDF-TransGraph đứng vững 99,08% và bắt đủ 25/25 PDF ghép byte thật. GIN bám sát điểm nhưng hay báo nhầm ngoài nguồn và định vị yếu.",
    "segments": [
      {
        "en": "For RQ1, we graft up to 100 benign page branches onto 218 malicious graphs.",
        "vi": "Với RQ1, em ghép tối đa 100 nhánh trang sạch vào 218 đồ thị mã độc."
      },
      {
        "en": "Flat baselines degrade sharply: MLP drops to 26.2 percent, LightGBM to 78.4, and XGBoost to 89.9.",
        "vi": "Các mô hình phẳng giảm mạnh: MLP tụt xuống 26,2%, LightGBM còn 78,4% và XGBoost còn 89,9%."
      },
      {
        "en": "PDF-TransGraph holds 99.08 percent and catches all 25 real byte-grafted PDFs. GIN matches operating recall, yet triggers 1.17 percent external false alarms and weak localization.",
        "vi": "PDF-TransGraph giữ vững 99,08% và bắt trọn cả 25 tệp PDF ghép byte thật. Dù GIN bám sát độ nhạy vận hành, mô hình này lại báo nhầm 1,17% ngoài nguồn và định vị yếu hơn nhiều."
      }
    ]
  },
  {
    "id": 13,
    "timeRange": "05:48 – 06:16",
    "targetSec": 28,
    "thesisPdfPage": 50,
    "thesisPdfPageVi": 50,
    "thesisLabel": "Sec. 3.3.1 · p. 36",
    "titleEn": "5) Evaluation (RQ2) · Internal Classification",
    "titleVi": "5) Đánh giá (RQ2) · Phân loại nội bộ (5 seed)",
    "stageCueVi": "Chỉ dòng in nổi dưới cùng của bảng rồi chốt ở hai ô tổng kết phía dưới.",
    "intuitionVi": "3 con số vàng trên tập nội bộ: F1-macro 0,99930 (seed 42 đạt 99,95%, 0 báo nhầm), bắt đủ 910/910 tệp lỗi cấu trúc, sai số hiệu chuẩn ECE giảm một nửa so với LightGBM và mất hẳn đồ thị vẫn giữ 99,09%.",
    "segments": [
      {
        "en": "On the 2,027 internal test PDFs across five seeds, PDF-TransGraph leads with 0.99930 Macro-F1 and 0.999999 PR-AUC.",
        "vi": "Trên 2.027 tệp kiểm thử nội bộ qua 5 seed, PDF-TransGraph dẫn đầu với F1-macro đạt 0,99930 và PR-AUC 0,999999."
      },
      {
        "en": "Seed 42 reaches 99.95 percent accuracy with zero false alarms and catches all 910 malformed threats.",
        "vi": "Ở seed 42, độ chính xác đạt 99,95% với không một ca báo nhầm nào và bắt đủ cả 910 tệp độc lỗi cấu trúc."
      },
      {
        "en": "It also halves calibration error versus LightGBM and keeps 99.09 percent recall even when graph views are hidden.",
        "vi": "Sai số hiệu chuẩn giảm gần một nửa so với LightGBM, và mô hình vẫn giữ 99,09% độ nhạy ngay cả khi ẩn hoàn toàn nhánh đồ thị."
      }
    ]
  },
  {
    "id": 14,
    "timeRange": "06:16 – 06:52",
    "targetSec": 36,
    "thesisPdfPage": 53,
    "thesisPdfPageVi": 53,
    "thesisLabel": "Sec. 3.3.2 · p. 39",
    "titleEn": "5) Evaluation (RQ2) · Out-of-Source Audit",
    "titleVi": "5) Đánh giá (RQ2) · Kiểm định ngoài nguồn hai lớp",
    "stageCueVi": "Đi tuần tự qua ba ô KPI lớn bên phải song song với biểu đồ so sánh hai lớp bên trái.",
    "intuitionVi": "Slide đinh về thực chiến: Không train lại mà Tầng 1 kéo báo nhầm từ 385 xuống còn 7 (0,22%), bắt trọn 100% mã độc có khóa kích hoạt; bật thêm Tầng 2 tùy chọn vẫn giữ 92,2% tệp sạch không đụng LLM (FPR 0,26%) mà đẩy bắt mã độc thực tế lên 68,38% (AUC 0,913).",
    "segments": [
      {
        "en": "Zero-retraining tests on external archives show clear gains on both classes. Tier-1 clears all 10 arXiv LaTeX false alarms and cuts static-rule alerts by 98.2 percent down to 0.22 percent.",
        "vi": "Kiểm định ngoài nguồn không huấn luyện lại cho thấy cải thiện rõ rệt trên cả hai lớp. Tầng 1 xóa sạch cả 10 ca báo nhầm bài báo LaTeX arXiv và giảm 98,2% cảnh báo giả so với bộ luật tĩnh, xuống chỉ còn 0,22%."
      },
      {
        "en": "On 1,303 MalwareBazaar clusters, peer models catch under 8 percent, while Tier-1 catches all active triggers and 33.4 percent overall.",
        "vi": "Trên 1.303 cụm mã độc MalwareBazaar, các mô hình cấu trúc khác chỉ bắt dưới 8%, còn Tầng 1 bắt trọn 100% khóa kích hoạt và đạt 33,4% tổng thể."
      },
      {
        "en": "Optional Tier-2 keeps 92.2 percent of clean files LLM-free at 0.26 percent FPR, lifting wild recall to 68.38 percent with 0.913 AUC.",
        "vi": "Khi bật Tầng 2 tùy chọn, 92,2% tệp sạch vẫn thoát thẳng với 0,26% báo nhầm, còn độ nhạy mã độc thực tế tăng vọt lên 68,38% với ROC-AUC 0,913."
      }
    ]
  },
  {
    "id": 15,
    "timeRange": "06:52 – 07:20",
    "targetSec": 28,
    "thesisPdfPage": 60,
    "thesisPdfPageVi": 59,
    "thesisLabel": "Sec. 3.6.1 · p. 46",
    "titleEn": "5) Evaluation (RQ3) · Mondrian Conformal",
    "titleVi": "5) Đánh giá (RQ3) · Độ chắc chắn Mondrian Conformal",
    "stageCueVi": "Nối ba ô KPI bên phải với biểu đồ bao phủ bên trái.",
    "intuitionVi": "Conformal giống bác sĩ biết nói 'ca này chắc chắn' và 'ca này cần hội chẩn thêm': 100% đúng trên 1.980 ca kết luận rõ nội bộ, xác nhận sạch 99,63% ngoài nguồn (chỉ 0,20% nhầm < ngưỡng 1%), và chủ động giữ lại 29 cụm mã độc biến đổi.",
    "segments": [
      {
        "en": "At alpha 0.01, Mondrian Conformal hits 100 percent on all 1,980 internal singletons and isolates 47 borderline files.",
        "vi": "Ở mức alpha 0,01, Mondrian Conformal đạt chính xác 100% trên cả 1.980 tệp kết luận một nhãn và tách an toàn 47 ca sát biên."
      },
      {
        "en": "On 3,558 external clean PDFs, it certifies 99.63 percent clean with just 0.20 percent false alerts.",
        "vi": "Trên 3.558 tệp sạch ngoài nguồn, tầng này xác nhận lành tính 99,63% và chỉ báo nhầm 0,20%, thấp xa ngưỡng 1%."
      },
      {
        "en": "Under wild malware drift, it routes 29 shifted clusters to review, raising post-2022 interception to 48.1 percent.",
        "vi": "Khi gặp mã độc thực tế biến đổi, cơ chế này đẩy 29 cụm lệch phân phối sang rà soát thêm, nâng mức chặn sau năm 2022 lên 48,1%."
      }
    ]
  },
  {
    "id": 16,
    "timeRange": "07:20 – 07:48",
    "targetSec": 28,
    "thesisPdfPage": 61,
    "thesisPdfPageVi": 60,
    "thesisLabel": "Sec. 3.6.2 · p. 47",
    "titleEn": "5) Evaluation (RQ3) · Trigger Localization",
    "titleVi": "5) Đánh giá (RQ3) · Định vị đúng đối tượng độc hại",
    "stageCueVi": "Nhấn mạnh khoảng cách giữa luật cũ (36,2%) / GIN (40,9%) với 93,6% và 12/12 của trọng số đọc một lượt w_i.",
    "intuitionVi": "Khi nhét thêm 6–16 đường link sạch làm nhiễu, luật cũ và GIN đều bị rối (chỉ ~36–41%), còn trọng số đọc một lượt w_i của PDF-TransGraph không cần gán nhãn từng nút vẫn chỉ trúng 93,6% ở seed 42 và đúng trọn 12/12 tệp thật.",
    "segments": [
      {
        "en": "To test trigger localization, we place each real threat beside 6 to 16 harmless link annotations as distractors.",
        "vi": "Để kiểm tra khả năng chỉ đúng chỗ độc, em đặt mỗi tệp độc cạnh 6 đến 16 chú thích đường link sạch gây nhiễu."
      },
      {
        "en": "Simple structural heuristics fall to 36.2 percent Hit at 1, and GIN gradient attribution reaches only 40.9 percent.",
        "vi": "Xếp hạng theo luật cấu trúc tụt còn 36,2% Hit@1, còn quy gán gradient trên GIN chỉ đạt 40,9%."
      },
      {
        "en": "Without node labels, our one-pass gate w_i hits 93.6 percent on seed 42 and all 12 live files. Validation-selected readout averages 88.70% internally and 96.67% live across five seeds.",
        "vi": "Không cần gán nhãn từng nút, trọng số đọc một lượt w_i đạt 93,6% ở seed 42 và trúng trọn cả 12 tệp đa đích thật. Chọn chế độ đọc trên tập xác thực giúp trung bình 5 seed đạt 88,70% nội bộ và 96,67% trên tệp thật."
      }
    ]
  },
  {
    "id": 17,
    "timeRange": "07:48 – 08:20",
    "targetSec": 32,
    "thesisPdfPage": 65,
    "thesisPdfPageVi": 64,
    "thesisLabel": "Sec. 3.6.4 · p. 51",
    "titleEn": "5) Evaluation (RQ3) · CPU Speed & Lossless CDR",
    "titleVi": "5) Đánh giá (RQ3) · Tốc độ CPU & Làm sạch CDR",
    "stageCueVi": "Khẳng định tốc độ đến từ thuật toán, rồi điểm nhanh ba con số lớn bên phải: 1,66 ms, 134,4 ms và SSIM 1,00.",
    "intuitionVi": "Nhanh nhờ thuật toán chứ không dùng GPU hay gian lận: mạng ONNX chạy 1,66 ms (nhanh 3,31 lần PyTorch), quét trọn gói 134,4 ms (5 tệp/giây trên 4 luồng CPU), và gỡ sạch 8/8 tệp độc trong 418,5 ms mà trang vẫn giống hệt 100% (SSIM = 1,00).",
    "segments": [
      {
        "en": "Our CPU speed comes from algorithm design: a 200-node cap, fast structural features, compact ONNX, and zero sandboxes.",
        "vi": "Tốc độ CPU đến hoàn toàn từ thiết kế thuật toán: trần 200 đỉnh, đặc trưng cấu trúc nhanh, xuất ONNX gọn và không dùng sandbox."
      },
      {
        "en": "The main ONNX model runs in 1.66 milliseconds, 3.31 times faster than PyTorch, taking just 2.65 percent of total scan time.",
        "vi": "Mạng chính ONNX chỉ tốn 1,66 mili-giây, nhanh gấp 3,31 lần PyTorch và chỉ chiếm 2,65% thời gian quét."
      },
      {
        "en": "Full SDK scanning takes 134.4 milliseconds and reaches 5.03 PDFs per second on four CPU threads. In-place pikepdf CDR cleans all 8 live threats in 418.5 milliseconds while keeping SSIM at 1.00.",
        "vi": "Quét trọn gói qua SDK mất trung vị 134,4 mili-giây, đạt 5,03 tệp mỗi giây trên bốn luồng CPU. Khâu làm sạch tại chỗ bằng pikepdf gỡ sạch cả 8 tệp độc thật trong 418,5 mili-giây với độ giống trang SSIM bằng 1,00."
      }
    ]
  },
  {
    "id": 18,
    "timeRange": "08:20 – 08:48",
    "targetSec": 28,
    "thesisPdfPage": 67,
    "thesisPdfPageVi": 66,
    "thesisLabel": "Table 22 · p. 53",
    "titleEn": "6) Main Functions & Deployment Modes",
    "titleVi": "6) Chức năng chính & 4 chế độ triển khai",
    "stageCueVi": "Lướt gọn qua 4 thẻ theo chiều kim đồng hồ: SDK, Giao diện Web, Cổng thư và Tầng 2.",
    "intuitionVi": "Một lõi ONNX nhưng cắm được vào 4 nơi: thư viện Python SDK, web song ngữ Việt–Anh, cổng lọc email (.eml) và nhánh Tầng 2 tùy chọn cho mồi ảnh.",
    "segments": [
      {
        "en": "From one stateless CPU core, we built four practical deployment modes.",
        "vi": "Từ cùng một lõi CPU gọn nhẹ, em xây dựng bốn chế độ triển khai thực tế."
      },
      {
        "en": "The Python SDK and CLI scan bytes in memory, while the bilingual FastAPI workbench streams folder uploads with one-click CDR.",
        "vi": "Bộ SDK và dòng lệnh quét trực tiếp trong RAM, còn giao diện web FastAPI song ngữ hỗ trợ vừa tải vừa quét thư mục và làm sạch một chạm."
      },
      {
        "en": "An inline email gateway clears clean mail in 144.6 milliseconds, and optional Tier-2 triage handles image lures with safe fallback.",
        "vi": "Cổng lọc thư cho thư sạch đi qua trong 144,6 mili-giây, đi kèm nhánh Tầng 2 tùy chọn cho mồi ảnh và tự quay về Tầng 1 nếu gặp lỗi."
      }
    ]
  },
  {
    "id": 19,
    "timeRange": "08:48 – 09:12",
    "targetSec": 24,
    "thesisPdfPage": 68,
    "thesisPdfPageVi": 67,
    "thesisLabel": "Sec. 3.6.5 · p. 54",
    "titleEn": "6) System Interface · Detection & Lossless CDR",
    "titleVi": "6) Giao diện thật · Quét mã độc & Làm sạch CDR",
    "stageCueVi": "Chỉ ảnh trái cho phần kết quả & giải thích AI, rồi chỉ ảnh phải cho phần so sánh trước/sau làm sạch.",
    "intuitionVi": "Hai màn hình thật của hệ thống: bên trái xem điểm rủi ro, tập tin cậy Conformal và hành vi MITRE; bên phải so sánh thẳng trang gốc với trang đã gỡ độc ở SSIM 1,00 trước khi tải về.",
    "segments": [
      {
        "en": "Here are two live screens from our bilingual workbench.",
        "vi": "Trên màn hình là hai giao diện thật của hệ thống phân tích song ngữ."
      },
      {
        "en": "On the left, analysts see the calibrated score, Conformal certainty set, and MITRE behaviors separate from raw static indicators.",
        "vi": "Bên trái hiển thị xác suất hiệu chuẩn, tập tin cậy Conformal và nhóm hành vi MITRE tách bạch với dấu hiệu tĩnh thô."
      },
      {
        "en": "On the right, users inspect original and cleaned pages side by side at SSIM 1.00 before downloading a searchable PDF.",
        "vi": "Bên phải cho phép đối chiếu trực tiếp trang trước và sau khi làm sạch ở độ giống SSIM 1,00 trước khi tải về tệp sạch vẫn tìm chữ được."
      }
    ]
  },
  {
    "id": 20,
    "timeRange": "09:12 – 09:42",
    "targetSec": 30,
    "thesisPdfPage": 72,
    "thesisPdfPageVi": 71,
    "thesisLabel": "Part 3 · p. 58",
    "titleEn": "7) Conclusion · Core Pipeline Contributions",
    "titleVi": "7) Kết luận · Bốn đóng góp xuyên suốt",
    "stageCueVi": "Nói chậm, chắc, rõ ràng từng đóng góp từ bộ trích xuất đến kiểm định thực tế.",
    "intuitionVi": "Bốn đóng góp theo đúng trình tự hệ thống: (1) Bộ trích xuất 3 thư viện không sập; (2) Mạng PDF-TransGraph kèm 236 mẫu đính kèm thật & chú ý chéo 28-D; (3) Lõi CPU ONNX 7,62 MB tích hợp Conformal, định vị và CDR; (4) Bộ kiểm định ngoài nguồn chống rò rỉ + Tầng 2 không sandbox.",
    "segments": [
      {
        "en": "Our thesis delivers four end-to-end contributions on standard CPUs.",
        "vi": "Tổng kết lại, luận văn đóng góp bốn kết quả xuyên suốt trên CPU phổ thông."
      },
      {
        "en": "First is a crash-free three-parser RAM extractor, and second is unified PDF-TransGraph with real attachment bootstrapping and 28-D semantic fusion.",
        "vi": "Thứ nhất là bộ trích xuất ba thư viện trong RAM không sập tiến trình, thứ hai là mạng PDF-TransGraph hợp nhất kèm lấy mẫu đính kèm thật và chú ý chéo 28 chiều."
      },
      {
        "en": "Third is a 7.62-megabyte CPU ONNX engine uniting Conformal certainty, one-pass focus, and lossless CDR. Fourth is our leak-free external audit and sandbox-free Tier-2 cascade reaching 68.38 percent wild recall at 0.26 percent FPR.",
        "vi": "Thứ ba là lõi CPU ONNX 7,62 megabyte tích hợp Conformal, định vị một lượt và làm sạch CDR bảo toàn trang. Thứ tư là chuẩn kiểm định chống rò rỉ ngoài nguồn cùng Tầng 2 không sandbox đạt 68,38% độ nhạy mã độc với 0,26% báo nhầm."
      }
    ]
  },
  {
    "id": 21,
    "timeRange": "09:42 – 10:08",
    "targetSec": 26,
    "thesisPdfPage": 73,
    "thesisPdfPageVi": 72,
    "thesisLabel": "Part 3 II · p. 59",
    "titleEn": "7) Limitations and Future Work",
    "titleVi": "7) Hạn chế hiện tại & Hướng phát triển",
    "stageCueVi": "Ghép thẳng từng hạn chế bên trái với hướng giải quyết bên phải cho mạch lạc.",
    "intuitionVi": "Thẳng thắn nêu 3 cặp Hạn chế -> Hướng mở: (1) 412 mồi tinh vi còn sót -> chưng cất Tầng 2 thành ONNX cục bộ; (2) Trần 200 đỉnh & ngữ nghĩa cấp tệp -> gộp phân cấp & gắn URI từng đỉnh; (3) Seed 43 nhạy dấu -> ràng buộc không âm & hiệu chuẩn định kỳ.",
    "segments": [
      {
        "en": "Three honest limitations guide our next steps.",
        "vi": "Ba hạn chế thực tế cũng chính là hướng phát triển tiếp theo."
      },
      {
        "en": "First, 412 subtle image or benign-domain decoys still evade Tier-2, motivating offline distillation into a local CPU ONNX model. Second, graphs cap at 200 nodes with document-level semantics, pointing toward hierarchical pooling and per-node URI features.",
        "vi": "Thứ nhất, 412 cụm mồi ảnh hoặc tên miền sạch tinh vi vẫn lọt sau Tầng 2, mở ra hướng chưng cất thành mô hình ONNX chạy cục bộ. Thứ hai, đồ thị hiện giới hạn ở 200 đỉnh và ngữ nghĩa cấp tài liệu, hướng tới cần gộp phân cấp thưa và gắn đặc trưng URI theo từng đỉnh."
      },
      {
        "en": "Third, seed 43 shows readout sign sensitivity at B equals 100, motivating non-negative gate constraints and periodic recalibration.",
        "vi": "Thứ ba, seed 43 còn nhạy dấu cổng đọc ở B bằng 100, dẫn tới hướng ràng buộc trọng số không âm và hiệu chuẩn Conformal định kỳ."
      }
    ]
  },
  {
    "id": 22,
    "timeRange": "10:08 – 10:25",
    "targetSec": 17,
    "thesisPdfPage": 68,
    "thesisPdfPageVi": 67,
    "thesisLabel": "Sec. 3.6.5 · p. 54",
    "titleEn": "8) Live System Demonstration",
    "titleVi": "8) Minh họa trực tiếp hệ thống (4 tình huống)",
    "stageCueVi": "Tóm nhanh đúng bốn tình huống minh họa trước khi chuyển sang màn hình demo trực tiếp.",
    "intuitionVi": "Bốn tình huống demo thật: (1) Tệp độc đa khóa -> gỡ sạch CDR; (2) Bài báo sạch -> 0 báo nhầm; (3) Hóa đơn ảnh không script -> Tầng 2 bắt gọn; (4) Tải quét song song cả thư mục.",
    "segments": [
      {
        "en": "Next, we will show four quick scenarios live on real files.",
        "vi": "Tiếp theo em xin minh họa nhanh bốn tình huống trực tiếp trên tệp thật."
      },
      {
        "en": "First we disarm a weaponized PDF and verify zero false alarms on a clean academic paper. Then we catch a scriptless image lure via Tier-2 and stream a mixed folder in parallel.",
        "vi": "Đầu tiên là bắt và làm sạch tệp PDF đa khóa kích hoạt, rồi kiểm chứng không báo nhầm trên bài báo khoa học sạch. Sau đó là bắt mồi hóa đơn ảnh không script qua Tầng 2 và tải quét song song cả thư mục hỗn hợp."
      }
    ]
  },
  {
    "id": 23,
    "timeRange": "10:25 – 10:35",
    "targetSec": 10,
    "thesisPdfPage": 72,
    "thesisPdfPageVi": 71,
    "thesisLabel": "Part 3 · p. 58",
    "titleEn": "Closing & Transition to Live Demo",
    "titleVi": "Lời cảm ơn & Chuyển sang phần minh họa",
    "stageCueVi": "Mỉm cười nhẹ, cúi đầu cảm ơn Quý Thầy Cô rồi chuyển sang tab trình duyệt minh họa đã mở sẵn.",
    "intuitionVi": "Chốt lại ngắn gọn, lễ phép, cảm ơn Hội đồng và Thầy hướng dẫn rồi mở sang phần minh họa trực tiếp.",
    "segments": [
      {
        "en": "Thank you very much to the Evaluation Committee and Dr. Thai Minh Tuan for listening. We will now begin our live demonstration and welcome the Committee's questions.",
        "vi": "Dạ em xin chân thành cảm ơn Quý Thầy Cô trong Hội đồng và Thầy hướng dẫn TS. Thái Minh Tuấn đã lắng nghe. Sau đây em xin phép thực hiện phần minh họa trực tiếp và rất mong nhận được góp ý cùng câu hỏi của Quý Thầy Cô ạ."
      }
    ]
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
