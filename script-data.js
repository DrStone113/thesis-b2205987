// Natural conversational podium defense script (25 slides, 4 live demos, 16 Q&As) — v62 (v58 Deck) EN + VI
// Generated deterministically from v58_script_content.py; 1-to-1 synced across PPTX, KichBan, SoTay & Web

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
    "intuitionVi": "Mở đầu lễ phép, ấm áp, tự nhiên: Chào Hội đồng & Thầy hướng dẫn -> cảm ơn Quý Thầy Cô trước khi bắt đầu -> giới thiệu tên (bỏ đọc mã số sinh viên) và tên đề tài.",
    "segments": [
      {
        "en": "Good afternoon, respected members of the Evaluation Committee, and my advisor, Dr. Thai Minh Tuan. Before I begin, thank you very much for joining my defense.",
        "vi": "Dạ em kính chào Quý Thầy Cô trong Hội đồng và Thầy hướng dẫn TS. Thái Minh Tuấn. Trước khi bắt đầu, em xin cảm ơn Quý Thầy Cô đã dành thời gian dự buổi bảo vệ của em."
      },
      {
        "en": "My name is Thach Nguyen Khang. Today I am honored to present my thesis: Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Em là Thạch Nguyễn Khang. Hôm nay em xin trình bày đề tài: Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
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
    "intuitionVi": "Chỉ lướt 1 câu thật gọn dưới 6 giây qua lộ trình 7 phần khớp cuốn luận văn in, tuyệt đối không đứng đọc lại danh mục.",
    "segments": [
      {
        "en": "My talk follows seven parts, moving from the problem and method to experiments and a live demo.",
        "vi": "Bài trình bày của em gồm bảy phần, đi từ bài toán thực tế đến phương pháp, thực nghiệm và chạy thử."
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
    "intuitionVi": "Mục 1/7 (Đặt vấn đề): Bình thường ai cũng tưởng PDF là trang giấy phẳng, nhưng thực chất bên dưới là đồ thị các đối tượng nối với nhau. Kẻ tấn công chèn cả trăm trang sạch làm loãng bộ đếm từ khóa, nhưng đường nối từ gốc Catalog tới mã độc vẫn nằm nguyên.",
    "segments": [
      {
        "en": "First, in daily work we usually treat a PDF like flat paper. Under ISO 32000-2, though, it is really a directed graph linking scripts beside normal pages.",
        "vi": "Đầu tiên, bình thường chúng ta hay xem PDF như trang văn bản phẳng. Nhưng theo chuẩn ISO 32000-2, bên dưới nó là một đồ thị có hướng nối các mã lệnh ngay cạnh trang thường."
      },
      {
        "en": "Evasion studies show that adding a hundred clean pages dilutes file-wide keyword counts, while the Catalog-to-Script trigger path stays untouched.",
        "vi": "Các nghiên cứu tấn công né tránh cho thấy khi kẻ tấn công chèn thêm cả trăm trang sạch, tỷ lệ từ khóa toàn tệp bị loãng đi, nhưng đường kích hoạt từ gốc Catalog tới Script vẫn giữ nguyên."
      },
      {
        "en": "Meanwhile, simple keyword rules often misflag clean academic attachments, and virtual-machine sandboxes take seconds per file while missing static phishing links.",
        "vi": "Trong khi đó, luật quét từ khóa đơn giản lại dễ bắt nhầm bài báo có tệp đính kèm, còn mở tệp trong máy ảo sandbox vừa mất nhiều giây vừa dễ sót liên kết lừa đảo tĩnh."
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
    "intuitionVi": "Mục 2/7 (Khảo sát khách quan 4 nhóm phương pháp): Điểm khách quan đầu vào, khả năng và giới hạn của từng nhóm (luật tĩnh thiếu ngữ cảnh tham chiếu, máy ảo khởi chạy nặng và sót mồi tĩnh, thống kê gộp dễ loãng khi ghép nhánh, đồ thị 1 lớp VAPD nhầm gói đính kèm còn PDFObj2Vec chạy mô hình ngôn ngữ từng nút) — chưa chốt giải pháp trước Slide 6.",
    "segments": [
      {
        "en": "Second, when we survey existing PDF detectors across these four families, each balances runtime speed against structural context.",
        "vi": "Thứ hai, khi khảo sát các hệ thống phát hiện PDF hiện có theo bốn nhóm trên bảng, mỗi nhóm đều đánh đổi giữa tốc độ chạy và ngữ cảnh."
      },
      {
        "en": "Linear rules miss reference paths and compressed streams, while dynamic viewer sandboxes start up slowly and miss static phishing links.",
        "vi": "Luật tĩnh bỏ sót đường tham chiếu và luồng nén, còn máy ảo trình đọc khởi chạy nặng nề và dễ sót các liên kết lừa đảo tĩnh."
      },
      {
        "en": "File-wide ratios dilute under grafting and flat trees drop cross-edges. Among prior graphs, one-class VAPD misflags attachment bundles while PDFObj2Vec runs language models per node.",
        "vi": "Tỷ lệ gộp toàn tệp dễ loãng khi ghép nhánh còn cây phẳng mất cạnh chéo; ở hướng đồ thị trước đây, VAPD một lớp hay nhầm gói đính kèm còn PDFObj2Vec chạy mô hình ngôn ngữ từng nút."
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
    "intuitionVi": "Mục 2/7 (5 công trình 2016–2025): Điểm mượt từ Carmony (mở Adobe Reader nên chậm), Chen & TRANSCENDENT (biểu diễn phẳng), tới năm 2025 là VAPD (nhầm bài báo đính kèm) và PDFObj2Vec (nặng CPU) -> nêu khoảng trống chưa ai giải quyết đồng thời cả 5 yêu cầu trên CPU.",
    "segments": [
      {
        "en": "We see these limits clearly across five peer-reviewed studies from NDSS, USENIX Security, IEEE S&P, and ACM CCS between 2016 and 2025.",
        "vi": "Những giới hạn này thể hiện rất rõ qua năm công trình công bố tại NDSS, USENIX Security, IEEE S&P và ACM CCS từ năm 2016 đến 2025 trên bảng."
      },
      {
        "en": "Carmony hooks Adobe Reader slowly at runtime, while Chen and TRANSCENDENT rely on flat features that lose cross-references under page grafting.",
        "vi": "Carmony gắn móc theo dõi lúc mở Adobe Reader nên chậm, còn Chen và TRANSCENDENT dùng đặc trưng phẳng nên đánh mất liên kết chéo khi tệp bị ghép thêm trang."
      },
      {
        "en": "In 2025, VAPD still misflags clean academic bundles and PDFObj2Vec runs heavy node language models, leaving all five CPU needs unsolved together.",
        "vi": "Đến năm 2025, VAPD vẫn báo nhầm gói bài báo sạch còn PDFObj2Vec chạy mô hình ngôn ngữ nặng ở từng nút, nên chưa hướng tĩnh nào giải quyết trọn cả năm yêu cầu trên CPU."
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
    "intuitionVi": "Mục 3/7 (Mục tiêu & 3 câu hỏi nghiên cứu): Chốt phạm vi quét tĩnh trên CPU và đọc rành mạch 3 câu hỏi RQ1 (chống chèn 100 trang sạch), RQ2 (ít báo nhầm đính kèm hợp lệ), RQ3 (độ tin cậy + chỉ đúng nút độc + khử độc giữ nguyên nội dung trong mili-giây).",
    "segments": [
      {
        "en": "Third, my thesis focuses on static CPU detection of PDFs with graph triggers or static URI and QR lures, guided by three research questions.",
        "vi": "Thứ ba, luận văn của em tập trung phát hiện tĩnh trên CPU các tệp PDF chứa khóa kích hoạt đồ thị hoặc mồi liên kết URI và mã QR, xoay quanh ba câu hỏi nghiên cứu."
      },
      {
        "en": "RQ1 asks how to keep high sensitivity behind up to 100 grafted clean pages. RQ2 asks how to separate threats from clean attachments with few false alarms.",
        "vi": "RQ1 đặt vấn đề làm sao giữ độ nhạy cao khi mã độc ẩn sau tới 100 trang sạch. RQ2 hỏi làm sao phân biệt mã độc với tệp đính kèm hợp lệ mà rất ít báo nhầm."
      },
      {
        "en": "And RQ3 asks how to provide calibrated certainty, trigger localization, and content-preserving sanitization in milliseconds on standard CPUs.",
        "vi": "Và RQ3 hỏi làm sao vừa đo được độ chắc chắn thống kê, vừa chỉ đúng đối tượng độc và khử độc giữ nguyên nội dung chỉ trong vài trăm mili-giây trên CPU phổ thông."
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
    "intuitionVi": "Mục 4/7 (Quy trình 6 bước): Nêu rõ lựa chọn hướng học máy đồ thị có hướng gọn nhẹ ngay đầu phần Phương pháp, đọc thẳng trong RAM không mở tệp. Bước 1–2 dùng 3 trình đọc lấy ra 4 góc nhìn; Bước 3–6 chấm điểm, đóng nhãn độ tin cậy Conformal và khử độc CDR tại chỗ.",
    "segments": [
      {
        "en": "Fourth, to answer all three questions on CPU, I chose lightweight directed-graph learning, and I built this six-stage static pipeline. It reads PDF bytes in memory without rendering pages or running code.",
        "vi": "Thứ tư, để trả lời ba câu hỏi đó trên CPU, em chọn hướng học máy đồ thị có hướng gọn nhẹ và xây dựng quy trình tĩnh sáu bước, đọc thẳng byte PDF trong bộ nhớ mà không mở trang hay chạy mã nhúng."
      },
      {
        "en": "Stages 1 and 2 cross-check three parsers to build four views. These cover file stats, a priority graph, Action-IR subgraphs, and 28-D script-link cues.",
        "vi": "Bước 1 và bước 2 đối chiếu ba trình đọc để tạo bốn góc nhìn: thống kê toàn tệp, đồ thị đối tượng ưu tiên, vùng đồ thị con quanh nút kích hoạt Action-IR, và 28 đặc trưng mã lệnh cùng liên kết."
      },
      {
        "en": "Stages 3 to 6 fuse those views in PDF-TransGraph, score behaviors, form Mondrian Conformal sets, and disarm threats in place via CDR.",
        "vi": "Từ bước 3 đến bước 6, mô hình PDF-TransGraph gộp bốn nguồn này để chấm điểm, phân loại hành vi, tạo tập dự đoán Mondrian Conformal và gỡ khóa độc ngay tại chỗ."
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
    "intuitionVi": "Trích xuất & Đồ thị (97,35% thời gian quét): Nói mượt '1,5 gigabyte bộ nhớ' (thay vì gibibyte), giữ tối đa 200 đỉnh ưu tiên từ gốc Catalog, và nhấn mạnh tệp đính kèm chỉ bị đưa vào tập đích kích hoạt S nếu đi kèm lệnh chạy hoặc script.",
    "segments": [
      {
        "en": "At extraction, I cross-check pypdf, QPDF, and MuPDF in memory under 45-second and 1.5-gigabyte limits, isolating malformed syntax safely.",
        "vi": "Ở khâu trích xuất, em chạy đối chiếu ba thư viện pypdf, QPDF và MuPDF ngay trong bộ nhớ dưới trần 45 giây và 1,5 gigabyte, cô lập an toàn các tệp lỗi cú pháp."
      },
      {
        "en": "Priority selection caps graphs at 200 vertices across nine node and eight edge types, with eight-step contraction and 16-step directed random walks.",
        "vi": "Thuật toán duyệt ưu tiên giữ lại tối đa 200 đỉnh thuộc chín loại đối tượng và tám loại tham chiếu, kết hợp gom vùng lân cận tám bước và bước đi ngẫu nhiên có hướng 16 bước."
      },
      {
        "en": "Crucially, attachment nodes enter active target set S only when an action or script is present, so passive research attachments avoid false subgraphs.",
        "vi": "Điểm mấu chốt là nút tệp đính kèm chỉ được đưa vào tập đích kích hoạt S khi đi cùng lệnh thực thi hoặc script, nhờ vậy bài báo đính kèm mã nguồn sạch không bị sinh vùng nghi vấn giả."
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
    "intuitionVi": "Kiến trúc PDF-TransGraph: Đọc tròn 'gần một triệu tham số' (nearly one million parameters — trên slide vẫn in chính xác 959.992 để Hội đồng nhìn) và 'khoảng 3,6 MiB'. Giải thích tự nhiên 2 mặt nạ: tệp hỏng không dựng được đồ thị thì tự tắt nhánh đồ thị; tệp không có script/link/QR thì khóa độ lệch ngữ nghĩa về đúng số 0.",
    "segments": [
      {
        "en": "Next is my core model, PDF-TransGraph. It fuses all four views in nearly one million parameters inside a compact 3.6-MiB branchless ONNX core.",
        "vi": "Tiếp theo là mô hình chính PDF-TransGraph. Mạng hợp nhất cả bốn nguồn thông tin trong gần một triệu tham số và đóng gói gọn thành lõi ONNX khoảng 3,6 MiB."
      },
      {
        "en": "Three directed Graphormer layers add forward, reverse, and edge-type path biases, while availability masks mute missing graph branches on damaged files.",
        "vi": "Ba tầng Graphormer có hướng cộng trực tiếp độ lệch đường đi chiều xuôi, chiều ngược và loại cạnh, đồng thời tự tắt nhánh đồ thị nếu tệp bị hỏng nặng không dựng được cây."
      },
      {
        "en": "A one-pass gate ranks suspicious nodes directly. Meanwhile, a silence mask locks the 28-D semantic shift at zero whenever no script, link, or QR cue appears.",
        "vi": "Ở đầu ra, cổng chú ý xếp hạng luôn nút đáng ngờ ngay trong một lượt chạy, còn mặt nạ khóa nhiễu giữ độ lệch ngữ nghĩa 28 chiều ở đúng số 0 khi tệp không có mã lệnh, liên kết hay mã QR."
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
    "intuitionVi": "5 cải tiến kiến trúc AI đặt cạnh mô hình trước: Nói thoát ý, dễ nghe — 23 đặc trưng tính tức thì thay cho mô hình ngôn ngữ từng nút; độ lệch hai chiều + đồ thị con tám bước thay cho trộn láng giềng vô hướng; xét đính kèm có điều kiện; chú ý chéo 28 chiều; và tập dự đoán biết từ chối phán bừa trên mẫu lạ.",
    "segments": [
      {
        "en": "This table compares five mechanisms in PDF-TransGraph against prior literature designs and baselines tested next on identical splits.",
        "vi": "Bảng này đặt năm cải tiến kiến trúc của PDF-TransGraph cạnh các thiết kế trong bài báo gốc và nhóm mô hình đối chứng sẽ chạy trên cùng tập dữ liệu ở phần sau."
      },
      {
        "en": "Instead of heavy node language models or neighbor averaging, I pair 23 fast node features with directed path biases and an eight-step subgraph.",
        "vi": "Thay vì chạy mô hình ngôn ngữ nặng trên từng nút hay trộn trung bình láng giềng vô hướng, em ghép 23 đặc trưng đỉnh tính tức thì với độ lệch đường đi hai chiều và vùng đồ thị con tám bước."
      },
      {
        "en": "Conditional attachment targets and benign attachment sampling prevent academic false alarms. Meanwhile, 28-D cross-attention and class-calibrated abstaining sets handle lures and drift.",
        "vi": "Song song đó, quy tắc xét đính kèm có điều kiện cùng mẫu đính kèm sạch giúp tránh bắt nhầm bài báo, còn chú ý chéo 28 chiều và tập dự đoán có quyền từ chối phán cứng giúp xử lý gọn mồi lừa đảo và mẫu lạ."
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
    "intuitionVi": "3 khối Huấn luyện, Mondrian Conformal & Khử độc CDR: Giữ chuẩn mệnh đề khả hoán trong từng lớp ở alpha = 0,01 (>= 99% nhãn thật nằm trong tập dự đoán) và quy tắc bàn giao đóng an toàn của pikepdf CDR (đạt hậu kiểm tài nguyên VÀ quét lại ONNX lành tính).",
    "segments": [
      {
        "en": "In Block A, training runs self-supervised pretraining first, then anti-grafting tuning with real benign attachment sampling, and finally 28-D semantic alignment.",
        "vi": "Ở khối A, mô hình học qua ba chặng: tiền huấn luyện tự giám sát trên tệp chưa nhãn, tinh chỉnh chống ghép trang kèm mẫu đính kèm sạch thực tế, rồi căn chỉnh nhánh ngữ nghĩa 28 chiều."
      },
      {
        "en": "In Block B, Mondrian Conformal sets per-class thresholds at miscoverage alpha 0.01 and can abstain on unfamiliar files. Within each class, its prediction set contains the true label at least 99 percent of the time under within-class exchangeability.",
        "vi": "Ở khối B, Mondrian Conformal đặt ngưỡng riêng từng lớp ở mức sai số alpha 0,01 và cho phép từ chối phán cứng trên tệp lạ. Trong từng lớp, tập dự đoán chứa nhãn thật tối thiểu 99% dưới giả thiết khả hoán trong từng lớp."
      },
      {
        "en": "In Block C, pikepdf strips active triggers in place, delivering files only after passing resource audits and a benign ONNX rescan.",
        "vi": "Ở khối C, pikepdf gỡ khóa kích hoạt ngay trên luồng byte gốc và chỉ bàn giao tệp khi đồng thời đạt hậu kiểm tài nguyên và quét lại ONNX lành tính."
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
    "intuitionVi": "Đóng gói ONNX CPU & Nhánh Tầng 2 chọn lọc: Đọc tròn 'khoảng 7,6 MiB' (thay vì 7.62-mebibyte). Tầng 1 cố định cho tệp sạch đi thẳng; chỉ những tệp ít chữ nghi là ảnh chụp hóa đơn mới qua Tầng 2 đọc RapidOCR cục bộ và hỏi LLM trong khung dữ liệu cách ly lệnh.",
    "segments": [
      {
        "en": "In Part A, PDF-TransGraph plus the behavior and URI heads compile into one CPU ONNX bundle of about 7.6 MiB, needing no GPU.",
        "vi": "Ở phần A, mạng chính PDF-TransGraph cùng hai mạng hành vi và kiểm tra đường dẫn URI được đóng gói chung thành bộ ONNX khoảng 7,6 MiB, chạy thuần CPU không cần GPU."
      },
      {
        "en": "In Part B, to catch scriptless image invoices, frozen Tier-1 ONNX clears routine clean PDFs right away and forwards only text-sparse candidates.",
        "vi": "Ở phần B, để xử lý mồi hóa đơn chụp phẳng thành ảnh không có script, Tầng 1 cố định cho tệp sạch đi qua ngay và chỉ chuyển tiếp những tệp rất ít chữ."
      },
      {
        "en": "Tier-2 runs local RapidOCR and checks text inside random data tags with static corroboration, falling back to Tier-1 on timeout.",
        "vi": "Khi đó Tầng 2 đọc chữ trên ảnh bằng RapidOCR cục bộ, bọc văn bản trong thẻ ngẫu nhiên chống gài lệnh để hỏi LLM kèm đối chứng tĩnh, và tự quay về Tầng 1 nếu mạng chậm."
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
    "intuitionVi": "Mục 5/7 (5 tập dữ liệu & Chống rò rỉ): Giải thích gọn băm mờ TLSH gom tệp gần giống nhau vào chung một cụm để tập test không bị lộ mẫu biến thể từ tập train; khẳng định mọi mô hình có dấu sao đều tự huấn luyện/chạy trên đúng cùng phân vùng khóa SHA-256.",
    "segments": [
      {
        "en": "Fifth, I trained all models on an RTX 5060 Ti GPU and benchmarked runtime on an Intel Core i5 CPU and air-gapped REMnux.",
        "vi": "Thứ năm, bước sang phần thực nghiệm, em huấn luyện các mô hình trên GPU RTX 5060 Ti và đo vận hành thực tế trên CPU Intel Core i5 cùng máy ảo REMnux ngắt mạng."
      },
      {
        "en": "Datasets include 24,337 tabular rows and 42,875 internal PDFs grouped by TLSH fuzzy hashes. External tests add 4,318 clean publisher and arXiv files, 1,600 MalwareBazaar threats, and 80 live PDFs.",
        "vi": "Năm bộ dữ liệu gồm 24.337 dòng đặc trưng bảng, 42.875 PDF nội bộ gom cụm băm mờ TLSH chống rò rỉ, 4.318 tệp sạch từ nhà xuất bản và arXiv, 1.600 mẫu MalwareBazaar và 80 PDF thực."
      },
      {
        "en": "Every asterisk-marked baseline ran on these exact SHA-256-locked splits, including boosted trees, 1-hop Graph Isomorphism Network GIN, and static rules.",
        "vi": "Mọi mô hình đối chứng gắn dấu sao, từ cây quyết định 29 chiều, mạng đẳng cấu đồ thị một bước GIN đến bộ luật tĩnh, đều được em chạy trực tiếp trên đúng phân vùng khóa SHA-256 này."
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
    "intuitionVi": "Kết quả RQ1 (Chống chèn 100 nhánh trang sạch): Tụt còn 26,1% MLP* (26.1% MLP*), 78,4% LightGBM*, 89,9% XGBoost*, còn PDF-TransGraph giữ 99,08% (trung bình 5 seed 99,63% tại 0,5% FPR) và bắt đủ 25/25 tệp ghép byte thật. Giải thích luôn vì sao GIN* giữ được ghép trang nhưng lại báo nhầm ngoài nguồn cao và định vị kém.",
    "segments": [
      {
        "en": "For RQ1, grafting 100 clean branches onto 218 threat graphs drops Tabular MLP to 26.1 percent, LightGBM to 78.4, and XGBoost to 89.9.",
        "vi": "Với RQ1, khi ghép thêm 100 nhánh trang sạch vào 218 đồ thị mã độc, độ nhạy của MLP phẳng rơi xuống 26,1%, LightGBM còn 78,4% và XGBoost còn 89,9%."
      },
      {
        "en": "PDF-TransGraph holds 99.08 percent recall and catches all 25 byte-grafted PDFs. Across five seeds, it averages 99.63 percent at a 0.5 percent false-positive rate.",
        "vi": "Trong khi đó, PDF-TransGraph giữ vững 99,08% ở ngưỡng vận hành, bắt đủ cả 25 tệp PDF ghép byte thật và đạt trung bình 5 lần chạy 99,63% tại mốc 0,5% báo nhầm."
      },
      {
        "en": "While 1-hop GIN also resists grafting here, it suffers 1.17 percent external false alarms and just 40.9 percent trigger localization under distractors.",
        "vi": "Riêng mạng GIN một bước tuy giữ được độ nhạy khi ghép trang, nhưng sang dữ liệu ngoài nguồn lại báo nhầm tới 1,17% và chỉ định vị trúng 40,9% khi có liên kết nhiễu."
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
    "intuitionVi": "Kết quả RQ2 Nội bộ & Bảng cắt bỏ (Ablation): Dẫn đầu cả 4 baseline với F1-macro 0,99930 (60,2% trọng số thuộc về đồ thị), seed 42 đạt 99,95% và 0 báo nhầm, giảm tới 74% sai số hiệu chuẩn ECE. Bảng B bên phải chứng minh bỏ bất kỳ mô-đun nào hiệu năng cũng sụt.",
    "segments": [
      {
        "en": "For RQ2 in Panel A, PDF-TransGraph leads all four baselines on 2,027 test PDFs at 0.99930 Macro-F1, giving graphs 60.2 percent weight.",
        "vi": "Sang RQ2 ở biểu đồ A trên 2.027 tệp kiểm thử nội bộ, PDF-TransGraph dẫn đầu cả bốn mô hình đối chứng với F1-macro 0,99930 và dành 60,2% trọng số hợp nhất cho nhánh đồ thị."
      },
      {
        "en": "Seed 42 reaches 99.95 percent accuracy with zero false alarms, while calibration error ECE drops by up to 74 percent compared with boosted trees.",
        "vi": "Ở seed 42, mô hình đạt độ chính xác 99,95% mà không báo nhầm tệp sạch nào, đồng thời giảm tới 74% sai số hiệu chuẩn xác suất ECE so với cây tăng cường."
      },
      {
        "en": "Even with missing graphs and file noise, it catches 217 of 219 threats. Panel B confirms that dropping any module hurts internal, arXiv, or wild performance.",
        "vi": "Ngay cả khi khuyết nhánh đồ thị kèm nhiễu tệp, mô hình vẫn bắt được 217 trên 219 mẫu độc; và bảng cắt bỏ B cho thấy bớt thành phần nào cũng làm giảm kết quả nội bộ, arXiv hoặc ngoài nguồn."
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
    "intuitionVi": "Kết quả RQ2 Ngoài nguồn (3.127 tệp sạch & MalwareBazaar 2020–2026): Giảm 98,2% cảnh báo giả so với luật tĩnh (từ 385 xuống 7 tệp = 0,22%). Trên MalwareBazaar, mô hình thuần cấu trúc dưới 8%; Tầng 1 bắt đủ 100% mẫu có khóa kích hoạt (33,38% toàn tập); ghép Tầng 2 nâng lên 68,38% ở mức báo nhầm 0,26% kho thô (8/3.127, +1 tệp) và 0,49% cụm TLSH (6/1.228, +0 cụm mới).",
    "segments": [
      {
        "en": "In Panel A, Tier-1 cuts 3,127-file archive false alarms by 98.2 percent versus static rules to 0.22 percent. That stays well below GIN.",
        "vi": "Ở biểu đồ A ngoài nguồn, Tầng 1 kéo tỷ lệ báo nhầm trên 3.127 tệp sạch giảm 98,2% so với luật tĩnh xuống chỉ còn 0,22% (tức 7 tệp), thấp hơn hẳn mạng GIN."
      },
      {
        "en": "In Panel B on MalwareBazaar, structure-only baselines stay below 8 percent. Tier-1 catches every active trigger, reaching 33.38 percent overall and 44.12 percent post-2022.",
        "vi": "Ở biểu đồ B trên MalwareBazaar, ba mô hình thuần cấu trúc đều dưới 8%, còn Tầng 1 bắt trọn 100% mẫu có khóa kích hoạt, đạt 33,38% toàn tập và 44,12% ở giai đoạn mới sau 2022."
      },
      {
        "en": "Adding optional Tier-2 lets 2,883 clean PDFs exit at Tier-1. False alarms stay at 0.26 percent raw and 0.49 percent TLSH, reaching 68.38 percent recall.",
        "vi": "Khi bật thêm Tầng 2 chọn lọc, 2.883 tệp sạch dừng ngay ở Tầng 1; báo nhầm giữ ở 0,26% tệp thô và 0,49% cụm TLSH, còn độ nhạy tăng lên 68,38%."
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
    "intuitionVi": "Kết quả RQ3 Mondrian Conformal: Giữ tách bạch 2 mẫu số cực rõ — độ phủ nhãn thật 97,68% (1.980/2.027 tệp test, tách 47 tệp sát biên vào tập rỗng), và 100% dự đoán chốt một nhãn (1.980/1.980 tập đơn trị) đều đúng; trên 3.558 tệp sạch ngoài nguồn đạt 99,63% đơn trị lành tính, chỉ 0,20% nhầm độc.",
    "segments": [
      {
        "en": "For RQ3, Mondrian Conformal calibrated on 2,152 PDFs reaches 97.68 percent true-label set coverage, covering 1,980 of 2,027 test files. All 1,980 single-label predictions, or singletons, are correct at 100 percent accuracy, while 47 borderline files enter empty sets for review.",
        "vi": "Bước sang RQ3, Mondrian Conformal hiệu chuẩn trên 2.152 tệp đạt độ phủ tập nhãn thật 97,68% (1.980 trên 2.027 tệp test). Cả 1.980 dự đoán chốt một nhãn (tập đơn trị) đều đúng ở mức 100%, còn 47 tệp sát biên vào tập rỗng để rà soát."
      },
      {
        "en": "Across 3,558 external clean PDFs, observed singleton rates are 99.63 percent benign on 3,545 files and 0.20 percent false malicious, with six abstentions.",
        "vi": "Trên 3.558 tệp sạch ngoài nguồn, tỷ lệ đơn trị quan sát được là 99,63% lành tính (3.545 tệp) và chỉ 0,20% nhầm sang độc hại (7 tệp), kèm 6 tệp chuyển rà soát."
      },
      {
        "en": "On wild malware, it certifies all 93 active-trigger clusters and flags 29 shifted clusters as empty sets. All 1,586 PyTorch and ONNX runs match.",
        "vi": "Trên mã độc thực tế, tầng này chốt đúng cả 93 cụm khóa kích hoạt, tách 29 cụm biến đổi lạ vào tập rỗng và khớp trọn 1.586 trên 1.586 lượt chạy giữa PyTorch và ONNX."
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
    "intuitionVi": "Kết quả RQ3 Định vị nút độc (Hit@1 có điều kiện): Giải thích rõ vì sao thêm 6 liên kết sạch khoảng cách 0 làm đồ thị 1 nút độc chỉ được chia 1/7 điểm, kéo trung bình 203 đồ thị của luật khoảng cách bằng 0 xuống 36,2%, trong khi cổng một lượt w_i giữ vững 93,6% (và 100% trên 12 tệp PDF thật).",
    "segments": [
      {
        "en": "For top-one trigger ranking among detected threats (conditional Hit-at-1), the zero-distance rule reaches 99.9 percent without distractors. Adding six benign distance-zero links gives a one-trigger graph 1/7 credit under 1/k tie splitting. Across all 203 mixed graphs, the zero-distance rule averages 36.2 percent.",
        "vi": "Trên tệp độc đã phát hiện (Hit@1 có điều kiện), luật khoảng cách bằng 0 đạt 99,9% nếu không nhiễu. Thêm sáu liên kết sạch khoảng cách 0 làm đồ thị một nút độc chỉ nhận 1/7 điểm theo phép chia 1/k. Tính trên cả 203 đồ thị trộn, luật khoảng cách bằng 0 còn trung bình 36,2%."
      },
      {
        "en": "Across those 203 mixed graphs, seed-42 one-pass gate w_i holds 93.6 percent versus 40.9 percent for GIN. On 12 live multi-link PDFs, gate w_i reaches 100 percent versus 32.9 percent for the zero-distance rule.",
        "vi": "Ngược lại, trên 203 đồ thị trộn đó, cổng một lượt w_i (seed 42) giữ 93,6% so với 40,9% của GIN, và đạt 100% trên 12 tệp PDF thực tế đa liên kết so với 32,9% của luật khoảng cách bằng 0."
      },
      {
        "en": "Picking the readout view strictly on validation data gives 88.70% internal and 96.67% live five-seed Hit-at-1 with zero backward passes.",
        "vi": "Chọn chế độ đọc trên tập xác thực giúp Hit@1 trung bình 5 lần đạt 88,70% nội bộ và 96,67% tệp thật, không tốn đạo hàm ngược."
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
    "intuitionVi": "Kết quả RQ3 Tốc độ CPU & Khử độc CDR: Lõi ONNX chạy 1,66 ms (nhanh gấp 3,31 lần PyTorch); cả 3 mạng ONNX + Conformal chỉ tốn 3,87 ms (2,65%), phần còn lại 97,35% là đọc đối chiếu 3 trình đọc. Quét toàn trình 134,4 ms (5,03 tệp/giây); khử độc pikepdf 8/8 tệp giữ nguyên chữ và SSIM 1,00 trong 418,5 ms.",
    "segments": [
      {
        "en": "Finally for RQ3, on an Intel Core i5 CPU with no GPU, branchless ONNX runs in 1.66 milliseconds, 3.31 times faster than PyTorch.",
        "vi": "Cuối cùng ở RQ3, đo trên CPU Intel Core i5 không dùng GPU, lõi ONNX không rẽ nhánh chạy chỉ mất 1,66 mili-giây, nhanh gấp 3,31 lần PyTorch."
      },
      {
        "en": "Three-parser parsing takes 97.35 percent of stage time, while all three ONNX models plus Conformal take 3.87 milliseconds. Full scans average 134.4 milliseconds median, or 5.03 PDFs per second.",
        "vi": "Khâu đối chiếu ba trình đọc chiếm 97,35% thời gian, còn cả ba mạng ONNX cộng Conformal chỉ mất 3,87 mili-giây. Quét toàn trình đạt trung vị 134,4 mili-giây, tương đương hơn 5 tệp mỗi giây."
      },
      {
        "en": "In-place pikepdf CDR cleans and rescans all eight live threats in 418.5 milliseconds median, keeping full text and visual similarity SSIM at 1.00.",
        "vi": "Khâu khử độc pikepdf tại chỗ làm sạch và quét lại cả tám tệp độc thực tế trong trung vị 418,5 mili-giây, giữ nguyên toàn bộ văn bản với độ giống hình ảnh SSIM đạt 1,00."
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
    "intuitionVi": "Mục 6/7 (4 đóng góp chính): Đọc tròn 'khoảng 7,6 MiB' cho gói ONNX CPU, điểm gãy gọn 4 kết quả từ bộ trích xuất 3 trình đọc -> mạng PDF-TransGraph -> gói ONNX + Conformal + định vị 1 lượt + CDR -> kiểm định chống rò rỉ kèm Tầng 2 chọn lọc.",
    "segments": [
      {
        "en": "Sixth, to sum up, my thesis contributes four end-to-end static defense components built for everyday CPUs.",
        "vi": "Thứ sáu, tóm lại, luận văn của em đóng góp bốn kết quả xuyên suốt cho bài toán phòng vệ PDF tĩnh trên máy chủ CPU phổ thông."
      },
      {
        "en": "First is a fault-isolated three-parser extractor with conditional targets. Second is unified PDF-TransGraph with benign attachment sampling and 28-D cross-attention.",
        "vi": "Một là bộ trích xuất đối chiếu ba trình đọc cô lập lỗi với tập đích có điều kiện; hai là mạng PDF-TransGraph hợp nhất bốn kênh kèm lấy mẫu đính kèm sạch thực tế và chú ý chéo 28 chiều."
      },
      {
        "en": "Third is a compact 7.6-MiB CPU ONNX suite uniting Conformal sets, one-pass localization, and in-place CDR. Fourth is a leak-free wild audit with optional Tier-2 triage.",
        "vi": "Ba là bộ thực thi ONNX CPU gọn nhẹ khoảng 7,6 MiB kết hợp tập tin cậy Conformal, định vị một lượt và khử độc tại chỗ; bốn là quy trình kiểm định chống rò rỉ dữ liệu kèm nhánh Tầng 2 chọn lọc."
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
    "intuitionVi": "3 hạn chế minh bạch & hướng mở rộng: Nói thẳng, cầu thị — (1) 412 cụm mồi ảnh hoặc tên miền sạch lọt Tầng 2 -> chưng cất về 1 mô hình CPU cục bộ; (2) trần 200 đỉnh -> gộp phân cấp & gắn đặc trưng URI lên từng đỉnh; (3) seed 43 nhạy dấu cổng đọc ở B=100 -> ràng buộc cổng không âm & tái hiệu chuẩn định kỳ.",
    "segments": [
      {
        "en": "Three honest experimental limitations also point directly to my next research steps.",
        "vi": "Ba hạn chế thực nghiệm minh bạch cũng gợi mở trực tiếp ba hướng nghiên cứu tiếp theo của em."
      },
      {
        "en": "First, 412 subtle image or clean-domain decoys evade Tier-2, motivating distillation into one local CPU model. Second, the 200-vertex cap motivates hierarchical pooling and node-level URI cues.",
        "vi": "Một là 412 cụm mồi ảnh hoặc tên miền sạch lọt Tầng 2, gợi mở chưng cất OCR và LLM về một mô hình CPU. Hai là trần 200 đỉnh gợi mở gộp phân cấp và gắn đặc trưng URI từng đỉnh."
      },
      {
        "en": "Third, seed 43 shows gate sign sensitivity under 100 grafted branches, motivating non-negative gate constraints and periodic Conformal recalibration.",
        "vi": "Ba là ở seed 43, cổng chú ý nhạy dấu khi ghép 100 nhánh sạch, dẫn tới hướng ràng buộc cổng không âm và hiệu chuẩn lại định kỳ."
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
    "intuitionVi": "Mục 7/7 (Dẫn sang Live Demo): Đặt đúng vai trò web chỉ là giao diện nhỏ bọc quanh lõi ONNX để Quý Thầy Cô tiện quan sát trực quan 4 kịch bản tệp thật.",
    "segments": [
      {
        "en": "Seventh and finally, so the Committee can inspect my model visually, I wrapped the ONNX engine in a small web demo.",
        "vi": "Thứ bảy và là phần cuối, để Quý Thầy Cô dễ quan sát đầu ra mô hình, em bọc lõi ONNX trong một giao diện web nhỏ."
      },
      {
        "en": "Next, I will demonstrate active-script disarming, clean-paper scanning, image-invoice triage, and parallel CPU batch scanning.",
        "vi": "Ngay sau đây, em xin chạy bốn kịch bản: khử độc PDF, quét bài báo sạch, bắt hóa đơn ảnh và quét lô."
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
    "intuitionVi": "Trang tài liệu tham khảo 1/2: Chỉ nhẹ 1 câu giới thiệu toàn bộ 25 bài báo/chuẩn [1..45] và 5 kho dữ liệu công khai đều gắn link bấm mở trực tiếp.",
    "segments": [
      {
        "en": "All twenty-five cited papers and public datasets have clickable links right here.",
        "vi": "Toàn bộ bài báo và bộ dữ liệu công khai đều có liên kết mở tại đây."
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
    "intuitionVi": "Trang tài liệu tham khảo 2/2: Chỉ nhẹ 1 câu giới thiệu mọi con số trên slide đều nối thẳng tới 13 tệp JSON thực nghiệm khóa mã băm SHA-256.",
    "segments": [
      {
        "en": "Every slide metric also links straight to its locked JSON result file.",
        "vi": "Mọi số liệu trên slide cũng dẫn thẳng tới tệp JSON khóa mã băm."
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
    "intuitionVi": "Lời cảm ơn kết thúc gọn trong đúng 11 phút 50 giây, cúi chào trân trọng Quý Thầy Cô cùng Thầy hướng dẫn rồi mở tab trình duyệt demo.",
    "segments": [
      {
        "en": "Thank you very much to the Evaluation Committee and my advisor, Dr. Thai Minh Tuan. I will now start the demo and welcome questions.",
        "vi": "Dạ em xin chân thành cảm ơn Quý Thầy Cô Hội đồng và Thầy TS. Thái Minh Tuấn. Em xin mở phần chạy thử và đón nhận câu hỏi ạ."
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
        "en": "On screen, we have the small web interface I built to show my CPU ONNX model in action. Let me start by uploading a real two-page PDF carrying active script triggers.",
        "vi": "Dạ trên màn hình là giao diện web nhỏ em dựng để Quý Thầy Cô dễ quan sát đầu ra của mô hình ONNX chạy trên CPU. Trước tiên, em xin tải lên một tệp PDF hai trang có gắn sẵn các khóa kích hoạt thật (`02_active_trigger_js_openaction.pdf`)."
      },
      {
        "en": "Right away, my engine flags it at 100 percent malicious, certifies the singleton malicious set, and lights up four MITRE ATT&CK behavior heads. Notice how I keep neural model attribution separate from static parser facts and the interactive object graph, so we can trace the exact OpenAction and JavaScript nodes clearly.",
        "vi": "Ngay lập tức hệ thống báo độc hại 100%, chốt tập đơn `{độc hại}` và bật bốn nhóm hành vi theo chuẩn MITRE ATT&CK. Ở dưới này em tách riêng phần trọng số giải thích của mạng học sâu với bảng bằng chứng tĩnh và sơ đồ đồ thị, nên mình nhìn thấy ngay đúng nút OpenAction và JavaScript đang gây hại."
      },
      {
        "en": "Now if I open the Sanitize tab and click Disarm, pikepdf removes all five active triggers right inside the original byte stream. Both pages, all 9,839 searchable characters, almost 100 percent of the file size, and 1.00 SSIM visual quality stay intact, and the download button unlocks only after a fresh ONNX rescan certifies the cleaned file benign.",
        "vi": "Bây giờ em qua tab Làm sạch CDR và bấm gỡ độc: pikepdf cắt bỏ luôn năm khóa kích hoạt ngay trên luồng byte gốc mà vẫn giữ nguyên cả hai trang, đủ 9.839 ký tự tìm kiếm được, gần như nguyên vẹn dung lượng và độ giống hình ảnh SSIM đạt 1,00. Đặc biệt, máy chủ tự động quét ONNX lại một lượt độc lập từ đầu, thấy tệp đạt tập đơn `{lành tính}` rồi mới mở nút cho tải về."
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
        "en": "Next, let me drop in a clean multi-page academic paper to show how routine documents flow through.",
        "vi": "Tiếp theo, em thử thả vào một bài báo khoa học sạch nhiều trang (`01_clean_academic_paper.pdf`) để xem tốc độ xử lý tài liệu thông thường."
      },
      {
        "en": "In about 200 milliseconds on local CPU, or roughly 1.4 seconds round-trip online, the malware score is just 0.14 percent, Mondrian Conformal certifies a benign singleton set, and Tier-2 is skipped completely with zero OCR and zero LLM calls. And if I click the language toggle up top, every label switches smoothly between English and Vietnamese without reloading the page.",
        "vi": "Chỉ khoảng 200 mili-giây trên CPU cục bộ (hoặc khoảng 1,4 giây cả vòng tải mạng trực tuyến), mô hình đã chấm điểm rủi ro sát mức 0 (0,14%), chốt tập đơn `{lành tính}` và bỏ qua hoàn toàn Tầng 2, không tốn một lượt đọc ảnh OCR hay gọi LLM nào. Khi em bấm nút ngôn ngữ ở góc phải trên, toàn bộ nhãn hiển thị chuyển mượt giữa Tiếng Việt và Tiếng Anh mà không cần tải lại trang."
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
        "en": "Third, here is a tricky static blind spot: a fake renewal invoice flattened into a single bitmap image with zero scripts and zero clickable links.",
        "vi": "Sang kịch bản thứ ba là một ca mù điển hình của quét cấu trúc thuần túy: kẻ tấn công chụp phẳng tờ hóa đơn giả thành một tấm ảnh duy nhất, không có dòng script nào và cũng không gắn đường link (`04_toad_invoice_ocr_llm_tier2.pdf`)."
      },
      {
        "en": "Frozen Tier-1 finishes in milliseconds at 0.14 percent because there is no object-graph trigger, and selectively hands this text-sparse image file to Tier-2. Local CPU RapidOCR reads 265 characters including the callback phone number, wraps that text inside random data tags against prompt injection, and reaches a 94.55 percent malicious verdict in about three seconds with no VM sandbox.",
        "vi": "Tầng 1 chấm rất nhanh ở mức 0,14% vì cây đối tượng không hề có khóa kích hoạt, nhưng thấy đây là tệp ảnh quá ít chữ nên chuyển chọn lọc lên Tầng 2. Lúc này bộ đọc ONNX OCR trên CPU tự đọc ra 265 ký tự cùng số điện thoại lừa gọi lại, đóng khung văn bản bằng thẻ ngẫu nhiên chống gài lệnh rồi đối chứng tín hiệu tĩnh để chốt độc hại 94,55% trong khoảng 3 giây mà không cần mở máy ảo sandbox."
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
        "en": "Finally, let me select all four PDFs at once to show concurrent upload and scanning. Instead of waiting for the whole batch to finish uploading, results pop in live one by one with Conformal badges and millisecond CPU times; and over on the Email Gateway tab, clean emails pass in roughly 145 milliseconds while password-locked PDFs without a password quarantine safely in about 42 milliseconds.",
        "vi": "Cuối cùng, em chọn một lượt cả bốn tệp PDF để minh họa cơ chế vừa tải lên vừa quét gối đầu song song. Thay vì phải đợi tải xong cả lô, tệp nào quét xong là hiện ngay nhãn độ tin cậy Conformal và thời gian chạy mili-giây lên màn hình; còn bên tab Cổng thư `.eml`, thư sạch đi qua chỉ mất khoảng 145 mili-giây, trong khi tệp khóa mật khẩu không kèm mật khẩu bị chuyển vào kho cách ly an toàn trong khoảng 42 mili-giây."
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
    "intuitionVi": "Quét 1.600 mẫu MalwareBazaar 2020–2026 (1.315 cụm TLSH, 1.303 cụm chấm trực tiếp, 662 cụm mới sau 2022) trên REMnux ngắt mạng không huấn luyện lại: Tầng 1 bắt đủ 100% mẫu có khóa kích hoạt (93/93 cụm TLSH) và 33,38% toàn tập. Bật thêm Tầng 2 giữ 92,20% tệp sạch dừng ngay tại Tầng 1 (báo nhầm 8/3.127 = 0,26% kho thô [+1 tệp] và 6/1.228 = 0,49% cụm TLSH [+0 cụm mới]), nâng tỷ lệ bắt mồi URI/QR lên 79,84% và tổng mã độc lên 68,38% (891/1.303, ROC-AUC 0,9126).",
    "segments": [
      {
        "en": "I appreciate that question from the Committee. I tested 1,600 wild MalwareBazaar PDFs from 2020 through 2026 inside my air-gapped REMnux VM with zero retraining and exact PyTorch-to-ONNX parity across all 1,586 scored files. Grouping near-duplicates at TLSH distance 31 gave 1,303 live-scored clusters, including 662 post-training clusters from 2023 to 2026.",
        "vi": "Dạ em cảm ơn câu hỏi của Quý Thầy Cô ạ. Em đã đem mô hình đóng băng đi quét 1.600 tệp mã độc thực tế từ MalwareBazaar giai đoạn 2020–2026 ngay trong máy ảo REMnux ngắt mạng, hoàn toàn không huấn luyện lại và khớp 100% giữa PyTorch với ONNX trên cả 1.586 tệp chấm điểm. Sau khi gom các biến thể gần trùng theo băm mờ TLSH từ 31 trở lên, tập này có 1.303 cụm độc lập, gồm 662 cụm xuất hiện mới trong giai đoạn 2023–2026."
      },
      {
        "en": "On files carrying active executable triggers like JavaScript, OpenAction, Launch, or XFA, frozen Tier-1 caught 100 percent across all 93 clusters. On scriptless URI and QR lures, structure-only baselines caught under 8 percent, whereas my 28-D cross-attention lifted Tier-1 recall roughly five to eight times to 33.38 percent overall and 44.12 percent post-2022.",
        "vi": "Với nhóm mã độc có khóa kích hoạt thật như JavaScript, OpenAction, Launch hay XFA, Tầng 1 bắt trọn 100% cả 93 cụm. Còn trên nhóm mồi gắn link URI hoặc mã QR không hề có script, các mô hình thuần cấu trúc chỉ bắt được dưới 8%, trong khi nhánh chú ý chéo 28 chiều giúp Tầng 1 nâng độ nhạy lên cao gấp khoảng 5 đến gần 8 lần, đạt 33,38% toàn tập và 44,12% ở giai đoạn sau 2022."
      },
      {
        "en": "To cover the remaining triggerless image and link lures without a slow viewer sandbox, I tested optional Tier-2 OCR plus LLM triage across 4,727 real PDFs. Fully 92.20 percent of clean files stopped right at Tier-1, holding clean false alarms at 8 of 3,127 raw archive files (0.26 percent, plus one raw file over Tier-1) and 6 of 1,228 clean TLSH clusters (0.49 percent, zero added cluster false alarms), while lifting URI and QR recall to 79.84 percent and overall wild recall to 891 of 1,303 (68.38 percent) at 0.9126 ROC-AUC.",
        "vi": "Để xử lý tiếp các tệp mồi chụp ảnh phẳng mà không phải mở máy ảo trình đọc nặng nề, em ghép thêm Tầng 2 chọn lọc dùng ONNX OCR và LLM trên tổng cộng 4.727 PDF thực. Có tới 92,20% tệp sạch dừng ngay từ Tầng 1 nên tỷ lệ báo nhầm giữ ở mức 8 trên 3.127 tệp thô (0,26%, chỉ tăng 1 tệp thô so với Tầng 1) và 6 trên 1.228 cụm TLSH sạch (0,49%, không phát sinh thêm cụm báo nhầm mới nào), đồng thời kéo độ nhạy nhóm mồi URI/QR lên 79,84% và nâng tổng số cụm mã độc bắt được lên 891 trên 1.303 cụm (68,38%) với ROC-AUC đạt 0,9126 ạ."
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
        "en": "There is zero test leakage because I never touch the test split or external cohorts when picking the readout view.",
        "vi": "Dạ hoàn toàn không rò rỉ dữ liệu kiểm thử ạ, vì việc chọn chế độ đọc chỉ thực hiện đúng một lần trên 2.154 tệp xác thực (validation), tuyệt đối không đụng tới tập test hay dữ liệu ngoài nguồn."
      },
      {
        "en": "During training, the model only sees file-level clean or malicious labels while pooling graphs through two parallel paths: an attention gate and channel-wise max pooling. Because linear layers allow sign flips, three seeds peak right on the malicious trigger node, seed 46 peaks one hop higher on Catalog, and seed 43 sends the threat spike through max pooling while using the gate for background context.",
        "vi": "Nguyên nhân nằm ở chỗ lúc huấn luyện, mô hình chỉ nhận nhãn cả tệp là sạch hay độc, trong khi tầng gộp đồ thị đi qua hai nhánh song song là cổng chú ý có trọng số và phép lấy cực đại theo kênh (max pooling). Vì phép chiếu tuyến tính có tính đối xứng dấu, ba seed đặt trọng số cao nhất ngay tại nút kích hoạt độc, riêng seed 46 đặt lệch lên nút gốc Catalog một bước, còn seed 43 lại đẩy tín hiệu độc qua nhánh lấy cực đại và dùng cổng chú ý để gom nền sạch."
      },
      {
        "en": "Picking the best of four fixed one-pass readout views once on the 2,154 validation files raises five-seed Hit-at-1 from 58.52 percent to 88.70 percent internally and 96.67 percent on live multi-link PDFs, and I still report seed 43's grafting sensitivity transparently in Table 20.",
        "vi": "Khi em chọn cố định một trong bốn chế độ đọc ngay trên tập xác thực mà không cần huấn luyện lại, độ chính xác định vị Hit@1 trung bình 5 lần chạy tăng từ 58,52% lên 88,70% nội bộ và đạt 96,67% trên các tệp PDF đa liên kết thực tế; đồng thời hạn chế của seed 43 khi ghép 100 nhánh trang vẫn được em ghi nhận minh bạch ở Bảng 20 ạ."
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
        "en": "Over 90 percent of objects in a normal PDF are just passive fonts and layout boxes, so running a language model on every node wastes hundreds of CPU milliseconds. Instead, I keep per-node features down to 23 fast structural numbers so the ONNX core runs in 1.66 milliseconds, and pair the graph with a 28-D semantic vector through cross-attention.",
        "vi": "Dạ trong một tệp PDF thông thường, hơn 90% đối tượng chỉ là phông chữ và khung tọa độ trang, nên nếu chạy mô hình ngôn ngữ trên từng nút sẽ tốn hàng trăm mili-giây CPU rất lãng phí. Thay vào đó, ở mỗi đỉnh em chỉ rút trích 23 con số cấu trúc tính tức thì để lõi ONNX chạy mất 1,66 mili-giây, rồi kết hợp với vectơ ngữ nghĩa 28 chiều qua khối chú ý chéo."
      },
      {
        "en": "When a file only has a harmless script like a simple app.alert box or layout-only XFA form, the JavaScript AST risk channels stay near zero and trigger zero false alarms.",
        "vi": "Nếu tệp chỉ chứa đoạn mã tiện ích hiền hòa như hộp thoại app.alert() hay biểu mẫu XFA căn chỉnh bố cục, các chỉ số phân tích cây cú pháp AST trong 28 chiều này đều ở mức an toàn nên điểm dự đoán sát 0, không bị báo nhầm."
      },
      {
        "en": "When a scriptless phishing link or QR code appears, my lightweight 36-feature URI neural head and lure-overlay channels fire together, catching all 37 live threat fixtures. And whenever all 22 active threat channels are silent, a branchless silence mask locks the semantic shift to exact zero.",
        "vi": "Ngược lại, khi tệp gài đường dẫn lừa đảo hoặc mã QR độc hại, mạng kiểm tra từ vựng URI 36 đặc trưng và các kênh diện tích vùng bấm sẽ bật sáng, bắt đủ 37/37 mẫu độc kiểm chứng; còn với tệp bình thường không có bất kỳ sự kiện nào ở 22 kênh rủi ro đầu, mặt nạ khóa nhiễu sẽ giữ độ lệch ngữ nghĩa ở đúng số 0 ạ."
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
    "intuitionVi": "Giữ 99,08% (và bắt đủ 25/25 tệp ghép byte thật) nhờ 3 lớp: đồ thị con Action-IR khoanh vùng 8 bước quanh nút độc, độ lệch đường đi ngắn nhất giữ nguyên khoảng cách Catalog–Script, và hàm phạt đơn điệu phạt bình phương mức tụt điểm rủi ro trong lúc huấn luyện khi thêm trang sạch. Hụt đúng 1 mẫu sát ngưỡng (217 xuống 216) vì hàm Softmax chuẩn hóa trên tối đa 200 đỉnh và nhánh tệp 29 chiều thấy tổng số trang tăng lên (bất biến đại số cứng là hướng tiếp theo).",
    "segments": [
      {
        "en": "Three design choices work together to hold 99.08 percent recall and catch all 25 byte-grafted PDFs. Action-IR measures only the eight-hop causal cone around active sinks, directed shortest-path biases keep the short Catalog-to-Script hop distance intact, and my monotonicity loss penalizes score drops when clean branches are grafted on.",
        "vi": "Dạ mô hình giữ được 99,08% và bắt đủ cả 25/25 tệp PDF ghép byte thật là nhờ ba lớp bảo vệ phối hợp với nhau. Thứ nhất là nhánh Action-IR chỉ tính trong phạm vi tám bước ngược về trước quanh nút thực thi; thứ hai là độ lệch đường đi ngắn nhất giữ nguyên khoảng cách từ gốc Catalog tới Script; và thứ ba là hàm phạt đơn điệu phạt bình phương độ tụt điểm rủi ro trong lúc huấn luyện khi tệp bị chèn thêm nhánh sạch."
      },
      {
        "en": "We still lose one borderline graph at seed 42's operating cutoff, moving from 217 to 216, because global Softmax still normalizes across up to 200 vertices and the 29 file-level features notice the larger page count. At a matched 0.5 percent false-positive rate, the five-seed average reaches 99.63 percent, hitting 218 out of 218 on seeds 43 and 45.",
        "vi": "Sở dĩ ở ngưỡng cắt của seed 42 vẫn hụt mất một đồ thị sát biên (từ 217 xuống 216 mẫu) là vì hàm Softmax toàn cục vẫn chia chuẩn hóa trên tối đa 200 đỉnh và nhánh 29 đặc trưng toàn tệp vẫn nhìn thấy tổng số trang tăng lên. Nếu xét ở cùng ngưỡng 0,5% báo nhầm, trung bình 5 lần chạy đạt tới 99,63%, trong đó seed 43 và seed 45 bắt trọn 218/218 mẫu."
      },
      {
        "en": "Reaching strict 100 percent algebraic invariance across every seed would require hard causal-cone attention masking and non-negative weights on count features, which I list as a concrete next step in Future Work.",
        "vi": "Để đạt bất biến đại số tuyệt đối 100% trên mọi seed, hướng tiếp theo em đề xuất là khóa cứng mặt nạ chú ý ngoài vùng nón nhân quả kết hợp ép trọng số không âm cho các đặc trưng đếm ạ."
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
        "en": "Research bundles from arXiv often attach legitimate LaTeX source and bibliography files as filespec nodes of type 7. In my training split, all 236 real benign filespec nodes sit on ordinary passive reference edges rather than executable action edges.",
        "vi": "Dạ các bài báo khoa học trên arXiv thường đính kèm hợp lệ nhiều tệp mã nguồn LaTeX và tài liệu tham khảo dưới dạng nút filespec (loại 7). Khi kiểm tra tập huấn luyện, em thấy toàn bộ 236 nút filespec sạch ngoài đời thực đều được nối bằng liên kết tham chiếu thụ động thông thường chứ không nối qua cạnh kích hoạt lệnh."
      },
      {
        "en": "In our component ablation in Table 17, padding synthetic zero-feature attachment nodes onto active trigger edges created a distribution mismatch that caused the model to misflag all 10 multi-file arXiv test bundles.",
        "vi": "Trong thí nghiệm cắt bỏ ở Bảng 17, nếu mình tạo dữ liệu tăng cường bằng cách gắn các nút đính kèm giả rỗng đặc trưng vào cạnh hành động thì mô hình sẽ học lệch, dẫn tới hễ gặp nút đính kèm là nghi ngờ và báo nhầm cả 10/10 gói bài báo arXiv."
      },
      {
        "en": "Once I resampled directly from those 236 real benign filespec vectors wired through passive reference links, arXiv false alarms dropped from 10 out of 10 down to zero without adding a single extra model parameter.",
        "vi": "Khi em đổi sang lấy mẫu có hoàn lại trực tiếp từ đúng 236 nút filespec sạch có thật nối trên liên kết tham chiếu thường, hiện tượng lệch phân phối biến mất hoàn toàn, kéo số ca báo nhầm arXiv từ 10 xuống 0 mà không tốn thêm một tham số mô hình nào ạ."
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
        "en": "Temperature Scaling and Mondrian Conformal solve two different problems at deployment time. Dividing logits by temperature T-star around 1.13 brings calibration error down near 0.0016 on familiar data, yet it still outputs one bare percentage that forces a hard yes-or-no cutoff even on strange files.",
        "vi": "Dạ hai bước này đảm nhiệm hai vai trò khác hẳn nhau khi vận hành thực tế ạ. Bước chia hệ số nhiệt độ T-sao (khoảng 1,13) giúp kéo sai số hiệu chuẩn ECE xuống rất thấp (khoảng 0,0016) trên dữ liệu quen thuộc, nhưng đầu ra vẫn chỉ là một con số phần trăm đơn lẻ nên gặp tệp biến đổi lạ hệ thống vẫn bị ép phải phán cứng sạch hoặc độc."
      },
      {
        "en": "Mondrian Conformal tests benign and malicious compatibility separately at alpha equals 0.01, targeting at least 99 percent true-label coverage within each class under within-class exchangeability while letting the gateway abstain via a two-label set or an empty set.",
        "vi": "Trong khi đó, Mondrian Conformal kiểm định độ phù hợp riêng cho lớp lành và lớp độc ở ngưỡng sai số 1% (alpha = 0,01). Dưới giả thiết khả hoán trong từng lớp, tập dự đoán bao phủ nhãn thật tối thiểu 99% và cho phép hệ thống chủ động từ chối phán bừa bằng cách trả về tập hai nhãn khi sát biên hoặc tập rỗng khi gặp mẫu lạ."
      },
      {
        "en": "In practice, all 1,980 internal single-label verdicts are 100 percent accurate, 99.63 percent of 3,558 external clean PDFs receive benign singletons with only 0.20 percent false malicious alerts, and 29 shifted MalwareBazaar clusters are safely isolated in empty sets for review.",
        "vi": "Thực nghiệm cho thấy cả 1.980 dự đoán chốt một nhãn trên tập test nội bộ đều đúng 100%; trên 3.558 tệp sạch ngoài nguồn có 99,63% được chốt đơn trị lành tính (chỉ 0,20% nhầm sang độc hại), và 29 cụm mã độc biến đổi trên MalwareBazaar được tách an toàn vào tập rỗng để chuyển rà soát thêm ạ."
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
    "intuitionVi": "Không sập và không bị mù nhờ 2 lớp: (1) trong bộ quét trực tiếp, pypdf và pikepdf QPDF đối chiếu số trang cùng khóa kích hoạt Catalog ngay trong RAM dưới trần 45 giây / 1,5 gigabyte kèm quét token thô C-regex (phối hợp với MuPDF ở bộ trích xuất nghiên cứu 3 trình đọc và dựng trang OCR), ghi nhận chính độ vênh giữa các trình đọc làm dấu hiệu né tránh; (2) nếu không dựng được đồ thị, mặt nạ khả dụng tự tắt nhánh đồ thị về 0 và dồn sang 29 đặc trưng cấp tệp (Bảng 17 che cả hai nhánh đồ thị kèm nhiễu vẫn bắt 217/219 = 99,09%).",
    "segments": [
      {
        "en": "The scanner neither crashes nor goes blind, thanks to two built-in fallback layers.",
        "vi": "Dạ hệ thống vừa không bị sập tiến trình, vừa không bị mù trước tệp hỏng nhờ hai tầng dự phòng nối tiếp nhau ạ."
      },
      {
        "en": "First, in the live scanner, pypdf and pikepdf QPDF run in-memory differential checks on page counts and Catalog triggers alongside raw token forensics under a 45-second and 1.5-gigabyte cap, while MuPDF supplies a third parser view in the research extraction stack and visual path — labeling broken files cleanly as partial or failed and turning parser disagreements into evasion signals.",
        "vi": "Tầng thứ nhất nằm ở bộ trích xuất: trong bộ quét trực tiếp, pypdf và pikepdf QPDF đối chiếu số trang cùng khóa kích hoạt gốc Catalog ngay trong RAM dưới trần 45 giây và 1,5 gigabyte bộ nhớ (kết hợp thêm MuPDF ở bộ trích xuất nghiên cứu ba trình đọc và luồng dựng trang OCR). Tệp hỏng cấu trúc sẽ được gắn nhãn đọc một phần hoặc lỗi an toàn mà không làm sập worker, đồng thời chính độ vênh giữa các trình đọc lại được ghi nhận thành dấu hiệu cố tình né tránh."
      },
      {
        "en": "Second, if a file is so damaged that no graph can be built, the availability mask switches off the graph and Action-IR branches and shifts 100 percent of the vote to the 29 file-level features. Even when we mask out both graph branches and add file noise in Table 17, the model still catches 217 of 219 threats with zero worker crashes across nearly 49,000 tested PDFs.",
        "vi": "Tầng thứ hai nằm ngay trong mạng học sâu: khi tệp hỏng nặng không dựng được đồ thị, mặt nạ khả dụng tự động tắt hai nhánh đồ thị về 0 và dồn toàn bộ quyền chấm điểm sang 29 đặc trưng cấp tệp. Thực tế ở Bảng 17, dù che cả hai nhánh đồ thị kèm thêm nhiễu, mô hình vẫn bắt được 217/219 mẫu độc (99,09%) và chạy gần 49.000 tệp PDF mà không sập một ca nào ạ."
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
        "en": "Standalone rule scanners fire as soon as they spot a keyword like /JS, /EmbeddedFile, or an IP string, ignoring document context. On our 3,127 clean archive PDFs from RFC Editor, arXiv, NIST, and NASA, static rules raised 385 false alarms, or 12.31 percent, simply because standards documents print example IP addresses and papers attach source code.",
        "vi": "Dạ nhược điểm lớn nhất của bộ quét luật tĩnh độc lập là cứ thấy từ khóa nhạy cảm như /JS, /EmbeddedFile hay chuỗi địa chỉ IP là bật còi báo động mà không hiểu ngữ cảnh tài liệu. Trên kho 3.127 tệp sạch từ RFC Editor, arXiv, NIST và NASA, bộ luật tĩnh báo nhầm tới 385 tệp (12,31%), chỉ vì tài liệu chuẩn kỹ thuật rất hay in địa chỉ IP ví dụ còn bài báo khoa học thì đính kèm mã nguồn."
      },
      {
        "en": "Instead of bolting hard rules on top of the model, I feed 28 continuous AST, URI, QR, and parser-mismatch cues into a cross-attention block that weighs them against the object graph inside one calibrated forward pass.",
        "vi": "Thay vì đặt luật chặn cứng bên ngoài, em gom 28 chỉ số phân tích cây cú pháp AST, đường dẫn URI, mã QR và độ lệch trình đọc thành một vectơ liên tục, đưa vào khối chú ý chéo để mạng tự cân nhắc chung với cấu trúc đồ thị trong cùng một lượt tính xác suất."
      },
      {
        "en": "Letting graph context balance those cues cuts archive false alarms by more than 98 percent, from 385 down to just 7 files (0.22 percent), while still catching 100 percent of wild active-trigger malware.",
        "vi": "Nhờ đặt dấu hiệu ngữ nghĩa vào đúng ngữ cảnh đường đi của đồ thị, số ca báo nhầm trên 3.127 tệp sạch giảm hơn 98%, từ 385 tệp xuống chỉ còn 7 tệp (0,22%), mà vẫn bắt đủ 100% mã độc thực tế có khóa kích hoạt ạ."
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
        "en": "Flattening every page into an image strips away selectable text, blurs vector fonts, breaks internal table-of-contents links, and bloats file size.",
        "vi": "Dạ nếu biến toàn bộ trang PDF thành ảnh chụp phẳng thì người nhận sẽ mất hoàn toàn khả năng bôi đen hay tìm kiếm chữ, chữ vector bị mờ răng cưa, hỏng mục lục bấm nhảy trang và dung lượng tệp phình to."
      },
      {
        "en": "By mutating the original byte stream in place with pikepdf under strict container limits, my CDR engine surgically deletes executable keys like OpenAction, JavaScript, XFA, Launch, and phishing URIs while keeping roughly 99 percent of the file bytes, 100 percent of searchable text, and 1.00 SSIM visual quality.",
        "vi": "Ngược lại, cơ chế CDR bằng pikepdf của em can thiệp trực tiếp trên luồng byte gốc dưới trần duyệt an toàn, chỉ gắp bỏ đúng các khóa thực thi nguy hiểm như OpenAction, JavaScript, XFA, Launch hay link lừa đảo, nên giữ lại khoảng 99% dung lượng gốc, 100% văn bản tìm kiếm được và độ tương đồng hình ảnh SSIM đạt 1,00."
      },
      {
        "en": "To keep safety just as tight as image flattening, the cleaned file must pass post-CDR font, image-codec, polyglot, and QR checks plus a fresh stateless ONNX rescan certifying singleton benign before release.",
        "vi": "Để đảm bảo an toàn chặt tương đương xuất ảnh, bản sau khi gỡ độc bắt buộc phải vượt qua bước hậu kiểm phông chữ, bộ giải mã ảnh JBIG2/JPX, vỏ polyglot, mã QR và phải được quét ONNX lại từ đầu đạt chứng nhận đơn trị {lành tính} thì hệ thống mới bàn giao tệp ạ."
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
        "en": "Yes, it is built specifically for standard CPU servers with zero GPU hardware and zero PyTorch runtime dependency.",
        "vi": "Dạ triển khai trực tiếp rất nhẹ nhàng ạ, vì toàn bộ bản chạy thực tế được em đóng gói thuần ONNX cho máy chủ CPU phổ thông, không cần card GPU và cũng không cần cài thư viện PyTorch nặng hàng gigabyte."
      },
      {
        "en": "On a single Intel Core i5 CPU, all three ONNX files take about 7.6 MiB on disk (under 8 megabytes), load cold in under 180 milliseconds, and add only about 22 MiB of RAM. Running the primary network takes 1.66 milliseconds, and running all three ONNX models plus Conformal takes just 3.87 milliseconds.",
        "vi": "Đo trên một CPU Intel Core i5, cả ba tệp mô hình ONNX cộng lại chỉ nặng khoảng 7,6 MiB (chưa tới 8 megabyte), khởi động lạnh chưa đầy 180 mili-giây và chỉ tốn thêm khoảng 22 MiB RAM. Riêng lượt chạy mạng chính chỉ mất 1,66 mili-giây, và gộp cả ba mạng ONNX cùng bước tính Conformal cũng chỉ mất 3,87 mili-giây."
      },
      {
        "en": "End-to-end scanning takes 134.4 milliseconds median per file, about 145 milliseconds on clean emails, and roughly 420 milliseconds for full CDR plus rescanning, sustaining over 5 PDFs per second or 18,000 files an hour on four CPU workers.",
        "vi": "Tính trọn quy trình từ đọc byte đến ra kết quả, thời gian trung vị là 134,4 mili-giây mỗi tệp PDF, khoảng 145 mili-giây cho một bức thư điện tử sạch và khoảng 420 mili-giây nếu tính cả khử độc CDR kèm quét lại — đạt tốc độ hơn 5 tệp mỗi giây, tức trên 18.000 tệp một giờ với bốn luồng CPU ạ."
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
    "intuitionVi": "Nhanh hoàn toàn nhờ 5 thiết kế thuật toán đo trên cùng CPU: (1) trần 200 đỉnh ưu tiên giới hạn tự chú ý tối đa 200×200; (2) 23 đặc trưng cấu trúc tính tức thì thay cho mô hình ngôn ngữ từng nút; (3) biên dịch gần một triệu tham số sang đồ thị tĩnh ONNX Opset 17 không rẽ nhánh chạy nhanh gấp 3,31 lần PyTorch CPU; (4) lấy trọng số định vị w_i ngay trong 1 lượt chạy không cần tính đạo hàm ngược; (5) phân tích tĩnh trong RAM không tốn nhiều giây mở máy ảo trình đọc.",
    "segments": [
      {
        "en": "All of that speed comes from algorithmic complexity choices measured on the exact same CPU with full float32 precision and zero skipped checks.",
        "vi": "Dạ tốc độ này đến hoàn toàn từ cách thiết kế thuật toán giảm độ phức tạp tính toán trên cùng phần cứng CPU, giữ nguyên số thực 32-bit chứ không hề cắt bớt bước kiểm tra nào."
      },
      {
        "en": "Five design decisions make it fast: capping priority graphs at 200 nodes bounds self-attention to at most 200 by 200; using 23 constant-time node features avoids slow per-object language models; packing nearly one million parameters into a branchless Opset 17 ONNX graph runs 3.31 times faster than PyTorch CPU; reading localization weights w_i in the same forward pass avoids backpropagation; and static parsing avoids multi-second VM sandboxes.",
        "vi": "Cụ thể có năm điểm giúp hệ thống chạy nhanh: một là khóa đồ thị ưu tiên ở tối đa 200 đỉnh để ma trận tự chú ý không vượt quá 200 nhân 200; hai là dùng 23 đặc trưng cấu trúc tính tức thì thay vì chạy mô hình ngôn ngữ nặng trên từng phông chữ; ba là biên dịch gần một triệu tham số của mạng chính sang đồ thị ONNX Opset 17 không rẽ nhánh giúp chạy nhanh gấp 3,31 lần PyTorch CPU; bốn là lấy luôn trọng số cổng đọc w_i ngay trong lượt chạy xuôi để chỉ ra nút độc mà không tốn đạo hàm ngược; và năm là phân tích tĩnh hoàn toàn trong RAM nên không tốn hàng chục giây mở máy ảo sandbox."
      },
      {
        "en": "Compared with peer approaches, flat MLP and boosted trees score slightly faster after parsing but drop to 26.15 percent on MLP and 78.44 to 89.91 percent on GBDTs under B = 100 grafting with no localization or CDR, whereas sandboxes and per-node LM graphs take hundreds of milliseconds to seconds per file.",
        "vi": "Nếu đặt cạnh các hướng khác, nhóm MLP phẳng và cây GBDT tuy chấm điểm nhanh hơn một chút sau khi đọc tệp nhưng lại sụt độ nhạy xuống 26,15% (MLP) và 78,44%–89,91% (GBDT) khi bị ghép 100 nhánh sạch và không có khả năng định vị nút độc hay khử độc CDR; còn sandbox động hay GNN gắn mô hình ngôn ngữ thì mất từ hàng trăm mili-giây đến nhiều giây cho mỗi tệp ạ."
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
        "en": "Every chart and table in the thesis is generated directly from locked JSON result files under reports/experiments/, each pinned by its full 64-character SHA-256 hash in Appendix C, Table C.5, and linked directly on Slide 24.",
        "vi": "Dạ toàn bộ con số trên bảng biểu và biểu đồ trong luận văn đều được mã nguồn đọc tự động từ các tệp JSON kết quả lưu bất biến trong reports/experiments/, niêm yết đủ mã băm SHA-256 dài 64 ký tự ở Phụ lục C (Bảng C.5) và gắn liên kết bấm mở trực tiếp ngay trên Slide 24 ạ."
      },
      {
        "en": "Every untrusted archive and MalwareBazaar scan also ran inside cold-booted air-gapped REMnux cycles where hypervisor vmware.log audits confirm zero virtual network connections from boot to power-off.",
        "vi": "Hơn nữa, tất cả các đợt quét 3.127 tệp sạch, 1.600 mẫu mã độc MalwareBazaar và 4.727 tệp trích xuất OCR Tầng 2 đều chạy trong máy ảo REMnux đã rút sạch card mạng ảo, có biên bản đối chứng nhật ký vmware.log ghi nhận đúng 0 sự kiện kết nối mạng từ lúc bật máy đến lúc tắt máy."
      },
      {
        "en": "I also have a PowerShell window ready on this laptop so we can open any raw five-seed log, REMnux receipt, or ONNX timing file live right now if the Committee would like to inspect it.",
        "vi": "Trên máy tính thuyết trình hôm nay em cũng mở sẵn cửa sổ PowerShell để có thể hiển thị trực tiếp bất kỳ tệp JSON 5 seed, biên bản REMnux hay nhật ký đo tốc độ ONNX nào ngay khi Quý Thầy Cô yêu cầu ạ."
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
    "intuitionVi": "Tầng 2 chỉ bọc tùy chọn phía sau Tầng 1 đóng băng (92,20% tệp sạch dừng ngay ở Tầng 1; báo nhầm giữ ở 8/3.127 = 0,26% kho thô [+1 tệp] và 6/1.228 = 0,49% cụm TLSH [+0 cụm mới]). Bốn chốt giảm thiểu rủi ro gài lệnh (prompt injection) và cảnh báo thiếu căn cứ: (1) lọc ký tự điều khiển và đóng khung văn bản OCR bằng thẻ ngẫu nhiên cấm làm theo chỉ dẫn trong tài liệu; (2) JSON nghiêm ngặt ở temperature = 0; (3) chỉ nâng lên độc hại khi tự tin >= 0,78 VÀ có bằng chứng tĩnh khách quan; (4) quá hạn tự quay về Tầng 1 (bắt mẫu kiểm thử tiêm lệnh ở 94,55%).",
    "segments": [
      {
        "en": "Tier-2 sits strictly as an optional outer filter behind frozen Tier-1 rather than replacing it. Because 92.20 percent of clean archive PDFs exit immediately at Tier-1 (only 2.01 percent run local CPU RapidOCR and 7.80 percent reach Tier-2), normal mail flow never pays sandbox or LLM overhead.",
        "vi": "Dạ Tầng 2 được thiết kế làm lớp mở rộng tùy chọn đặt phía sau Tầng 1 đóng băng chứ không thay thế lõi Tầng 1. Nhờ 92,20% tệp sạch thoát thẳng ngay từ Tầng 1 (chỉ 2,01% cần chạy RapidOCR cục bộ và 7,80% đi tới Tầng 2), luồng quét thông thường rất nhẹ và không phụ thuộc cứng vào LLM."
      },
      {
        "en": "Four safeguards mitigate prompt-injection risk and unsupported LLM alerts: OCR text is stripped of control characters and fenced inside random data tags telling the model never to follow instructions inside the document; calls run statelessly in strict JSON mode at temperature zero; raising a malicious alert requires at least 0.78 confidence backed by an objective static cue like a callback phone number or untrusted URL; and any timeout falls back safely to Tier-1.",
        "vi": "Để giảm thiểu rủi ro kẻ tấn công gài câu lệnh đánh lừa LLM (prompt injection) hoặc sinh cảnh báo thiếu căn cứ, em khóa bốn chốt kiểm soát: lọc sạch ký tự điều khiển rồi nhốt văn bản OCR vào cặp thẻ dữ liệu gắn chuỗi ngẫu nhiên kèm lệnh cấm làm theo chỉ dẫn trong tài liệu; gọi mô hình ở chế độ không lưu phiên, ép trả về lược đồ JSON cứng với nhiệt độ bằng 0; chỉ cho phép nâng lên độc hại khi độ tự tin từ 0,78 trở lên VÀ có bằng chứng tĩnh khách quan đi kèm như số điện thoại gọi lại hay tên miền lạ; cuối cùng nếu mất mạng hay quá thời gian chờ thì hệ thống tự quay về kết quả Tầng 1."
      },
      {
        "en": "Across 4,727 real PDFs, clean false alarms stayed at 8 of 3,127 raw archive files (0.26 percent, plus one raw file) and 6 of 1,228 clean TLSH clusters (0.49 percent, zero added cluster false alarms), wild recall reached 68.38 percent (0.9126 ROC-AUC), and on our verified prompt-injection test fixture the cascade resisted the injected instruction and flagged the lure at 94.55 percent.",
        "vi": "Thử nghiệm trên 4.727 PDF thực cho thấy báo nhầm giữ ở mức 8 trên 3.127 tệp thô (0,26%, tăng 1 tệp thô) và 6 trên 1.228 cụm TLSH sạch (0,49%, không tăng thêm cụm mới nào), nâng tổng độ nhạy mã độc lên 68,38% (ROC-AUC 0,9126), đồng thời trên mẫu hóa đơn kiểm thử có chèn sẵn câu lệnh tiêm ẩn, hệ thống không bị đánh lừa và vẫn bắt ở mức 94,55% ạ."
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
        "en": "I keep literature traits and quantitative benchmarks strictly separate so we never mix accuracy numbers from incompatible datasets. On Slide 5, the qualitative comparison table cites architectural properties directly from five peer-reviewed papers at NDSS, USENIX Security, IEEE S&P, and ACM CCS, with direct paper links on Slide 23.",
        "vi": "Dạ em rất trân trọng câu hỏi này ạ. Trong suốt luận văn và bộ slide v58, em tách bạch hoàn toàn giữa **bảng tổng hợp đặc tính kiến trúc từ bài báo gốc** với **số liệu đo đạc thực nghiệm trên cùng tập dữ liệu**, tuyệt đối không lấy con số độ chính xác từ các bài báo chạy khác tập dữ liệu ghép vào so sánh chéo. Cụ thể, bảng đối chiếu định tính ở Slide 5 trích dẫn trực tiếp từ năm bài báo hội nghị hạng A tại NDSS, USENIX Security, IEEE S&P và ACM CCS (đều gắn link bài gốc ở Slide 23)."
      },
      {
        "en": "All five experimental cohorts on Slide 13 come from public, verifiable sources: 24,337 RIT-PDFMal-2026 tabular records for split-leakage testing; 42,875 unique internal PDFs from Contagio, Zenodo, and DARPA SafeDocs clustered at TLSH distance 31; 4,318 external clean PDFs from veraPDF, PDF.js, NapierOne, RFC Editor, arXiv, NIST, and NASA; plus 1,600 wild 2020–2026 MalwareBazaar threats and 80 live verification PDFs.",
        "vi": "Năm tập dữ liệu thực nghiệm ở Slide 13 đều có nguồn gốc công khai, kiểm chứng được: 24.337 bản ghi từ bộ chuẩn RIT-PDFMal-2026 trên IEEE Access để kiểm tra lỗi rò rỉ khi chia ngẫu nhiên; 42.875 tệp PDF nội bộ từ Contagio, Zenodo và DARPA SafeDocs được gom cụm băm mờ TLSH tối thiểu 31; 4.318 tệp sạch ngoài nguồn từ veraPDF, PDF.js, NapierOne, RFC Editor, arXiv, NIST và NASA; cùng 1.600 mẫu mã độc thực tế giai đoạn 2020–2026 trên MalwareBazaar và 80 tệp PDF đối chứng cấp byte."
      },
      {
        "en": "Most importantly, 100 percent of the baseline numbers on Slides 14 through 19 — Tabular MLP, XGBoost, LightGBM, 1-hop GIN, and standalone Static Rules — were trained and evaluated directly by me on the exact same TLSH-disjoint splits and raw files, locked by SHA-256 in Table C.5 and clickable on Slide 24.",
        "vi": "Quan trọng nhất là **100% con số so sánh từ Slide 14 đến Slide 19** — gồm MLP phẳng, XGBoost, LightGBM, mạng đồ thị GIN một bước và bộ quét Luật tĩnh — đều do **chính em tự huấn luyện và chạy đánh giá trên đúng cùng phân vùng tách cụm TLSH và cùng tệp PDF thô**, khóa mã băm SHA-256 tại Bảng C.5 và bấm mở trực tiếp được ở Slide 24 ạ."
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
    "intuitionVi": "5 cải tiến kiến trúc cốt lõi (Slide 10): (1) 23 đặc trưng đỉnh O(1) + bước đi ngẫu nhiên có hướng 16 bước [39] trong trần 200 đỉnh (gói gọn trong gần một triệu tham số, chạy 1,66 ms trên CPU); (2) Độ lệch đường đi có hướng hai chiều + loại cạnh + vùng nón Action-IR 8 bước + phạt đơn điệu chống ghép -> giữ 99,08% ở B=100; (3) Tập đích S có điều kiện + lấy mẫu 236 đỉnh đính kèm sạch thực tế -> 0/10 lỗi arXiv, 0,17% vs 1,17% FPR của GIN; (4) Chú ý chéo 28-D giảm 98,18% báo nhầm so với luật tĩnh [8]; (5) Cổng đọc 1 lượt w_i + Mondrian Conformal nâng định vị có nhiễu từ 40,89% của GIN lên 93,60%.",
    "segments": [
      {
        "en": "PDF-TransGraph makes five targeted changes for directed PDF graphs on CPU. First, instead of flat boosted trees that dilute to 78.44–89.91 percent under B = 100 grafting or PDFObj2Vec running heavy language models on every font object, I pair 23 constant-time node features with 16-step directed random-walk encodings inside a 200-node priority cap from Catalog, running in 1.66 milliseconds within nearly one million parameters.",
        "vi": "Dạ PDF-TransGraph đưa vào năm cải tiến thiết kế trực diện cho đồ thị đối tượng PDF trên CPU ạ. Thứ nhất, thay vì dùng cây GBDT phẳng bị pha loãng xuống 78,44%–89,91% khi ghép 100 nhánh trang hay dùng PDFObj2Vec chạy mô hình ngôn ngữ nặng lên từng đối tượng phông chữ, em biểu diễn mỗi đỉnh bằng 23 đặc trưng cấu trúc tính tức thì ghép với bước đi ngẫu nhiên có hướng 16 bước trong trần 200 đỉnh ưu tiên từ gốc Catalog; nhờ vậy toàn mạng gói gọn trong gần một triệu tham số và chạy chỉ 1,66 mili-giây trên CPU."
      },
      {
        "en": "Second, standard Graphormer uses symmetric undirected distances and GIN averages 1-hop neighbors. In Equations (2) through (4) and (8), I inject separate forward distance, reverse distance, and edge-type attention biases alongside an eight-hop Action-IR causal cone and an asymmetric monotonicity penalty; removing Action-IR alone drops internal Macro-F1 from 0.9995 to 0.9980 in Table 17.",
        "vi": "Thứ hai, Graphormer gốc dùng khoảng cách vô hướng đối xứng còn mạng GIN chỉ trộn láng giềng cục bộ từng bước. Ở Công thức (2)–(4) và (8), em tách riêng độ lệch chú ý theo khoảng cách chiều xuôi, chiều ngược và loại cạnh tham chiếu, đồng thời khoanh riêng nhánh Action-IR 24 chiều trong vùng nón nhân quả tám bước quanh nút thực thi kèm hàm phạt đơn điệu chống ghép trang; riêng việc bỏ Action-IR đã làm F1 nội bộ giảm từ 0,9995 xuống 0,9980 ở Bảng 17."
      },
      {
        "en": "Third, unlike benign-only VAPD which flags rare academic attachments, my conditional sink rule and resampling of 236 real benign filespec nodes on passive reference links cut arXiv false alarms from 10/10 to 0/10 and beat GIN's 1.17 percent external FPR down to 0.17 percent. Fourth and fifth, branchless 28-D cross-attention cuts 3,127-file archive false alarms by 98.18 percent (385 down to 7), while the one-pass gate-plus-max readout w_i lifts multi-link localization Hit-at-1 from 40.89 percent under GIN gradients to 93.60 percent with Mondrian Conformal abstention.",
        "vi": "Thứ ba, khác với mô hình học một lớp sạch VAPD dễ bắt nhầm các bài báo đính kèm nhiều tệp, quy tắc tập đích có điều kiện cùng kỹ thuật lấy mẫu từ 236 nút filespec sạch có thật trên liên kết tham chiếu thường giúp em xóa sạch 10/10 ca báo nhầm gói LaTeX arXiv và hạ báo nhầm ngoài nguồn xuống 0,17% so với 1,17% của GIN. Thứ tư và thứ năm, khối chú ý chéo ngữ nghĩa 28 chiều giúp giảm 98,18% cảnh báo giả trên kho 3.127 tệp sạch (từ 385 xuống 7 tệp), còn tầng đọc kép xuất trọng số w_i một lượt đi cùng Mondrian Conformal nâng độ chính xác định vị nút độc khi có liên kết nhiễu từ 40,89% của GIN lên 93,60% mà không tốn lượt tính đạo hàm ngược nào ạ."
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
    "intuitionVi": "Huấn luyện 3 chặng trên 36.542 PDF: (1) 6 epoch tự giám sát che 25% đặc trưng bảng cấp tệp và 20% đỉnh đồ thị + đối sánh bảng–đồ thị; (2) 24 epoch có nhãn tối ưu BCE có trọng số + giáo viên EMA + phạt đơn điệu chống ghép trang + lấy mẫu 236 đỉnh đính kèm sạch thực tế; (3) 28 epoch đóng băng lõi để căn chỉnh chú ý chéo 28 chiều rồi khớp nhiệt độ T* ≈ 1,13 (1,12551). Cắt bỏ trên seed 42: bỏ Action-IR làm F1 giảm 0,9995 → 0,9980 (nhóm đủ đồ thị 0,9986 → 0,9943); bỏ độ lệch có hướng còn 0,9957; bỏ phạt đơn điệu làm độ nhạy khuyết đồ thị+nhiễu giảm 99,09% → 97,72%; bỏ 236 đính kèm sạch làm lỗi arXiv nhảy 0/10 → 10/10; bỏ chú ý chéo 28 chiều làm ROC-AUC MalwareBazaar sụt 0,8060 → 0,4711.",
    "segments": [
      {
        "en": "I trained PDF-TransGraph in three stages on the 36,542-PDF training split, which includes 21,345 unlabeled files. Stage 1 runs 6 self-supervised epochs masking 25 percent of file-level tabular features and 20 percent of graph vertices for joint reconstruction and tabular-to-graph contrastive alignment; Stage 2 runs 24 supervised epochs optimizing weighted binary cross-entropy with an EMA teacher, asymmetric grafting monotonicity L_mono, and resampling over 236 real benign filespec nodes; and Stage 3 freezes the structural core for 28 epochs to align 28-D cross-attention before fitting temperature T-star near 1.13 (1.12551) on 2,152 calibration PDFs.",
        "vi": "Dạ em xin trình bày rõ cả hai ý ạ. Trước hết, mô hình được huấn luyện qua ba chặng trên tập train 36.542 PDF (trong đó có 21.345 tệp chưa gắn nhãn): Chặng 1 chạy 6 epoch tự giám sát, che ngẫu nhiên 25% đặc trưng bảng cấp tệp và 20% đỉnh đồ thị để khôi phục đặc trưng kết hợp học tương phản bảng – đồ thị; Chặng 2 chạy 24 epoch có nhãn tối ưu hàm cross-entropy nhị phân có trọng số (BCE) cùng giáo viên trung bình trượt EMA, hàm phạt đơn điệu chống ghép trang và lấy mẫu 236 nút filespec sạch thực tế; Chặng 3 đóng băng lõi cấu trúc trong 28 epoch để căn chỉnh nhánh chú ý chéo 28 chiều rồi khớp hệ số nhiệt độ T-sao khoảng 1,13 (chính xác 1,12551) trên 2.152 tệp hiệu chuẩn."
      },
      {
        "en": "Controlled seed-42 ablations on identical SHA-256 splits show what happens when each piece is removed. From full Macro-F1 of 0.9995 overall (and 0.9986 on the 1,115 complete graphs), dropping the 24-D Action-IR causal cone lowers overall F1 to 0.9980 and complete-graph F1 to 0.9943, while dropping directed path and edge-type biases lowers complete-graph F1 to 0.9957.",
        "vi": "Tiếp theo, thí nghiệm cắt bỏ từng thành phần trên cùng seed 42 cho thấy đóng góp rất rõ của từng khối: từ mức F1-macro đầy đủ đạt 0,9995 trên toàn tập test (và 0,9986 trên 1.115 tệp đủ đồ thị), nếu bỏ vùng nón nhân quả Action-IR 24 chiều thì F1 toàn tập giảm còn 0,9980 và nhóm đủ đồ thị tụt xuống 0,9943; nếu bỏ độ lệch đường đi hai chiều cùng loại cạnh thì F1 nhóm đủ đồ thị giảm còn 0,9957."
      },
      {
        "en": "Dropping monotonicity loss L_mono lowers missing-graph noisy recall from 217/219 (99.09 percent) to 214/219 (97.72 percent). Out of source, removing the 236 real benign filespec resampling jumps arXiv false alarms from 0/10 to 10/10 (raising external TLSH FPR from 0.17 to 0.63 percent), and removing 28-D cross-attention drops wild MalwareBazaar two-class ROC-AUC from 0.8060 down to 0.4711.",
        "vi": "Nếu bỏ hàm phạt đơn điệu, tỷ lệ bắt mã độc khi khuyết đồ thị kèm nhiễu giảm từ 217/219 (99,09%) xuống 214/219 (97,72%). Đặc biệt khi bước ra dữ liệu ngoài nguồn, bỏ bước lấy mẫu 236 nút filespec sạch làm báo nhầm gói bài báo arXiv tăng vọt từ 0/10 lên 10/10 (kéo báo nhầm cụm TLSH sạch tăng từ 0,17% lên 0,63%), còn bỏ khối chú ý chéo 28 chiều làm ROC-AUC hai lớp trên MalwareBazaar 2020–2026 sụt mạnh từ 0,8060 xuống chỉ còn 0,4711 ạ."
      }
    ]
  }
];
