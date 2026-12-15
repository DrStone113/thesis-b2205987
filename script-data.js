// Ear-friendly academic podium defense script (25 slides, 4 live demos, 16 Q&As) — v61 (v57 Deck) EN + VI
// Generated deterministically from v57_script_content.py; 1-to-1 synced across PPTX, KichBan, SoTay & Web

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
    "stageCueEn": "Stand tall, make warm eye contact with the Committee and Dr. Tuan, greet them, express sincere gratitude before beginning, and introduce name (skipping student ID) plus thesis title.",
    "stageCueVi": "Đứng thẳng, nhìn đều Quý Thầy Cô, chào buổi chiều rồi nói lời cảm ơn trân trọng trước khi bắt đầu; giới thiệu họ tên (không đọc mã số sinh viên) và tên đề tài.",
    "intuitionVi": "Mở đầu trân trọng, tự nhiên đúng lễ nghi bảo vệ luận văn: Chào Hội đồng & Thầy hướng dẫn -> 'Before I begin / Trước khi bắt đầu' cảm ơn chân thành -> Giới thiệu họ tên & tên đề tài.",
    "segments": [
      {
        "en": "Good afternoon, respected members of the Evaluation Committee, and my advisor, Dr. Thai Minh Tuan. Before I begin, thank you very much for attending my defense.",
        "vi": "Dạ em kính chào Quý Thầy Cô trong Hội đồng và Thầy hướng dẫn TS. Thái Minh Tuấn. Em xin chân thành cảm ơn Quý Thầy Cô đã dự buổi bảo vệ của em."
      },
      {
        "en": "My name is Thach Nguyen Khang. Today, I am honored to present my graduation thesis: Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Em là Thạch Nguyễn Khang, xin trình bày luận văn: Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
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
    "stageCueEn": "Gesture briefly to the 7-part research outline matching the printed thesis structure, then advance within 6 seconds.",
    "stageCueVi": "Đưa tay nhẹ về bố cục 7 phần khớp 1-1 cuốn luận văn in rồi chuyển ngay sang Slide 3 trong vòng 6 giây.",
    "intuitionVi": "Lướt gọn 1 câu (15 từ EN / 18 tiếng VI, gói gọn trong 6 giây) qua lộ trình 7 phần chuẩn luận văn nghiên cứu học máy, không đọc lại danh mục.",
    "segments": [
      {
        "en": "My presentation covers seven research parts, moving from problem and method to evaluation and demo.",
        "vi": "Bài trình bày gồm bảy phần, đi từ bài toán đến phương pháp, thực nghiệm và chạy thử."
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
    "stageCueEn": "Point to the Catalog-to-Script chain on the left schematic, then contrast grafting dilution, false alarms, and sandbox cost on the right.",
    "stageCueVi": "Chỉ vào đường nối Catalog -> Action -> Script trên sơ đồ trái, sau đó điểm ba thách thức thực tế bên phải.",
    "intuitionVi": "Mục 1/7 (Đặt vấn đề): PDF bên ngoài nhìn phẳng nhưng bên trong là đồ thị có hướng; trong tấn công ghép nhánh né tránh, kẻ tấn công chèn nhánh sạch làm loãng đặc trưng toàn tệp mà vẫn giữ nguyên đường dẫn kích hoạt từ gốc Catalog tới Script.",
    "segments": [
      {
        "en": "First, in daily work we usually view a PDF as flat paper. Under ISO 32000-2, however, it is a directed graph linking scripts beside normal pages.",
        "vi": "Mở đầu từ bài toán thực tế, bình thường chúng ta hay xem PDF như trang văn bản phẳng. Nhưng theo chuẩn ISO 32000-2, bên dưới nó là một đồ thị có hướng nối các mã lệnh ngay cạnh trang thường."
      },
      {
        "en": "In grafting evasion, attackers append benign branches that can dilute document-wide features while keeping the Catalog-to-Script trigger path intact.",
        "vi": "Trong tấn công ghép nhánh né tránh, kẻ tấn công chèn thêm các nhánh đối tượng sạch để làm loãng đặc trưng toàn tệp mà vẫn giữ nguyên đường kích hoạt từ gốc Catalog tới Script."
      },
      {
        "en": "Meanwhile, linear keyword rules can misflag clean academic attachments, and dynamic viewer sandboxes incur high startup cost while missing static phishing links.",
        "vi": "Bên cạnh đó, luật quét từ khóa tuyến tính dễ bắt nhầm bài báo có tệp đính kèm, còn mở tệp trong máy ảo trình đọc vừa tốn chi phí khởi chạy lớn vừa bỏ sót liên kết lừa đảo tĩnh."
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
    "stageCueEn": "Walk down the four detection families in the taxonomy table — static rules, dynamic viewer sandboxes, flat feature models, and object-reference graph models — then point to the open trade-off strip.",
    "stageCueVi": "Đi dọc bảng phân loại bốn họ phương pháp từ luật tĩnh, máy ảo trình đọc, học máy phẳng đến học máy đồ thị tham chiếu, rồi chỉ xuống thanh đánh đổi bỏ ngỏ cuối slide.",
    "intuitionVi": "Mục 2/7 (Khảo sát khách quan 4 họ phương pháp khớp Bảng 2 cuốn luận văn): Dùng 'when we survey' điểm rõ đầu vào, khả năng và hạn chế kỹ thuật thật của từng hướng (tách bạch VAPD 1 lớp [23] với PDFObj2Vec nhúng LM từng nút [24]), chưa tự khen hay chốt giải pháp trước khi nêu câu hỏi nghiên cứu ở Slide 6.",
    "segments": [
      {
        "en": "Second, when we survey existing PDF detectors across these four families, each balances runtime cost against structural context.",
        "vi": "Thứ hai, khi khảo sát các hệ thống phát hiện PDF qua bốn họ phương pháp trên bảng, mỗi hướng đều đánh đổi giữa chi phí chạy và ngữ cảnh."
      },
      {
        "en": "Linear rules lack reference context and miss undecoded streams. Dynamic viewer sandboxes observe compatible runtime scripts, yet incur heavy startup overhead and miss static lures.",
        "vi": "Luật tĩnh thiếu ngữ cảnh tham chiếu và sót luồng chưa giải mã, còn máy ảo quan sát được mã chạy tương thích nhưng khởi chạy nặng và sót mồi tĩnh."
      },
      {
        "en": "Global feature ratios dilute under grafting, while flattened trees drop cross-edges. Among prior graph detectors, one-class VAPD misflags attachment bundles, while PDFObj2Vec runs language models per object.",
        "vi": "Thống kê gộp toàn tệp dễ loãng khi ghép nhánh còn cây phẳng mất cạnh chéo; ở hướng đồ thị trước đó, VAPD một lớp nhầm gói đính kèm, còn PDFObj2Vec chạy mô hình ngôn ngữ từng nút."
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
    "stageCueEn": "Point to the five peer-reviewed studies from NDSS, USENIX Security, IEEE S&P, and ACM CCS, then underline the open five-requirement gap.",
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
    "stageCueEn": "State the static CPU research scope at the top, then step cleanly through RQ1, RQ2, and RQ3.",
    "stageCueVi": "Nêu rõ phạm vi phát hiện tĩnh trên CPU ở thanh trên cùng, rồi điểm gọn ba câu hỏi nghiên cứu RQ1, RQ2 và RQ3.",
    "intuitionVi": "Mục 3/7: Chốt phạm vi (PDF mang chuỗi kích hoạt đối tượng hoặc mồi URI/QR tĩnh trên CPU) và 3 câu hỏi RQ1 (ghép trang), RQ2 (ngoài nguồn ít báo nhầm), RQ3 (tin cậy, định vị, CDR mili-giây).",
    "segments": [
      {
        "en": "Third, my thesis targets static CPU detection of PDFs carrying graph triggers or static URI and QR lures, guided by three research questions.",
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
    "stageCueEn": "State the lightweight directed-graph design choice at the opening of Proposed Method, then trace the six-stage static pipeline from three-parser in-memory ingestion to Conformal sets and in-place disarming.",
    "stageCueVi": "Nêu rõ lựa chọn hướng học máy đồ thị có hướng gọn nhẹ ngay mở đầu phần Phương pháp đề xuất, rồi chỉ theo sơ đồ 6 bước từ trích xuất 3 trình đọc đến Conformal và gỡ khóa độc CDR.",
    "intuitionVi": "Mục 4/7 (Tổng quan phương pháp): Đặt đúng lập luận lựa chọn giải pháp ('I chose' + 'I built') ở mở đầu Chương Phương pháp theo hướng dẫn của thầy Tuấn, giới thiệu quy trình tĩnh 6 bước phân tích byte trong bộ nhớ mà không dựng trang hay thực thi mã nhúng, và giải thích ngay 'Action-IR'.",
    "segments": [
      {
        "en": "Fourth, to answer all three questions on CPU, I chose lightweight directed-graph learning, and I built this six-stage static pipeline. It parses PDF bytes in memory without rendering pages or executing embedded actions.",
        "vi": "Thứ tư, để giải quyết ba câu hỏi đó trên CPU, em chọn hướng học máy đồ thị có hướng gọn nhẹ và xây dựng quy trình tĩnh sáu bước, đọc byte PDF trong bộ nhớ mà không dựng trang hay thực thi mã nhúng."
      },
      {
        "en": "Stages 1 and 2 cross-check three parsers to build four views. These cover file stats, a directed graph, trigger subgraph Action-IR, and 28-D script-link cues.",
        "vi": "Bước 1 và 2 đối chiếu ba trình đọc để lấy bốn nguồn thông tin: thống kê tệp, đồ thị đối tượng ưu tiên, đồ thị con quanh nút kích hoạt Action-IR, và 28 đặc trưng mã lệnh cùng liên kết."
      },
      {
        "en": "Stages 3 to 6 fuse them in PDF-TransGraph, classify behaviors, compute Mondrian Conformal sets, and perform content disarm and reconstruction (CDR) in place.",
        "vi": "Từ bước 3 đến bước 6, mô hình PDF-TransGraph hợp nhất bốn nguồn này để chấm điểm, phân loại hành vi, tính tập dự đoán Mondrian Conformal và gỡ khóa độc trực tiếp tại chỗ."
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
    "stageCueEn": "Compare the benign vs. threat subgraphs on the left, then highlight the fault-isolated 3-parser check, 200-vertex priority graph with 16-step directed walks, and conditional target set S.",
    "stageCueVi": "Đối chiếu đồ thị lành và độc bên trái, rồi nhấn 3 đóng góp kỹ thuật ở khâu trích xuất bên phải: đối chiếu 3 trình đọc, đồ thị 200 đỉnh đi ngẫu nhiên 16 bước và tập đích S có điều kiện.",
    "intuitionVi": "Đóng góp 1 (Trích xuất): Đối chiếu pypdf + QPDF + MuPDF cô lập lỗi cú pháp, giữ tối đa 200 đỉnh ưu tiên kèm bước đi ngẫu nhiên có hướng 16 bước [39], và giải thích rõ vì sao tệp đính kèm thụ động không vào tập đích S nên bài báo sạch không bị báo nhầm.",
    "segments": [
      {
        "en": "At extraction, I cross-check pypdf, QPDF, and MuPDF in memory under 45-second and 1.5-gibibyte limits while isolating syntax errors safely.",
        "vi": "Ở khâu trích xuất, em đối chiếu song song ba thư viện pypdf, QPDF và MuPDF trong bộ nhớ dưới giới hạn 45 giây và 1,5 GiB, cô lập an toàn mọi lỗi cú pháp."
      },
      {
        "en": "Priority traversal caps graphs at 200 vertices with nine node types, eight edge types, eight-step contraction, and 16-step directed random walks.",
        "vi": "Thuật toán duyệt ưu tiên giữ tối đa 200 đỉnh gồm chín loại nút và tám loại cạnh, kết hợp rút gọn vùng lân cận tám bước và đặc trưng bước đi ngẫu nhiên có hướng 16 bước."
      },
      {
        "en": "Crucially, attachment nodes enter active target set S only alongside an action or script, so passive research attachments never trigger false subgraphs.",
        "vi": "Điểm then chốt là nút tệp đính kèm chỉ được xếp vào tập đích kích hoạt S khi đi cùng lệnh chạy hoặc script, nhờ vậy bài báo đính kèm mã nguồn thụ động không bị sinh vùng nghi vấn giả."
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
    "stageCueEn": "Trace the block diagram from the four inputs through the three structural encoders, availability-masked fusion, one-pass trigger readout, and zero-masked 28-D semantic cross-attention.",
    "stageCueVi": "Chỉ dọc sơ đồ khối bên trái từ bốn đầu vào qua ba nhánh cấu trúc, khối hợp nhất tự tắt nhánh khuyết, cổng xếp hạng một lượt tới nhánh chú ý chéo 28 chiều khóa độ lệch khi không có sự kiện ngữ nghĩa.",
    "intuitionVi": "Kiến trúc lõi PDF-TransGraph (959.992 tham số · 3,60 MiB ONNX): Nói rõ tác dụng thực chất của 2 mặt nạ thay cho từ viết tắt — (1) tự tắt nhánh đồ thị bị khuyết khi tệp hỏng, và (2) đưa độ lệch logit ngữ nghĩa 28 chiều về đúng số 0 khi không có sự kiện ngữ nghĩa (mã lệnh, liên kết hay mã QR).",
    "segments": [
      {
        "en": "Next is PDF-TransGraph, which fuses all four views inside 959,992 parameters and compiles into one 3.60-mebibyte branchless ONNX core.",
        "vi": "Tiếp theo là mạng PDF-TransGraph, hợp nhất cả bốn kênh thông tin trong 959.992 tham số và biên dịch gọn thành một lõi ONNX không rẽ nhánh nặng 3,60 MiB."
      },
      {
        "en": "Three directed Graphormer layers add forward, reverse, and edge-type path biases, while availability masks mute missing graph branches on corrupted files.",
        "vi": "Ba tầng Graphormer có hướng cộng trực tiếp độ lệch đường đi chiều xuôi, chiều ngược và loại cạnh, kết hợp mặt nạ tự động tắt nhánh bị khuyết khi tệp hỏng không dựng được đồ thị."
      },
      {
        "en": "One-pass attention ranks trigger nodes directly. Meanwhile, a zero-event mask sets the 28-D semantic logit shift to zero when no script, link, or QR event appears.",
        "vi": "Ở đầu ra, cổng chú ý xếp hạng nút đáng ngờ trong một lượt chạy, còn mặt nạ khóa nhiễu đưa độ lệch logit ngữ nghĩa 28 chiều về đúng số 0 khi không có sự kiện ngữ nghĩa như mã lệnh, liên kết hay mã QR."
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
    "stageCueEn": "Walk down the 5-row academic architecture table contrasting prior limitations [8, 23, 24, 31, 38] against PDF-TransGraph mechanisms and structural properties.",
    "stageCueVi": "Đi dọc bảng đối chiếu 5 cơ chế kiến trúc, nối rõ từ hạn chế của từng họ mô hình trước [8, 23, 24, 31, 38] sang giải pháp thiết kế trong PDF-TransGraph.",
    "intuitionVi": "Slide đối chiếu 5 ý tưởng kiến trúc bằng ngôn ngữ sáng rõ, nghe một lần hiểu ngay: (1) 23 đặc trưng đỉnh tính tức thì thay mô hình ngôn ngữ từng nút, (2) độ lệch đường đi hai chiều + đồ thị con 8 bước thay trộn láng giềng vô hướng, (3) tập đích có điều kiện + lấy mẫu đính kèm sạch thay học 1 lớp, (4) chú ý chéo 28 chiều thay luật từ khóa cứng, (5) xếp hạng 1 lượt + tập dự đoán có quyền từ chối phán cứng khi gặp mẫu lạ.",
    "segments": [
      {
        "en": "This table contrasts five architectural mechanisms in PDF-TransGraph against prior designs and baselines evaluated next on identical splits.",
        "vi": "Bảng đối chiếu này đặt năm cơ chế kiến trúc của PDF-TransGraph cạnh các thiết kế trong tài liệu gốc và nhóm mô hình đối chứng sẽ chạy trên cùng phân vùng ở phần sau."
      },
      {
        "en": "Instead of per-node language models or neighbor averaging, I pair 23 constant-time descriptors with directed path biases and an eight-step subgraph.",
        "vi": "Thay vì chạy mô hình ngôn ngữ nặng trên từng nút hay trộn trung bình láng giềng vô hướng, em kết hợp 23 đặc trưng đỉnh tính tức thì với độ lệch đường đi hai chiều và đồ thị con tám bước quanh nút kích hoạt."
      },
      {
        "en": "Conditional attachment targets and benign attachment sampling curb academic false alarms. Meanwhile, 28-D semantic cross-attention and class-calibrated abstaining prediction sets handle lure semantics and uncertainty.",
        "vi": "Cùng với đó, quy tắc xét tệp đính kèm có điều kiện, lấy mẫu tệp đính kèm sạch thực tế, chú ý chéo 28 chiều và tập dự đoán hiệu chuẩn theo từng lớp có quyền từ chối phán cứng khi gặp mẫu lạ giúp giải quyết trọn năm hạn chế trước đây."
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
    "stageCueEn": "Step down Blocks A, B, and C: the three-stage training curriculum, class-conditional Mondrian Conformal sets (alpha = 0.01), and fail-closed pikepdf CDR requiring both audit and rescan.",
    "stageCueVi": "Đi theo ba khối phương pháp A, B, C: huấn luyện ba chặng với mẫu đính kèm sạch, tập dự đoán Mondrian Conformal theo lớp (alpha = 0,01) và khử độc pikepdf hậu kiểm đóng an toàn.",
    "intuitionVi": "Giải thích xuôi tai cả 3 khối phương pháp mà vẫn giữ nguyên độ chặt toán học: Khối A lấy mẫu từ tệp đính kèm lành tính trên liên kết tham chiếu thường; Khối B Mondrian Conformal ở mức sai số alpha = 0,01 đảm bảo trong từng lớp tập dự đoán chứa nhãn thật >= 99% số trường hợp dưới giả thiết khả hoán trong từng lớp; Khối C chỉ bàn giao tệp khi đồng thời đạt hậu kiểm tài nguyên VÀ quét lại ONNX lành tính.",
    "segments": [
      {
        "en": "In Block A, a three-stage curriculum begins with self-supervised GraphMAE pretraining. It then runs anti-grafting tuning with benign attachment sampling on passive links, followed by 28-D alignment.",
        "vi": "Ở khối A, huấn luyện ba chặng gồm tiền huấn luyện tự giám sát GraphMAE, tinh chỉnh chống ghép trang kèm lấy mẫu đính kèm sạch trên liên kết thường, rồi căn chỉnh ngữ nghĩa 28 chiều."
      },
      {
        "en": "In Block B, Mondrian Conformal sets per-class thresholds at miscoverage alpha 0.01 and can abstain on unfamiliar files. Within each class, its prediction set contains the true label at least 99 percent of the time under within-class exchangeability.",
        "vi": "Ở khối B, Mondrian Conformal đặt ngưỡng riêng từng lớp ở mức sai số alpha 0,01 và cho phép từ chối phán cứng trên tệp lạ. Trong từng lớp, tập dự đoán chứa nhãn thật tối thiểu 99% dưới giả thiết khả hoán trong từng lớp."
      },
      {
        "en": "In Block C, pikepdf strips active triggers in place, delivering files only after passing resource audits and a benign ONNX rescan.",
        "vi": "Ở khối C, pikepdf gỡ trực tiếp khóa kích hoạt trên luồng byte gốc và chỉ bàn giao tệp khi đồng thời đạt hậu kiểm tài nguyên và quét lại ONNX lành tính."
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
    "stageCueEn": "Point to Part A (7.62 MiB pure-ONNX CPU stack uniting PDF-TransGraph, behavior, and URI heads) and Part B (selective RapidOCR + prompt-isolated LLM Tier-2 triage).",
    "stageCueVi": "Chỉ phần A (gói 3 mô hình ONNX 7,62 MiB thuần CPU) rồi xuống phần B (Tầng 1 ONNX cố định lọc tệp sạch và nhánh Tầng 2 chọn lọc RapidOCR + LLM đóng khung văn bản OCR).",
    "intuitionVi": "Đóng gói vận hành thuần CPU (nêu rõ đủ 3 tệp ONNX: mạng chính PDF-TransGraph, đầu hành vi và đầu URI = 7,62 MiB, 0 GPU, 0 PyTorch) + nhánh mở rộng Tầng 2 chọn lọc đọc ảnh bằng RapidOCR rồi đóng khung văn bản trong thẻ ngẫu nhiên chống gài chữ lừa LLM.",
    "segments": [
      {
        "en": "In Part A, PDF-TransGraph plus the behavior and URI heads compile into one 7.62-mebibyte branchless CPU ONNX bundle without a GPU.",
        "vi": "Ở phần A phía trên, mạng chính PDF-TransGraph cùng hai đầu hành vi và URI được đóng gói thành bộ ONNX 7,62 MiB chạy thuần trên CPU, không cần GPU."
      },
      {
        "en": "In Part B, for scriptless image invoices, frozen Tier-1 ONNX clears confident clean PDFs directly and escalates only text-sparse candidates.",
        "vi": "Ở phần B phía dưới, để bắt mồi hóa đơn ảnh không script, Tầng 1 (lõi ONNX cố định) cho tệp sạch đi qua thẳng và chỉ chuyển chọn lọc các tệp ít chữ."
      },
      {
        "en": "Tier-2 runs local RapidOCR and prompt-isolated LLM triage with random data tags and static corroboration, reverting to Tier-1 on timeout.",
        "vi": "Tầng 2 đọc chữ bằng RapidOCR cục bộ rồi đóng khung văn bản bằng thẻ ngẫu nhiên chống gài lệnh lừa LLM, bắt buộc đối chứng tĩnh và tự quay về Tầng 1 nếu quá hạn."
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
    "stageCueEn": "Point across the 5-cohort split matrix showing exact benign/malicious/unlabeled counts and emphasize the bottom SHA-256 provenance contract for all asterisk-marked baselines.",
    "stageCueVi": "Chỉ qua ma trận 5 tập dữ liệu hiển thị đủ số lượng từng phân vùng, giải thích gom cụm băm mờ TLSH chống rò rỉ và nhấn mạnh thanh xuất xứ đối chứng cùng tập khóa SHA-256.",
    "intuitionVi": "Mục 5/7 (Xuất xứ dữ liệu & chống rò rỉ): Giải thích ngay mã băm mờ TLSH dùng để gom các tệp gần giống nhau nhằm ngăn rò rỉ dữ liệu, giới thiệu kho sạch gồm cả arXiv và mở rộng tên mạng đẳng cấu đồ thị GIN ngay lần đầu; dùng 'I trained' khẳng định 100% baseline gắn dấu sao đều tự chạy trên đúng cùng phân vùng khóa SHA-256.",
    "segments": [
      {
        "en": "Fifth, I trained all models on an RTX 5060 Ti GPU and measured runtime on an Intel Core i5 CPU and air-gapped REMnux.",
        "vi": "Thứ năm, bước sang phần thực nghiệm, em huấn luyện các mô hình trên GPU RTX 5060 Ti và đo vận hành trên CPU Intel Core i5 cùng máy ảo REMnux ngắt mạng."
      },
      {
        "en": "Datasets include 24,337 tabular rows and 42,875 internal PDFs grouped by TLSH fuzzy hashes against leakage. External tests add 4,318 clean publisher and arXiv files, 1,600 MalwareBazaar threats, and 80 live PDFs.",
        "vi": "Năm tập dữ liệu gồm 24.337 bản ghi bảng, 42.875 PDF nội bộ gom cụm băm mờ TLSH chống rò rỉ, 4.318 tệp sạch từ các nhà xuất bản và arXiv, 1.600 mã độc MalwareBazaar cùng 80 PDF thực."
      },
      {
        "en": "All asterisk-marked baselines ran on identical SHA-256-locked splits, covering boosted trees, 1-hop Graph Isomorphism Network GIN, and static rules.",
        "vi": "Toàn bộ mô hình gắn dấu sao, từ cây quyết định 29 chiều tới mạng đẳng cấu đồ thị một bước GIN và luật tĩnh, đều được em huấn luyện và chạy trên đúng cùng phân vùng khóa SHA-256 này."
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
    "stageCueEn": "Trace Panel A (operating curves B=0..100) and Panel B (matched 0.5% FPR & 25/25 live byte-grafted PDFs), then point to the GIN trade-off tile.",
    "stageCueVi": "Chỉ biểu đồ A (đường cong B=0..100), biểu đồ B (ngưỡng đối sánh 0,5% FPR & 25/25 PDF ghép byte thật), rồi chỉ sang ô giới hạn của GIN bên phải.",
    "intuitionVi": "Mục 5/7 (RQ1 — Độ bền ghép nhánh): Khi ghép 100 nhánh trang sạch vào 218 đồ thị mã độc, MLP phẳng cùng tập tụt còn 26,1% MLP* (26.1% MLP*, 57/218), LightGBM* 78,4%, XGBoost* 89,9%, trong khi PDF-TransGraph giữ vững 99,08% (trung bình 5 seed 99,63% tại 0,5% FPR) và bắt đủ 25/25 PDF ghép byte thật.",
    "segments": [
      {
        "en": "Answering RQ1, grafting 100 clean branches onto 218 threat graphs drops Tabular MLP to 26.1 percent, LightGBM to 78.4, and XGBoost to 89.9.",
        "vi": "Trả lời RQ1 trên hai biểu đồ bên trái, khi ghép thêm 100 nhánh trang sạch vào 218 đồ thị mã độc, độ nhạy của MLP phẳng tụt còn 26,1%, LightGBM còn 78,4% và XGBoost còn 89,9%."
      },
      {
        "en": "PDF-TransGraph holds 99.08 percent recall and catches all 25 byte-grafted PDFs. Across five seeds, it averages 99.63 percent at 0.5 percent false-positive rate.",
        "vi": "Ngược lại, PDF-TransGraph giữ vững 99,08% ở ngưỡng vận hành, đạt trung bình 5 lần chạy 99,63% tại mốc 0,5% báo nhầm và bắt đủ cả 25 tệp PDF ghép byte thật."
      },
      {
        "en": "Although 1-hop GIN also resists grafting here, it suffers 1.17 percent external false alarms and only 40.9 percent trigger localization under distractors.",
        "vi": "Riêng mạng GIN một bước tuy giữ được độ nhạy khi ghép trang nhưng lại bị báo nhầm ngoài nguồn tới 1,17% và chỉ đạt 40,9% khi định vị nút độc giữa các liên kết nhiễu."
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
    "stageCueEn": "Contrast Panel A (5-model Macro-F1, ECE, and exact FP/FN counts on 2,027 test PDFs) with Panel B (controlled seed-42 component ablations).",
    "stageCueVi": "Đối chiếu biểu đồ A (F1-macro, ECE và số ca FP/FN cụ thể của 5 mô hình trên 2.027 tệp test) với bảng B (cắt bỏ từng thành phần trên cùng seed 42).",
    "intuitionVi": "Kết quả RQ2 Nội bộ (5 lần chạy 42–46): F1-macro cao nhất 0,99930 ± 0,00027 (seed 42 đạt 99,95%, 0/898 báo nhầm), giải thích rõ ECE là sai số hiệu chuẩn xác suất (giảm tới 74% so với cây tăng cường), bắt 217/219 mẫu độc khi che đồ thị kèm nhiễu tệp và chứng minh đóng góp từng mô-đun qua bảng cắt bỏ B.",
    "segments": [
      {
        "en": "For RQ2 in Panel A, PDF-TransGraph leads all four baselines on 2,027 test PDFs at 0.99930 Macro-F1, giving graphs 60.2 percent weight.",
        "vi": "Với RQ2 ở biểu đồ A trên 2.027 tệp kiểm thử nội bộ, PDF-TransGraph dẫn đầu cả bốn mô hình đối chứng với F1-macro trung bình 0,99930 và dành 60,2% trọng số hợp nhất cho nhánh đồ thị."
      },
      {
        "en": "Seed 42 reaches 99.95 percent accuracy with zero false positives, while probability calibration error ECE drops up to 74 percent versus boosted trees.",
        "vi": "Tại seed 42, mô hình đạt độ chính xác 99,95% mà không báo nhầm tệp sạch nào, đồng thời giảm tới 74% sai số hiệu chuẩn xác suất ECE so với cây quyết định tăng cường."
      },
      {
        "en": "Masking graphs under file noise still catches 217 of 219 threats. Panel B ablations confirm every module improves internal, arXiv, or wild accuracy.",
        "vi": "Ngay cả khi che nhánh đồ thị kèm nhiễu tệp, mô hình vẫn bắt được 217 trên 219 mẫu độc, và bảng cắt bỏ B chứng minh bớt bất kỳ thành phần nào cũng làm giảm hiệu năng nội bộ, arXiv hoặc thực tế."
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
    "stageCueEn": "Point to Panel A (0.22% archive FPR vs. 12.31% rules, 1.17% GIN, and 0.63% without attachment sampling) and Panel B (2020–26 plus post-2022 2023–26 MalwareBazaar recall).",
    "stageCueVi": "Chỉ biểu đồ A (0,22% báo nhầm so với 12,31% luật tĩnh, 1,17% GIN và 0,63% khi chưa lấy mẫu đính kèm sạch) và biểu đồ B (độ nhạy MalwareBazaar toàn tập 2020–26 lẫn giai đoạn mới 2023–26).",
    "intuitionVi": "Kết quả RQ2 Ngoài nguồn trên máy ảo REMnux ngắt mạng (0 VNET): Hạ 98,18% cảnh báo giả so với luật tĩnh (385 -> 7/3.127 = 0,22%; 0/10 arXiv; thấp gấp gần 7 lần mức 1,17% của GIN); trên MalwareBazaar 2020–26, MLP/GIN/XGB < 8%, Tầng 1 bắt 100% khóa độc (33,38%), Tầng 1+2 đạt 68,38% (79,84% mồi URI/QR, 0,913 ROC-AUC, 92,2% tệp sạch không gọi LLM).",
    "segments": [
      {
        "en": "In Panel A, Tier-1 cuts 3,127-file archive false alarms by 98.2 percent versus static rules to 0.22 percent. That stays below GIN and unsampled training.",
        "vi": "Ở biểu đồ A ngoài nguồn, Tầng 1 giảm 98,2% báo nhầm so với luật tĩnh trên 3.127 tệp sạch xuống còn 0,22% (7 tệp), thấp hơn hẳn GIN và bản chưa lấy mẫu đính kèm sạch."
      },
      {
        "en": "In Panel B on MalwareBazaar, structure-only baselines stay below 8 percent. Tier-1 catches all active triggers, reaching 33.38 percent overall and 44.12 percent post-2022.",
        "vi": "Ở biểu đồ B trên MalwareBazaar, các mô hình thuần cấu trúc đều dưới 8%, còn Tầng 1 bắt đủ 100% khóa kích hoạt, đạt 33,38% toàn tập và 44,12% giai đoạn 2023–2026."
      },
      {
        "en": "With optional Tier-2, 2,883 clean PDFs stop at Tier-1. Combined false alarms stay at 0.26 percent while wild recall reaches 68.38 percent (60.0 percent post-2022).",
        "vi": "Khi ghép thêm Tầng 2 chọn lọc, 2.883 tệp sạch dừng ngay ở Tầng 1; tổng báo nhầm hai tầng giữ ở 0,26%, còn độ nhạy mã độc tăng lên 68,38% (60,0% sau 2022)."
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
    "stageCueEn": "Walk down Panels A, B, and C on the left chart, emphasizing 100% internal singleton accuracy, 99.63% external clean certification, and 1,586/1,586 ONNX parity.",
    "stageCueVi": "Đi qua 3 cụm A, B, C trên biểu đồ trái: 100% đơn trị nội bộ, 99,63% chứng nhận sạch ngoài nguồn và khớp tuyệt đối 1.586/1.586 giữa PyTorch và ONNX.",
    "intuitionVi": "RQ3 (Độ tin cậy Conformal — tách rõ 2 mẫu số để người nghe không bao giờ nhầm): Hiệu chuẩn trên 2.152 tệp -> kiểm thử trên 2.027 tệp đạt độ phủ nhãn thật 97,68% (1.980/2.027 tệp, tách 47 tệp sát biên vào tập rỗng để rà soát), và cả 1.980/1.980 dự đoán chốt một nhãn (tập đơn trị) đều đúng (độ chính xác 100%); trên 3.558 tệp sạch ngoài nguồn đạt 99,63% tỷ lệ đơn trị lành tính (3.545 tệp), chỉ 0,20% nhầm độc (7 tệp).",
    "segments": [
      {
        "en": "For RQ3, Mondrian Conformal calibrated on 2,152 PDFs reaches 97.68 percent true-label set coverage, covering 1,980 of 2,027 test files. All 1,980 single-label predictions, or singletons, are correct at 100 percent accuracy, while 47 borderline files enter empty sets for review.",
        "vi": "Bước sang RQ3, Mondrian Conformal hiệu chuẩn trên 2.152 tệp đạt độ phủ tập nhãn thật 97,68% (1.980 trên 2.027 tệp test). Cả 1.980 dự đoán chốt một nhãn (tập đơn trị) đều đúng ở mức 100%, còn 47 tệp sát biên vào tập rỗng để rà soát."
      },
      {
        "en": "Across 3,558 external clean PDFs, observed singleton rates are 99.63 percent benign on 3,545 files and 0.20 percent false malicious, with six abstentions.",
        "vi": "Trên 3.558 tệp sạch ngoài nguồn, tỷ lệ đơn trị quan sát được là 99,63% lành tính (3.545 tệp) và chỉ 0,20% nhầm sang độc hại (7 tệp), kèm 6 tệp rà soát."
      },
      {
        "en": "On wild malware, it certifies all 93 active-trigger clusters and isolates 29 shifted clusters in empty sets. All 1,586 PyTorch and ONNX scans match.",
        "vi": "Trên mã độc thực tế, cơ chế này chốt đủ 93 cụm khóa kích hoạt, tách 29 cụm biến đổi vào tập rỗng và khớp 1.586 trên 1.586 lượt quét ONNX."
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
    "stageCueEn": "Contrast the two no-distractor cohorts (zero-distance rule d_S = 0 at 99.9%) with the 203 mixed graphs (+6 benign d_S = 0 links: 1/7 credit on a 1-trigger graph; 36.2% 203-graph mean for d_S = 0 vs. 93.6% for seed-42 w_i) and 12 live multi-link PDFs (32.9% d_S = 0 vs. 100% w_i).",
    "stageCueVi": "Đối chiếu 2 dòng đầu không nhiễu (luật khoảng cách bằng 0 đạt 99,9%) với 203 đồ thị trộn (+6 liên kết sạch khoảng cách 0: đồ thị 1 nút độc nhận 1/7 điểm; tính chung 203 đồ thị thì luật d_S = 0 đạt 36,2% so với 93,6% của cổng w_i) và 12 tệp PDF thực tế đa liên kết (32,9% so với 100%).",
    "intuitionVi": "RQ3 (Định vị đồng hạng — tách thành các câu độc lập cho cả điều kiện trên tệp độc đã phát hiện, điểm 1/7 của đồ thị 1 nút độc, lẫn trung bình 36,2% trên 203 đồ thị trộn): Trên các tệp độc đã phát hiện (Hit@1 có điều kiện), nếu không nhiễu thì luật khoảng cách bằng 0 trúng 99,9%. Khi thêm 6 liên kết sạch cùng khoảng cách 0, phép chia đồng hạng 1/k làm đồ thị 1 nút độc chỉ nhận 1/7 điểm. Tính chung trên cả 203 đồ thị trộn, luật khoảng cách bằng 0 giảm trung bình xuống 36,2% (và 32,9% trên 12 tệp PDF thực tế đa liên kết), trong khi cổng 1 lượt w_i (seed 42) giữ 93,6% (so với 40,9% của GIN) và đạt 100% trên 12 tệp PDF thực tế đa liên kết.",
    "segments": [
      {
        "en": "For top-one trigger ranking among detected threats (conditional Hit-at-1), the zero-distance rule reaches 99.9 percent without distractors. Adding six benign distance-zero links gives a one-trigger graph 1/7 credit under 1/k tie splitting. Across all 203 mixed graphs, the zero-distance rule averages 36.2 percent.",
        "vi": "Xếp hạng nút độc đứng đầu trên tệp độc đã phát hiện (Hit@1 có điều kiện), luật khoảng cách bằng 0 đạt 99,9% nếu không nhiễu. Thêm sáu liên kết sạch khoảng cách 0 làm đồ thị một nút độc chỉ nhận 1/7 điểm theo phép chia 1/k. Tính trên cả 203 đồ thị trộn, luật khoảng cách bằng 0 còn trung bình 36,2%."
      },
      {
        "en": "Across those 203 mixed graphs, seed-42 one-pass gate w_i holds 93.6 percent versus 40.9 percent for GIN. On 12 live multi-link PDFs, gate w_i reaches 100 percent versus 32.9 percent for the zero-distance rule.",
        "vi": "Ngược lại, trên 203 đồ thị trộn đó, cổng một lượt w_i (seed 42) giữ 93,6% so với 40,9% của GIN, và đạt 100% trên 12 tệp PDF thực tế đa liên kết so với 32,9% của luật khoảng cách bằng 0."
      },
      {
        "en": "Choosing among four one-pass readout views on validation data yields 88.70% internal and 96.67% live five-seed Hit-at-1 without backpropagation.",
        "vi": "Chọn một trong bốn chế độ đọc trên tập xác thực giúp Hit@1 trung bình 5 lần đạt 88,70% nội bộ và 96,67% tệp thật, không cần đạo hàm ngược."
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
    "stageCueEn": "Show Panel A (1.66 ms ONNX vs. 5.50 ms PyTorch; 3.87 ms neural = 2.65% vs. 133.6 ms 3-parser extraction) and Panel B (5.03 PDFs/s batch + SSIM 1.00 CDR).",
    "stageCueVi": "Chỉ biểu đồ A (1,66 ms ONNX nhanh gấp 3,31× PyTorch; 3 mạng ONNX chỉ chiếm 2,65% cạnh 133,6 ms đọc 3 parser) và biểu đồ B (5,03 PDF/s + CDR SSIM 1,00).",
    "intuitionVi": "RQ3 (Tốc độ CPU & Khử độc CDR): Tách rõ 97,35% thời gian từng chặng thuộc về đọc đối chiếu 3 trình đọc an toàn, còn cả 3 mạng ONNX + Conformal chỉ mất 3,87 ms (2,65%; lõi chính 1,66 ms); quét toàn trình trung vị 134,4 ms (5,03 PDF/s); khử độc 8/8 tệp giữ nguyên văn bản với chỉ số tương đồng hình ảnh SSIM = 1,00 (ở hai chữ số thập phân) trong 418,5 ms.",
    "segments": [
      {
        "en": "Finally for RQ3, on an Intel Core i5 CPU without a GPU, branchless ONNX runs in 1.66 milliseconds, 3.31 times faster than PyTorch.",
        "vi": "Cuối cùng ở RQ3, đo trực tiếp trên CPU Intel Core i5 không dùng GPU, lõi ONNX không rẽ nhánh chạy mất 1,66 mili-giây, nhanh gấp 3,31 lần so với PyTorch."
      },
      {
        "en": "Three-parser extraction takes 97.35 percent of stage time; all three ONNX models plus Conformal take 3.87 milliseconds (2.65 percent). Full scans take 134.4 milliseconds median, reaching 5.03 PDFs per second.",
        "vi": "Đối chiếu ba trình đọc chiếm 97,35% thời gian từng chặng, còn cả ba mạng ONNX cộng Conformal chỉ mất 3,87 mili-giây (2,65%). Quét toàn trình đạt trung vị 134,4 mili-giây và 5,03 tệp mỗi giây."
      },
      {
        "en": "In-place pikepdf CDR cleans and rescans all eight live threats in 418.5 milliseconds median. It preserves extracted text, with visual similarity SSIM 1.00 to two decimal places.",
        "vi": "Khâu khử độc pikepdf tại chỗ làm sạch và quét lại tám tệp độc thực tế trong trung vị 418,5 mili-giây, giữ nguyên văn bản với chỉ số SSIM 1,00 ở hai chữ số thập phân."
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
    "stageCueEn": "Open Section 6 and state all four end-to-end research contributions steadily, starting from the multi-parser extractor through wild validation.",
    "stageCueVi": "Mở Mục 6 Kết luận và điểm chắc chắn bốn đóng góp nghiên cứu xuyên suốt từ bộ trích xuất đa parser tới kiểm định mã độc thực tế.",
    "intuitionVi": "Mục 6/7: Tổng kết 4 đóng góp rõ ràng, không dùng mật mã viết tắt: (1) Bộ trích xuất 3 trình đọc cô lập lỗi + tập đích có điều kiện, (2) Kiến trúc PDF-TransGraph + lấy mẫu đính kèm sạch thực tế + chú ý chéo 28-D, (3) Gói ONNX CPU 7,62 MiB + Conformal + định vị 1 lượt + CDR, (4) Kiểm định chống rò rỉ dữ liệu & Tầng 2 chọn lọc.",
    "segments": [
      {
        "en": "Sixth, in conclusion, my thesis delivers four end-to-end static security contributions for commodity CPUs.",
        "vi": "Thứ sáu, tổng kết lại, luận văn của em đóng góp bốn kết quả nghiên cứu xuyên suốt cho bài toán phòng vệ PDF tĩnh trên CPU phổ thông."
      },
      {
        "en": "First is a fault-isolated three-parser extractor with conditional targets. Second is unified PDF-TransGraph with benign attachment sampling and 28-D cross-attention.",
        "vi": "Một là bộ trích xuất đối chiếu ba trình đọc cô lập lỗi với tập đích có điều kiện, và hai là kiến trúc PDF-TransGraph hợp nhất bốn kênh kèm lấy mẫu tệp đính kèm sạch thực tế và chú ý chéo 28 chiều."
      },
      {
        "en": "Third is a 7.62-mebibyte CPU ONNX suite uniting Conformal sets, one-pass localization, and in-place CDR. Fourth is a leak-free wild audit with optional Tier-2 triage.",
        "vi": "Ba là gói thực thi ONNX CPU 7,62 MiB kết hợp tập dự đoán Conformal, định vị một lượt và khử độc CDR tại chỗ; bốn là quy trình kiểm định chống rò rỉ dữ liệu kèm nhánh mở rộng Tầng 2 chọn lọc."
      }
    ]
  },
  {
    "id": 21,
    "timeRange": "10:52 – 11:16",
    "targetSec": 24,
    "thesisPdfPage": 73,
    "thesisPdfPageVi": 72,
    "thesisLabel": "Part 3.I–II · p. 59",
    "titleEn": "6) Conclusion & Future Work – Limitations",
    "titleVi": "6) Kết luận & Hướng phát triển – Hạn chế",
    "stageCueEn": "Pair each transparent limitation on the left directly with its corresponding future research direction on the right.",
    "stageCueVi": "Ghép thẳng từng hạn chế minh bạch bên trái với hướng nghiên cứu tiếp theo tương ứng bên phải.",
    "intuitionVi": "Báo cáo trung thực 3 giới hạn thực nghiệm bằng ngôn ngữ tự nhiên: (1) 412 cụm mồi ảnh tinh vi hoặc liên kết tên miền sạch lọt Tầng 2 -> chưng cất về 1 mô hình CPU cục bộ; (2) giới hạn 200 đỉnh -> gộp phân cấp & nhúng URI từng đỉnh; (3) ở 1/5 lần huấn luyện (seed 43), cổng chú ý dao động dấu khi ghép 100 nhánh trang sạch -> ràng buộc cổng không âm & hiệu chuẩn định kỳ.",
    "segments": [
      {
        "en": "Three transparent limitations directly shape my future research directions.",
        "vi": "Ba hạn chế thực nghiệm minh bạch cũng mở ra ba hướng nghiên cứu tiếp theo của em."
      },
      {
        "en": "First, 412 subtle image or clean-domain decoys evade Tier-2, motivating offline distillation into one local CPU model. Second, the 200-vertex cap motivates hierarchical pooling and node-level URI cues.",
        "vi": "Một là 412 cụm mồi ảnh hoặc tên miền sạch lọt Tầng 2, gợi mở chưng cất OCR và LLM về một mô hình CPU. Hai là trần 200 đỉnh, gợi mở gộp phân cấp và nhúng URI từng đỉnh."
      },
      {
        "en": "Third, seed 43 shows gate sign sensitivity under 100 grafted clean branches, motivating non-negative gate constraints and periodic Conformal recalibration.",
        "vi": "Ba là ở một trên năm lần chạy (seed 43), cổng chú ý dao động dấu khi ghép 100 nhánh sạch, dẫn tới hướng ràng buộc cổng không âm và hiệu chuẩn lại định kỳ."
      }
    ]
  },
  {
    "id": 22,
    "timeRange": "11:16 – 11:31",
    "targetSec": 15,
    "thesisPdfPage": 67,
    "thesisPdfPageVi": 66,
    "thesisLabel": "Sec. 3.6.5 · p. 53",
    "titleEn": "7) Live Demonstration – Visual Model Verification",
    "titleVi": "7) Minh họa trực tiếp – Kiểm chứng mô hình",
    "stageCueEn": "Frame the web UI strictly as a lightweight visual helper built so the Committee can inspect live ONNX model outputs across four real scenarios.",
    "stageCueVi": "Nêu rõ giao diện web chỉ đóng vai trò công cụ trực quan giúp Hội đồng dễ quan sát đầu ra của mô hình ONNX trên bốn kịch bản tệp thật.",
    "intuitionVi": "Mục 7/7: Đặt đúng vai trò web là công cụ phụ trợ trực quan hóa mô hình nghiên cứu, dẫn gọn 4 kịch bản demo trên tệp thật.",
    "segments": [
      {
        "en": "Seventh and finally, to help the Committee inspect my research model visually, I wrapped the ONNX engine in a lightweight web demo.",
        "vi": "Thứ bảy và cũng là phần cuối, để Quý Thầy Cô dễ quan sát trực quan đầu ra của mô hình nghiên cứu, em dựng một giao diện web nhỏ bọc quanh lõi ONNX."
      },
      {
        "en": "Next, I will demonstrate active-script disarming, clean-paper scanning, image-invoice triage, and parallel CPU batch scanning.",
        "vi": "Tiếp theo, em xin chạy bốn phép kiểm chứng: khử độc PDF, quét bài báo sạch, phân loại hóa đơn ảnh và quét lô."
      }
    ]
  },
  {
    "id": 23,
    "timeRange": "11:31 – 11:36",
    "targetSec": 5,
    "thesisPdfPage": 74,
    "thesisPdfPageVi": 73,
    "thesisLabel": "References · p. 60",
    "titleEn": "References – Cited Papers & Public Datasets",
    "titleVi": "Tài liệu tham khảo – Bài báo & Bộ dữ liệu",
    "stageCueEn": "Point briefly to the four grouped bibliography cards and direct links to all 25 cited works and public corpora.",
    "stageCueVi": "Chỉ nhanh bốn nhóm tài liệu và liên kết trực tiếp tới đủ 25 công trình cùng bộ dữ liệu công khai đã trích dẫn trên slide.",
    "intuitionVi": "Trang tài liệu tham khảo 1/2: Gắn liên kết bấm mở trực tiếp cho toàn bộ 25 bài báo/chuẩn [1..45] và 5 nguồn dữ liệu công khai đã dùng trên slide, kèm đường dẫn tới danh mục 46 tài liệu đầy đủ ở trang 74/73 PDF luận văn.",
    "segments": [
      {
        "en": "All twenty-five cited papers and public datasets include direct links here.",
        "vi": "Toàn bộ bài báo và bộ dữ liệu công khai đều gắn liên kết tại đây."
      }
    ]
  },
  {
    "id": 24,
    "timeRange": "11:36 – 11:41",
    "targetSec": 5,
    "thesisPdfPage": 88,
    "thesisPdfPageVi": 87,
    "thesisLabel": "Appendix C · Table C.5",
    "titleEn": "References – Experiment Files & Slide Metrics",
    "titleVi": "Tài liệu tham khảo – Tệp thực nghiệm & Số liệu",
    "stageCueEn": "Point briefly to the 13 clickable SHA-256-locked JSON experiment files backing Slides 8 through 21.",
    "stageCueVi": "Chỉ nhanh bảng ánh xạ số liệu từng slide tới đủ 13 tệp JSON thực nghiệm khóa mã băm SHA-256 có thể bấm mở trực tiếp.",
    "intuitionVi": "Trang tài liệu tham khảo 2/2: Ánh xạ toàn bộ số liệu thực nghiệm trên Slide 8–21 tới 13 tệp JSON khóa SHA-256 bấm mở trực tiếp, kèm sổ cái Phụ lục C (trang 88/87 PDF luận văn), cẩm nang số liệu, GitHub và bản demo CPU.",
    "segments": [
      {
        "en": "Every slide metric also links directly to its locked JSON experiment file.",
        "vi": "Mọi số liệu trên slide cũng dẫn thẳng tới tệp JSON thực nghiệm khóa mã băm."
      }
    ]
  },
  {
    "id": 25,
    "timeRange": "11:41 – 11:50",
    "targetSec": 9,
    "thesisPdfPage": 73,
    "thesisPdfPageVi": 72,
    "thesisLabel": "Closing",
    "titleEn": "Closing & Transition to Live Demo",
    "titleVi": "Lời cảm ơn & Chuyển sang phần minh họa",
    "stageCueEn": "Smile warmly, bow slightly to thank the Evaluation Committee and Dr. Tuan, and switch smoothly to the pre-opened live demo tab.",
    "stageCueVi": "Mỉm cười nhẹ, cúi đầu cảm ơn Quý Thầy Cô và Thầy hướng dẫn rồi chuyển sang tab trình duyệt minh họa mô hình đã mở sẵn.",
    "intuitionVi": "Khép bài thuyết trình gọn trong ~11 phút 50 giây (dư hơn 3 phút cho Live Demo trong khung 15 phút), cảm ơn trân trọng và mời Hội đồng đặt câu hỏi.",
    "segments": [
      {
        "en": "Thank you very much to the Evaluation Committee and my advisor, Dr. Thai Minh Tuan. I will now start the demo and welcome questions.",
        "vi": "Dạ em xin chân thành cảm ơn Quý Thầy Cô Hội đồng và Thầy TS. Thái Minh Tuấn. Em xin mở phần minh họa và đón nhận câu hỏi ạ."
      }
    ]
  }
];

export const DEMO_SCRIPTS = [
  {
    "id": "demo-1",
    "durationLabel": "~2.5 phút",
    "titleEn": "1. Multi-Trigger Threat + XAI + Content-Preserving CDR",
    "titleVi": "1. Mã độc đa kích hoạt + Giải thích XAI + Làm sạch CDR",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/02_active_trigger_js_openaction.pdf` -> Chỉ nhãn `MALICIOUS`, tập dự đoán `{malicious}`, thẻ giải thích mô hình tách rời bằng chứng tĩnh & tab Sơ đồ cấu trúc -> Qua tab Làm sạch CDR bấm Disarm -> Chỉ SSIM `1.00`, `9,839` ký tự và kết quả quét lại `{benign}`.",
    "segments": [
      {
        "en": "On screen, we can see the lightweight web demo I built to visualize my CPU ONNX model's outputs. First, I upload a real active-script PDF carrying active triggers.",
        "vi": "Trên màn hình là giao diện web nhỏ em dựng để minh họa trực quan đầu ra của mô hình CPU ONNX. Trước tiên em tải lên một tệp PDF chứa nhiều khóa kích hoạt thật (`02_active_trigger_js_openaction.pdf`)."
      },
      {
        "en": "My engine immediately flags the file as malicious at 100 percent probability, certifies singleton malicious under Mondrian Conformal, and activates four MITRE ATT&CK behavior heads. I keep Model Attribution separate from Static Evidence and the interactive Structure Graph so analysts inspect neural salience weights alongside the OpenAction and JavaScript objects.",
        "vi": "Hệ thống lập tức cảnh báo độc hại ở mức 100%, xác nhận tập đơn `{độc hại}` và bật bốn nhóm hành vi MITRE ATT&CK. Phần trọng số giải thích của mạng nơ-ron được tách biệt khỏi bằng chứng tĩnh và đồ thị cấu trúc để người phân tích kiểm tra đúng đối tượng OpenAction và JavaScript gây hại."
      },
      {
        "en": "Moving to the CDR Disarm tab, clicking Disarm strips five active triggers directly from the original bytes while preserving both pages, all 9,839 searchable characters, 99.84 percent of file size, and SSIM 1.00 visual similarity (to two decimal places). Before unlocking download, my backend runs a fresh stateless ONNX rescan confirming singleton benign certification.",
        "vi": "Chuyển sang tab Làm sạch CDR, thao tác gỡ độc loại bỏ năm khóa kích hoạt trực tiếp trên luồng byte gốc nhưng vẫn giữ trọn cả hai trang, 9.839 ký tự tìm kiếm được, 99,84% dung lượng và độ tương đồng hình ảnh SSIM đạt 1,00 (làm tròn hai chữ số thập phân). Trước khi mở nút tải về, máy chủ tự chạy một lượt quét độc lập xác nhận bản sạch đã đạt tập đơn `{lành tính}`."
      }
    ]
  },
  {
    "id": "demo-2",
    "durationLabel": "~1.2 phút",
    "titleEn": "2. Clean Academic Paper & Instant Bilingual Switch",
    "titleVi": "2. Bài báo khoa học sạch & Đổi ngôn ngữ tức thì",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/01_clean_academic_paper.pdf` -> Chỉ thời gian `< 200 ms`, kết quả `{benign}`, Tầng 2 không cần chạy -> Bấm nút đổi ngôn ngữ `EN/VI` ở góc phải trên.",
    "segments": [
      {
        "en": "Next, I scan a clean multi-page academic paper to verify fast benign handling.",
        "vi": "Tiếp theo em quét một bài báo khoa học sạch nhiều trang (`01_clean_academic_paper.pdf`) để kiểm chứng tốc độ xử lý tệp lành tính."
      },
      {
        "en": "In under 200 milliseconds, my engine scores the document near zero, certifies singleton benign, and keeps Tier-2 completely inactive, confirming that clean documents exit immediately on my static ONNX path with zero OCR and zero LLM calls. Toggling the language button at top right switches the demo labels cleanly between English and Vietnamese without reloading or losing results.",
        "vi": "Dưới 200 mili-giây, hệ thống chấm điểm sát 0, xác nhận tập đơn `{lành tính}` và không hề gọi Tầng 2, cho thấy tài liệu sạch thoát thẳng mà không tốn lượt OCR hay LLM nào. Nút đổi ngôn ngữ ở góc phải trên chuyển mượt giữa Tiếng Việt và Tiếng Anh mà không tải lại trang hay mất kết quả đang xem."
      }
    ]
  },
  {
    "id": "demo-3",
    "durationLabel": "~1.5 phút",
    "titleEn": "3. Scriptless Image Phishing Lure via Optional Tier-2",
    "titleVi": "3. Mồi hóa đơn ảnh không script qua Tầng 2 chọn lọc",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/04_toad_invoice_ocr_llm_tier2.pdf` -> Chỉ Tầng 1 chấm `0.14%` (vì tệp chỉ là ảnh, không có script/link) -> Tầng 2 tự bật RapidOCR đọc 265 ký tự và gọi LLM đóng khung văn bản OCR chốt `MALICIOUS` (`94.55%`) trong `3.07 s` trên CPU.",
    "segments": [
      {
        "en": "To show modular composability without a dynamic PDF sandbox, I upload a scriptless, linkless rasterized callback-invoice lure.",
        "vi": "Để minh họa khả năng ghép Tầng 2 ở chế độ phân tích tĩnh, em tải lên một tệp hóa đơn lừa đảo dạng ảnh không chứa script và không có đường link (`04_toad_invoice_ocr_llm_tier2.pdf`)."
      },
      {
        "en": "Frozen Tier-1 finishes in milliseconds at 0.14 percent because no object-graph trigger exists, then selectively routes this sparse image-only file to Tier-2. Local ONNX OCR extracts 265 characters and the callback phone lure, and my prompt-isolated LLM router (wrapping OCR text inside random data tags) escalates the verdict to malicious at 94.55 percent confidence in 3.07 seconds on CPU.",
        "vi": "Tầng 1 chấm xong trong vài mili-giây ở mức 0,14% vì tệp không có khóa kích hoạt đồ thị, rồi chuyển chọn lọc tệp ảnh thưa chữ này sang Tầng 2. Bộ đọc ONNX OCR cục bộ trích 265 ký tự kèm số điện thoại mồi, và bước kiểm tra LLM đóng khung văn bản OCR chống gài lệnh nâng kết luận lên độc hại với độ tin cậy 94,55% chỉ trong 3,07 giây trên CPU."
      }
    ]
  },
  {
    "id": "demo-4",
    "durationLabel": "~1.5 phút",
    "titleEn": "4. Concurrent Streaming Batch Triage & Inline Email Gateway",
    "titleVi": "4. Tải & quét song song cả lô và Cổng lọc thư .eml",
    "clicksVi": "Chọn cùng lúc 4 tệp `01..04` để thấy vừa tải vừa trả kết quả song song, sau đó mở tab Kiểm tra Email chạy thử `01_email_clean_bulletin.eml` (`~145 ms`) và `03_email_encrypted_no_password.eml` chuyển cách ly (`42 ms`).",
    "segments": [
      {
        "en": "Finally, I upload a mixed batch of clean and malicious PDFs simultaneously. Because uploads and scanning stream concurrently rather than blocking sequentially, per-file verdicts, Conformal badges, and millisecond CPU timings arrive live as each file finishes. On the Email Gateway tab, clean RFC 5322 messages clear in roughly 145 milliseconds while encrypted password-locked PDFs without a password fail closed into quarantine in 42 milliseconds.",
        "vi": "Cuối cùng em tải đồng thời một lô gồm cả tệp sạch và tệp độc (`01..04`). Nhờ vừa tải lên vừa quét song song chứ không chờ tuần tự, kết quả từng tệp, nhãn Conformal và độ trễ mili-giây hiện lên ngay khi từng tệp xử lý xong. Ở tab Cổng thư, thư sạch đi qua trong khoảng 145 mili-giây, còn tệp khóa mật khẩu không có mật khẩu đi kèm được chuyển cách ly an toàn trong 42 mili-giây."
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
    "questionVi": "Mô hình đóng băng hoạt động ra sao trên mã độc PDF thực tế ngoài nguồn, và nhánh Tầng 2 OCR + LLM chọn lọc xử lý mồi lừa đảo không kịch bản như thế nào?",
    "intuitionVi": "Quét 1.600 mẫu MalwareBazaar 2020–2026 (1.315 cụm TLSH, 1.303 cụm chấm trực tiếp, 662 cụm mới sau 2022) trên REMnux ngắt mạng không huấn luyện lại: Tầng 1 bắt đủ 100% mẫu có khóa kích hoạt (93/93 cụm TLSH) và 33,38% toàn tập, cao gấp 4,45–7,69 lần 3 mô hình cấu trúc đối sánh. Bật thêm Tầng 2 giữ 92,20% tệp sạch dừng ngay tại Tầng 1 không gọi LLM (báo nhầm chỉ 8/3.127 = 0,26%), nâng tỷ lệ bắt mồi URI/QR lên 79,84% và tổng mã độc lên 68,38% (891/1.303, ROC-AUC 0,9126).",
    "segments": [
      {
        "en": "I appreciate that question from the Committee. I evaluated 1,600 multi-year 2020 to 2026 MalwareBazaar raw malicious PDFs spanning 609 submission days inside my air-gapped REMnux VM with zero retraining, zero threshold tuning, and 1,586 out of 1,586 exact PyTorch-to-ONNX parity. Deduplicating at TLSH distance at least 31 yielded 1,315 disjoint clusters, with 1,303 live-scored including 662 strictly post-training 2023 to 2026 clusters.",
        "vi": "Dạ em cảm ơn câu hỏi của Quý Thầy Cô. Em đã đánh giá 1.600 tệp PDF mã độc thực tế MalwareBazaar giai đoạn 2020–2026 trải dài 609 ngày lịch ngay trong máy ảo REMnux ngắt mạng hoàn toàn, không huấn luyện lại, không chỉnh ngưỡng và đạt khớp tuyệt đối 1.586/1.586 giữa PyTorch và ONNX. Sau khi khử trùng gần ở khoảng cách TLSH ≥ 31 thu được 1.315 cụm tách biệt, trong đó 1.303 cụm chấm trực tiếp và 662 cụm hoàn toàn thuộc giai đoạn 2023–2026 sau thời điểm huấn luyện."
      },
      {
        "en": "On active executable triggers such as JavaScript, OpenAction, Launch, XFA, and embedded files, frozen Tier-1 caught 100 percent, covering all 93 TLSH clusters and all 113 raw files. On 972 scriptless URI and QR lures, external peer structural models caught just 4.34 to 7.50 percent, while Tier-1's 28-D cross-attention lifted wild recall 4.45 to 7.69 times to 33.38 percent overall (435 out of 1,303) and 44.12 percent after 2022 at 0.8638 ROC-AUC.",
        "vi": "Trên các mẫu mang khóa kích hoạt thực thi như JavaScript, OpenAction, Launch, XFA hay tệp nhúng, Tầng 1 đóng băng bắt trọn 100% (93/93 cụm TLSH; 113/113 tệp thô). Trên 972 cụm mồi URI/QR không kịch bản, ba mô hình cấu trúc độc lập chỉ đạt 4,34%–7,50%, còn chú ý chéo 28 chiều của Tầng 1 nâng độ nhạy gấp 4,45–7,69 lần lên 33,38% toàn tập (435/1.303) và 44,12% sau 2022 với ROC-AUC 0,8638."
      },
      {
        "en": "To handle the 868 remaining triggerless misses without introducing a slow dynamic PDF sandbox, I evaluated an optional selective Tier-2 ONNX OCR plus hosted multi-model LLM cascade across all 3,127 benign and 1,600 wild PDFs. Fully 92.20 percent of benign PDFs stayed on the direct Tier-1 exit, holding benign FPR at 8 out of 3,127 (0.26 percent) and 6 out of 1,228 TLSH (zero added false positives), while URI and QR lure recall jumped from 34.57 to 79.84 percent, overall wild recall reached 891 out of 1,303 (68.38 percent), ROC-AUC rose from 0.8060 to 0.9126, and PR-AUC reached 0.9267.",
        "vi": "Để thu hẹp 868 ca mồi không khóa còn sót mà không dựng sandbox động cồng kềnh, em kiểm chứng nhánh Tầng 2 tùy chọn kết hợp ONNX OCR và LLM trên toàn bộ 3.127 PDF sạch và 1.600 PDF mã độc. Có 92,20% tệp sạch dừng ngay tại Tầng 1 không gọi LLM, giữ FPR sạch ở 8/3.127 (0,26%) và 6/1.228 TLSH (0 ca nhầm thêm), đồng thời đưa độ nhạy mồi URI/QR từ 34,57% lên 79,84%, tổng mã độc lên 891/1.303 (68,38%), ROC-AUC từ 0,8060 lên 0,9126 và PR-AUC đạt 0,9267."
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
    "questionVi": "Vì sao trọng số cổng đọc thô w_i giảm ở seed 43 và 46 trước khi chọn chế độ đọc, và việc chọn chế độ đọc trên tập xác thực có gây rò rỉ dữ liệu kiểm thử không?",
    "intuitionVi": "Không rò rỉ tập test vì chế độ đọc chỉ chọn đúng một lần trên 2.154 tệp xác thực (validation). Lý do: mô hình chỉ học từ nhãn cả tệp (sạch/độc) và đầu đọc ghép song song chú ý có trọng số với max pooling, nên seed 46 dồn chú ý lên nút gốc Catalog còn seed 43 đẩy tín hiệu độc qua nhánh max pooling. Chọn 1 trong 4 chế độ đọc cố định trên tập xác thực nâng trung bình 5 lần chạy lên 88,70% nội bộ và 96,67% trên 12 tệp thật.",
    "segments": [
      {
        "en": "Zero test leakage occurs, because the held-out test split is never touched when choosing the readout mode.",
        "vi": "Dạ hoàn toàn không có rò rỉ tập kiểm thử, bởi tập kiểm thử nội bộ và các tập ngoài nguồn không bao giờ được chạm tới khi chọn chế độ đọc."
      },
      {
        "en": "Training supervises only document-level binary labels, while readout combines attention-weighted pooling with channel-wise max pooling. Because linear projections permit sign symmetries, seeds 42, 44, and 45 place peak attention directly on the trigger vertex while seed 46 peaks one step above on Catalog, and seed 43 routes trigger spikes through max pooling while using the attention gate to pool benign background.",
        "vi": "Do quá trình huấn luyện chỉ giám sát nhãn nhị phân cấp tệp trong khi tầng đọc ghép song song hai đường (gộp chú ý có trọng số và gộp cực đại theo kênh), các phép chiếu tuyến tính cho phép đối xứng dấu: seed 42, 44, 45 đặt đỉnh chú ý thẳng vào nút kích hoạt độc, seed 46 đặt đỉnh cao hơn một bước ở Catalog, còn seed 43 đẩy đỉnh độc qua nhánh max pooling và dùng cổng chú ý để gộp nền sạch."
      },
      {
        "en": "Selecting among four fixed one-pass readout modes strictly on the 2,154-file validation split with zero retraining lifts five-seed mean Hit at 1 from 58.52 to 88.70 percent internally and 96.67 percent on live multi-sink PDFs, while I transparently document seed 43's sensitivity at B equals 100 in Table 20.",
        "vi": "Việc chọn một trong bốn chế độ đọc một lượt cố định độc quyền trên 2.154 tệp xác thực mà không huấn luyện lại nâng trung bình 5 seed từ 58,52% lên 88,70% nội bộ và 96,67% trên 12 PDF đa đích thực tế, đồng thời em báo cáo minh bạch độ nhạy của seed 43 tại B = 100 trong Bảng 20."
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
    "questionVi": "Không dùng mô hình ngôn ngữ từng nút như PDFObj2Vec thì 23 đặc trưng cấu trúc đỉnh làm sao phân biệt kịch bản lành tính app.alert() với liên kết lừa đảo hay mã QR không kịch bản?",
    "intuitionVi": "Hơn 90% đối tượng PDF chỉ là phông chữ và khung trang, chạy mô hình ngôn ngữ lên từng đỉnh rất tốn CPU. Đề tài giữ 23 đặc trưng cấu trúc ở từng đỉnh để chạy trong 1,66 ms, rồi ghép với vectơ ngữ nghĩa 28 chiều (phân tích cây cú pháp AST của JS, 36 đặc trưng URL, mã QR) qua chú ý chéo: script lành như `app.alert()` có điểm AST thấp nên không bị bắt nhầm, còn link lừa đảo và mã QR bật đúng kênh ngữ nghĩa, bắt đủ cả 37 mẫu kiểm chứng.",
    "segments": [
      {
        "en": "Running a language model over every PDF object spends most CPU time encoding passive fonts and page coordinates. Keeping vertex features compact at 23 structural dimensions and pairing them with my 28-D semantic evidence vector through cross-attention holds ONNX forward time to 1.66 milliseconds.",
        "vi": "Dạ chạy mô hình ngôn ngữ trên mọi đối tượng PDF sẽ tiêu tốn phần lớn thời gian CPU để mã hóa phông chữ và tọa độ trang thụ động. Giữ đặc trưng đỉnh gọn nhẹ ở 23 chiều cấu trúc và ghép với vectơ ngữ nghĩa 28 chiều qua chú ý chéo giúp thời gian suy luận ONNX chỉ còn 1,66 mili-giây."
      },
      {
        "en": "When a PDF contains harmless utility scripts such as a simple app.alert dialog or layout-only XFA forms, the AST channels in my 28-D vector stay low-risk, keeping predicted probability near zero with zero false alarms on benign script verification fixtures.",
        "vi": "Khi tài liệu chỉ chứa kịch bản tiện ích vô hại như hộp thoại app.alert hay biểu mẫu XFA thuần bố cục, các kênh AST trong vectơ 28 chiều ở mức rủi ro thấp nên xác suất dự đoán giữ sát 0 và đạt 0 ca báo nhầm trên bộ kiểm thử kịch bản lành."
      },
      {
        "en": "Conversely, scriptless phishing links and embedded QR lures activate my 36-feature lexical URI scorer and lure-context channels, catching all 37 out of 37 controlled real threats and lifting wild recall up to 7.69 times over peer structural baselines. Whenever active event channels 0 through 21 have zero L1 norm, my branchless mask guarantees exact structural identity.",
        "vi": "Ngược lại, liên kết lừa đảo và mã QR nhúng kích hoạt trực tiếp đầu từ vựng URI 36 đặc trưng và các kênh ngữ cảnh lừa đảo, bắt trọn 37/37 mẫu độc thực tế và nâng độ nhạy mã độc thực tế gấp tới 7,69 lần so với các mô hình cấu trúc độc lập. Khi 22 kênh sự kiện 0–21 có chuẩn L1 bằng 0, mặt nạ không nhánh bảo đảm đồng nhất tuyệt đối với khung cấu trúc nền."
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
    "questionVi": "Vì sao PDF-TransGraph giữ được 216/218 (99,08%) ở mức ghép B = 100 trong khi MLP tụt xuống 26,15%, nhưng vẫn lọt một đồ thị sát biên thay vì đạt bất biến đại số 100%?",
    "intuitionVi": "Giữ 99,08% (và bắt đủ 25/25 tệp ghép byte thật) nhờ 3 lớp: đồ thị con Action-IR khoanh vùng 8 bước quanh nút độc, độ lệch đường đi ngắn nhất giữ nguyên khoảng cách Catalog–Script, và hàm phạt không cho điểm rủi ro tụt khi thêm trang sạch. Hụt đúng 1 mẫu sát ngưỡng (217 xuống 216) vì hàm Softmax chuẩn hóa trên tối đa 200 đỉnh và nhánh tệp 29 chiều thấy tổng số trang tăng lên.",
    "segments": [
      {
        "en": "Three mechanisms sustain 99.08 percent grafted recall and 25 out of 25 live byte-grafted detections: Action-IR isolates the 8-hop causal cone around active sinks, shortest-path attention biases preserve the short Catalog-to-Script distance, and my asymmetric monotonicity penalty discourages score drops under grafting.",
        "vi": "Dạ có ba cơ chế cùng giữ vững mức 99,08% và 25/25 tệp PDF ghép byte thực: Action-IR cô lập vùng nón 8 bước quanh đích thực thi, thiên lệch đường đi ngắn nhất giữ khoảng cách Catalog tới Script bất biến, và hàm phạt đơn điệu bất đối xứng ngăn điểm dự báo tụt khi ghép nhánh lành."
      },
      {
        "en": "One borderline graph shifts from 217 to 216 at seed 42's operating threshold because Softmax attention still normalizes across all retained vertices up to 200 while the 29-D file branch observes higher total page and object counts. At the matched 0.5 percent FPR threshold, the five-seed mean reaches 99.63 percent, achieving 218 out of 218 on seeds 43 and 45.",
        "vi": "Một đồ thị sát biên dịch từ 217 xuống 216 tại ngưỡng vận hành của seed 42 vì hàm Softmax vẫn chuẩn hóa trên toàn bộ tối đa 200 đỉnh giữ lại, đồng thời nhánh cấp tệp 29 chiều vẫn nhận thấy tổng số trang và đối tượng tăng lên. Tại ngưỡng mục tiêu 0,5% FPR, trung bình 5 seed đạt 99,63% và chạm tuyệt đối 218/218 ở seed 43 và 45."
      },
      {
        "en": "Strict 100 percent algebraic invariance would require hard negative-infinity attention masks outside the causal cone paired with non-negative weights on additive count features, which I outline in Future Work.",
        "vi": "Để đạt bất biến đại số chặt 100%, cần áp mặt nạ chú ý cứng âm vô cực ngoài vùng nón kết hợp ràng buộc trọng số không âm trên đặc trưng đếm cộng dồn, như em đã trình bày trong phần Hướng phát triển."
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
    "questionVi": "Cơ chế lấy mẫu đính kèm thực nghiệm từ 236 đỉnh filespec lành giúp xóa lỗi gói bài báo LaTeX arXiv như thế nào so với tăng cường không lấy mẫu?",
    "intuitionVi": "Bài báo arXiv đính kèm tệp `.tex`/`.bib` dưới dạng đỉnh filespec (loại 7) nối bằng cạnh tham chiếu thông thường (mã 7 trong sơ đồ). Ở thí nghiệm cắt bỏ thành phần Bảng 17, nếu tạo nút đính kèm giả rỗng đặc trưng nối vào cạnh hành động (mã 5) thì bị lệch phân phối nên báo nhầm cả 10/10 gói arXiv; khi lấy mẫu trực tiếp từ 236 nút đính kèm sạch có thật trên đúng liên kết tham chiếu thường mã 7, báo nhầm giảm từ 10 xuống 0 mà không tốn thêm tham số.",
    "segments": [
      {
        "en": "Scientific LaTeX bundles from arXiv embed real source and bibliography files as filespec vertices of type 7. Across my fixed training split, all 236 genuine benign filespec vertices connect via generic reference links carrying edge code 7.",
        "vi": "Dạ các gói bài báo LaTeX trên arXiv nhúng mã nguồn và tệp thư mục thật dưới dạng đỉnh filespec loại 7. Trong phân vùng huấn luyện cố định, cả 236 đỉnh filespec lành thực tế đều nối qua cạnh tham chiếu chung mã 7."
      },
      {
        "en": "In my Section 3.5 component ablation, synthetic empty-feature attachment vectors placed on action edges of code 5 created a sharp feature-and-edge distribution mismatch that caused 10 out of 10 arXiv LaTeX bundles to alert falsely.",
        "vi": "Trong thực nghiệm cắt bỏ thành phần ở Mục 3.5 (Bảng 17), việc chèn các vectơ đính kèm trống tổng hợp qua cạnh hành động mã 5 tạo độ lệch phân phối mạnh khiến 10/10 gói bài báo arXiv bị báo nhầm."
      },
      {
        "en": "Bootstrapping with replacement directly from those 236 real benign filespec vectors over code-7 edges removed the mismatch completely and lowered arXiv false alarms from 10 down to 0 with zero added model parameters, as documented in Tables 6 and 17.",
        "vi": "Lấy mẫu có hoàn lại trực tiếp từ 236 vectơ filespec sạch thực tế qua đúng cạnh mã 7 xóa hoàn toàn độ lệch phân phối đó, kéo báo nhầm trên arXiv từ 10 xuống 0 mà không tăng thêm một tham số mô hình nào."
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
    "questionVi": "Temperature Scaling đã hạ ECE xuống 0,001595 (T* = 1,12551), vậy vì sao vẫn cần tầng Mondrian Conformal theo lớp?",
    "intuitionVi": "Temperature Scaling chỉ căn chỉnh xác suất trung bình trên dữ liệu quen thuộc và vẫn xuất một điểm đơn lẻ buộc cắt ngưỡng cứng. Mondrian Conformal tính ngưỡng riêng từng lớp ở mức sai số mục tiêu 1% dưới giả thiết khả hoán trong lớp, và biết tách ca chưa chắc chắn vào tập hai nhãn hoặc tập rỗng: đúng 100% trên 1.980 dự đoán đơn trị nội bộ (độ phủ 97,68% = 1.980/2.027), chứng nhận lành tính 99,63% trên 3.558 tệp sạch ngoài nguồn (nhầm 0,20%) và tách 29 cụm mã độc biến đổi để rà soát.",
    "segments": [
      {
        "en": "Temperature Scaling and Mondrian Conformal serve two distinct operational roles. Temperature Scaling calibrates average predicted probabilities on in-distribution documents, yet still outputs a single point score forcing a binary decision even on unfamiliar files.",
        "vi": "Dạ Temperature Scaling và Mondrian Conformal giải quyết hai bài toán khác nhau. Temperature Scaling căn chỉnh xác suất trung bình trên dữ liệu quen phân phối nhưng vẫn xuất ra một điểm đơn lẻ buộc hệ thống cắt ngưỡng cứng ngay cả khi gặp tệp lạ."
      },
      {
        "en": "Class-conditional Mondrian Conformal delivers finite-sample 1 percent error guarantees separately for benign and malicious classes and gives gateways a principled abstention signal via a two-label set on boundary ambiguity or an empty set under out-of-distribution drift.",
        "vi": "Mondrian Conformal theo lớp cung cấp bảo chứng sai số mẫu hữu hạn 1% độc lập cho từng lớp lành và lớp độc, đồng thời cho cổng kiểm duyệt tín hiệu từ chối rõ ràng qua tập hai nhãn khi lưỡng nghĩa hoặc tập rỗng khi trôi phân phối."
      },
      {
        "en": "Empirically, it achieves 100 percent accuracy across all 1,980 internal singletons, certifies 99.63 percent of 3,558 external benign PDFs with just 0.20 percent malicious singletons, and routes 29 drifted wild malware clusters safely to abstention.",
        "vi": "Kết quả thực tế cho thấy tầng này đạt chính xác 100% trên toàn bộ 1.980 tập đơn trị nội bộ, chứng nhận lành tính 99,63% trên 3.558 PDF sạch ngoài nguồn với chỉ 0,20% nhầm độc, và đẩy an toàn 29 cụm mã độc biến đổi sang rà soát thêm."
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
    "questionVi": "Nếu kẻ tấn công làm hỏng bảng XRef hoặc tạo cú pháp PDF dị dạng khiến bộ đọc không dựng được đồ thị thì hệ thống xử lý ra sao?",
    "intuitionVi": "Không sập và không bị mù nhờ 2 lớp: (1) 3 thư viện pypdf, QPDF, MuPDF chạy trong RAM có trần 45 giây / 1,5 GiB cô lập lỗi và ghi nhận chính sự bất đồng giữa 3 trình đọc làm dấu hiệu nghi vấn; (2) nếu không dựng được đồ thị, mặt nạ khả dụng tự tắt nhánh đồ thị về 0 và chuyển sang nhánh 29 đặc trưng cấp tệp; ở Bảng 17 dù che cả hai nhánh đồ thị kèm nhiễu vẫn bắt được 217/219 mẫu độc (99,09%).",
    "segments": [
      {
        "en": "My scanner neither crashes nor turns blind, because three resilience layers guard extraction and scoring end to end.",
        "vi": "Dạ hệ thống không bị sập tiến trình và cũng không mất khả năng phát hiện nhờ ba lớp bảo vệ xuyên suốt."
      },
      {
        "en": "First, my bounded differential extractor, representing 97.35 percent of core runtime, runs pypdf, QPDF, and MuPDF in memory under 45-second and 1,536-mebibyte (1.5-GiB) limits, classifying malformed files cleanly as partial or failed with zero crashes while recording parser disagreements as evasion cues.",
        "vi": "Thứ nhất, bộ trích xuất đối chiếu ba thư viện pypdf, QPDF và MuPDF (chiếm 97,35% thời gian quét lõi) chạy trong giới hạn 45 giây và 1.536 MiB RAM, phân loại tệp hỏng thành trạng thái một phần hoặc lỗi an toàn với 0 lần sập đồng thời ghi nhận sai lệch giữa các bộ đọc như dấu hiệu né tránh."
      },
      {
        "en": "Second, whenever graph extraction fails, my availability mask zeros both graph and Action-IR gates and routes 100 percent of scoring to the 29-D file branch, which excludes parser-error flags to avoid shortcut bias. In Table 17, withholding both graph channels under noise still catches 217 out of 219 threats (99.09 percent), with zero worker crashes across all 42,875 internal, 3,127 archive, and 1,600 wild PDFs.",
        "vi": "Thứ hai, khi không dựng được đồ thị, mặt nạ khả dụng tự đưa trọng số nhánh đồ thị và Action-IR về 0 để chuyển 100% phán quyết sang nhánh 29 đặc trưng tệp (vốn đã loại bỏ cờ lỗi bộ đọc để tránh học tắt). Trên Bảng 17, ngay cả khi ẩn đồng thời hai nhánh đồ thị kèm nhiễu tệp, mô hình vẫn bắt 217/219 mẫu độc (99,09%), với 0 lần sập trên 42.875 PDF nội bộ, 3.127 PDF lưu trữ và 1.600 PDF mã độc."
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
    "questionVi": "Vì sao tích hợp 28 chỉ số ngữ nghĩa (AST JS, URI, QR) qua chú ý chéo ngay trong PDF-TransGraph thay vì dùng tập luật chữ ký tĩnh độc lập, và điều đó tác động ra sao trên 3.127 PDF lưu trữ?",
    "intuitionVi": "Luật chữ ký tĩnh độc lập cứ thấy từ khóa `/JS`, `/EmbeddedFile` hay mẫu địa chỉ IP/URL là báo động mà thiếu ngữ cảnh (tài liệu chuẩn RFC thường in IP ví dụ, bài báo arXiv đính kèm mã nguồn LaTeX), nên báo nhầm 385/3.127 tệp (12,31%). Đưa 28 chỉ số ngữ nghĩa vào học chung qua chú ý chéo với đồ thị giúp cân nhắc ngữ cảnh, kéo báo nhầm giảm 98,18% xuống còn 7/3.127 tệp (0,22%) mà vẫn bắt đủ 68/68 mẫu kiểm chứng và 100% mã độc có khóa kích hoạt.",
    "segments": [
      {
        "en": "Standalone static signature scanners flag raw script keys, embedded files, or IP and URL patterns without structural or publication context. Across my 3,127 clean archive PDFs from RFC Editor, arXiv, NIST, NASA, the Federal Register, and the U.S. Copyright Office, standalone static rules triggered 385 false alarms (12.31 percent) because technical standards routinely print RFC 5737 example IP addresses and academic papers bundle LaTeX source files.",
        "vi": "Dạ bộ quét chữ ký tĩnh độc lập thường bật cảnh báo ngay khi gặp khóa kịch bản, tệp nhúng hoặc chuỗi IP/URL mà thiếu ngữ cảnh cấu trúc và xuất bản. Trên 3.127 tài liệu sạch từ RFC Editor, arXiv, NIST, NASA, Federal Register và US Copyright, tập luật tĩnh độc lập phát sinh tới 385 cảnh báo giả (12,31%) do tài liệu tiêu chuẩn in địa chỉ IP ví dụ chuẩn RFC 5737 và bài báo khoa học đính kèm mã nguồn LaTeX."
      },
      {
        "en": "Instead of applying hard signature rules outside the model, I encode 28 AST, lexical URI, QR, and parser-differential indicators as a bounded continuous vector that attends directly across PDF-TransGraph's structural embeddings inside one calibrated forward pass.",
        "vi": "Thay vì đặt tập luật cứng bên ngoài mô hình, em mã hóa 28 chỉ số AST, URI, QR và sai khác bộ đọc thành một vectơ liên tục có biên đi qua khối chú ý chéo cùng các biểu diễn cấu trúc ngay trong một lượt truyền xuôi hiệu chuẩn của PDF-TransGraph."
      },
      {
        "en": "Weighing semantic signals jointly with object-graph reachability and publication context cuts archive false alarms by 98.18 percent from 385 down to 7 out of 3,127 files (0.22 percent), while keeping 68 out of 68 live verification accuracy and 100 percent recall (113 out of 113) on wild active triggers.",
        "vi": "Nhờ cân nhắc đồng thời tín hiệu ngữ nghĩa với đường đi đồ thị và ngữ cảnh tài liệu, cảnh báo giả trên kho 3.127 PDF giảm 98,18% từ 385 xuống còn 7 tệp (0,22%), trong khi vẫn giữ 68/68 mẫu kiểm chứng thực và 100% (113/113) khóa kích hoạt thực tế."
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
    "questionVi": "Vì sao chọn làm sạch tại chỗ bằng pikepdf thay vì kết xuất các trang PDF thành ảnh phẳng?",
    "intuitionVi": "Chuyển trang PDF thành ảnh phẳng làm mất chữ bôi đen tìm kiếm được, vỡ phông vector, hỏng mục lục nội bộ và phình dung lượng. Khử độc trực tiếp bằng pikepdf chỉ cắt bỏ đúng các khóa thực thi độc hại, giữ nguyên chữ và bố cục (~99% dung lượng, độ tương đồng hình ảnh SSIM = 1,00 ở hai chữ số thập phân), và chỉ mở tải về khi đồng thời đạt hậu kiểm phông/bộ giải mã ảnh/mã QR cùng lượt quét lại ONNX xác nhận `{lành tính}`.",
    "segments": [
      {
        "en": "Rasterizing pages into bitmaps destroys selectable and searchable text, degrades vector typography, breaks internal links, and inflates file size.",
        "vi": "Dạ chuyển trang thành ảnh điểm làm mất hoàn toàn khả năng bôi đen và tìm kiếm văn bản, làm giảm độ sắc nét chữ vector, phá vỡ siêu liên kết hợp lệ và làm tăng dung lượng tệp."
      },
      {
        "en": "In-place pikepdf CDR updates the original byte stream directly under strict container budgets, removing executable keys such as OpenAction, JavaScript, XFA, Launch, GoToR, 3D, and deceptive URIs while retaining roughly 99 percent of bytes and SSIM 1.00.",
        "vi": "Làm sạch tại chỗ bằng pikepdf chỉnh sửa trực tiếp trên luồng byte gốc dưới giới hạn duyệt container chặt chẽ, chỉ gỡ các khóa thực thi như OpenAction, JavaScript, XFA, Launch, GoToR, 3D và URI lừa đảo trong khi giữ khoảng 99% dung lượng và đạt SSIM = 1,00."
      },
      {
        "en": "To guarantee safety comparable to rasterization, every cleaned copy passes a fail-closed post-CDR gate reinspecting fonts, JBIG2 and JPX codecs, polyglots, and QR payloads alongside a fresh stateless ONNX rescan that must certify singleton benign before release.",
        "vi": "Để bảo đảm độ an toàn tương đương xuất ảnh, mọi bản làm sạch phải vượt qua cổng kiểm tra thất bại đóng xác minh lại phông chữ, bộ giải mã JBIG2/JPX, vỏ bọc đa hình, mã QR cùng một lượt quét ONNX độc lập xác nhận tập đơn {lành tính} trước khi cho phép tải về."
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
    "questionVi": "Hệ thống có thể triển khai trực tiếp trên cổng thư điện tử của trường đại học, doanh nghiệp hoặc cơ quan nhà nước chỉ có CPU mà không cần GPU không?",
    "intuitionVi": "Triển khai trực tiếp trên máy chủ chỉ có CPU: không cần GPU hay PyTorch, cả 3 tệp ONNX chỉ nặng 7,62 MiB (+22,33 MiB RAM), khởi tạo 178,8 ms; suy luận 3 mạng + Conformal chỉ tốn 3,87 ms (2,65% thời gian quét); quét tệp trung vị 134,4 ms, lọc email sạch 144,6 ms, khử độc + quét lại 418,5 ms, đạt thông lượng 5,03 tệp/giây (~18.000 tệp/giờ) trên 4 luồng Core i5.",
    "segments": [
      {
        "en": "Yes, the production package targets commodity CPU gateways with zero GPU and zero PyTorch runtime dependency.",
        "vi": "Dạ hoàn toàn triển khai trực tiếp được ạ, vì gói thực thi hướng thẳng tới máy chủ CPU phổ thông mà không cần GPU hay thư viện PyTorch."
      },
      {
        "en": "On an Intel Core i5-14400F CPU, all three ONNX models total 7.62 mebibytes (MiB) on disk, cold-load in 178.8 milliseconds, and add 22.33 mebibytes of RAM. Backbone inference takes 1.662 milliseconds, while all three models plus Conformal take 3.87 milliseconds, or 2.65 percent of core scan time.",
        "vi": "Trên CPU Intel Core i5-14400F, trọn bộ ba mô hình ONNX chỉ chiếm 7,62 MiB ổ đĩa, nạp lạnh trong 178,8 mili-giây và tăng thêm 22,33 MiB RAM. Lượt suy luận mạng chính mất 1,662 mili-giây, còn cả ba đầu ONNX cùng Conformal mất 3,87 mili-giây tức 2,65% thời gian quét lõi."
      },
      {
        "en": "Median end-to-end latency is 134.4 milliseconds in my SDK, 144.6 milliseconds on clean emails, and 418.5 milliseconds for full in-place CDR plus rescanning, sustaining 5.03 PDFs per second across four CPU workers, or over 18,000 files per hour.",
        "vi": "Độ trễ toàn trình trung vị đạt 134,4 mili-giây ở SDK, 144,6 mili-giây với thư sạch và 418,5 mili-giây cho cả làm sạch CDR kèm quét lại, đạt 5,03 tệp/giây trên bốn luồng CPU, tương đương hơn 18.000 tệp mỗi giờ."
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
    "questionVi": "Hệ thống đạt 1,66 ms suy luận nơ-ron và 134,4 ms quét toàn trình trên CPU nhờ thiết kế thuật toán ra sao, và so sánh thế nào với các hướng phát hiện khác?",
    "intuitionVi": "Nhanh hoàn toàn nhờ 5 thiết kế thuật toán đo trên cùng CPU: (1) trần 200 đỉnh ưu tiên giới hạn tự chú ý tối đa 40.000 cặp; (2) 23 đặc trưng cấu trúc tính tức thì O(1) thay cho mô hình ngôn ngữ từng nút; (3) đồ thị tĩnh ONNX Opset 17 không rẽ nhánh nhanh hơn PyTorch 3,31 lần (sai lệch < 2,86e-6); (4) lấy trọng số định vị w_i ngay trong 1 lượt chạy không cần tính đạo hàm ngược; (5) phân tích tĩnh không tốn nhiều giây khởi động máy ảo sandbox.",
    "segments": [
      {
        "en": "Every speedup in my system comes strictly from algorithmic and representation complexity reductions evaluated on identical CPU hardware with zero GPU acceleration, zero quantization shortcuts, and zero input skipping.",
        "vi": "Dạ toàn bộ tốc độ đều đến từ tối ưu độ phức tạp thuật toán và biểu diễn trên cùng phần cứng CPU, không dùng GPU, không lượng tử hóa rút bớt độ chính xác và không bỏ qua bước kiểm tra nào."
      },
      {
        "en": "Five concrete design choices drive that efficiency: capping the priority graph at 200 vertices bounds quadratic self-attention to at most 40,000 pairs; replacing per-node language models with constant-time 23-D structural descriptors eliminates hundreds of milliseconds spent encoding passive fonts; exporting a 3.60-mebibyte branchless Opset 17 ONNX graph cuts Python dispatch overhead by 3.31 times over PyTorch while preserving floating-point parity within 2.86e-6; computing single-pass Top-k localization from w_i avoids gradient backpropagation; and avoiding dynamic reader sandboxes removes multi-second VM startup costs.",
        "vi": "Năm thiết kế cốt lõi tạo nên hiệu năng đó gồm: khóa trần đồ thị 200 đỉnh ưu tiên chặn tự chú ý bậc hai ở tối đa 40.000 cặp; dùng 23 đặc trưng cấu trúc thời gian hằng số thay cho mô hình ngôn ngữ từng nút vốn tốn hàng trăm mili-giây cho phông chữ thụ động; xuất tệp ONNX Opset 17 không nhánh nặng 3,60 MiB giúp tăng tốc 3,31 lần so với PyTorch với sai lệch dưới 2,86e-6; tận dụng trọng số w_i một lượt để định vị không cần lan truyền ngược; và không phải khởi động máy ảo sandbox trình đọc."
      },
      {
        "en": "Against external paradigms in Section 3.6.4, flat Tabular MLP and GBDT baselines run slightly faster during scoring yet dilute to 26.15 percent on Tabular MLP and 78.44 to 89.91 percent on GBDTs under grafting and offer no localization or CDR, whereas dynamic sandboxes and per-node language-model GNNs incur hundreds of CPU milliseconds to multiple seconds per file. PDF-TransGraph delivers grafting resilience, calibrated uncertainty, localization, and content-preserving CDR inside 134.4 milliseconds end to end.",
        "vi": "Đặt cạnh các hướng ngoài tại Mục 3.6.4, mô hình phẳng MLP và GBDT chạy nhanh hơn đôi chút ở khâu chấm điểm nhưng tụt xuống 26,15% ở MLP phẳng và 78,44%–89,91% ở GBDT khi ghép nhánh và không có định vị hay làm sạch CDR, còn sandbox động và GNN gắn mô hình ngôn ngữ tốn từ hàng trăm mili-giây tới nhiều giây mỗi tệp. PDF-TransGraph đạt trọn cả bốn năng lực trong 134,4 mili-giây toàn trình."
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
    "questionVi": "Hội đồng có thể kiểm chứng bằng cách nào rằng các lần chạy 5 seed và các đợt quét 3.127 PDF sạch cùng 1.600 PDF mã độc trên REMnux là kết quả thực thi thật chứ không phải ước lượng?",
    "intuitionVi": "Mọi con số trên bảng và biểu đồ đều sinh tự động từ các tệp kết quả JSON bất biến trong `reports/experiments/`, niêm yết đủ mã băm SHA-256 64 ký tự tại Bảng C.5. Các đợt quét trong máy ảo REMnux đều lưu nhật ký `vmware.log` chứng nhận 0 sự kiện kết nối mạng ảo, và máy thuyết trình mở sẵn PowerShell để đối chiếu trực tiếp.",
    "segments": [
      {
        "en": "Every quantitative table and chart in my thesis is built programmatically from immutable JSON experiment directories under reports/experiments/, with each file indexed by its full 64-character SHA-256 digest in Appendix C, Table C.5.",
        "vi": "Dạ mọi bảng số liệu và biểu đồ trong luận văn đều sinh tự động bằng mã nguồn từ các thư mục kết quả JSON bất biến trong reports/experiments/, và mỗi tệp đều được niêm yết đầy đủ mã băm SHA-256 64 ký tự tại Phụ lục C, Bảng C.5."
      },
      {
        "en": "Furthermore, the 3,127-PDF benign archive scan, the 1,600-PDF 2020 to 2026 MalwareBazaar wild scan, and the 4,727-PDF Tier-2 visual and OCR extraction on REMnux all ran inside hypervisor-verified offline cycles whose vmware.log receipts confirm zero virtual network connections during execution.",
        "vi": "Bên cạnh đó, các phiên quét 3.127 PDF sạch, 1.600 PDF mã độc MalwareBazaar 2020–2026 và trích xuất OCR Tầng 2 cho 4.727 tệp trong máy ảo REMnux đều chạy ở chế độ ngắt mạng và lưu kèm nhật ký vmware.log chứng nhận 0 sự kiện kết nối mạng trong suốt quá trình chạy."
      },
      {
        "en": "I have a PowerShell terminal ready on the presentation laptop to display the raw five-seed summary, air-gapped REMnux JSON logs, Tier-2 metrics, and CPU ONNX benchmark records live on screen upon request.",
        "vi": "Em đã chuẩn bị sẵn cửa sổ PowerShell trên máy trình chiếu để mở trực tiếp các tệp JSON 5 seed, nhật ký quét REMnux, kết quả Tầng 2 và biên bản đo CPU ONNX ngay khi Quý Thầy Cô yêu cầu kiểm tra."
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
    "questionVi": "Nhánh tùy chọn Tầng 2 ONNX OCR và LLM chống tiêm lời nhắc (prompt injection), chống ảo giác và kiểm soát chi phí như thế nào mà vẫn giữ báo nhầm sạch ở mức thấp?",
    "intuitionVi": "Tầng 2 chỉ bọc tùy chọn bên ngoài Tầng 1 đóng băng (92,20% tệp sạch dừng ngay ở Tầng 1). Bốn lớp bảo vệ chống gài lệnh (prompt injection) và cảnh báo ảo: (1) lọc ký tự điều khiển và đóng khung văn bản OCR bằng thẻ ngẫu nhiên cấm làm theo mệnh lệnh bên trong; (2) gọi JSON chuẩn ở temperature = 0; (3) chỉ nâng lên độc hại khi tự tin >= 0,78 VÀ có bằng chứng tĩnh khách quan đi kèm; (4) lỗi mạng hay quá hạn tự quay về phán quyết Tầng 1.",
    "segments": [
      {
        "en": "Tier-2 operates strictly as an optional static composability layer around my frozen Tier-1 ONNX backbone rather than replacing it. Because 92.20 percent of archive benign PDFs exit immediately on Tier-1 (only 2.01 percent trigger local ONNX OCR and 7.80 percent reach Tier-2), gateways avoid spinning up heavy reader sandboxes or paying LLM latency on clean documents.",
        "vi": "Dạ Tầng 2 chỉ đóng vai trò lớp ghép mở rộng tùy chọn bọc ngoài Tầng 1 đóng băng chứ không thay thế mô hình lõi. Do 92,20% tệp sạch lưu trữ thoát sớm ngay ở Tầng 1 (chỉ 2,01% chạy ONNX OCR và 7,80% qua Tầng 2), cổng kiểm duyệt vừa không cần dựng sandbox động nặng nề vừa không tốn độ trễ LLM cho tài liệu sạch."
      },
      {
        "en": "Four guardrails prevent prompt injection and hallucinated alerts: untrusted PDF text and OCR transcripts are stripped of control tokens and wrapped inside random nonce-delimited data blocks with explicit ignore-instructions rules; every request runs statelessly in structured JSON mode at temperature zero; promotions require at least 0.78 semantic confidence paired with objective static corroboration such as non-authoritative URLs, QR payloads, or embedded brand and callback cues; and any network, timeout, or schema error falls back safely to the frozen Tier-1 verdict.",
        "vi": "Bốn lớp rào chắn kỹ thuật ngăn tiêm lời nhắc và cảnh báo ảo: văn bản PDF và bản đọc OCR được lọc sạch ký tự điều khiển rồi bọc trong khung dữ liệu đánh dấu bằng chuỗi nonce ngẫu nhiên kèm chỉ thị bỏ qua mệnh lệnh bên trong; mọi yêu cầu chạy không lưu phiên ở chế độ JSON chuẩn với temperature = 0; mọi nâng cấp lên độc hại bắt buộc độ tin cậy từ 0,78 trở lên đi kèm đối chứng dấu hiệu tĩnh khách quan như URL ngoài danh mục chuẩn, mã QR hoặc mồi gọi lại; và bất kỳ lỗi mạng, quá hạn hay sai định dạng nào đều tự quay về phán quyết Tầng 1 đóng băng."
      },
      {
        "en": "Across all 4,727 real PDFs, this held benign FPR at 8 out of 3,127 (0.26 percent) and 6 out of 1,228 TLSH clusters (zero added false positives) while lifting wild recall to 891 out of 1,303 (68.38 percent, 0.9126 ROC-AUC) and catching a live triggerless bitmap invoice lure in 3.07 seconds on CPU.",
        "vi": "Trên đủ 4.727 tệp thực tế, thiết kế này giữ FPR sạch ở 8/3.127 (0,26%) và 6/1.228 cụm TLSH (0 ca nhầm thêm), đồng thời nâng độ nhạy mã độc lên 891/1.303 (68,38%, ROC-AUC 0,9126) và bắt sống mẫu hóa đơn ảnh gọi lại trên Hugging Face Space trong 3,07 giây CPU."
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
    "intuitionVi": "Tách bạch tuyệt đối 2 nhóm: (1) Bảng định tính ở Slide 5 trích dẫn trực tiếp 5 bài báo hội nghị hạng A (Carmony NDSS'16 [16], Chen USENIX'20 [20], TRANSCENDENT S&P'22 [21], VAPD USENIX'25 [23], PDFObj2Vec CCS'25 [24]); (2) Mọi bộ dữ liệu lấy từ kho công khai chuẩn và 100% con số thực nghiệm của MLP, XGBoost [27], LightGBM [28], GIN [31], Luật tĩnh [8] trên Slides 14–19 đều do chính em tự huấn luyện và chạy trên đúng cùng phân vùng khóa SHA-256 ở Bảng C.5.",
    "segments": [
      {
        "en": "I appreciate that question. I strictly separate qualitative literature background from quantitative model benchmarks so no numbers are mixed across incompatible paper datasets. On Slide 5, the qualitative capability matrix cites five peer-reviewed primary papers directly: Carmony et al. at NDSS 2016 [16], Chen et al. at USENIX Security 2020 [20], TRANSCENDENT at IEEE S&P 2022 [21], VAPD at USENIX Security 2025 [23], and PDFObj2Vec at ACM CCS 2025 [24].",
        "vi": "Dạ em rất trân trọng câu hỏi này ạ. Trong luận văn và trên bộ slide v57, em tách bạch tuyệt đối giữa **bảng đối chiếu đặc tính từ bài báo gốc** và **số liệu thực nghiệm định lượng trên cùng tập dữ liệu**, tuyệt đối không lấy con số độ chính xác từ các bài báo chạy trên tập dữ liệu khác nhau ghép vào so sánh chéo. Cụ thể, ở Slide 5, bảng so sánh định tính 5 hướng nghiên cứu trích dẫn trực tiếp từ 5 công trình bình duyệt hàng đầu: Carmony và cs. tại NDSS 2016 [16], Chen và cs. tại USENIX Security 2020 [20], TRANSCENDENT tại IEEE S&P 2022 [21], VAPD tại USENIX Security 2025 [23] và PDFObj2Vec tại ACM CCS 2025 [24]."
      },
      {
        "en": "Every dataset in Chapter 3 comes from verifiable public repositories: 24,337 records from RIT-PDFMal-2026 [13] in IEEE Access 2026 for split-leakage verification; 42,875 unique-SHA-256 internal PDFs compiled from Contagio [45], Zenodo [29], DARPA SafeDocs [32], and 1,256 clean supplements clustered at TLSH distance at least 31 [46]; 4,318 external clean PDFs from veraPDF, Mozilla PDF.js, NapierOne, RFC Editor, arXiv, NIST, NASA, the Federal Register, and the U.S. Copyright Office; plus 1,600 wild 2020-to-2026 PDFs from abuse.ch MalwareBazaar.",
        "vi": "Về nguồn gốc dữ liệu ở Slide 13, mọi tập mẫu đều có xuất xứ công khai, kiểm chứng được: 24.337 bản ghi từ bộ chuẩn RIT-PDFMal-2026 [13] trên tạp chí IEEE Access 2026 để kiểm tra rò rỉ phân tách; 42.875 tệp PDF nội bộ duy nhất theo SHA-256 tổng hợp từ Contagio [45], Zenodo [29], DARPA SafeDocs [32] và 1.256 tệp sạch bổ sung, được gom cụm chống trùng gần bằng TLSH khoảng cách tối thiểu 31 [46]; 4.318 tệp sạch ngoài nguồn từ veraPDF, Mozilla PDF.js, NapierOne, RFC Editor, arXiv, NIST, NASA, Federal Register và Văn phòng Bản quyền Hoa Kỳ; cùng 1.600 mẫu mã độc thực tế giai đoạn 2020–2026 từ kho abuse.ch MalwareBazaar."
      },
      {
        "en": "Crucially, 100 percent of the quantitative comparison metrics on Slides 14 through 19 (Tabular MLP, XGBoost [27], LightGBM [28], 1-hop GIN + static features [31], and standalone Static Rules [8]) were trained and executed directly by me on the exact same TLSH-disjoint splits and raw files, with every JSON output locked by a 64-character SHA-256 digest in Appendix C, Table C.5.",
        "vi": "Quan trọng nhất, **100% con số so sánh thực nghiệm từ Slide 14 đến Slide 19** (gồm Tabular MLP, XGBoost [27], LightGBM [28], mạng đồ thị 1 bước GIN + đặc trưng tĩnh [31] và bộ quét Luật tĩnh [8]) đều do **chính em trực tiếp huấn luyện và chạy đánh giá trên đúng cùng một phân vùng tách cụm TLSH ≥ 31 và cùng tập tệp thô**, toàn bộ tệp JSON kết quả đều khóa mã băm SHA-256 đủ 64 ký tự tại Phụ lục C, Bảng C.5 ạ."
      }
    ]
  },
  {
    "id": "q15",
    "code": "Q15",
    "thesisPdfPage": 38,
    "thesisPdfPageVi": 38,
    "refLabel": "Chapter 2 · Sec. 2.2–2.6, Equations (1)–(10) & Chapter 3 · Sec. 3.4–3.6, Tables 12, 15, 16, 17 & 20",
    "questionEn": "What are the exact architectural differences and mathematical improvements of PDF-TransGraph compared with standard Graphormer, message-passing GIN, VAPD, PDFObj2Vec-GIN, and gradient-boosted trees?",
    "questionVi": "Kiến trúc PDF-TransGraph khác biệt và cải tiến toán học cụ thể ở những điểm nào so với Graphormer gốc, mạng truyền thông điệp GIN, VAPD, PDFObj2Vec-GIN và cây tăng cường GBDT?",
    "intuitionVi": "5 cải tiến kiến trúc cốt lõi (Slide 10): (1) 23 đặc trưng đỉnh O(1) + bước đi ngẫu nhiên có hướng 16 bước [39] trong trần 200 đỉnh thay cho mô hình ngôn ngữ từng nút [24] -> chạy 1,66 ms trên CPU; (2) Độ lệch đường đi có hướng hai chiều + loại cạnh + đồ thị con Action-IR 8 bước + phạt chống ghép thay cho Graphormer vô hướng [38] và GIN [31] -> giữ 99,08% ở B=100; (3) Tập đích S có điều kiện + lấy mẫu 236 đỉnh đính kèm sạch thực tế khắc phục báo nhầm gói bài báo [23] -> 0/10 lỗi arXiv, 0,17% vs 1,17% FPR của GIN; (4) Chú ý chéo 28-D có mặt nạ khóa độ lệch về 0 khi không sự kiện giảm 98,18% báo nhầm so với luật tĩnh [8]; (5) Cổng đọc 1 lượt w_i + Mondrian Conformal nâng định vị có nhiễu từ 40,89% của GIN lên 93,60%.",
    "segments": [
      {
        "en": "I appreciate that question. PDF-TransGraph introduces five concrete mathematical and architectural improvements tailored to directed PDF object graphs on commodity CPUs. First, unlike flat GBDTs (XGBoost [27], LightGBM [28]) that count global file tags and drop to 78.44–89.91 percent recall under B = 100 page grafting, and unlike PDFObj2Vec-GIN [24] which runs a heavy Transformer language model on every passive font dictionary, I combine 23 constant-time structural node descriptors with 16-step directed random-walk encodings [39] inside a 200-node priority cap from /Catalog, achieving 1.66-millisecond CPU ONNX inference.",
        "vi": "Dạ kiến trúc PDF-TransGraph đóng góp năm cải tiến toán học và cấu trúc trực diện so với các họ mô hình trước đây để giải bài toán đồ thị PDF trên CPU. Thứ nhất, khác với cây GBDT phẳng (XGBoost [27], LightGBM [28]) đếm tần suất toàn tệp nên bị sụt độ nhạy xuống 78,44%–89,91% khi ghép 100 nhánh sạch, và khác với PDFObj2Vec-GIN [24] chạy mô hình ngôn ngữ Transformer nặng lên từng đối tượng phông chữ thụ động, em biểu diễn mỗi đỉnh bằng 23 đặc trưng cấu trúc tính trong thời gian hằng số O(1) kết hợp mã hóa bước đi ngẫu nhiên có hướng 16 bước [39] trong trần 200 đỉnh ưu tiên từ gốc /Catalog, giúp lõi ONNX chạy chỉ mất 1,66 mili-giây trên CPU."
      },
      {
        "en": "Second, standard Graphormer [38] uses symmetric undirected shortest-path distance and 1-hop GIN [31] averages local neighbors across hops. In Equations (2)–(4), I replace undirected distance with asymmetric forward bias b_fwd(d_ij), reverse bias b_rev(d_ji), and typed relation bias b_edge(r_ij), paired with a 24-feature Action-IR vector restricted strictly to the eight-hop causal cone around active sinks and regularized by asymmetric monotonicity loss L_mono in Equation (8). In Table 17, removing Action-IR drops internal Macro-F1 from 0.99950 to 0.99800.",
        "vi": "Thứ hai, Graphormer gốc của Ying và cs. [38] dùng khoảng cách đường đi ngắn nhất đối xứng vô hướng, còn mạng GIN [31] trộn trung bình láng giềng qua các bước truyền thông điệp. Tại Công thức (2)–(4), em thay bằng thiên lệch chú ý bất đối xứng gồm chiều xuôi b_fwd(d_ij), chiều ngược b_rev(d_ji) và mã loại tham chiếu b_edge(r_ij), đồng thời trích riêng vectơ Action-IR 24 chiều khóa chặt trong vùng nón nhân quả tối đa 8 bước quanh nút đích kèm hàm phạt đơn điệu bất đối xứng L_mono ở Công thức (8). Thí nghiệm cắt bỏ ở Bảng 17 chứng minh nếu bỏ Action-IR thì F1-macro nội bộ sụt từ 0,99950 xuống 0,99800."
      },
      {
        "en": "Third, whereas unsupervised benign-only VAPD [23] misflags rare multi-attachment academic bundles, I enforce a conditional sink rule S and bootstrap 236 genuine benign training filespec vectors over passive reference code-7 edges, cutting arXiv LaTeX false alarms from 10/10 to 0/10 and outperforming GIN's 1.17 percent external TLSH false-positive rate down to 0.17 percent. Fourth and fifth, branchless 28-D AST/URI/QR cross-attention with a 0-ULP zero-activity mask cuts live archive false alarms by 98.18 percent (385 to 7/3,127) while lifting wild malware recall up to 7.69 times over structure-only models, and the single-pass gate-plus-max readout w_i in Equation (5) paired with Mondrian Conformal sets in Equations (9)–(10) raises multi-sink localization Hit@1 from 40.89 percent under GIN gradients to 93.60 percent without any backward pass.",
        "vi": "Thứ ba, trong khi mô hình bất thường một lớp sạch VAPD [23] dễ báo nhầm các gói bài báo học thuật đính kèm nhiều tệp nguồn, em thiết kế quy tắc tập đích S có điều kiện kết hợp lấy mẫu thực nghiệm từ đúng 236 đỉnh filespec lành có thật nối qua cạnh tham chiếu thường mã 7, giúp xóa sạch 10/10 ca báo nhầm gói LaTeX arXiv và kéo FPR cụm TLSH ngoài nguồn xuống 0,17% so với 1,17% của GIN. Thứ tư và thứ năm, khối chú ý chéo ngữ nghĩa 28 chiều (AST, 36-D URI, QR) có mặt nạ triệt nhiễu 0-ULP cắt giảm 98,18% báo nhầm trên kho 3.127 PDF (từ 385 xuống 7) đồng thời nâng độ nhạy mã độc thực tế cao gấp tới 7,69 lần so với mô hình thuần cấu trúc; còn tầng đọc kép cổng chú ý ghép gộp cực đại ở Công thức (5) đi cùng tập Mondrian Conformal ở Công thức (9)–(10) nâng độ chính xác định vị Hit@1 khi có liên kết nhiễu từ 40,89% của đạo hàm GIN lên 93,60% ngay trong một lượt chạy thẳng ạ."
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
    "intuitionVi": "Huấn luyện 3 chặng trên 36.542 PDF (6 ep tiền huấn luyện tự giám sát GraphMAE -> 24 ep cấu trúc kèm phạt chống ghép & lấy mẫu 236 đỉnh đính kèm sạch -> 28 ep chú ý chéo 28-D + nhiệt độ T* = 1,12551). Cắt bỏ trên cùng tập seed 42 (Slide 15 & 16): bỏ Action-IR làm F1 nhóm đủ tụt 0,99858 -> 0,99430; bỏ độ lệch có hướng còn 0,99573; bỏ phạt đơn điệu làm độ nhạy khuyết đồ thị+nhiễu giảm 99,09% -> 97,72%; bỏ lấy mẫu 236 đính kèm sạch làm báo nhầm arXiv tăng từ 0/10 lên 10/10 (FPR sạch ngoài nguồn 0,17% -> 0,63%); bỏ chú ý chéo 28-D làm ROC-AUC MalwareBazaar sụt từ 0,8060 xuống 0,4711.",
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
        "en": "Removing monotonicity regularization lowers combined missing-graph plus file-noise recall from 217/219 (99.09 percent) to 214/219 (97.72 percent). Most critically for out-of-source deployment, removing the 236 real code-7 benign filespec bootstrap raises arXiv multi-attachment false positives from 0/10 to 10/10 (lifting pooled external TLSH benign FPR from 0.17 percent to 0.63 percent), while removing 28-D semantic cross-attention collapses two-class wild MalwareBazaar ROC-AUC from 0.8060 down to 0.4711 (48.13 percent Macro-F1).",
        "vi": "Nếu bỏ hàm phạt đơn điệu L_mono, độ nhạy trong điều kiện khuyết nhánh đồ thị kèm nhiễu cấp tệp sụt từ 217/219 (99,09%) xuống 214/219 (97,72%). Đặc biệt khi ra dữ liệu ngoài nguồn, nếu bỏ cơ chế lấy mẫu 236 đỉnh filespec lành trên cạnh mã 7 thì báo nhầm gói bài báo LaTeX arXiv nhảy từ 0/10 lên 10/10 (kéo FPR cụm TLSH sạch ngoài nguồn tăng từ 0,17% lên 0,63%); còn nếu bỏ khối chú ý chéo ngữ nghĩa 28 chiều thì ROC-AUC đối sánh hai lớp trên MalwareBazaar 2020–2026 sụt mạnh từ 0,8060 xuống chỉ còn 0,4711 (F1-macro 48,13%) ạ."
      }
    ]
  }
];
