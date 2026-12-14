// Natural, idiomatic podium defense script (23 slides, 4 live demos, 16 Q&As) — v58 (v54 Pure Academic Deck) EN + VI
// Synced 1-to-1 with Slide_BaoVe_LuanVan_B2205987_ThachNguyenKhang_v54_{EN,VI}.pptx & KichBan_v54_{EN,VI}.md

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
    "stageCueVi": "Đứng thẳng, nhìn đều Quý Thầy Cô, chào buổi chiều rồi nói lời cảm ơn trân trọng trước khi bắt đầu; giới thiệu họ tên (không đọc mã số sinh viên) và tên đề tài.",
    "intuitionVi": "Mở đầu trân trọng, tự nhiên đúng lễ nghi bảo vệ luận văn: Chào Hội đồng & Thầy hướng dẫn -> 'Before I begin / Trước khi bắt đầu' cảm ơn chân thành -> Giới thiệu họ tên & tên đề tài.",
    "segments": [
      {
        "en": "Good afternoon, respected members of the Evaluation Committee, and my advisor, Dr. Thai Minh Tuan. Before I begin, thank you very much for attending my defense.",
        "vi": "Dạ em kính chào Quý Thầy Cô trong Hội đồng đánh giá luận văn và Thầy hướng dẫn TS. Thái Minh Tuấn. Trước khi bắt đầu, em xin chân thành cảm ơn Quý Thầy Cô đã dành thời gian dự buổi bảo vệ của em."
      },
      {
        "en": "My name is Thach Nguyen Khang. Today, I am honored to present my graduation thesis: Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Em tên là Thạch Nguyễn Khang. Hôm nay, em xin phép trình bày luận văn tốt nghiệp với đề tài: Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
      }
    ]
  },
  {
    "id": 2,
    "timeRange": "00:18 – 00:24",
    "targetSec": 6,
    "thesisPdfPage": 6,
    "thesisPdfPageVi": 6,
    "thesisLabel": "TOC · p. iv",
    "titleEn": "Outline (< 6s)",
    "titleVi": "Nội dung trình bày 7 phần nghiên cứu (< 6 giây)",
    "stageCueVi": "Đưa tay nhẹ về bố cục 7 phần khớp 1-1 cuốn luận văn in rồi chuyển ngay sang Slide 3.",
    "intuitionVi": "Lướt nhanh trong 1 câu dưới 6 giây qua lộ trình 7 phần chuẩn đề tài nghiên cứu học máy, không đọc lại danh sách.",
    "segments": [
      {
        "en": "My presentation follows seven research parts, from the problem and related work to my proposed method, evaluation, and a live demo.",
        "vi": "Bài trình bày của em gồm bảy phần, đi từ bài toán thực tế đến phương pháp, thực nghiệm và chạy thử trực tiếp."
      }
    ]
  },
  {
    "id": 3,
    "timeRange": "00:24 – 00:58",
    "targetSec": 34,
    "thesisPdfPage": 15,
    "thesisPdfPageVi": 15,
    "thesisLabel": "Part 1 · p. 1",
    "titleEn": "1) Problem Statement",
    "titleVi": "1) Đặt vấn đề",
    "stageCueVi": "Chỉ vào đường nối Catalog -> Action -> Script trên sơ đồ trái, sau đó điểm ba thách thức thực tế bên phải.",
    "intuitionVi": "Mục 1/7: Chuẩn ISO 32000-2 [1] định nghĩa PDF là đồ thị đối tượng có hướng. Chèn hàng trăm trang sạch [4, 17] làm loãng bộ đếm phẳng, nhưng đường dẫn Catalog -> Script không đổi.",
    "segments": [
      {
        "en": "First, in daily work we usually view a PDF as flat paper. Under ISO 32000-2, however, it is a directed graph linking scripts beside normal pages.",
        "vi": "Mở đầu từ bài toán thực tế, bình thường chúng ta hay xem PDF như trang văn bản phẳng. Nhưng theo chuẩn ISO 32000-2, bên dưới nó là đồ thị có hướng nối mã lệnh ngay cạnh trang thường."
      },
      {
        "en": "Prior evasion studies show that appending a hundred clean pages dilutes flat keyword counts, while the Catalog-to-Script trigger path never changes.",
        "vi": "Các nghiên cứu tấn công lẩn tránh chỉ ra rằng khi ghép thêm cả trăm trang sạch, bộ đếm từ khóa bị loãng đi, còn đường kích hoạt từ Catalog tới Script vẫn nguyên vẹn."
      },
      {
        "en": "Meanwhile, naive rules often misflag clean academic attachments, and dynamic sandboxes take seconds per file while missing static phishing links.",
        "vi": "Đồng thời, luật tĩnh đơn giản rất dễ bắt nhầm bài báo có đính kèm tệp, còn mở trong sandbox máy ảo vừa mất vài giây mỗi tệp vừa sót mồi link tĩnh."
      }
    ]
  },
  {
    "id": 4,
    "timeRange": "00:58 – 01:36",
    "targetSec": 38,
    "thesisPdfPage": 19,
    "thesisPdfPageVi": 19,
    "thesisLabel": "Sec. 1.2 · p. 5",
    "titleEn": "2) Background & Related Work – Four Main Approaches",
    "titleVi": "2) Tổng quan & Nghiên cứu liên quan – Bốn hướng chính",
    "stageCueVi": "Chỉ vào bản đồ đánh đổi 2 chiều bên trái, điểm gọn 4 thẻ phương pháp đánh số bên phải rồi chốt lý do chọn học máy đồ thị gọn nhẹ trên CPU.",
    "intuitionVi": "Mục 2/7: Dùng 'when we survey' dẫn 4 nhóm hiện có (PDFiD [8], Carmony NDSS'16 [16], PDFRate/GBDT [5, 27], VAPD/PDFObj2Vec '25 [23, 24]) -> dùng 'I chose' chốt hướng học máy đồ thị gọn nhẹ trên CPU.",
    "segments": [
      {
        "en": "Second, when we survey existing PDF detectors on this trade-off map, they form four deployment paradigms.",
        "vi": "Thứ hai, khi khảo sát các hệ thống phát hiện PDF hiện có trên bản đồ đánh đổi này, chúng chia thành bốn hướng triển khai chính."
      },
      {
        "en": "Static rules misflag clean attachments, and VM sandboxes run slowly. Flat models dilute under grafting, while node language models overload CPUs.",
        "vi": "Luật tĩnh dễ nhầm đính kèm sạch, còn sandbox máy ảo chạy chậm. Học máy phẳng bị loãng khi ghép trang, còn chạy mô hình ngôn ngữ từng nút lại quá nặng CPU."
      },
      {
        "en": "Because a PDF is natively a directed graph, I chose lightweight graph machine learning on CPU to track trigger paths.",
        "vi": "Vì bản thân tệp PDF vốn là đồ thị có hướng, em chọn hướng học máy đồ thị gọn nhẹ trên CPU để bám trực tiếp đường dẫn kích hoạt."
      }
    ]
  },
  {
    "id": 5,
    "timeRange": "01:36 – 02:10",
    "targetSec": 34,
    "thesisPdfPage": 22,
    "thesisPdfPageVi": 22,
    "thesisLabel": "Sec. 1.2.6 · p. 8",
    "titleEn": "2) Background & Related Work – Prior Studies (2016–2025)",
    "titleVi": "2) Tổng quan & Nghiên cứu liên quan – Công trình 2016–2025",
    "stageCueVi": "Chỉ vào 5 công trình tại các hội nghị hàng đầu NDSS, USENIX Security, IEEE S&P và ACM CCS, rồi chốt dòng khoảng trống nghiên cứu.",
    "intuitionVi": "Mục 2/7: Mọi công trình trên bảng đều trích dẫn từ hội nghị an toàn thông tin hàng đầu [16, 20, 21, 23, 24] — nguồn học thuật chuẩn xác 100%.",
    "segments": [
      {
        "en": "Those trade-offs appear clearly across five peer-reviewed studies from NDSS, USENIX Security, IEEE S&P, and ACM CCS between 2016 and 2025.",
        "vi": "Những đánh đổi đó thể hiện rất rõ qua năm công trình công bố tại NDSS, USENIX Security, IEEE S&P và ACM CCS giai đoạn 2016 đến 2025 trên bảng."
      },
      {
        "en": "Carmony hooks Adobe Reader slowly at runtime, while Chen and TRANSCENDENT use flat representations that lose cross-references under grafting.",
        "vi": "Carmony gắn móc theo dõi Adobe Reader lúc mở tệp nên chậm, còn Chen và TRANSCENDENT dùng biểu diễn phẳng nên đứt tham chiếu chéo khi ghép trang."
      },
      {
        "en": "In 2025, VAPD flags clean academic bundles and PDFObj2Vec runs heavy node language models, leaving all five CPU needs unsolved together.",
        "vi": "Đến năm 2025, VAPD vẫn báo nhầm gói bài báo sạch còn PDFObj2Vec chạy mô hình ngôn ngữ nặng từng nút, nên chưa phương pháp tĩnh nào đạt đủ năm yêu cầu trên CPU."
      }
    ]
  },
  {
    "id": 6,
    "timeRange": "02:10 – 02:44",
    "targetSec": 34,
    "thesisPdfPage": 18,
    "thesisPdfPageVi": 18,
    "thesisLabel": "Part 1 · p. 4",
    "titleEn": "3) Objectives & Research Questions",
    "titleVi": "3) Mục tiêu & Câu hỏi nghiên cứu",
    "stageCueVi": "Nêu rõ phạm vi phát hiện tĩnh trên CPU ở thanh trên cùng, rồi điểm gọn ba câu hỏi nghiên cứu RQ1, RQ2 và RQ3.",
    "intuitionVi": "Mục 3/7: Chốt phạm vi (PDF mang chuỗi kích hoạt đối tượng hoặc mồi URI/QR tĩnh trên CPU) và 3 câu hỏi RQ1 (ghép trang), RQ2 (ngoài nguồn ít báo nhầm), RQ3 (tin cậy, định vị, CDR mili-giây).",
    "segments": [
      {
        "en": "Third, my thesis focuses on static CPU detection of PDFs carrying object-graph triggers or static URI and QR lures, guided by three research questions.",
        "vi": "Thứ ba, luận văn của em tập trung phát hiện tĩnh trên CPU các tệp PDF mang khóa kích hoạt đồ thị hoặc mồi URI và QR, xoay quanh ba câu hỏi nghiên cứu."
      },
      {
        "en": "RQ1 asks how to keep high sensitivity behind up to 100 grafted clean pages. RQ2 asks how to separate threats from clean attachments at low false alarms.",
        "vi": "RQ1 hỏi làm sao giữ độ nhạy cao khi mã độc ẩn sau tới 100 trang sạch. RQ2 hỏi làm sao tách mã độc khỏi đính kèm hợp pháp với tỷ lệ báo nhầm thật thấp."
      },
      {
        "en": "And RQ3 asks how to deliver calibrated certainty, trigger localization, and content-preserving sanitization in milliseconds on standard CPUs.",
        "vi": "Và RQ3 hỏi làm sao cung cấp đồng thời độ chắc chắn thống kê, định vị đối tượng độc và khử độc bảo toàn hiển thị chỉ trong mili-giây trên CPU phổ thông."
      }
    ]
  },
  {
    "id": 7,
    "timeRange": "02:44 – 03:16",
    "targetSec": 32,
    "thesisPdfPage": 31,
    "thesisPdfPageVi": 31,
    "thesisLabel": "Sec. 2.1 · p. 17",
    "titleEn": "4) Proposed Method – Six-Stage Research Pipeline",
    "titleVi": "4) Phương pháp đề xuất – Quy trình sáu bước",
    "stageCueVi": "Chỉ theo sơ đồ 6 bước từ trên xuống dưới: trích xuất đa trình đọc -> 4 kênh biểu diễn -> chấm điểm mạng -> Conformal & làm sạch CDR.",
    "intuitionVi": "Mục 4/7 (Tổng quan phương pháp): Dùng 'I built' giới thiệu quy trình tĩnh 6 bước giải quyết đồng thời cả RQ1, RQ2 và RQ3 mà không mở tệp.",
    "segments": [
      {
        "en": "Fourth, to answer all three questions, I built the six-stage static pipeline shown here, running entirely in memory without opening any PDF.",
        "vi": "Thứ tư, để giải quyết trọn ba câu hỏi đó, em xây dựng quy trình phân tích tĩnh sáu bước chạy hoàn toàn trong RAM mà không mở hiển thị tệp PDF nào."
      },
      {
        "en": "Stages 1 and 2 cross-check three parsers to build four complementary views: file stats, a priority directed graph, an Action-IR cone, and 28-D semantics.",
        "vi": "Bước 1 và 2 đối chiếu ba trình đọc để trích xuất bốn kênh: thống kê cấp tệp, đồ thị có hướng ưu tiên, vùng nón Action-IR và ngữ nghĩa 28 chiều."
      },
      {
        "en": "Stages 3 to 6 score those views in PDF-TransGraph, add behavior heads, compute Mondrian Conformal sets, and disarm threats in place.",
        "vi": "Từ bước 3 đến bước 6, mô hình PDF-TransGraph chấm điểm hợp nhất, phân loại hành vi, tính tập tin cậy Mondrian Conformal và gỡ khóa độc trực tiếp tại chỗ."
      }
    ]
  },
  {
    "id": 8,
    "timeRange": "03:16 – 03:50",
    "targetSec": 34,
    "thesisPdfPage": 32,
    "thesisPdfPageVi": 32,
    "thesisLabel": "Sec. 2.1–2.2 · p. 18",
    "titleEn": "4) Proposed Method – Extraction & Directed Graph",
    "titleVi": "4) Phương pháp đề xuất – Trích xuất & Đồ thị",
    "stageCueVi": "Đối chiếu đồ thị lành và độc bên trái, rồi nhấn 3 đóng góp kỹ thuật ở khâu trích xuất bên phải.",
    "intuitionVi": "Mục 4/7 (Thuần phương pháp): Đối chiếu song song pypdf, QPDF, MuPDF trong bộ nhớ (trần 45 s / 1,5 GiB), dựng đồ thị có hướng <= 200 đỉnh (9 loại đỉnh, 8 loại cạnh, RWSE 16 bước [39]) và quy tắc tập đích S có điều kiện.",
    "segments": [
      {
        "en": "At the extraction stage, I cross-check pypdf, QPDF, and MuPDF in memory under strict 45-second and 1.5-gigabyte bounds without worker crashes.",
        "vi": "Ở khâu trích xuất, em đối chiếu song song pypdf, QPDF và MuPDF trong bộ nhớ dưới trần 45 giây và 1,5 gigabyte, cô lập hoàn toàn lỗi cú pháp."
      },
      {
        "en": "Priority selection caps each graph at 200 vertices across nine node types and eight edge codes, adding eight-hop contraction and 16-step directed random walks.",
        "vi": "Cơ chế chọn ưu tiên giới hạn đồ thị ở tối đa 200 đỉnh với chín loại nút và tám mã cạnh, kết hợp rút gọn tám bước và bước đi ngẫu nhiên có hướng 16 bước."
      },
      {
        "en": "Crucially, attachment nodes enter the active sink set S only alongside an action or script, keeping clean multi-file papers free of false cones.",
        "vi": "Điểm then chốt là nút đính kèm chỉ được đưa vào tập đích S khi đi cùng hành động hoặc script, giúp bài báo đính kèm mã nguồn sạch không bị sinh vùng nón giả."
      }
    ]
  },
  {
    "id": 9,
    "timeRange": "03:50 – 04:24",
    "targetSec": 34,
    "thesisPdfPage": 36,
    "thesisPdfPageVi": 36,
    "thesisLabel": "Sec. 2.3 · p. 22",
    "titleEn": "4) Proposed Method – Unified PDF-TransGraph",
    "titleVi": "4) Phương pháp đề xuất – Kiến trúc PDF-TransGraph",
    "stageCueVi": "Chỉ dọc sơ đồ khối kiến trúc bên trái từ biểu diễn đầu vào qua ba nhánh mã hóa cấu trúc, khối hợp nhất chắn mặt nạ tới tầng chú ý chéo ngữ nghĩa 28 chiều.",
    "intuitionVi": "Mục 4/7 (Thuần phương pháp): Kiến trúc PDF-TransGraph hợp nhất 4 kênh tĩnh (959.992 tham số · 3,60 MiB ONNX), 3 tầng Graphormer có hướng, cổng đọc 1 lượt Top-k và mặt nạ 0-ULP khi tệp không phát sinh sự kiện ngữ nghĩa.",
    "segments": [
      {
        "en": "Next is PDF-TransGraph, which fuses four representations inside 959,992 parameters, compiling into one 3.60-megabyte branchless ONNX backbone.",
        "vi": "Tiếp theo là kiến trúc PDF-TransGraph, hợp nhất bốn kênh biểu diễn trong 959.992 tham số, biên dịch gọn thành lõi ONNX không rẽ nhánh nặng 3,60 megabyte."
      },
      {
        "en": "Three directed Graphormer layers add forward, reverse, and edge-type path biases across masked 128-D structural tokens.",
        "vi": "Ba tầng Graphormer có hướng cộng trực tiếp độ lệch đường đi chiều xuôi, chiều ngược và mã loại cạnh trên ba kênh cấu trúc 128 chiều có mặt nạ."
      },
      {
        "en": "A gate-and-max readout exposes one-pass salience weights, while a 28-D semantic query cross-attends over the three masked structural tokens.",
        "vi": "Tầng đọc kép xuất ngay trọng số định vị trong một lượt chạy, trong khi truy vấn ngữ nghĩa 28 chiều chú ý chéo lên ba kênh cấu trúc có mặt nạ."
      }
    ]
  },
  {
    "id": 10,
    "timeRange": "04:24 – 05:04",
    "targetSec": 40,
    "thesisPdfPage": 38,
    "thesisPdfPageVi": 38,
    "thesisLabel": "Sec. 2.3–2.5 & 3.5 · p. 24",
    "titleEn": "4) Proposed Method – Architectural Innovations vs. Peer Models",
    "titleVi": "4) Phương pháp đề xuất – Cải tiến kiến trúc so với mô hình trước",
    "stageCueVi": "Đi dọc bảng đối chiếu 5 cơ chế kiến trúc, nối từ hạn chế mô hình trước [8, 23, 24, 31, 38] sang thiết kế đề xuất và đặc tính bảo toàn cấu trúc.",
    "intuitionVi": "Mục 4/7 (Thuần phương pháp): Bảng 5 cơ chế kiến trúc đối chiếu hạn chế mô hình trước [8, 23, 24, 31, 38] với thiết kế đề xuất và đặc tính cấu trúc (mã hóa O(1), nón nhân quả 8 bước, S = {}, mặt nạ 0-ULP và độ phủ nhãn thật >= 99%/lớp ở mức sai số α = 0,01 dưới giả thiết khả hoán trong lớp).",
    "segments": [
      {
        "en": "This comparison contrasts five architectural mechanisms in PDF-TransGraph against literature designs and baselines evaluated later on identical splits.",
        "vi": "Bảng đối chiếu này đặt năm cơ chế kiến trúc của PDF-TransGraph cạnh thiết kế từ bài báo gốc và các mô hình đối chứng ở phần thực nghiệm."
      },
      {
        "en": "Replacing node language models and undirected hop mixing, I combine 23 constant-time descriptors, asymmetric path biases, and an eight-hop cone.",
        "vi": "Thay cho mô hình ngôn ngữ từng nút hay trộn láng giềng vô hướng, em kết hợp 23 đặc trưng tính tức thì, độ lệch hai chiều và vùng nón tám bước."
      },
      {
        "en": "Conditional sinks, 28-D cross-attention, and alpha 0.01 class-conditional miscoverage sets targeting 99 percent true-label coverage under within-class exchangeability address all five limits.",
        "vi": "Tập đích có điều kiện, chú ý chéo 28 chiều và tập mức sai số theo lớp alpha 0,01 phủ nhãn thật tối thiểu 99% dưới giả thiết khả hoán trong lớp giải quyết đủ năm hạn chế."
      }
    ]
  },
  {
    "id": 11,
    "timeRange": "05:04 – 05:38",
    "targetSec": 34,
    "thesisPdfPage": 41,
    "thesisPdfPageVi": 41,
    "thesisLabel": "Sec. 2.4–2.7 · p. 27",
    "titleEn": "4) Proposed Method – Training & Conformal CDR",
    "titleVi": "4) Phương pháp đề xuất – Huấn luyện & Conformal CDR",
    "stageCueVi": "Đi theo ba khối phương pháp A, B, C: quy trình huấn luyện ba chặng, tập Mondrian Conformal theo lớp (alpha = 0,01) và khử độc pikepdf hậu kiểm đóng an toàn.",
    "intuitionVi": "Mục 4/7 (Thuần phương pháp): Quy trình huấn luyện 3 chặng (GraphMAE [43] -> tinh chỉnh chống ghép & lấy mẫu mã 7 -> căn chỉnh chú ý chéo 28-D), tập dự đoán Mondrian Conformal theo lớp (α = 0,01) và khử độc pikepdf đóng an toàn (chỉ bàn giao khi đạt hậu kiểm tài nguyên & quét lại ONNX sạch).",
    "segments": [
      {
        "en": "In Block A, a three-stage curriculum runs self-supervised GraphMAE pretraining, monotonic structural tuning with benign code-7 attachments, and semantic alignment.",
        "vi": "Ở khối A, quy trình huấn luyện ba chặng gồm tiền huấn luyện tự giám sát GraphMAE, tinh chỉnh cấu trúc chống ghép trang kèm mẫu đính kèm mã 7 và căn chỉnh ngữ nghĩa."
      },
      {
        "en": "In Block B, class-conditional Mondrian Conformal at miscoverage alpha 0.01 targets 99 percent true-label set coverage under within-class exchangeability.",
        "vi": "Ở khối B, tập Mondrian Conformal theo từng lớp ở mức sai số alpha 0,01 hướng tới độ phủ nhãn thật tối thiểu 99% dưới giả thiết khả hoán trong từng lớp."
      },
      {
        "en": "In Block C, pikepdf strips triggers in place, delivering files only after passing resource audits and a benign ONNX rescan.",
        "vi": "Ở khối C, pikepdf gỡ trực tiếp khóa kích hoạt tại chỗ và chỉ bàn giao tệp khi đạt hậu kiểm tài nguyên cùng lượt quét lại ONNX lành tính."
      }
    ]
  },
  {
    "id": 12,
    "timeRange": "05:38 – 06:10",
    "targetSec": 32,
    "thesisPdfPage": 45,
    "thesisPdfPageVi": 45,
    "thesisLabel": "Sec. 2.7 · p. 31",
    "titleEn": "4) Proposed Method – CPU Inference & Tier-2 Extension",
    "titleVi": "4) Phương pháp đề xuất – Suy luận CPU & Tầng 2",
    "stageCueVi": "Chỉ tầng A (lõi ONNX 7,62 MiB thuần CPU) rồi xuống tầng B (nhánh Tầng 2 RapidOCR + đa LLM có hàng rào nonce và cơ chế quay về Tầng 1 an toàn).",
    "intuitionVi": "Mục 4/7 (Thuần phương pháp): Quy trình suy luận & khử độc tĩnh thuần CPU bằng 3 tệp ONNX Opset 17 không phân nhánh (7,62 MiB) và nhánh mở rộng Tầng 2 tùy chọn (RapidOCR PP-OCRv4 + LLM rào nonce >= 0,78) tự động giữ nguyên phán quyết Tầng 1 nếu quá hạn hoặc thiếu đối chứng tĩnh.",
    "segments": [
      {
        "en": "In Band A, all three neural heads compile into a 7.62-megabyte branchless ONNX Opset 17 bundle on CPU with zero GPU.",
        "vi": "Ở tầng A trên cùng, cả ba mạng nơ-ron được biên dịch thành gói ONNX Opset 17 không nhánh chỉ nặng 7,62 megabyte, chạy thuần trên CPU mà không cần GPU hay PyTorch."
      },
      {
        "en": "In Band B, to catch scriptless image invoices statically, frozen Tier-1 clears confident clean files and escalates only sparse candidates.",
        "vi": "Ở tầng B bên dưới, để bắt thêm mồi hóa đơn ảnh không script ở chế độ tĩnh, Tầng 1 cho tệp sạch qua thẳng và chỉ chuyển chọn lọc các tệp thưa chữ."
      },
      {
        "en": "Tier-2 runs local RapidOCR and nonce-fenced LLM triage requiring static corroboration, reverting safely to Tier-1 on any timeout.",
        "vi": "Tầng 2 chạy RapidOCR cục bộ kết hợp định tuyến LLM bọc hàng rào nonce có đối chứng dấu hiệu tĩnh, và tự quay về kết quả Tầng 1 nếu quá hạn."
      }
    ]
  },
  {
    "id": 13,
    "timeRange": "06:10 – 06:48",
    "targetSec": 38,
    "thesisPdfPage": 47,
    "thesisPdfPageVi": 47,
    "thesisLabel": "Sec. 3.1–3.2 · p. 33",
    "titleEn": "5) Experimental Evaluation – Setup & Datasets",
    "titleVi": "5) Thực nghiệm & Đánh giá – Thiết lập & Dữ liệu",
    "stageCueVi": "Chỉ qua ma trận 5 tập dữ liệu hiển thị đủ số lượng sạch/độc/SSL từng phân vùng và nhấn mạnh thanh xuất xứ đối chứng cùng tập khóa SHA-256 ở dưới cùng.",
    "intuitionVi": "Mục 5/7 (TRẢ LỜI TRƯỚC CÂU HỎI 'SỐ LIỆU Ở ĐÂU RA?'): Nêu rõ nguồn Contagio [45], Zenodo [29], SafeDocs [32], RIT-PDFMal-2026 [13], veraPDF, arXiv/RFC/NIST, MalwareBazaar 2020–26; dùng 'I trained' khẳng định mọi baseline đều tự chạy trên cùng split khóa SHA-256!",
    "segments": [
      {
        "en": "Fifth, I trained all models on an RTX 5060 Ti and measured runtime on a Core i5 CPU and air-gapped REMnux.",
        "vi": "Thứ năm, về thực nghiệm, em huấn luyện các mô hình trên GPU RTX 5060 Ti và đo vận hành trên CPU Intel Core i5 cùng máy ảo REMnux ngắt mạng."
      },
      {
        "en": "Cohorts span 24,337 tabular records, 42,875 TLSH-partitioned internal PDFs, 4,318 external clean files, 1,600 MalwareBazaar threats, and 80 unique live PDFs.",
        "vi": "Năm tập dữ liệu gồm 24.337 bản ghi phẳng, 42.875 PDF nội bộ tách cụm TLSH từ 31, 4.318 tệp sạch ngoài nguồn, 1.600 mẫu MalwareBazaar và 80 PDF thực."
      },
      {
        "en": "Every asterisk-marked baseline, from 29-D trees to 1-hop GIN and raw rules, ran directly on these identical SHA-256-locked splits.",
        "vi": "Mọi mô hình gắn dấu sao, từ cây quyết định 29 chiều tới mạng GIN một bước và luật tĩnh, đều được em huấn luyện và chạy trên đúng cùng phân vùng khóa SHA-256."
      }
    ]
  },
  {
    "id": 14,
    "timeRange": "06:48 – 07:24",
    "targetSec": 36,
    "thesisPdfPage": 56,
    "thesisPdfPageVi": 56,
    "thesisLabel": "Sec. 3.4 · p. 42",
    "titleEn": "5) Experimental Evaluation – RQ1 Grafting Resilience",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ1 Ghép trang",
    "stageCueVi": "Chỉ biểu đồ A (đường cong B=0..100), biểu đồ B (ngưỡng đối sánh 0,5% FPR & 25/25 PDF ghép byte thật), rồi chỉ sang ô giới hạn của GIN bên phải.",
    "intuitionVi": "Kết quả RQ1: So sánh trực tiếp 5 mô hình ở cả ngưỡng vận hành lẫn ngưỡng 0,5% FPR: MLP tụt còn 26,1%/24,3%, LGBM 78,4%/89,4%, XGB 89,9%/91,7%, còn PDF-TransGraph giữ 99,08% (5-seed 99,63%) và bắt 25/25 PDF ghép byte thật.",
    "segments": [
      {
        "en": "Answering RQ1 on the left charts, grafting 100 clean subtrees drops Tabular MLP to 26.1 percent, LightGBM to 78.4, and XGBoost to 89.9.",
        "vi": "Trả lời RQ1 trên hai biểu đồ bên trái, khi ghép 100 nhánh sạch vào 218 đồ thị độc, MLP phẳng sụt còn 26,1%, LightGBM còn 78,4% và XGBoost còn 89,9%."
      },
      {
        "en": "PDF-TransGraph holds 99.08 percent at operating thresholds, averages 99.63 percent across five seeds at 0.5 percent FPR, and catches all 25 real byte-grafted PDFs.",
        "vi": "Ngược lại, PDF-TransGraph giữ vững 99,08% ở ngưỡng vận hành, đạt trung bình 5 seed 99,63% tại mức 0,5% FPR và bắt trọn cả 25 tệp PDF ghép byte thật."
      },
      {
        "en": "Although 1-hop GIN also resists grafting here, it suffers 1.17 percent external false alarms and only 40.9 percent trigger localization under distractors.",
        "vi": "Dù mạng GIN một bước cũng giữ được độ nhạy khi ghép trang, mô hình này lại bị báo nhầm ngoài nguồn tới 1,17% và độ chính xác định vị chỉ đạt 40,9% khi có nhiễu."
      }
    ]
  },
  {
    "id": 15,
    "timeRange": "07:24 – 08:00",
    "targetSec": 36,
    "thesisPdfPage": 50,
    "thesisPdfPageVi": 50,
    "thesisLabel": "Sec. 3.3.1 & 3.5 · p. 36",
    "titleEn": "5) Experimental Evaluation – RQ2 Internal & Ablations",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ2 Nội bộ & Cắt bỏ",
    "stageCueVi": "Đối chiếu biểu đồ A (F1-macro, ECE và số ca FP/FN cụ thể của 5 mô hình trên 2.027 tệp test) với bảng B (cắt bỏ từng thành phần trên cùng seed 42).",
    "intuitionVi": "Kết quả RQ2 Nội bộ (5 seed 42–46): F1-macro cao nhất 0,99930 ± 0,00027 (seed 42 đạt 99,95%, 0/898 FP), giảm 49%–74% ECE so với GBDT, bắt 910/910 tệp hỏng và đạt 217/219 (99,09%) so với 213/219 của GIN khi ẩn đồ thị kèm nhiễu.",
    "segments": [
      {
        "en": "For RQ2 in Panel A, PDF-TransGraph leads four baselines at 0.99930 Macro-F1, assigning 60.2 percent fusion weight to graphs.",
        "vi": "Với RQ2 ở biểu đồ A, PDF-TransGraph vượt cả bốn mô hình đối chứng với F1-macro 0,99930, phân bổ 60,2% trọng số hợp nhất cho nhánh đồ thị."
      },
      {
        "en": "Seed 42 reaches 99.95 percent accuracy with zero false positives, while five-seed ECE drops up to 74 percent versus trees.",
        "vi": "Mô hình đạt 99,95% độ chính xác tại seed 42 với không một ca báo nhầm, đồng thời giảm tới 74% sai số hiệu chuẩn ECE so với cây tăng cường."
      },
      {
        "en": "It catches 217 of 219 missing-graph noisy threats, and Panel B ablations confirm removing any component hurts internal, arXiv, or wild accuracy.",
        "vi": "Mô hình bắt được 217 trên 219 mẫu độc khi ẩn đồ thị kèm nhiễu, và bảng cắt bỏ B cho thấy bớt thành phần nào cũng làm giảm hiệu năng nội bộ, arXiv hoặc ngoài nguồn."
      }
    ]
  },
  {
    "id": 16,
    "timeRange": "08:00 – 08:40",
    "targetSec": 40,
    "thesisPdfPage": 54,
    "thesisPdfPageVi": 54,
    "thesisLabel": "Sec. 3.3.2 · p. 40",
    "titleEn": "5) Experimental Evaluation – RQ2 External & Wild Audit",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ2 Ngoài nguồn",
    "stageCueVi": "Chỉ biểu đồ A (0,22% FPR so với 12,31% luật tĩnh, 1,17% GIN và 0,63% khi bỏ bootstrap) và biểu đồ B (độ nhạy MalwareBazaar toàn tập 2020–26 lẫn lát hậu huấn luyện 2023–26).",
    "intuitionVi": "Kết quả RQ2 Ngoài nguồn trên máy ảo REMnux ngắt mạng (0 VNET): Hạ 98,18% cảnh báo giả so với luật tĩnh (385 -> 7/3.127 = 0,22%; 0/10 arXiv; thấp gấp gần 7 lần mức 1,17% của GIN); trên MalwareBazaar 2020–26, MLP/GIN/XGB < 8%, Tầng 1 bắt 100% khóa độc (33,38%), Tầng 1+2 đạt 68,38% (79,84% mồi URI/QR, 0,913 ROC-AUC, 92,2% tệp sạch không gọi LLM).",
    "segments": [
      {
        "en": "In Panel A, Tier-1 reduces 3,127-file archive false alarms by 98.2 percent to 0.22 percent, well below GIN and unbootstrapped training.",
        "vi": "Ở biểu đồ A, Tầng 1 giảm 98,2% báo nhầm trên 3.127 tệp lưu trữ xuống còn 0,22%, thấp hơn hẳn mạng GIN lẫn bản chưa lấy mẫu đính kèm mã 7."
      },
      {
        "en": "In Panel B across MalwareBazaar, structure-only peers stay below 8 percent, whereas Tier-1 hits 33.38 percent overall and 44.12 percent post-2022.",
        "vi": "Ở biểu đồ B trên MalwareBazaar, các mô hình thuần cấu trúc đều dưới 8%, còn Tầng 1 bắt trọn 100% khóa kích hoạt, đạt 33,38% toàn tập và 44,12% giai đoạn 2023–2026."
      },
      {
        "en": "Optional Tier-2 clears 2,883 of 3,127 clean PDFs directly at 0.26 percent FPR, while lifting wild recall to 68.38 percent.",
        "vi": "Khi ghép thêm Tầng 2 chọn lọc, 2.883 trên 3.127 tệp sạch qua thẳng ở mức 0,26% FPR, nâng độ nhạy mã độc lên 68,38% toàn tập và 60,0% hậu 2022."
      }
    ]
  },
  {
    "id": 17,
    "timeRange": "08:40 – 09:14",
    "targetSec": 34,
    "thesisPdfPage": 60,
    "thesisPdfPageVi": 59,
    "thesisLabel": "Sec. 3.6.1 · p. 46",
    "titleEn": "5) Experimental Evaluation – RQ3 Mondrian Conformal",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ3 Conformal",
    "stageCueVi": "Đi qua 3 cụm A, B, C trên biểu đồ trái: 100% đơn trị nội bộ, 99,63% chứng nhận sạch ngoài nguồn và khớp tuyệt đối 1.586/1.586 giữa PyTorch và ONNX.",
    "intuitionVi": "Mục 5/7 (RQ3 Conformal): Hiệu chuẩn trên 2.152 tệp (α = 0,01): đạt độ phủ tập nhãn thật thực nghiệm 97,68% (1.980/2.027), độ chính xác đơn trị 100% (1.980/1.980) và 47 tập rỗng; trên 3.558 tệp sạch ngoài nguồn đạt tỷ lệ đơn trị {lành tính} 99,63%, tỷ lệ đơn trị nhầm độc 0,20% (7 tệp) và tách 29 cụm mã độc biến đổi vào tập rỗng.",
    "segments": [
      {
        "en": "For RQ3, Mondrian Conformal on 2,152 calibration PDFs yields 97.68 percent true-label set coverage, 100 percent accuracy on 1,980 singletons, and 47 empty sets.",
        "vi": "Bước sang RQ3, tầng Mondrian Conformal hiệu chuẩn trên 2.152 tệp đạt độ phủ tập nhãn thật 97,68%, độ chính xác đơn trị 100% trên 1.980 tệp và 47 tập rỗng."
      },
      {
        "en": "Across 3,558 external clean PDFs, observed singleton rates are 99.63 percent benign and 0.20 percent false malicious, alongside six abstentions.",
        "vi": "Trên 3.558 tệp sạch ngoài nguồn, tỷ lệ đơn trị quan sát được gồm 99,63% lành tính và 0,20% nhầm độc, kèm 6 tệp chuyển rà soát."
      },
      {
        "en": "On wild malware, it certifies all 93 active triggers, flags 29 shifted clusters for review, and matches PyTorch across all 1,586 ONNX scans.",
        "vi": "Trên mã độc thực tế, cơ chế này chứng nhận đủ 93 cụm mang khóa độc, gom 29 cụm biến đổi lạ vào tập rỗng cảnh báo trôi dạt và khớp 1.586 trên 1.586 lượt quét với PyTorch."
      }
    ]
  },
  {
    "id": 18,
    "timeRange": "09:14 – 09:48",
    "targetSec": 34,
    "thesisPdfPage": 61,
    "thesisPdfPageVi": 60,
    "thesisLabel": "Sec. 3.6.2 · p. 47",
    "titleEn": "5) Experimental Evaluation – RQ3 Trigger Localization",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ3 Định vị đối tượng",
    "stageCueVi": "Đối chiếu 2 dòng trên không nhiễu (d_S = 0 đạt 99,9%) với 203 đồ thị trộn (+6 đỉnh sạch d_S = 0: 36,2% so với 93,6% w_i) và 12 tệp thật (6–16 nhiễu: 32,9% so với 100% w_i).",
    "intuitionVi": "Mục 5/7 (RQ3 Định vị đồng hạng): Giải thích tường minh Hit@1 có điều kiện xét đồng hạng trung bình mỗi đồ thị: khi không nhiễu, luật khoảng cách bằng 0 đạt 99,9%; khi trộn 6 đỉnh sạch khoảng cách 0 chia điểm 1/k (1/7 khi đồng hạng với 6 đỉnh sạch trên 203 đồ thị trộn), luật d_S = 0 sụt còn 36,2% (và 32,9% trên 12 tệp thật), trong khi cổng đọc 1 lượt w_i giữ 93,6% (100% trên 12/12 tệp thật).",
    "segments": [
      {
        "en": "For mean per-graph tie-aware conditional Hit-at-1, zero-distance hits 99.9 percent without distractors. Splitting 1/k tie credit (1/7 beside six benign sinks) drops it to 36.2 percent.",
        "vi": "Xét Hit@1 có điều kiện xét đồng hạng trung bình mỗi đồ thị, luật khoảng cách bằng 0 đạt 99,9% khi không nhiễu. Chia điểm 1/k (1/7 trước sáu đỉnh sạch) kéo luật này xuống 36,2%."
      },
      {
        "en": "On those 203 mixed graphs, one-pass gate w_i holds 93.6 percent versus 40.9 percent for GIN. On 12 live PDFs, w_i hits 100 percent versus 32.9 percent.",
        "vi": "Trên 203 đồ thị trộn nhiễu đó, cổng một lượt w_i đạt 93,6% so với 40,9% của GIN. Trên 12 tệp thật, w_i đạt 100% so với 32,9% của luật khoảng cách bằng 0."
      },
      {
        "en": "Selecting the readout view strictly on validation data yields 88.70% internal and 96.67% live five-seed Hit-at-1 with zero backward pass.",
        "vi": "Chọn chế độ đọc độc quyền trên tập xác thực giúp Hit@1 trung bình 5 seed đạt 88,70% nội bộ và 96,67% trên tệp thật mà không cần lan truyền ngược."
      }
    ]
  },
  {
    "id": 19,
    "timeRange": "09:48 – 10:22",
    "targetSec": 34,
    "thesisPdfPage": 64,
    "thesisPdfPageVi": 63,
    "thesisLabel": "Sec. 3.6.4–3.6.5 · p. 50",
    "titleEn": "5) Experimental Evaluation – RQ3 CPU Speed & CDR",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ3 Tốc độ CPU & CDR",
    "stageCueVi": "Chỉ biểu đồ A (1,66 ms ONNX nhanh gấp 3,31× PyTorch; 3 mạng ONNX chỉ chiếm 2,65% cạnh 133,6 ms đọc 3 parser) và biểu đồ B (5,03 PDF/s + CDR SSIM 1,00).",
    "intuitionVi": "RQ3 (Tốc độ CPU & Khử độc CDR): Tách rõ 133,6 ms (97,35%) thuộc về đọc đối chiếu 3 parser an toàn, còn cả 3 mạng ONNX + Conformal chỉ mất 3,87 ms (2,65%; lõi chính 1,66 ms); khử độc 8/8 tệp đạt SSIM = 1,00 trong 418,5 ms.",
    "segments": [
      {
        "en": "Finally for RQ3, measured on an Intel Core i5 CPU with zero GPU, branchless ONNX runs in 1.66 milliseconds, 3.31 times faster than PyTorch.",
        "vi": "Cuối cùng ở RQ3, đo trực tiếp trên CPU Intel Core i5 không GPU, lõi ONNX không nhánh chạy mất 1,66 mili-giây, nhanh gấp 3,31 lần so với PyTorch."
      },
      {
        "en": "All three ONNX models plus Conformal take 3.87 milliseconds, or 2.65 percent of the 134.4-millisecond scan, reaching 5.03 PDFs per second.",
        "vi": "Cả ba mạng ONNX cộng bước tính Conformal chỉ tốn 3,87 mili-giây, tức 2,65% trong 134,4 mili-giây quét SDK, đạt thông lượng 5,03 tệp mỗi giây trên lô 2,05 gigabyte."
      },
      {
        "en": "In-place pikepdf CDR cleans and rescans all eight live threats in 418.5 milliseconds median, preserving 100 percent of text and SSIM 1.00.",
        "vi": "Khử độc pikepdf tại chỗ làm sạch và quét lại cả tám tệp độc thực tế trong trung vị 418,5 mili-giây, giữ nguyên 100% văn bản với SSIM đạt 1,00."
      }
    ]
  },
  {
    "id": 20,
    "timeRange": "10:22 – 10:52",
    "targetSec": 30,
    "thesisPdfPage": 72,
    "thesisPdfPageVi": 71,
    "thesisLabel": "Part 3.I · p. 58",
    "titleEn": "6) Conclusion & Future Work – Core Contributions",
    "titleVi": "6) Kết luận & Hướng phát triển – Bốn đóng góp",
    "stageCueVi": "Mở Mục 6 Kết luận và điểm chắc chắn bốn đóng góp nghiên cứu xuyên suốt từ bộ trích xuất đa parser tới kiểm định mã độc thực tế.",
    "intuitionVi": "Mục 6/7: Tổng kết 4 đóng góp cân đối cả quá trình lẫn mô hình: (1) Bộ trích xuất 3 parser + tập S, (2) Kiến trúc PDF-TransGraph + bootstrap 236 đỉnh + 28-D, (3) Lõi ONNX 7,62 MiB + Conformal + w_i + CDR, (4) Chuẩn TLSH >= 31 + kiểm định 2020–26 & Tầng 2.",
    "segments": [
      {
        "en": "Sixth, in conclusion, my thesis delivers four end-to-end static security contributions for commodity CPUs.",
        "vi": "Thứ sáu, ở phần kết luận, luận văn của em đóng góp bốn kết quả nghiên cứu xuyên suốt cho bài toán phòng vệ tĩnh trên CPU phổ thông."
      },
      {
        "en": "First is a fault-isolated three-parser extractor with conditional sinks, and second is unified PDF-TransGraph with code-7 attachment bootstrapping and 28-D cross-attention.",
        "vi": "Một là bộ trích xuất ba trình đọc cô lập lỗi đọc với tập đích điều kiện, và hai là kiến trúc PDF-TransGraph hợp nhất kèm lấy mẫu đính kèm thật mã 7 và chú ý chéo 28 chiều."
      },
      {
        "en": "Third is a 7.62-megabyte CPU ONNX suite uniting Conformal sets, one-pass localization, and in-place CDR. Fourth is a leak-free wild audit with optional Tier-2 triage.",
        "vi": "Thứ ba là gói ONNX CPU 7,62 megabyte kết hợp tập Conformal, định vị một lượt và khử độc CDR tại chỗ. Thứ tư là kiểm định chống rò rỉ kèm nhánh Tầng 2 chọn lọc."
      }
    ]
  },
  {
    "id": 21,
    "timeRange": "10:52 – 11:18",
    "targetSec": 26,
    "thesisPdfPage": 73,
    "thesisPdfPageVi": 72,
    "thesisLabel": "Part 3.I–II · p. 59",
    "titleEn": "6) Conclusion & Future Work – Limitations",
    "titleVi": "6) Kết luận & Hướng phát triển – Hạn chế",
    "stageCueVi": "Ghép thẳng từng hạn chế minh bạch bên trái với hướng nghiên cứu tiếp theo tương ứng bên phải.",
    "intuitionVi": "Báo cáo trung thực 3 giới hạn thực nghiệm (412 cụm văn bản vỏ bọc / mồi tinh vi, trần 200 đỉnh với ngữ nghĩa cấp tệp, độ nhạy dấu cổng seed 43 ở B=100) và 3 hướng giải quyết tiếp theo.",
    "segments": [
      {
        "en": "Three transparent limitations directly shape my future research directions.",
        "vi": "Ba hạn chế thực tế được ghi nhận minh bạch cũng chính là định hướng nghiên cứu tiếp theo của em."
      },
      {
        "en": "First, 412 subtle image or clean-domain decoys evade Tier-2, motivating offline distillation into one local CPU model. Second, the 200-node cap motivates hierarchical pooling and node-level URI cues.",
        "vi": "Thứ nhất, 412 cụm mồi tinh vi hoặc tệp vỏ bọc lọt Tầng 2 mở ra hướng chưng cất về một mô hình CPU cục bộ. Thứ hai, trần 200 đỉnh gợi mở hướng gộp phân cấp và nhúng URI từng đỉnh."
      },
      {
        "en": "Third, seed 43 shows readout sign variance at B equals 100, motivating non-negative gate constraints and periodic Conformal recalibration.",
        "vi": "Thứ ba, hiện tượng nhạy dấu cổng đọc ở seed 43 tại B bằng 100 dẫn tới hướng ràng buộc trọng số không âm và hiệu chuẩn lại Conformal định kỳ."
      }
    ]
  },
  {
    "id": 22,
    "timeRange": "11:18 – 11:40",
    "targetSec": 22,
    "thesisPdfPage": 67,
    "thesisPdfPageVi": 66,
    "thesisLabel": "Sec. 3.6.5 · p. 53",
    "titleEn": "7) Live Demonstration – Visual Model Verification",
    "titleVi": "7) Minh họa trực tiếp – Kiểm chứng mô hình",
    "stageCueVi": "Nêu rõ giao diện web chỉ đóng vai trò công cụ trực quan giúp Hội đồng dễ quan sát đầu ra của mô hình ONNX trên bốn kịch bản tệp thật.",
    "intuitionVi": "Mục 7/7: Đặt đúng vai trò web là công cụ phụ trợ trực quan hóa mô hình nghiên cứu, dẫn gọn 4 kịch bản demo trên tệp thật.",
    "segments": [
      {
        "en": "Seventh and finally, to help the Committee inspect my research model visually, I wrapped the ONNX engine in a lightweight web demo.",
        "vi": "Thứ bảy và cũng là phần cuối, để Quý Thầy Cô dễ quan sát trực quan đầu ra của mô hình nghiên cứu, em dựng một giao diện web nhỏ bọc quanh lõi ONNX."
      },
      {
        "en": "Next, I will run four live checks: disarming an active-script PDF, scanning a clean paper, triaging an image invoice, and streaming a batch.",
        "vi": "Tiếp theo, em xin chạy bốn phép kiểm chứng thực tế: khử độc tệp PDF chứa mã lệnh, quét bài báo sạch, phân loại hóa đơn ảnh và quét lô trên CPU."
      }
    ]
  },
  {
    "id": 23,
    "timeRange": "11:40 – 11:50",
    "targetSec": 10,
    "thesisPdfPage": 73,
    "thesisPdfPageVi": 72,
    "thesisLabel": "Closing",
    "titleEn": "Closing & Transition to Live Demo",
    "titleVi": "Lời cảm ơn & Chuyển sang phần minh họa",
    "stageCueVi": "Mỉm cười nhẹ, cúi đầu cảm ơn Quý Thầy Cô và Thầy hướng dẫn rồi chuyển sang tab trình duyệt minh họa mô hình đã mở sẵn.",
    "intuitionVi": "Khép bài thuyết trình gọn trong ~11 phút 50 giây (dư hơn 3 phút cho Live Demo trong khung 15 phút), cảm ơn trân trọng và mời Hội đồng đặt câu hỏi.",
    "segments": [
      {
        "en": "Thank you very much to the Evaluation Committee and my advisor, Dr. Thai Minh Tuan, for listening. I will now begin my live demonstration and welcome the Committee's questions.",
        "vi": "Dạ em xin chân thành cảm ơn Quý Thầy Cô trong Hội đồng và Thầy hướng dẫn TS. Thái Minh Tuấn đã lắng nghe. Sau đây em xin phép chuyển sang phần minh họa trực tiếp và rất mong nhận được câu hỏi từ Quý Thầy Cô ạ."
      }
    ]
  }
];

export const DEMO_SCRIPTS = [
  {
    "id": "demo-1",
    "durationLabel": "~2.5 phút",
    "titleEn": "1. Multi-Trigger Threat + XAI + Content-Preserving CDR",
    "titleVi": "1. Quét tệp đa khóa kích hoạt, xem giải thích XAI & khử độc giữ nguyên trang",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/02_active_trigger_js_openaction.pdf` -> Chỉ nhãn `MALICIOUS`, tập dự đoán `{malicious}`, thẻ giải thích mô hình tách rời bằng chứng tĩnh & tab Sơ đồ cấu trúc -> Qua tab Làm sạch CDR bấm Disarm -> Chỉ SSIM `1.00`, `9,839` ký tự và kết quả quét lại `{benign}`.",
    "segments": [
      {
        "en": "Here on screen is the lightweight web demo connected to my CPU ONNX engine. First, I'll upload a active-script PDF that carries active execution triggers.",
        "vi": "Trên màn hình là giao diện demo kết nối trực tiếp với lõi CPU ONNX của em. Đầu tiên, em tải lên một tệp PDF có cài sẵn các khóa tự động thực thi."
      },
      {
        "en": "Right away, the model flags it as malicious with 100 percent probability, returns a confident single-label malicious verdict under Mondrian Conformal, and lights up four MITRE ATT&CK behavior heads. Notice that neural attribution is shown separately from static parser clues and the interactive object graph, so we can verify that the model itself is focusing on the OpenAction and JavaScript nodes.",
        "vi": "Ngay lập tức, mô hình cảnh báo tệp độc hại ở mức 100%, Mondrian Conformal chốt kết luận chắc chắn ở nhãn độc hại và bật bốn nhóm hành vi theo khung MITRE ATT&CK. Phần trọng số giải thích của mạng nơ-ron được em tách riêng khỏi bằng chứng tĩnh và sơ đồ đồ thị, để mình kiểm chứng được là chính mô hình đang tập trung đúng vào hai nút OpenAction và JavaScript."
      },
      {
        "en": "Now, if I switch to the CDR Disarm tab and click Disarm, pikepdf strips all five active triggers straight out of the byte stream while keeping both pages, all 9,839 searchable characters, 99.84 percent of the file size, and an exact 1.00 visual similarity score. Before unlocking the download button, the backend automatically rescans the cleaned file from scratch to make sure it passes as benign.",
        "vi": "Bây giờ khi chuyển sang tab Làm sạch và bấm Disarm, pikepdf gỡ bỏ cả năm khóa kích hoạt trực tiếp trên luồng byte gốc nhưng vẫn giữ nguyên hai trang văn bản, đủ 9.839 ký tự bôi đen tìm kiếm được, gần như nguyên dung lượng và độ giống hình ảnh SSIM đạt đúng 1,00. Trước khi mở nút cho tải về, máy chủ tự động quét lại bản sạch một lượt độc lập để chắc chắn tệp đã hoàn toàn an toàn."
      }
    ]
  },
  {
    "id": "demo-2",
    "durationLabel": "~1.2 phút",
    "titleEn": "2. Academic LaTeX Attachment Bundle & Instant Bilingual Switch",
    "titleVi": "2. Quét bài báo khoa học sạch & chuyển đổi ngôn ngữ Anh/Việt tức thì",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/01_clean_academic_paper.pdf` -> Chỉ thời gian `< 200 ms`, kết quả `{benign}`, Tầng 2 không cần chạy -> Bấm nút đổi ngôn ngữ `EN/VI` ở góc phải trên.",
    "segments": [
      {
        "en": "Next, I'll drop in a clean multi-page academic paper to check both speed and false-alarm behavior.",
        "vi": "Tiếp theo, em tải thử một bài báo khoa học sạch nhiều trang để kiểm tra tốc độ và xem có bị báo nhầm hay không."
      },
      {
        "en": "In under 200 milliseconds, the ONNX model scores it near zero, confirms a confident benign verdict, and leaves Tier-2 completely idle. That means normal everyday documents finish right on the direct local Tier-1 path without spending a single OCR or LLM call. I can also toggle the language button in the top corner to switch every label between English and Vietnamese on the fly without reloading.",
        "vi": "Chưa tới 200 mili-giây, mô hình ONNX chấm điểm rủi ro sát 0%, xác nhận chắc chắn tệp an toàn và không hề gọi tới Tầng 2. Nhờ vậy các tài liệu sạch hằng ngày đều đi thẳng qua luồng xử lý nhanh tại chỗ, không tốn bất kỳ lượt OCR hay gọi LLM nào. Ở góc trên bên phải, nút chuyển ngôn ngữ cũng đổi tức thì toàn bộ giao diện giữa Tiếng Anh và Tiếng Việt mà không cần tải lại trang."
      }
    ]
  },
  {
    "id": "demo-3",
    "durationLabel": "~1.5 phút",
    "titleEn": "3. Scriptless Image Phishing Lure via Optional Tier-2",
    "titleVi": "3. Bắt hóa đơn lừa đảo dạng ảnh không có script nhờ Tầng 2 (ONNX OCR + LLM)",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/04_toad_invoice_ocr_llm_tier2.pdf` -> Chỉ Tầng 1 chấm `0.14%` (vì tệp chỉ là ảnh, không có script/link) -> Tầng 2 tự bật RapidOCR đọc 265 ký tự và gọi LLM chốt `MALICIOUS` (`94.55%`) trong `3.07 s` trên CPU.",
    "segments": [
      {
        "en": "Third, to show how Tier-2 catches visual scams without spinning up a sandbox, I'll upload a fake callback invoice saved purely as a flat image, with no scripts and no clickable links.",
        "vi": "Ở trường hợp thứ ba, để minh họa cách Tầng 2 bắt mồi lừa đảo hình ảnh mà không cần mở máy ảo sandbox, em tải lên một hóa đơn giả được xuất hoàn toàn dưới dạng ảnh phẳng, bên trong không có script và cũng không có đường link nào bấm được."
      },
      {
        "en": "Tier-1 finishes in a few milliseconds at 0.14 percent because there's no structural exploit in the object graph, but it spots a sparse image-only page and forwards the file to Tier-2. Local ONNX OCR reads 265 characters including the scam phone number, and the prompt-guarded LLM check escalates the verdict to malicious at 94.55 percent confidence in 3.07 seconds on CPU.",
        "vi": "Tầng 1 quét xong trong vài mili-giây với điểm 0,14% vì đồ thị đối tượng không có mã khai thác, nhưng phát hiện đây là tệp chỉ toàn ảnh ít chữ nên chuyển tiếp sang Tầng 2. Bộ đọc ONNX OCR cục bộ trích ra được 265 ký tự cùng số điện thoại lừa gọi lại, sau đó bước kiểm tra LLM có rào chắn chống tiêm lệnh nâng kết luận lên độc hại với độ tin cậy 94,55% trong 3,07 giây trên CPU."
      }
    ]
  },
  {
    "id": "demo-4",
    "durationLabel": "~1.5 phút",
    "titleEn": "4. Concurrent Streaming Batch Triage & Inline Email Gateway",
    "titleVi": "4. Quét song song cả lô tệp hỗn hợp & kiểm tra cổng lọc thư .eml",
    "clicksVi": "Chọn cùng lúc 4 tệp `01..04` để thấy vừa tải vừa trả kết quả song song, sau đó mở tab Kiểm tra Email chạy thử `01_email_clean_bulletin.eml` (`~145 ms`) và `03_email_encrypted_no_password.eml` chuyển cách ly (`42 ms`).",
    "segments": [
      {
        "en": "Finally, I'll select a mixed batch of clean and malicious PDFs all at once. Instead of waiting in a single-file queue, uploads and scans stream in parallel, so each file's verdict, Conformal status, and millisecond timing pop in as soon as it finishes. Over on the Email Gateway tab, a clean email attachment clears in roughly 145 milliseconds, while a password-locked PDF with no password provided is safely routed to quarantine in 42 milliseconds.",
        "vi": "Cuối cùng, em chọn tải lên cùng lúc một lô gồm cả tệp sạch lẫn tệp độc. Thay vì phải xếp hàng chờ từng tệp một, hệ thống vừa nhận tệp vừa quét song song, nên tệp nào xong trước là hiện ngay kết quả, độ tin cậy Conformal và thời gian xử lý tính bằng mili-giây. Chuyển sang tab Kiểm tra Email, một bức thư đính kèm sạch đi qua trong khoảng 145 mili-giây, còn tệp PDF khóa mật khẩu nhưng không cung cấp mật khẩu sẽ được giữ lại đưa vào vùng cách ly an toàn chỉ trong 42 mili-giây."
      }
    ]
  }
];

export const QA_SCRIPTS = [
  {
    "id": "q1",
    "code": "Q1",
    "thesisPdfPage": 54,
    "thesisPdfPageVi": 54,
    "refLabel": "Chapter 3 · Sec. 3.3.2, Table 15, Table 23 & Table C.5",
    "questionEn": "How does the frozen model perform on real out-of-source wild malicious PDFs, and how does optional Tier-2 OCR and LLM triage address scriptless lure drift?",
    "questionVi": "Mô hình đóng băng hoạt động ra sao trên tệp PDF mã độc thực tế ngoài nguồn, và Tầng 2 OCR cộng LLM ở chế độ phân tích tĩnh cải thiện độ nhạy mồi lừa đảo không script như thế nào?",
    "intuitionVi": "Quét 1.600 mẫu MalwareBazaar 2020–2026 (1.315 cụm TLSH, 1.303 cụm chấm trực tiếp, 662 cụm mới sau 2022) trên REMnux ngắt mạng không train lại: Tầng 1 bắt đủ 100% mẫu có khóa kích hoạt (93/93 cụm TLSH) và 33,38% toàn tập, cao gấp 4,45–7,69 lần 3 mô hình cấu trúc đối sánh. Bật thêm Tầng 2 giữ 92,20% tệp sạch không cần gọi LLM (báo nhầm chỉ 8/3.127 = 0,26%), nâng tỷ lệ bắt mồi URI/QR lên 79,84% và tổng mã độc lên 68,38% (891/1.303, ROC-AUC 0,9126).",
    "segments": [
      {
        "en": "Thank you for that question. To test real-world generalization fairly, I ran 1,600 raw MalwareBazaar PDFs collected between 2020 and 2026 inside an air-gapped REMnux VM with zero retraining and zero threshold tuning, matching PyTorch and ONNX outputs across all 1,586 valid files. Grouping near-duplicates at TLSH distance 31 gave 1,315 independent clusters, with 1,303 scored directly, including 662 clusters from 2023 to 2026 after my training cutoff.",
        "vi": "Dạ em cảm ơn câu hỏi của Quý Thầy Cô. Để đánh giá khách quan trên mã độc thực tế, em đã quét 1.600 tệp PDF độc hại lấy từ MalwareBazaar giai đoạn 2020–2026 ngay trong máy ảo REMnux ngắt mạng, giữ nguyên mô hình và ngưỡng quyết định không chỉnh sửa gì, kết quả khớp hoàn toàn giữa PyTorch và ONNX trên cả 1.586 tệp đọc được. Sau khi gom các mẫu gần trùng ở ngưỡng TLSH 31 thì còn 1.315 cụm độc lập, trong đó 1.303 cụm chấm điểm trực tiếp, bao gồm 662 cụm mới xuất hiện từ 2023 đến 2026 tức là sau mốc dữ liệu huấn luyện."
      },
      {
        "en": "On files with active executable triggers like JavaScript, OpenAction, Launch, XFA, or active-script attachments, frozen Tier-1 caught 100 percent, covering all 93 TLSH clusters and all 113 raw files. The big shift in modern wild PDFs is that most samples are now scriptless phishing links or QR lures: on those 972 clusters, three peer structural models caught only 4.34 to 7.50 percent, whereas Tier-1's 28-feature cross-attention reached 33.38 percent overall and 44.12 percent on post-2022 clusters at a 0.8638 ROC-AUC.",
        "vi": "Với nhóm có khóa thực thi như JavaScript, OpenAction, Launch, XFA hay tệp nhúng kích hoạt, Tầng 1 bắt không sót mẫu nào, đủ cả 93 cụm TLSH tương ứng 113 tệp gốc. Điểm thay đổi lớn của mã độc PDF vài năm gần đây là phần lớn chuyển sang gài link lừa đảo hoặc mã QR chứ không nhúng script nữa: trên 972 cụm loại này, ba mô hình cấu trúc đối sánh chỉ bắt được 4,34% đến 7,50%, trong khi Tầng 1 nhờ khối chú ý chéo 28 đặc trưng vẫn đạt 33,38% toàn tập và 44,12% ở giai đoạn sau 2022 với ROC-AUC 0,8638."
      },
      {
        "en": "To cover the remaining 868 triggerless lures without a heavy reader sandbox, I tested an optional Tier-2 stage using local ONNX OCR and a multi-model LLM router across all 3,127 clean archive PDFs and 1,600 wild samples. Fully 92.20 percent of clean files finished at Tier-1 without touching the LLM, keeping benign false positives at just 8 out of 3,127 files (0.26 percent, with zero added false alarms at the TLSH cluster level), while lifting URI and QR recall from 34.57 to 79.84 percent and overall wild recall to 68.38 percent, with a 0.9126 ROC-AUC and 0.9267 PR-AUC.",
        "vi": "Để xử lý tiếp 868 cụm lừa đảo không có khóa kích hoạt còn lại mà không phải mở sandbox trình đọc nặng nề, em thử nghiệm thêm Tầng 2 tùy chọn kết hợp ONNX OCR cục bộ và bộ định tuyến LLM trên toàn bộ 3.127 tệp sạch và 1.600 tệp mã độc. Có tới 92,20% tệp sạch dừng ngay ở Tầng 1 không cần gọi LLM, giữ tỷ lệ báo nhầm chỉ 8 trong số 3.127 tệp (0,26%, không tăng thêm cụm TLSH báo nhầm nào), đồng thời kéo độ nhạy nhóm mồi URI và QR từ 34,57% lên 79,84%, nâng tổng độ nhạy toàn tập lên 68,38% (891 trong 1.303 cụm), ROC-AUC đạt 0,9126 và PR-AUC đạt 0,9267 ạ."
      }
    ]
  },
  {
    "id": "q2",
    "code": "Q2",
    "thesisPdfPage": 62,
    "thesisPdfPageVi": 61,
    "refLabel": "Chapter 3 · Table 20 & Alg. B.2",
    "questionEn": "Why did raw readout weights w_i drop on seeds 43 and 46 before validation mode selection, and does selecting the mode leak test data?",
    "questionVi": "Vì sao trọng số đọc thô w_i tụt trên seed 43 và 46 trước khi chọn chế độ trên tập xác thực, và bước chọn chế độ đó có gây rò rỉ dữ liệu kiểm thử không?",
    "intuitionVi": "Không hề rò rỉ tập test vì chế độ đọc chỉ chọn trên 2.154 tệp validation. Lý do: mô hình chỉ học từ nhãn cả tệp (độc/sạch) và đầu đọc ghép song song chú ý có trọng số với max pooling, nên seed 46 dồn chú ý lên nút cha Catalog còn seed 43 đẩy tín hiệu độc qua nhánh max pooling. Chọn 1 trong 4 chế độ đọc cố định trên tập validation nâng trung bình 5 seed lên 88,70% nội bộ và 96,67% trên 12 tệp thật.",
    "segments": [
      {
        "en": "There is zero test leakage, because the held-out test set is never touched when picking the readout mode. That choice is made strictly once on the 2,154-file validation split.",
        "vi": "Dạ hoàn toàn không có chuyện rò rỉ dữ liệu kiểm thử ạ, vì việc chọn chế độ đọc chỉ thực hiện đúng một lần trên 2.154 tệp của tập xác thực (validation), tuyệt đối không đụng tới tập test."
      },
      {
        "en": "As for why raw weights behave differently across seeds: training only supervises file-level binary labels, and the readout layer concatenates attention-weighted pooling with channel-wise max pooling. Because linear layers allow sign flips, seeds 42, 44, and 45 put peak attention straight on the malicious sink, seed 46 puts it one hop higher on the Catalog root, and seed 43 sends the threat spike through max pooling while using the attention branch to average out clean background nodes.",
        "vi": "Còn nguyên nhân trọng số thô khác nhau giữa các seed là do lúc huấn luyện mô hình chỉ biết nhãn chung của cả tệp là sạch hay độc, đồng thời tầng đọc lại ghép song song hai nhánh: gộp theo trọng số chú ý và lấy cực đại theo từng kênh (max pooling). Vì phép chiếu tuyến tính có thể đảo dấu, các seed 42, 44 và 45 đặt trọng số cao nhất ngay tại nút mã độc; seed 46 đặt lùi lên một bước ở nút gốc Catalog; còn seed 43 lại đẩy tín hiệu độc qua nhánh max pooling và dùng nhánh chú ý để gom phần nền lành tính."
      },
      {
        "en": "Choosing among four fixed one-pass readout formulas on the validation split, without changing a single trained weight, raises five-seed mean top-one accuracy from 58.52 to 88.70 percent internally and to 96.67 percent on real multi-link PDFs, and I still report seed 43's sensitivity under 100-page grafting transparently in Table 20.",
        "vi": "Khi chọn một trong bốn công thức đọc một lượt cố định ngay trên tập validation mà không sửa bất kỳ trọng số nào của mạng, độ chính xác định vị trung bình 5 seed tăng từ 58,52% lên 88,70% trên tập nội bộ và đạt 96,67% trên các tệp PDF thực tế có nhiều link nhiễu; riêng độ nhạy dấu của seed 43 khi ghép 100 trang em vẫn báo cáo đầy đủ, minh bạch trong Bảng 20 ạ."
      }
    ]
  },
  {
    "id": "q3",
    "code": "Q3",
    "thesisPdfPage": 81,
    "thesisPdfPageVi": 80,
    "refLabel": "Appendix A · Table A.6 & Alg. D.2",
    "questionEn": "Without a per-node language model like PDFObj2Vec, how do 23 structural vertex features distinguish benign app.alert() scripts from scriptless phishing URIs or QR lures?",
    "questionVi": "Không dùng mô hình ngôn ngữ riêng cho từng nút như PDFObj2Vec, 23 đặc trưng cấu trúc đỉnh phân biệt script vô hại app.alert() với đường link lừa đảo hay mã QR không script bằng cách nào?",
    "intuitionVi": "Hơn 90% đối tượng PDF chỉ là phông chữ và khung trang, chạy mô hình ngôn ngữ lên từng đỉnh sẽ rất tốn CPU. Đề tài giữ 23 đặc trưng cấu trúc ở từng đỉnh để chạy trong 1,66 ms, rồi ghép với vector ngữ nghĩa 28 chiều (phân tích cây cú pháp AST của JS, 36 đặc trưng URL, mã QR) qua chú ý chéo: script lành như `app.alert()` có điểm AST thấp nên không bị bắt nhầm, còn link lừa đảo và mã QR bật đúng kênh ngữ nghĩa, bắt đủ cả 37 mẫu kiểm chứng.",
    "segments": [
      {
        "en": "In a typical PDF, over 90 percent of objects are just fonts, page boxes, and layout streams, so running a Transformer language model on every node burns hundreds of milliseconds on harmless boilerplate. Keeping node features down to 23 fast structural descriptors, and pairing the graph with a focused 28-feature semantic vector through cross-attention, keeps ONNX inference down to 1.66 milliseconds.",
        "vi": "Dạ trong một tệp PDF thông thường, hơn 90% đối tượng chỉ là phông chữ, tọa độ khung trang và luồng trình bày, nên nếu chạy mô hình ngôn ngữ lên từng nút thì phần lớn thời gian CPU sẽ bị đốt vào các thành phần vô hại đó. Thay vào đó, em giữ đặc trưng ở mỗi đỉnh thật gọn với 23 chỉ số cấu trúc tính tức thì, rồi kết hợp với vector ngữ nghĩa 28 chiều qua tầng chú ý chéo, nhờ vậy thời gian chạy mạng ONNX chỉ mất 1,66 mili-giây."
      },
      {
        "en": "When a document contains a harmless helper script like a simple app.alert message or a layout-only XFA form, the abstract-syntax-tree channels inside that 28-feature vector stay low, so the predicted risk stays near zero with no false alarms on my benign script test cases.",
        "vi": "Khi tệp PDF có chứa đoạn mã tiện ích lành tính như hộp thông báo app.alert đơn giản hoặc biểu mẫu XFA chỉ dùng căn chỉnh bố cục, các kênh phân tích cây cú pháp AST trong vector 28 chiều vẫn ở mức thấp, nên xác suất dự đoán sát 0 và không báo nhầm mẫu kiểm thử script lành tính nào."
      },
      {
        "en": "On the flip side, phishing links and embedded QR lures light up my 36-feature lexical URL scorer and lure-context channels, catching all 37 controlled real threats and lifting wild malware recall up to 7.69 times higher than structure-only baselines. And whenever a PDF has no active semantic events at all, a branch-free silence mask zeroes that path cleanly so structural predictions aren't disturbed.",
        "vi": "Ngược lại, khi gặp link lừa đảo hoặc mã QR nhúng trong trang, bộ chấm điểm từ vựng URL 36 đặc trưng cùng các kênh ngữ cảnh mồi nhử sẽ bật lên, giúp bắt đủ cả 37 mẫu tấn công đối chứng và nâng độ nhạy mã độc thực tế cao gấp tới 7,69 lần so với các mô hình thuần cấu trúc. Còn với tệp bình thường không phát sinh sự kiện ngữ nghĩa nào, mặt nạ triệt nhiễu sẽ khóa nhánh này về đúng số 0 để không làm xê dịch dự đoán cấu trúc ạ."
      }
    ]
  },
  {
    "id": "q4",
    "code": "Q4",
    "thesisPdfPage": 87,
    "thesisPdfPageVi": 86,
    "refLabel": "Appendix B · Algs. B.1/B.3 & Table C.2",
    "questionEn": "Why does PDF-TransGraph hold 216/218 (99.08%) recall at B = 100 while Tabular MLP drops to 26.15%, yet still lose one boundary graph instead of achieving 100% algebraic invariance?",
    "questionVi": "Vì sao PDF-TransGraph giữ được 216/218 (99,08%) ở B = 100 trong khi Tabular MLP tụt xuống 26,15%, nhưng vẫn hụt một đồ thị sát biên thay vì đạt bất biến đại số 100%?",
    "intuitionVi": "Giữ 99,08% (và bắt đủ 25/25 tệp ghép byte thật) nhờ 3 lớp: đồ thị rút gọn Action-IR khoanh vùng 8 bước quanh nút độc, thiên lệch đường đi ngắn nhất giữ nguyên khoảng cách Catalog–Script, và hàm phạt không cho điểm rủi ro tụt khi thêm trang sạch. Vẫn hụt đúng 1 mẫu sát ngưỡng (từ 217 xuống 216) vì hàm Softmax chia mẫu số trên tối đa 200 đỉnh và nhánh tệp 29 chiều thấy tổng số trang tăng lên.",
    "segments": [
      {
        "en": "Three design pieces work together to hold recall at 99.08 percent and catch all 25 real byte-grafted PDFs: Action-IR isolates the eight-hop neighborhood around trigger sinks, shortest-path attention biases keep the Catalog-to-Script hop count unchanged, and an asymmetric monotonicity loss penalizes any score drop when clean branches are grafted on during training.",
        "vi": "Dạ có ba cơ chế phối hợp giúp mô hình giữ vững độ nhạy 99,08% và bắt đủ cả 25 tệp PDF ghép byte thật: thứ nhất là đồ thị rút gọn Action-IR khoanh vùng phạm vi 8 bước quanh nút kích hoạt, thứ hai là độ lệch chú ý theo đường đi ngắn nhất giữ nguyên khoảng cách ngắn từ Catalog tới Script, và thứ ba là hàm phạt đơn điệu trong lúc huấn luyện ngăn điểm rủi ro bị tụt khi ghép thêm nhánh trang sạch."
      },
      {
        "en": "The reason one borderline graph slips from 217 down to 216 at seed 42's fixed threshold is that Softmax attention still normalizes over all retained nodes up to the 200-node cap, and the 29-feature file summary branch still sees larger page and object totals. At a matched 0.5 percent false-positive threshold, the five-seed average is 99.63 percent, hitting a full 218 out of 218 on seeds 43 and 45.",
        "vi": "Sở dĩ vẫn có đúng một mẫu nằm sát ngưỡng dịch nhẹ từ 217 xuống 216 ở seed 42 là vì hàm Softmax vẫn tính tổng chuẩn hóa trên toàn bộ số đỉnh giữ lại tới trần 200 đỉnh, đồng thời nhánh đặc trưng tổng quan tệp 29 chiều vẫn nhìn thấy tổng số trang và tổng số đối tượng tăng lên. Nếu xét ở cùng mức báo nhầm đối sánh 0,5%, trung bình 5 seed đạt tới 99,63%, trong đó seed 43 và 45 bắt trọn cả 218 mẫu."
      },
      {
        "en": "Achieving strict 100 percent algebraic invariance would require hard negative-infinity masks outside the causal cone plus non-negative constraints on additive count features, which I note as a concrete next step in Future Work.",
        "vi": "Để đạt bất biến đại số tuyệt đối 100% thì cần chặn mặt nạ âm vô cực cứng cho mọi đỉnh nằm ngoài vùng nhân quả kết hợp ràng buộc trọng số không âm trên các đặc trưng đếm cộng dồn, hướng cải tiến này em đã ghi rõ trong phần Hướng phát triển ạ."
      }
    ]
  },
  {
    "id": "q5",
    "code": "Q5",
    "thesisPdfPage": 43,
    "thesisPdfPageVi": 43,
    "refLabel": "Chapter 2 · Table 6 & Chapter 3 · Table 17",
    "questionEn": "How does empirical attachment bootstrapping over 236 real benign training filespec nodes eliminate arXiv LaTeX false positives compared with unbootstrapped augmentation?",
    "questionVi": "Kỹ thuật lấy mẫu thực nghiệm trên 236 đỉnh filespec sạch thật trong tập huấn luyện loại bỏ báo nhầm trên gói bài báo LaTeX arXiv như thế nào so với tăng cường dữ liệu chưa lấy mẫu?",
    "intuitionVi": "Bài báo arXiv đính kèm tệp `.tex`/`.bib` dưới dạng đỉnh filespec (loại 7) nối bằng cạnh tham chiếu thường (mã 7). Ở thí nghiệm cắt bỏ thành phần Bảng 17, nếu tạo nút đính kèm giả rỗng đặc trưng nối vào cạnh hành động (mã 5) thì bị lệch hẳn với thực tế nên báo nhầm cả 10/10 gói arXiv; khi lấy mẫu trực tiếp từ 236 nút đính kèm sạch có thật trên đúng cạnh mã 7, báo nhầm giảm từ 10 xuống 0 mà không tốn thêm tham số nào.",
    "segments": [
      {
        "en": "When researchers upload LaTeX bundles to arXiv, embedded source and bibliography files appear in the PDF graph as filespec nodes of type 7. Looking across my training split, all 236 genuine benign filespec nodes attach through ordinary reference edges carrying edge code 7.",
        "vi": "Dạ trên kho bài báo khoa học arXiv, các gói tài liệu LaTeX thường nhúng kèm tệp mã nguồn và danh mục tài liệu tham khảo dưới dạng nút filespec loại 7. Khi thống kê trên tập huấn luyện, em thấy cả 236 nút filespec sạch ngoài đời thật đều được nối qua cạnh tham chiếu thông thường mang mã số 7."
      },
      {
        "en": "In the ablation study in Section 3.5, when an earlier augmentation pasted zeroed-out dummy attachment vectors onto action edges of code 5, that mismatch taught the network the wrong pattern and caused all 10 arXiv LaTeX test bundles to trigger false alarms.",
        "vi": "Trong thí nghiệm cắt bỏ thành phần ở Mục 3.5, nếu mình tạo tăng cường dữ liệu bằng các vector đính kèm giả rỗng đặc trưng rồi lại gắn lên cạnh hành động mã 5, sự sai khác đó làm mô hình học lệch và dẫn tới báo nhầm cả 10 gói bài báo arXiv kiểm thử."
      },
      {
        "en": "Sampling with replacement directly from those 236 real benign filespec vectors on code-7 reference edges matches the real document structure and drops arXiv false alarms from 10 down to zero without adding a single model parameter.",
        "vi": "Khi đổi sang lấy mẫu trực tiếp từ đúng 236 vector đính kèm sạch có thật và nối đúng bằng cạnh tham chiếu mã 7 như ngoài thực tế, hiện tượng lệch phân phối biến mất hoàn toàn, kéo số ca báo nhầm arXiv từ 10 xuống 0 mà không cần tăng thêm bất kỳ tham số nào cho mạng ạ."
      }
    ]
  },
  {
    "id": "q6",
    "code": "Q6",
    "thesisPdfPage": 60,
    "thesisPdfPageVi": 59,
    "refLabel": "Chapter 3 · Fig. 20, Table 23 & Table C.1",
    "questionEn": "Since Temperature Scaling already lowers ECE to 0.001595 (T* = 1.12551), why is class-conditional Mondrian Conformal Prediction still necessary?",
    "questionVi": "Khi Temperature Scaling đã kéo sai số hiệu chuẩn ECE xuống 0,001595 (T* = 1,12551), vì sao hệ thống vẫn cần thêm dự đoán Mondrian Conformal theo từng lớp?",
    "intuitionVi": "Temperature Scaling chỉ làm mượt xác suất trung bình trên dữ liệu quen thuộc và vẫn ép cắt ngưỡng phải chọn ngay sạch hoặc độc. Mondrian Conformal bảo chứng tỷ lệ sai 1% trên mẫu hữu hạn cho từng lớp riêng biệt, và biết nói 'chưa chắc chắn' (trả về tập 2 nhãn hoặc tập rỗng) khi gặp tệp giáp ranh hoặc mã độc biến đổi lạ: đúng 100% trên 1.980 ca chắc chắn, duyệt sạch 99,63% tệp ngoài nguồn (nhầm 0,20%) và tách được 29 cụm mã độc mới sang rà soát.",
    "segments": [
      {
        "en": "They solve two different problems at deployment time. Temperature Scaling makes average probabilities better calibrated on familiar data, but it still gives a single number that forces a hard yes-or-no cut even when a file looks unusual.",
        "vi": "Dạ hai bước này giải quyết hai bài toán khác nhau khi đưa vào vận hành ạ. Temperature Scaling giúp làm chuẩn lại xác suất trung bình trên dữ liệu quen thuộc, nhưng đầu ra của nó vẫn chỉ là một con số đơn lẻ, buộc hệ thống phải cắt ngưỡng phán ngay sạch hoặc độc kể cả khi gặp tệp rất lạ."
      },
      {
        "en": "Class-conditional Mondrian Conformal adds a finite-sample one-percent error guarantee separately for benign and malicious traffic, and just as important, lets the gateway abstain cleanly by returning a two-label set on borderline files or an empty set under distribution shift.",
        "vi": "Trong khi đó, Mondrian Conformal tính ngưỡng riêng cho từng lớp để bảo đảm tỷ lệ sai không vượt quá 1% trên mẫu hữu hạn, và quan trọng hơn là cho phép cổng kiểm soát khoanh lại các ca chưa chắc chắn bằng tập hai nhãn khi tệp nằm giáp ranh hoặc tập rỗng khi dữ liệu biến đổi khác lạ."
      },
      {
        "en": "In practice, that gives 100 percent accuracy across all 1,980 confident internal verdicts, clears 99.63 percent of 3,558 external clean PDFs with just 0.20 percent false alerts, and catches 29 drifted wild malware clusters for secondary review.",
        "vi": "Thực tế đo đạc cho thấy cơ chế này đạt độ chính xác 100% trên cả 1.980 tệp kết luận rõ ràng ở tập nội bộ, duyệt qua tự động 99,63% trên 3.558 tệp sạch ngoài nguồn với tỷ lệ nhầm chỉ 0,20%, đồng thời giữ lại được 29 cụm mã độc biến đổi lạ để chuyển sang kiểm tra bước hai ạ."
      }
    ]
  },
  {
    "id": "q7",
    "code": "Q7",
    "thesisPdfPage": 58,
    "thesisPdfPageVi": 58,
    "refLabel": "Chapter 3 · Table 17 & Algs. B.1/B.2",
    "questionEn": "What happens if an attacker corrupts the XRef table or crafts malformed PDF syntax so parsers cannot construct an object graph?",
    "questionVi": "Điều gì xảy ra nếu kẻ tấn công cố tình phá hỏng bảng mục lục XRef hoặc tạo cú pháp PDF lỗi khiến bộ đọc không dựng được đồ thị đối tượng?",
    "intuitionVi": "Không sập và cũng không bị mù nhờ 2 lớp: (1) 3 thư viện pypdf, QPDF, MuPDF chạy trong RAM có trần 45 giây / 1,5 GB bắt gọn ngoại lệ và lấy chính sự bất đồng giữa 3 trình đọc làm dấu hiệu nghi vấn; (2) nếu không dựng được đồ thị, mặt nạ khả dụng tự khóa nhánh đồ thị và chuyển sang nhánh 29 đặc trưng cấp tệp; ở Bảng 17 dù che sạch cả hai nhánh đồ thị vẫn bắt được 217/219 mẫu độc (99,09%), 0 ca sập trên gần 48.000 tệp.",
    "segments": [
      {
        "en": "The scanner neither crashes nor goes blind, because I built fallback protection into both extraction and neural fusion.",
        "vi": "Dạ khi đó bộ quét sẽ không bị sập và cũng không bị mù, vì em đã thiết kế sẵn cơ chế dự phòng ở cả khâu đọc tệp lẫn khâu hợp nhất trong mạng nơ-ron ạ."
      },
      {
        "en": "First, at the extraction layer, pypdf, QPDF, and MuPDF run in memory inside strict 45-second and 1.5-gigabyte budgets. If a file has a broken XRef table, exceptions are caught cleanly and any disagreement among the three parsers is recorded as an evasion signal rather than crashing the worker.",
        "vi": "Thứ nhất, ở tầng trích xuất, cả ba thư viện pypdf, QPDF và MuPDF đều chạy trong RAM dưới giới hạn 45 giây và 1,5 gigabyte. Nếu tệp cố tình phá hỏng bảng XRef, lỗi ngoại lệ được bắt gọn và chính sự lệch nhau giữa ba trình đọc lại được ghi nhận thành dấu hiệu lẩn tránh chứ không làm sập tiến trình."
      },
      {
        "en": "Second, if no object graph can be built at all, an availability mask zeroes out the graph gates and shifts scoring smoothly to the 29-feature file-level branch, which deliberately excludes parser-error flags so it can't cheat via shortcuts. Even when we forcefully hide both graph branches under noise in Table 17, the model still catches 217 of 219 threats (99.09 percent), with zero crashes across nearly 48,000 tested PDFs.",
        "vi": "Thứ hai, trong trường hợp tệp hỏng nặng đến mức không dựng nổi đồ thị, mặt nạ khả dụng sẽ tự đóng nhánh đồ thị về 0 và chuyển toàn bộ phán quyết sang nhánh 29 đặc trưng cấp tệp (nhánh này đã chủ động bỏ cờ báo lỗi parser để tránh học mẹo). Ngay cả trong thí nghiệm khắc nghiệt ở Bảng 17 khi cố tình che cả hai nhánh đồ thị kèm nhiễu, mô hình vẫn bắt được 217 trong 219 mẫu độc (99,09%), và thực tế chạy qua gần 48.000 tệp chưa từng sập một tiến trình nào ạ."
      }
    ]
  },
  {
    "id": "q8",
    "code": "Q8",
    "thesisPdfPage": 35,
    "thesisPdfPageVi": 35,
    "refLabel": "Chapter 2 · Sec. 2.3.2, Chapter 3 · Sec. 3.6.3 & Appendix C · Table C.3",
    "questionEn": "Why integrate the 28 semantic indicators (JS AST, lexical URI, QR) inside PDF-TransGraph via cross-attention rather than relying on standalone static signature rules, and how does this affect false alarms on the 3,127-PDF archive?",
    "questionVi": "Vì sao đề tài tích hợp 28 chỉ số ngữ nghĩa (AST JavaScript, từ vựng URI, mã QR) vào bên trong PDF-TransGraph qua chú ý chéo thay vì dùng bộ quét chữ ký tĩnh độc lập, và điều này giảm báo nhầm trên kho 3.127 tệp ra sao?",
    "intuitionVi": "Luật chữ ký tĩnh độc lập cứ thấy từ khóa `/JS`, `/EmbeddedFile` hay địa chỉ IP/URL là báo động mà không biết ngữ cảnh tài liệu (tài liệu chuẩn RFC thường in IP ví dụ, bài báo arXiv đính kèm mã nguồn LaTeX), nên báo nhầm tới 385/3.127 tệp (12,31%). Đưa 28 chỉ số ngữ nghĩa vào học chung qua chú ý chéo với đồ thị giúp mô hình tự cân nhắc ngữ cảnh, kéo báo nhầm giảm 98,18% xuống còn 7/3.127 tệp (0,22%) mà vẫn bắt đủ 68/68 mẫu kiểm chứng và 100% mã độc có khóa kích hoạt.",
    "segments": [
      {
        "en": "Standalone signature rules fire whenever they see a script tag, an embedded file, or an IP address pattern, with no awareness of document structure. On my 3,127 clean archive PDFs from RFC Editor, arXiv, NIST, NASA, and government standards, standalone static rules produced 385 false alarms (12.31 percent), simply because networking RFCs print example IP addresses and arXiv papers bundle LaTeX source files.",
        "vi": "Dạ các bộ luật chữ ký tĩnh độc lập thường cứ hễ thấy thẻ script, tệp nhúng hay mẫu địa chỉ IP và URL là bật cảnh báo ngay mà không hiểu ngữ cảnh cấu trúc của tài liệu. Thực tế khi quét trên 3.127 tài liệu sạch lấy từ RFC Editor, arXiv, NIST, NASA và các kho tiêu chuẩn kỹ thuật, bộ luật tĩnh độc lập báo nhầm tới 385 tệp (chiếm 12,31%), chỉ vì tài liệu chuẩn mạng RFC hay in địa chỉ IP minh họa còn bài báo arXiv thì đính kèm mã nguồn LaTeX."
      },
      {
        "en": "Instead of bolting hard if-then rules onto the outside of the classifier, I represent 28 JavaScript AST, lexical URL, QR, and parser-mismatch signals as a continuous vector that interacts directly with the graph embeddings through cross-attention inside a single calibrated network.",
        "vi": "Thay vì chắp thêm các luật if-else cứng ở bên ngoài, em biểu diễn 28 dấu hiệu từ cây cú pháp JavaScript, từ vựng URL, mã QR và độ lệch trình đọc thành một vector số liên tục, cho tương tác trực tiếp với biểu diễn đồ thị qua tầng chú ý chéo ngay bên trong một mạng nơ-ron hiệu chuẩn duy nhất."
      },
      {
        "en": "Because the model weighs those semantic cues alongside object-graph reachability and document context, archive false alarms drop by 98.18 percent, from 385 down to just 7 out of 3,127 files (0.22 percent), while still matching all 68 live control checks and catching 100 percent of wild active triggers.",
        "vi": "Nhờ mô hình cân nhắc các dấu hiệu ngữ nghĩa này đặt trong mối liên hệ với đường đi trên đồ thị đối tượng và cấu trúc chung của văn bản, số ca báo nhầm trên kho lưu trữ giảm tới 98,18%, từ 385 tệp xuống chỉ còn 7 trong 3.127 tệp (0,22%), mà vẫn đúng tuyệt đối trên cả 68 mẫu kiểm chứng trực tiếp và bắt trọn 100% mẫu mã độc có khóa kích hoạt ngoài thực tế ạ."
      }
    ]
  },
  {
    "id": "q9",
    "code": "Q9",
    "thesisPdfPage": 85,
    "thesisPdfPageVi": 84,
    "refLabel": "Appendix B · Alg. B.4 & Table C.4",
    "questionEn": "Why perform in-place pikepdf CDR instead of rasterizing PDF pages into flat images?",
    "questionVi": "Vì sao mô-đun CDR làm sạch trực tiếp trên tệp gốc bằng pikepdf thay vì chuyển toàn bộ trang PDF sang ảnh phẳng?",
    "intuitionVi": "Biến cả cuốn PDF thành ảnh phẳng sẽ làm mất chữ bôi đen tìm kiếm được, nhòe phông vector, mất liên kết mục lục và phình dung lượng. Khử độc trực tiếp bằng pikepdf chỉ cắt bỏ đúng các khóa thực thi độc hại, giữ nguyên chữ và bố cục (khoảng 99% dung lượng, SSIM = 1,00), rồi kiểm tra lại phông, bộ giải mã ảnh, mã QR và quét ONNX lại từ đầu phải đạt sạch chắc chắn mới mở cho tải về.",
    "segments": [
      {
        "en": "Flattening every page into a bitmap wipes out selectable and searchable text, blurs vector fonts, breaks internal table-of-contents links, and often bloats file size.",
        "vi": "Dạ nếu chuyển toàn bộ các trang PDF thành ảnh phẳng thì người dùng sẽ mất hoàn toàn khả năng bôi đen hay tìm kiếm văn bản, chữ vector bị vỡ nét, hỏng hết mục lục nội bộ và dung lượng tệp bị phình to lên nhiều."
      },
      {
        "en": "By modifying the PDF object tree in place with pikepdf under strict traversal limits, my CDR module strips out only dangerous actions like OpenAction, JavaScript, XFA, Launch, GoToR, 3D, and untrusted external URIs, while keeping roughly 99 percent of the original bytes and an exact 1.00 page-appearance score.",
        "vi": "Ngược lại, cách làm sạch trực tiếp trên cây đối tượng bằng pikepdf chỉ cắt bỏ đúng các thành phần nguy hiểm như OpenAction, JavaScript, XFA, Launch, GoToR, 3D và các đường dẫn ngoài đáng ngờ, nên vẫn giữ nguyên khoảng 99% dung lượng gốc cùng diện mạo trang đạt đúng SSIM 1,00."
      },
      {
        "en": "To make sure nothing risky slips through, every disarmed file must pass a strict post-cleaning safety check that re-verifies fonts, JBIG2 and JPX image streams, polyglot headers, and QR codes, followed by a fresh ONNX rescan confirming a confident benign verdict before the download unlocks.",
        "vi": "Để bảo đảm an toàn không kém gì cách xuất ra ảnh, mọi tệp sau khi gỡ khóa độc đều phải đi qua một bước kiểm tra bắt buộc nhằm rà lại phông chữ, luồng giải mã ảnh JBIG2/JPX, cấu trúc ghép tệp và mã QR, rồi quét lại bằng ONNX từ đầu; chỉ khi kết quả xác nhận chắc chắn an toàn thì hệ thống mới mở cho phép tải về ạ."
      }
    ]
  },
  {
    "id": "q10",
    "code": "Q10",
    "thesisPdfPage": 67,
    "thesisPdfPageVi": 66,
    "refLabel": "Chapter 3 · Tables 22 & 23 & Table D.2",
    "questionEn": "Can this system deploy directly on CPU-only university, enterprise, or e-government mail gateways without GPU acceleration?",
    "questionVi": "Hệ thống này có thể triển khai trực tiếp trên cổng thư trường học, doanh nghiệp hoặc dịch vụ công chỉ có CPU mà không cần GPU không?",
    "intuitionVi": "Chạy trực tiếp tốt trên máy chủ chỉ có CPU: không cần cài GPU hay PyTorch, cả 3 tệp ONNX chỉ nặng 7,62 MB (+22,33 MB RAM), khởi tạo 178,8 ms; phần suy luận mạng + Conformal chỉ tốn 3,87 ms (2,65% thời gian quét); quét tệp trung vị 134,4 ms, lọc email sạch 144,6 ms, khử độc + quét lại 418,5 ms, đạt công suất 5,03 tệp/giây (~18.000 tệp/giờ) trên 4 luồng Core i5.",
    "segments": [
      {
        "en": "Yes, right out of the box. I designed the runtime package specifically for standard CPU servers, with no GPU hardware and no PyTorch dependency needed in production.",
        "vi": "Dạ hoàn toàn chạy trực tiếp được ngay ạ, vì ngay từ đầu em đã đóng gói phần vận hành hướng tới máy chủ CPU thông thường, không cần card GPU và cũng không cần cài thư viện nặng PyTorch."
      },
      {
        "en": "On a desktop-class Intel Core i5-14400F CPU, all three ONNX files take up just 7.62 megabytes on disk, cold-start in 178.8 milliseconds, and add 22.33 megabytes of RAM. Main backbone inference takes 1.662 milliseconds, and running all three ONNX models plus Conformal calibration totals 3.87 milliseconds, or 2.65 percent of total scan time.",
        "vi": "Đo thực tế trên chip Intel Core i5-14400F, cả ba tệp mô hình ONNX chỉ chiếm tổng cộng 7,62 megabyte ổ cứng, nạp lần đầu mất 178,8 mili-giây và dùng thêm 22,33 megabyte RAM. Mạng chính chạy mất 1,662 mili-giây, còn gộp cả ba mạng ONNX kèm bước tính Conformal cũng chỉ hết 3,87 mili-giây, tức mới chiếm 2,65% tổng thời gian quét một tệp."
      },
      {
        "en": "End to end, median latency is 134.4 milliseconds per PDF, 144.6 milliseconds for a clean email attachment, and 418.5 milliseconds for full in-place disarming plus rescanning, sustaining 5.03 PDFs per second on four CPU workers, or over 18,000 attachments an hour.",
        "vi": "Tính trọn quy trình từ lúc đọc byte đến lúc ra kết quả, độ trễ trung vị là 134,4 mili-giây mỗi tệp PDF, 144,6 mili-giây với thư điện tử sạch, và 418,5 mili-giây nếu tính cả khử độc kèm quét kiểm tra lại; đạt thông lượng 5,03 tệp mỗi giây trên bốn luồng CPU, tương đương hơn 18.000 tệp đính kèm mỗi giờ ạ."
      }
    ]
  },
  {
    "id": "q11",
    "code": "Q11",
    "thesisPdfPage": 65,
    "thesisPdfPageVi": 64,
    "refLabel": "Chapter 1 · Sec. 1.2.4, Chapter 2 · Sec. 2.4.1 & Chapter 3 · Sec. 3.6.4",
    "questionEn": "How does the system achieve 1.66 ms neural inference and 134.4 ms end-to-end CPU scanning fairly from algorithmic design rather than hardware tricks, and how does it compare with external detection paradigms?",
    "questionVi": "Hệ thống đạt tốc độ 1,66 ms suy luận và 134,4 ms quét đầu-cuối trên CPU công bằng từ thiết kế thuật toán ra sao thay vì mẹo phần cứng, và so sánh thế nào với các hướng tiếp cận khác?",
    "intuitionVi": "Nhanh hoàn toàn nhờ 5 thiết kế thuật toán đo trên cùng một CPU (không dùng GPU, không giảm độ chính xác lượng tử hóa, không bỏ bớt tệp): (1) giới hạn 200 đỉnh ưu tiên giữ ma trận tự chú ý tối đa 40.000 cặp; (2) 23 đặc trưng cấu trúc tính tức thì thay vì chạy BERT trên từng nút; (3) đồ thị tĩnh ONNX Opset 17 không rẽ nhánh nhanh hơn PyTorch 3,31 lần (sai số < 2,86e-6); (4) lấy trọng số định vị w_i ngay trong 1 lượt đọc không cần tính ngược đạo hàm; (5) không tốn vài giây mở máy ảo sandbox.",
    "segments": [
      {
        "en": "Every bit of that speed comes from algorithmic complexity choices measured fairly on the same CPU, with no GPU offload, no lossy quantization tricks, and no skipped files.",
        "vi": "Dạ toàn bộ tốc độ đó đều đến từ việc giảm độ phức tạp thuật toán và đo công bằng trên cùng một CPU: không dùng GPU trợ lực, không nén giảm độ chính xác số thực và không bỏ qua bước đọc nào ạ."
      },
      {
        "en": "Specifically, five design decisions keep it fast: capping priority graphs at 200 nodes limits self-attention to at most 40,000 pairs; using constant-time 23-feature structural descriptors avoids spending hundreds of milliseconds running language models on passive font objects; compiling a branch-free Opset 17 ONNX graph runs 3.31 times faster than PyTorch while matching float32 outputs within 2.86e-6; reading top-k suspicious objects straight from w_i avoids a backward gradient pass; and running statically avoids multi-second VM sandbox boot times.",
        "vi": "Cụ thể có năm lựa chọn thiết kế tạo ra hiệu năng này: thứ nhất, khóa đồ thị ưu tiên ở tối đa 200 đỉnh giúp giới hạn phép tự chú ý bậc hai ở mức nhiều nhất 40.000 cặp; thứ hai, dùng 23 đặc trưng cấu trúc tính trong thời gian hằng số giúp tránh mất hàng trăm mili-giây chạy mô hình ngôn ngữ lên các nút phông chữ vô hại; thứ ba, xuất sang đồ thị tĩnh ONNX Opset 17 không rẽ nhánh chạy nhanh gấp 3,31 lần PyTorch mà sai lệch số thực chưa tới 2,86e-6; thứ tư, lấy luôn trọng số w_i trong một lượt chạy thẳng nên không tốn lượt lan truyền ngược tính đạo hàm; và thứ năm là phân tích tĩnh hoàn toàn nên không mất hàng giây khởi động máy ảo sandbox."
      },
      {
        "en": "Compared against other paradigms in Section 3.6.4, flat rules and GBDT trees score slightly faster once features are extracted, but their recall drops to 26.15 to 89.91 percent under page grafting and they offer neither object localization nor disarming, whereas sandboxes and per-node language-model GNNs take hundreds of milliseconds to several seconds per file. PDF-TransGraph brings grafting resistance, calibrated confidence, localization, and disarming together in 134.4 milliseconds.",
        "vi": "Khi đặt cạnh các hướng tiếp cận khác ở Mục 3.6.4, luật tĩnh hay cây quyết định GBDT tuy chấm điểm nhỉnh hơn đôi chút nhưng lại tụt độ nhạy xuống còn 26,15% đến 89,91% khi tệp bị ghép trang và không hỗ trợ chỉ vị trí nút độc hay khử độc; còn hướng mở sandbox hoặc gắn mô hình ngôn ngữ lên từng đỉnh đồ thị đều tốn hàng trăm mili-giây tới vài giây cho mỗi tệp. PDF-TransGraph cân bằng được cả độ bền chống ghép trang, đo độ tin cậy, định vị đối tượng và khử độc gói gọn trong 134,4 mili-giây ạ."
      }
    ]
  },
  {
    "id": "q12",
    "code": "Q12",
    "thesisPdfPage": 88,
    "thesisPdfPageVi": 87,
    "refLabel": "Appendix C · Table C.5 & Live Terminal",
    "questionEn": "How can the Committee verify that all five-seed runs and the air-gapped 3,127-PDF benign and 1,600-PDF wild malware scans were genuinely executed rather than estimated?",
    "questionVi": "Hội đồng có thể kiểm chứng bằng cách nào rằng toàn bộ kết quả 5 seed cùng hai đợt quét ngắt mạng 3.127 PDF sạch và 1.600 PDF mã độc đều được chạy thật chứ không phải ước lượng?",
    "intuitionVi": "Mọi con số trên bảng và biểu đồ đều đọc tự động bằng code từ các tệp kết quả JSON lưu trong `reports/experiments/`, có ghi mã băm SHA-256 đủ 64 ký tự ở Bảng C.5. Các đợt quét trong máy ảo REMnux đều có file nhật ký `vmware.log` ghi rõ card mạng ảo đã ngắt hoàn toàn (0 kết nối mạng), và trên máy thuyết trình em có mở sẵn cửa sổ PowerShell để bật đối chiếu trực tiếp bất kỳ lúc nào.",
    "segments": [
      {
        "en": "Every table and chart in the thesis is generated directly by script from saved JSON experiment logs under reports/experiments/, and each artifact is listed with its full 64-character SHA-256 hash in Appendix C, Table C.5.",
        "vi": "Dạ toàn bộ bảng số liệu và biểu đồ trong cuốn luận văn đều được sinh tự động bằng mã nguồn từ các tệp kết quả JSON lưu trong thư mục reports/experiments/, mỗi tệp đều được đối chiếu bằng mã băm SHA-256 đủ 64 ký tự tại Phụ lục C, Bảng C.5 ạ."
      },
      {
        "en": "For the external audits (the 3,127 clean archive PDFs, the 1,600 MalwareBazaar samples from 2020 to 2026, and the 4,727-file Tier-2 OCR extraction), every batch ran inside an offline REMnux VM where the hypervisor's vmware.log confirms the virtual network adapter remained disconnected throughout execution.",
        "vi": "Riêng với các đợt quét dữ liệu thực tế bên ngoài, gồm 3.127 tệp lưu trữ sạch, 1.600 mẫu mã độc MalwareBazaar giai đoạn 2020–2026 và đợt trích xuất ảnh OCR Tầng 2 trên 4.727 tệp, tất cả đều chạy trong máy ảo REMnux đã ngắt mạng hoàn toàn, có kèm nhật ký vmware.log của trình ảo hóa xác nhận card mạng không phát sinh bất kỳ kết nối nào trong suốt lúc chạy."
      },
      {
        "en": "I also have a PowerShell window open right on this laptop so we can inspect any raw five-seed JSON summary, REMnux scan log, Tier-2 record, or ONNX timing receipt live if the committee would like to check.",
        "vi": "Ngay trên máy thuyết trình hôm nay em cũng mở sẵn cửa sổ PowerShell; nếu Quý Thầy Cô muốn kiểm tra bất kỳ tệp kết quả 5 seed, nhật ký quét trên REMnux hay bản ghi đo tốc độ ONNX nào, em có thể mở đối chiếu trực tiếp ngay trên màn hình ạ."
      }
    ]
  },
  {
    "id": "q13",
    "code": "Q13",
    "thesisPdfPage": 70,
    "thesisPdfPageVi": 69,
    "refLabel": "Chapter 2 · Sec. 2.7 & Chapter 3 · Sec. 3.3.2, Sec. 3.6.5, Table 23",
    "questionEn": "How does the optional Tier-2 ONNX OCR and hosted LLM cascade defend against prompt injection, hallucinations, and sandbox costs while keeping benign false alarms low?",
    "questionVi": "Tầng 2 tùy chọn kết hợp ONNX OCR và bộ định tuyến LLM phòng chống tiêm lệnh (prompt injection), ảo giác mô hình và tránh chi phí sandbox cồng kềnh bằng cách nào mà vẫn giữ báo nhầm sạch thấp?",
    "intuitionVi": "Tầng 2 chỉ bọc thêm bên ngoài Tầng 1 đã đóng băng (92,20% tệp sạch thoát ngay từ Tầng 1, không tốn sandbox hay gọi LLM). Để chống tiêm lệnh (prompt injection) và báo nhầm do ảo giác, có 4 chốt chặn: (1) lọc ký tự điều khiển và nhốt chữ OCR vào khung rào mã ngẫu nhiên (nonce) cấm làm theo lệnh trong văn bản; (2) gọi JSON chuẩn ở temperature = 0; (3) chỉ cho phép nâng lên độc hại khi độ tự tin >= 0,78 VÀ có bằng chứng tĩnh khách quan đi kèm (URL lạ, mã QR, số điện thoại mồi...); (4) hễ lỗi mạng hay quá hạn sẽ tự quay về kết quả Tầng 1.",
    "segments": [
      {
        "en": "First, Tier-2 never replaces the frozen Tier-1 ONNX model; it sits strictly on the side as an optional filter for ambiguous files. Because 92.20 percent of clean archive PDFs clear immediately at Tier-1 (with only 2.01 percent needing local ONNX OCR and 7.80 percent reaching Tier-2), a gateway avoids spinning up heavy sandboxes or paying LLM latency on normal traffic.",
        "vi": "Dạ trước hết Tầng 2 không thay thế mô hình ONNX Tầng 1 mà chỉ đóng vai trò lớp kiểm tra bổ sung tùy chọn cho những tệp có dấu hiệu nghi vấn. Nhờ 92,20% tệp sạch được duyệt xong ngay từ Tầng 1 (chỉ có 2,01% cần chạy ONNX OCR cục bộ và 7,80% đi tới Tầng 2), hệ thống không phải mở máy ảo sandbox nặng nề và cũng không tốn thời gian chờ LLM trên luồng tài liệu bình thường."
      },
      {
        "en": "To block prompt injection and hallucinated alerts, I enforce four safeguards: extracted PDF and OCR text is stripped of control characters and fenced inside random nonce tags with explicit rules to treat it purely as untrusted data; every call is stateless in strict JSON mode at temperature zero; escalating a file to malicious requires at least 0.78 confidence backed by concrete static evidence like an untrusted URL, QR payload, or callback phone lure; and any timeout or schema error falls back safely to the Tier-1 verdict.",
        "vi": "Để chặn tấn công tiêm lệnh (prompt injection) trong nội dung PDF và tránh cảnh báo ảo giác từ LLM, em đặt bốn chốt bảo vệ: một là lọc bỏ ký tự điều khiển và nhốt toàn bộ văn bản trích xuất vào cặp thẻ đánh dấu ngẫu nhiên (nonce) kèm chỉ dẫn chỉ xem đây là dữ liệu thô, không làm theo mệnh lệnh bên trong; hai là gọi không lưu phiên ở chế độ khung JSON cố định với temperature bằng 0; ba là chỉ cho phép nâng cảnh báo lên độc hại khi điểm tự tin đạt từ 0,78 trở lên và phải đi kèm bằng chứng tĩnh cụ thể như tên miền lạ, mã QR hoặc số điện thoại dụ gọi lại; và bốn là nếu mạng lỗi hay quá thời gian chờ thì tự động giữ nguyên phán quyết an toàn của Tầng 1."
      },
      {
        "en": "Across all 4,727 real PDFs tested, those safeguards kept benign false positives at 8 out of 3,127 files (0.26 percent, with zero extra false-positive TLSH clusters), while lifting wild malware recall to 68.38 percent at a 0.9126 ROC-AUC and catching my image-only fake invoice in 3.07 seconds on CPU.",
        "vi": "Thử nghiệm trên toàn bộ 4.727 tệp PDF thực tế cho thấy bốn chốt chặn này giữ tỷ lệ báo nhầm tệp sạch ở mức 8 trong 3.127 tệp (0,26%, không phát sinh thêm cụm TLSH báo nhầm nào), đồng thời nâng độ nhạy trên mã độc thực tế lên 68,38% với ROC-AUC 0,9126 và bắt gọn mẫu hóa đơn lừa đảo thuần hình ảnh trong 3,07 giây trên CPU ạ."
      }
    ]
  },
  {
    "id": "q14",
    "code": "Q14",
    "thesisPdfPage": 47,
    "thesisPdfPageVi": 47,
    "refLabel": "Chapter 1 · Table 3, Chapter 3 · Sec. 3.1–3.2, Tables 8–16 & Appendix C · Table C.5",
    "questionEn": "Where do all dataset cohorts and peer-model baseline numbers on the slides come from, and which figures are re-evaluated versus cited from prior papers?",
    "questionVi": "Toàn bộ dữ liệu và số liệu so sánh các mô hình đối chứng trên slide được lấy từ đâu, đâu là số liệu tự huấn luyện lại trên cùng tập và đâu là trích dẫn từ bài báo gốc?",
    "intuitionVi": "Tách bạch tuyệt đối 2 nhóm để không bao giờ trộn số liệu khác tập dữ liệu: (1) Bảng định tính ở Slide 5 trích dẫn trực tiếp 5 bài báo hội nghị hạng A (Carmony NDSS'16 [16], Chen USENIX'20 [20], TRANSCENDENT S&P'22 [21], VAPD USENIX'25 [23], PDFObj2Vec CCS'25 [24]); (2) Mọi bộ dữ liệu đều lấy từ kho công khai chuẩn (Contagio [45], Zenodo [29], DARPA SafeDocs [32], RIT-PDFMal-2026 [13], veraPDF, arXiv/RFC/NIST/NASA, MalwareBazaar 2020–26), và 100% con số thực nghiệm của MLP, XGBoost [27], LightGBM [28], GIN [31], Luật tĩnh [8] đều do chính em tự train và chạy trên đúng cùng phân vùng TLSH >= 31 khóa SHA-256 ở Bảng C.5.",
    "segments": [
      {
        "en": "I appreciate that question. I strictly separate qualitative literature background from quantitative model benchmarks so no numbers are ever mixed across incompatible paper datasets. On Slide 5, the qualitative capability matrix cites five peer-reviewed primary studies directly: Carmony et al. at NDSS 2016 [16], Chen et al. at USENIX Security 2020 [20], TRANSCENDENT at IEEE S&P 2022 [21], VAPD at USENIX Security 2025 [23], and PDFObj2Vec at ACM CCS 2025 [24].",
        "vi": "Dạ em rất trân trọng câu hỏi này ạ. Trong luận văn và trên bộ slide v54, em tách bạch tuyệt đối giữa bảng đối chiếu đặc tính từ bài báo gốc và số liệu thực nghiệm định lượng trên cùng tập dữ liệu, tuyệt đối không lấy con số độ chính xác từ các bài báo chạy trên tập khác nhau ghép vào so sánh chéo. Cụ thể ở Slide 5, bảng định tính trích dẫn trực tiếp năm công trình bình duyệt hàng đầu: Carmony tại NDSS 2016 [16], Chen tại USENIX Security 2020 [20], TRANSCENDENT tại IEEE S&P 2022 [21], VAPD tại USENIX Security 2025 [23] và PDFObj2Vec tại ACM CCS 2025 [24]."
      },
      {
        "en": "Every dataset on Slide 13 comes from verifiable public repositories: 24,337 records from RIT-PDFMal-2026 [13] in IEEE Access 2026 for split-leakage verification; 42,875 unique-SHA-256 internal PDFs compiled from Contagio [45], Zenodo [29], and DARPA SafeDocs [32] clustered at TLSH distance at least 31 [46]; 4,318 external clean PDFs from veraPDF, Mozilla PDF.js, NapierOne, RFC Editor, arXiv, NIST, NASA, the Federal Register, and the U.S. Copyright Office; plus 1,600 wild 2020-to-2026 PDFs from abuse.ch MalwareBazaar.",
        "vi": "Về nguồn dữ liệu ở Slide 13, mọi tập mẫu đều có xuất xứ công khai, kiểm chứng được: 24.337 bản ghi từ bộ chuẩn RIT-PDFMal-2026 [13] trên IEEE Access 2026 để kiểm tra rò rỉ phân tách; 42.875 tệp PDF nội bộ duy nhất theo SHA-256 tổng hợp từ Contagio [45], Zenodo [29] và DARPA SafeDocs [32] gom cụm chống trùng gần TLSH tối thiểu 31 [46]; 4.318 tệp sạch ngoài nguồn từ veraPDF, Mozilla PDF.js, NapierOne, RFC Editor, arXiv, NIST, NASA, Federal Register và Văn phòng Bản quyền Hoa Kỳ; cùng 1.600 mẫu mã độc thực tế giai đoạn 2020–2026 từ kho abuse.ch MalwareBazaar."
      },
      {
        "en": "Crucially, 100 percent of the quantitative comparison metrics on Slides 14 through 19 — covering Tabular MLP, XGBoost [27], LightGBM [28], 1-hop GIN with static features [31], and standalone Static Rules [8] — were trained and executed directly by me on the exact same TLSH-disjoint splits and raw files, with every JSON output locked by a 64-character SHA-256 digest in Appendix C, Table C.5.",
        "vi": "Quan trọng nhất, 100% con số so sánh thực nghiệm từ Slide 14 đến Slide 19, gồm Tabular MLP, XGBoost [27], LightGBM [28], mạng đồ thị 1 bước GIN cộng đặc trưng tĩnh [31] và bộ quét Luật tĩnh [8], đều do chính em trực tiếp huấn luyện và chạy đánh giá trên đúng cùng một phân vùng tách cụm TLSH từ 31 trở lên và cùng tập tệp thô; toàn bộ tệp JSON kết quả đều khóa mã băm SHA-256 đủ 64 ký tự tại Phụ lục C, Bảng C.5 ạ."
      }
    ]
  },
  {
    "id": "q15",
    "code": "Q15",
    "thesisPdfPage": 38,
    "thesisPdfPageVi": 38,
    "refLabel": "Chapter 2 · Sec. 2.2–2.6, Equations (1)–(10) & Chapter 3 · Tables 12, 15, 16, 17 & 20",
    "questionEn": "What are the exact architectural differences and mathematical improvements of PDF-TransGraph compared with standard Graphormer, message-passing GIN, VAPD, PDFObj2Vec-GIN, and gradient-boosted trees?",
    "questionVi": "Kiến trúc PDF-TransGraph khác biệt và cải tiến toán học cụ thể ở những điểm nào so với Graphormer gốc, mạng truyền thông điệp GIN, VAPD, PDFObj2Vec-GIN và cây tăng cường GBDT?",
    "intuitionVi": "5 cải tiến AI cốt lõi (Slide 10): (1) 23 đặc trưng đỉnh O(1) + RWSE 16 bước [39] trong trần 200 đỉnh thay cho BERT từng nút của PDFObj2Vec [24] -> chạy 1,66 ms trên CPU; (2) Thiên lệch có hướng bất đối xứng d(i->j), d(j->i), mã cạnh r_ij + nón Action-IR 24 chiều <= 8 bước + L_mono thay cho Graphormer vô hướng [38] và GIN trộn láng giềng [31] -> giữ 99,08% ở B=100; (3) Tập đích S có điều kiện + lấy mẫu 236 đỉnh filespec thật trên cạnh mã 7 khắc phục lỗi báo nhầm gói bài báo của VAPD [23] -> 0/10 lỗi arXiv, 0,17% vs 1,17% FPR của GIN; (4) Chú ý chéo ngữ nghĩa 28-D có mặt nạ 0-ULP giảm 98,18% báo nhầm so với luật tĩnh [8] và tăng 4,45–7,69 lần độ nhạy mã độc thực tế; (5) Cổng đọc 1 lượt w_i + Mondrian Conformal nâng định vị đa đích từ 40,89% của đạo hàm GIN lên 93,60% không cần tính ngược gradient.",
    "segments": [
      {
        "en": "I appreciate that question. PDF-TransGraph introduces five concrete mathematical and architectural improvements tailored to directed PDF object graphs on commodity CPUs. First, unlike flat GBDTs such as XGBoost [27] and LightGBM [28] that count global tags and drop to 78.44 to 89.91 percent recall under B = 100 grafting, and unlike PDFObj2Vec-GIN [24] which runs a heavy Transformer language model on passive font dictionaries, I combine 23 constant-time structural node descriptors with 16-step directed random-walk encodings [39] inside a 200-node priority cap from Catalog, achieving 1.66-millisecond CPU ONNX inference.",
        "vi": "Dạ kiến trúc PDF-TransGraph đóng góp năm cải tiến toán học và cấu trúc trực diện so với các họ mô hình trước đây để giải bài toán đồ thị PDF trên CPU. Thứ nhất, khác với cây GBDT phẳng như XGBoost [27] và LightGBM [28] đếm tần suất toàn tệp nên sụt độ nhạy xuống 78,44% đến 89,91% khi ghép 100 nhánh sạch, và khác với PDFObj2Vec-GIN [24] chạy mô hình ngôn ngữ Transformer nặng lên từng nút phông chữ thụ động, em biểu diễn mỗi đỉnh bằng 23 đặc trưng cấu trúc tính tức thì O(1) kết hợp bước đi ngẫu nhiên có hướng 16 bước [39] trong trần 200 đỉnh ưu tiên từ gốc Catalog, giúp lõi ONNX chạy chỉ mất 1,66 mili-giây trên CPU."
      },
      {
        "en": "Second, standard Graphormer [38] uses symmetric undirected shortest-path distance and 1-hop GIN [31] averages local neighbors across hops. In Equations (2) through (4), I replace undirected distance with asymmetric forward bias b_fwd(d_ij), reverse bias b_rev(d_ji), and typed relation bias b_edge(r_ij), paired with a 24-feature Action-IR vector locked to the eight-hop causal cone around active sinks and regularized by asymmetric monotonicity loss L_mono in Equation (8). In Table 17, removing Action-IR drops internal Macro-F1 from 0.99950 to 0.99800.",
        "vi": "Thứ hai, Graphormer gốc của Ying và cộng sự [38] dùng khoảng cách đường đi ngắn nhất đối xứng vô hướng, còn mạng GIN [31] trộn trung bình láng giềng qua các bước truyền thông điệp. Tại Công thức (2) đến (4), em thay bằng thiên lệch chú ý bất đối xứng gồm chiều xuôi b_fwd(d_ij), chiều ngược b_rev(d_ji) và mã loại tham chiếu b_edge(r_ij), đồng thời trích riêng vectơ Action-IR 24 chiều khóa chặt trong vùng nón nhân quả tối đa 8 bước quanh nút đích kèm hàm phạt đơn điệu L_mono ở Công thức (8). Thí nghiệm cắt bỏ ở Bảng 17 chứng minh nếu bỏ Action-IR thì F1-macro nội bộ sụt từ 0,99950 xuống 0,99800."
      },
      {
        "en": "Third, whereas unsupervised benign-only VAPD [23] misflags rare multi-attachment academic bundles, I enforce a conditional sink rule S and bootstrap 236 genuine benign training filespec vectors over passive reference code-7 edges, cutting arXiv LaTeX false alarms from 10 out of 10 to zero and outperforming GIN's 1.17 percent external TLSH false-positive rate down to 0.17 percent. Fourth and fifth, branchless 28-D AST, URI, and QR cross-attention with a 0-ULP zero-activity mask cuts live archive false alarms by 98.18 percent (from 385 down to 7 out of 3,127) while lifting wild malware recall up to 7.69 times over structure-only models, and single-pass readout gate w_i in Equation (5) paired with Mondrian Conformal sets in Equations (9)–(10) raises multi-sink localization Hit-at-1 from 40.89 percent under GIN gradients to 93.60 percent with zero backward pass.",
        "vi": "Thứ ba, trong khi mô hình bất thường một lớp sạch VAPD [23] dễ báo nhầm gói bài báo học thuật đính kèm nhiều tệp nguồn, em thiết kế quy tắc tập đích S có điều kiện kết hợp lấy mẫu thực nghiệm từ đúng 236 đỉnh filespec lành có thật nối qua cạnh tham chiếu thường mã 7, giúp xóa sạch 10 trên 10 ca báo nhầm gói LaTeX arXiv và kéo FPR cụm TLSH ngoài nguồn xuống 0,17% so với 1,17% của GIN. Thứ tư và thứ năm, khối chú ý chéo ngữ nghĩa 28 chiều có mặt nạ triệt nhiễu 0-ULP cắt giảm 98,18% báo nhầm trên kho 3.127 PDF (từ 385 xuống 7) đồng thời nâng độ nhạy mã độc thực tế cao gấp tới 7,69 lần mô hình thuần cấu trúc; còn tầng đọc một lượt w_i ở Công thức (5) đi cùng tập Mondrian Conformal ở Công thức (9)–(10) nâng Hit@1 định vị khi có liên kết nhiễu từ 40,89% của đạo hàm GIN lên 93,60% ngay trong một lượt chạy thẳng ạ."
      }
    ]
  },
  {
    "id": "q16",
    "code": "Q16",
    "thesisPdfPage": 54,
    "thesisPdfPageVi": 54,
    "refLabel": "Chapter 2 · Sec. 2.5, Equation (8), Chapter 3 · Sec. 3.3.2 & 3.5, Tables 15, 17, 18 & Appendix B · Algorithm B.3",
    "questionEn": "How do controlled component ablations and the three-stage training curriculum quantify each module's contribution?",
    "questionVi": "Thí nghiệm cắt bỏ từng thành phần (Ablation Study) và quy trình huấn luyện ba chặng định lượng đóng góp của từng mô-đun trong PDF-TransGraph như thế nào?",
    "intuitionVi": "Huấn luyện 3 chặng trên 36.542 PDF (6 ep GraphMAE SSL B=256 -> 24 ep cấu trúc B=128 kèm phạt đơn điệu L_mono & lấy mẫu 236 đỉnh filespec mã 7 -> 28 ep chú ý chéo 28-D + nhiệt độ T* = 1,12551). Cắt bỏ trên cùng tập seed 42 (Slide 15 & 16): −Action-IR làm F1 nhóm đủ tụt 0,99858 -> 0,99430; −SPD & r_ij tụt còn 0,99573; −L_mono làm độ nhạy khuyết đồ thị+nhiễu giảm 99,09% -> 97,72%; −236 filespec mã 7 làm báo nhầm arXiv tăng từ 0/10 lên 10/10 (FPR sạch ngoài nguồn 0,17% -> 0,63%); −Chú ý chéo 28-D làm ROC-AUC MalwareBazaar sụt từ 0,8060 xuống 0,4711 (F1-macro 48,13%).",
    "segments": [
      {
        "en": "I appreciate that question. I trained PDF-TransGraph through a three-stage curriculum on the 36,542-PDF training split (7,296 benign, 7,901 malicious, and 21,345 unlabeled SSL graphs): Stage 1 runs 6 GraphMAE self-supervised epochs at batch size 256 masking 25 percent of node features and 20 percent of edges; Stage 2 runs 24 supervised structural epochs at batch size 128 pairing focal binary loss with asymmetric probability-space monotonicity hinge L_mono and symmetric bootstrapping over 236 genuine benign filespec vertices along code-7 edges; and Stage 3 freezes the structural core for 28 epochs to align the branchless 28-D semantic cross-attention query before fitting temperature T* = 1.12551 on the 2,152-PDF calibration split.",
        "vi": "Dạ em rất trân trọng câu hỏi này ạ. Toàn bộ kiến trúc PDF-TransGraph được huấn luyện qua ba chặng trên đúng phân vùng huấn luyện 36.542 PDF (7.296 tệp sạch, 7.901 tệp độc và 21.345 đồ thị chưa nhãn SSL): Chặng 1 tiền huấn luyện tự giám sát GraphMAE trong 6 epoch với cỡ lô 256 (che ngẫu nhiên 25% đặc trưng đỉnh và 20% cạnh); Chặng 2 tinh chỉnh cấu trúc 24 epoch với cỡ lô 128, kết hợp hàm phạt đơn điệu bất đối xứng trên không gian xác suất L_mono cùng bước lấy mẫu đối xứng từ 236 đỉnh filespec lành thực tế trên cạnh tham chiếu mã 7; và Chặng 3 đóng băng lõi cấu trúc trong 28 epoch để căn chỉnh truy vấn chú ý chéo ngữ nghĩa 28 chiều trước khi khớp hệ số nhiệt độ T* = 1,12551 trên 2.152 tệp hiệu chuẩn."
      },
      {
        "en": "Controlled seed-42 removals on identical SHA-256-locked splits isolate each module quantitatively. Starting from full internal Macro-F1 of 0.999500 (0.998577 on the 1,115-PDF complete subset), removing the 24-D Action-IR causal cone drops internal Macro-F1 to 0.998001 and complete-subset Macro-F1 to 0.994302 (-0.43 percentage points), while removing asymmetric forward/reverse shortest-path and edge-relation biases drops complete-subset Macro-F1 to 0.995732.",
        "vi": "Thí nghiệm cắt bỏ có kiểm soát tại seed 42 trên cùng phân vùng khóa SHA-256 bóc tách rõ đóng góp của từng mô-đun: từ mức F1-macro nội bộ đầy đủ 0,999500 (và 0,998577 trên 1.115 PDF trích xuất hoàn chỉnh), khi bỏ vùng nón nhân quả Action-IR 24 chiều thì F1-macro nội bộ giảm xuống 0,998001 và nhóm đầy đủ tụt xuống 0,994302 (-0,43 điểm phần trăm); khi bỏ độ lệch đường đi ngắn nhất hai chiều và mã loại cạnh thì F1-macro nhóm đầy đủ giảm còn 0,995732."
      },
      {
        "en": "Removing monotonicity regularization lowers combined missing-graph plus file-noise recall from 217 out of 219 (99.09 percent) to 214 out of 219 (97.72 percent). Most critically for out-of-source deployment, removing the 236 real code-7 benign filespec bootstrap raises arXiv multi-attachment false positives from 0 out of 10 to 10 out of 10 (lifting pooled external TLSH benign FPR from 0.17 percent to 0.63 percent), while removing 28-D semantic cross-attention collapses two-class wild MalwareBazaar ROC-AUC from 0.8060 down to 0.4711 (48.13 percent Macro-F1).",
        "vi": "Nếu bỏ hàm phạt đơn điệu L_mono, độ nhạy trong điều kiện khuyết nhánh đồ thị kèm nhiễu cấp tệp sụt từ 217 trên 219 (99,09%) xuống 214 trên 219 (97,72%). Đặc biệt khi ra dữ liệu ngoài nguồn, nếu bỏ cơ chế lấy mẫu 236 đỉnh filespec lành trên cạnh mã 7 thì báo nhầm gói bài báo LaTeX arXiv nhảy từ 0 trên 10 lên 10 trên 10 (kéo FPR cụm TLSH sạch ngoài nguồn tăng từ 0,17% lên 0,63%); còn nếu bỏ khối chú ý chéo ngữ nghĩa 28 chiều thì ROC-AUC đối sánh hai lớp trên MalwareBazaar 2020–2026 sụt mạnh từ 0,8060 xuống chỉ còn 0,4711 (F1-macro 48,13%) ạ."
      }
    ]
  }
];
