// Natural, idiomatic podium defense script (22 slides, 4 live demos, 13 Q&As) — v53 EN + VI
// Written natively in spoken English and spoken Vietnamese (zero word-for-word translation calques)
// Pure 7-part ML Research Thesis flow matching printed thesis TOC 1-to-1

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
    "stageCueVi": "Đứng thoải mái, nhìn đều Quý Thầy Cô, chào buổi chiều rồi nói lời cảm ơn trân trọng trước khi giới thiệu tên và đề tài (không đọc mã số sinh viên).",
    "intuitionVi": "Mở đầu đúng chuẩn bảo vệ luận văn CS/ML thực tế: Chào phòng bảo vệ ('Good afternoon, everyone' / 'Em kính chào Quý Thầy Cô') -> 'Before I begin / Trước khi bắt đầu' cảm ơn Hội đồng & Thầy hướng dẫn -> Giới thiệu tên & đề tài.",
    "segments": [
      {
        "en": "Good afternoon, everyone. Before I begin, thank you very much to the committee and my advisor, Dr. Thai Minh Tuan, for being here today.",
        "vi": "Em kính chào Quý Thầy Cô trong Hội đồng bảo vệ luận văn. Trước khi bắt đầu, em xin gửi lời cảm ơn chân thành đến Quý Thầy Cô và Thầy hướng dẫn TS. Thái Minh Tuấn đã dành thời gian cho buổi bảo vệ của em hôm nay."
      },
      {
        "en": "My name is Thach Nguyen Khang, and today I'm presenting my thesis, Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Em tên là Thạch Nguyễn Khang. Hôm nay em xin phép trình bày đề tài luận văn tốt nghiệp: Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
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
    "titleVi": "Bố cục 7 phần trình bày (< 6 giây)",
    "stageCueVi": "Đưa tay nhẹ về 7 mục trên slide, nói một câu dẫn gọn rồi chuyển ngay sang Slide 3 (không đọc lại danh sách).",
    "intuitionVi": "Dẫn lộ trình tự nhiên trong 1 câu ngắn (< 6 giây), không đọc lại chữ trên slide.",
    "segments": [
      {
        "en": "I've split today's talk into seven parts, from the core problem to my method, experiments, and a live demo.",
        "vi": "Bài trình bày của em gồm bảy phần như trên màn hình, đi từ bài toán thực tế đến phương pháp, thực nghiệm và chạy thử trực tiếp."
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
    "stageCueVi": "Chỉ vào đường nối Catalog -> Action -> Script bên trái, rồi điểm ba thách thức thực tế bên phải.",
    "intuitionVi": "Mục 1/7: Bình thường ai cũng nghĩ PDF là trang giấy phẳng, nhưng bên dưới nó là đồ thị đối tượng có hướng. Chèn 100 trang sạch làm loãng bảng đếm từ khóa, trong khi đường kích hoạt Catalog -> Script vẫn nguyên vẹn.",
    "segments": [
      {
        "en": "In everyday work, we tend to think of a PDF as static digital paper. Under the hood, though, it's a directed object graph where executable scripts can sit right beside normal pages.",
        "vi": "Bình thường khi mở một tệp PDF, chúng ta hay hình dung nó chỉ là trang văn bản tĩnh. Nhưng thực chất bên dưới, PDF là một đồ thị có hướng, nơi các đoạn mã lệnh có thể nằm lẫn ngay cạnh trang chữ bình thường."
      },
      {
        "en": "If an attacker adds a hundred clean pages, flat keyword counts get diluted. Yet the trigger path from Catalog to Script never changes.",
        "vi": "Nếu kẻ tấn công chèn thêm cả trăm trang sạch vào tệp, các đặc trưng đếm từ khóa sẽ bị loãng đi. Thế nhưng đường dẫn kích hoạt từ gốc Catalog tới đoạn mã độc thì vẫn nằm nguyên đó."
      },
      {
        "en": "Meanwhile, simple static rules often misflag clean papers with attachments. Dynamic sandboxes take seconds per file and still miss plain phishing links.",
        "vi": "Chưa kể, quét bằng luật tĩnh đơn giản rất hay bắt nhầm bài báo khoa học có đính kèm tệp. Còn mở trong máy ảo sandbox vừa tốn vài giây mỗi tệp vừa bỏ lọt đường link lừa đảo tĩnh."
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
    "stageCueVi": "Đặt câu hỏi chuyển ý tự nhiên, điểm 4 ô phương pháp rồi chỉ thanh chốt dưới cùng giải thích lý do chọn học máy đồ thị trên CPU.",
    "intuitionVi": "Mục 2/7: Nối mạch bằng câu hỏi 'Hiện nay người ta bắt PDF độc bằng cách nào?' -> 4 nhóm đều vướng đánh đổi -> Chốt lý do 'I chose' học máy đồ thị gọn nhẹ chạy thẳng trên CPU.",
    "segments": [
      {
        "en": "So how do current defenses handle that? When we survey existing PDF detectors today, they fall into four main groups.",
        "vi": "Vậy hiện nay các hệ thống phòng vệ đang xử lý bài toán này thế nào? Nhìn chung, các hướng phát hiện PDF độc hại chia làm bốn nhóm chính."
      },
      {
        "en": "Static rules misflag clean attachments, and VM sandboxes are slow and miss static links. Flat models weaken under page padding, while per-node language models overload normal CPUs.",
        "vi": "Luật tĩnh thì hay báo nhầm tệp đính kèm hợp lệ, còn sandbox máy ảo thì chạy chậm và không bắt được link tĩnh. Học máy đặc trưng phẳng dễ hụt hơi khi tệp bị chèn thêm trang, trong khi chạy mô hình ngôn ngữ trên từng đối tượng lại quá nặng cho CPU."
      },
      {
        "en": "Because a PDF is natively a directed graph, I chose lightweight graph machine learning on CPU. Tracking object paths resists padding, spares clean attachments, and pinpoints threats in milliseconds.",
        "vi": "Vì bản thân cấu trúc PDF vốn đã là đồ thị có hướng, em chọn hướng học máy đồ thị gọn nhẹ chạy thẳng trên CPU. Bám trực tiếp vào đường nối giữa các đối tượng giúp chống chèn trang, không bắt nhầm đính kèm sạch và chỉ ra đúng chỗ độc trong vài mili-giây."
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
    "stageCueVi": "Chỉ vào bảng 5 nghiên cứu 2016–2025 để dẫn chứng cụ thể 4 hướng vừa nêu, rồi chỉ xuống dòng khoảng trống nghiên cứu.",
    "intuitionVi": "Mục 2/7: Dẫn chứng bằng 5 công trình 2016–2025: Carmony (theo dõi lúc mở tệp -> chậm), Chen & TRANSCENDENT (phẳng -> mất liên kết khi chèn trang), VAPD (báo nhầm gói bài báo), PDFObj2Vec (nặng LM từng nút).",
    "segments": [
      {
        "en": "Those trade-offs show up clearly across five representative studies from 2016 to 2025.",
        "vi": "Những đánh đổi vừa nêu thể hiện rất cụ thể qua năm nghiên cứu tiêu biểu từ 2016 đến 2025 trên bảng."
      },
      {
        "en": "Carmony hooks Adobe Reader at runtime, which is slow. Meanwhile, Chen and TRANSCENDENT use flat features that lose cross-references under page padding.",
        "vi": "Hướng của Carmony phải gắn móc theo dõi Adobe Reader lúc mở tệp nên chậm. Trong khi đó, Chen và TRANSCENDENT dùng bảng đặc trưng phẳng nên làm đứt mạch tham chiếu khi tệp bị ghép trang."
      },
      {
        "en": "More recently in 2025, VAPD still misflags clean academic bundles, and PDFObj2Vec relies on heavy per-node language models. None of these static methods meet all five practical CPU requirements at once.",
        "vi": "Mới nhất vào năm 2025, VAPD vẫn báo nhầm các gói bài báo sạch, còn PDFObj2Vec phải chạy mô hình ngôn ngữ nặng ở từng nút. Như vậy vẫn chưa có phương pháp tĩnh nào đáp ứng trọn cả năm yêu cầu thực tế này trên CPU."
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
    "stageCueVi": "Nối thẳng từ khoảng trống sang mục tiêu đề tài ở khung trên, rồi điểm gọn RQ1, RQ2 và RQ3.",
    "intuitionVi": "Mục 3/7: Khoảng trống đó dẫn tới 3 câu hỏi nghiên cứu: RQ1 = Chống chèn 100 trang sạch; RQ2 = Phân biệt mã độc thật với đính kèm học thuật sạch; RQ3 = Đo độ tin cậy Conformal, chỉ đúng nút độc và làm sạch tệp nguyên vẹn trong vài ms.",
    "segments": [
      {
        "en": "That gap motivates my thesis: fast static CPU detection for PDFs hiding executable triggers, phishing links, or QR code lures.",
        "vi": "Khoảng trống đó chính là động lực của đề tài này: phát hiện tĩnh ngay trên CPU cho các tệp PDF cài khóa thực thi, link lừa đảo hoặc mã QR."
      },
      {
        "en": "First, RQ1 asks how a static model can keep high recall even when an attacker adds up to 100 clean pages. Second, RQ2 asks how to separate real threats from benign academic attachments with minimal false alarms.",
        "vi": "Câu hỏi RQ1 đặt ra là làm sao giữ độ nhạy cao ngay cả khi kẻ tấn công chèn thêm tới 100 trang sạch. Câu hỏi RQ2 là làm sao tách bạch mã độc thật với tệp đính kèm học thuật hợp lệ để hạn chế tối đa báo nhầm."
      },
      {
        "en": "Finally, RQ3 asks how to deliver calibrated confidence, pinpoint the malicious object, and clean the file without breaking its layout, all in milliseconds.",
        "vi": "Và RQ3 là làm sao vừa đo được độ tin cậy của dự đoán, chỉ đúng đối tượng gây hại, vừa khử độc mà không làm hỏng bố cục trang chỉ trong vài mili-giây."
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
    "stageCueVi": "Chỉ theo dòng xử lý một tệp PDF đi từ Bước 1 bên trái sang Bước 6 bên phải.",
    "intuitionVi": "Mục 4/7: Dẫn theo luồng một tệp đi qua 6 bước: Bước 1–2 đọc byte trong RAM dựng đồ thị & ngữ nghĩa; Bước 3 chấm điểm bằng PDF-TransGraph; Bước 4 gắn nhãn hành vi; Bước 5 đo độ tin cậy Conformal; Bước 6 gỡ khóa độc tại chỗ.",
    "segments": [
      {
        "en": "To tackle all three questions in one workflow, I built the six-stage static pipeline shown here.",
        "vi": "Để giải quyết trọn ba câu hỏi đó trong cùng một luồng xử lý, em xây dựng quy trình phân tích tĩnh sáu bước như trên hình."
      },
      {
        "en": "In Stages 1 and 2, three parsers read raw bytes in memory to build a directed object graph and extract semantic cues. In Stage 3, PDF-TransGraph scores the file and highlights suspicious objects.",
        "vi": "Ở Bước 1 và 2, ba bộ đọc xử lý trực tiếp luồng byte trong RAM để dựng đồ thị đối tượng và rút trích tín hiệu ngữ nghĩa. Sang Bước 3, mô hình PDF-TransGraph chấm điểm rủi ro và làm nổi bật các đối tượng đáng ngờ."
      },
      {
        "en": "Stage 4 labels threat behaviors, Stage 5 measures prediction confidence with Mondrian Conformal, and Stage 6 strips active triggers directly from the file.",
        "vi": "Bước 4 gắn nhãn nhóm hành vi độc hại, Bước 5 kiểm tra độ chắc chắn bằng Mondrian Conformal, và Bước 6 gỡ bỏ trực tiếp các khóa kích hoạt trên tệp."
      }
    ]
  },
  {
    "id": 8,
    "timeRange": "03:16 – 03:48",
    "targetSec": 32,
    "thesisPdfPage": 33,
    "thesisPdfPageVi": 33,
    "thesisLabel": "Sec. 2.3 · p. 19",
    "titleEn": "4) Proposed Method – Extraction & Directed Graph",
    "titleVi": "4) Phương pháp đề xuất – Trích xuất & Đồ thị",
    "stageCueVi": "Phóng cận vào khâu trích xuất bên trái, nhấn mạnh quy tắc chỉ đưa đính kèm vào tập đích S khi có kèm script hoặc lệnh chạy.",
    "intuitionVi": "Mục 4/7: Phóng vào Bước 1–2: chạy song song pypdf, QPDF, MuPDF trong RAM để chống sập; gom tối đa 200 đỉnh ưu tiên trong 8 bước nối; đính kèm chỉ bị coi là đích kích hoạt khi tài liệu có script hoặc action.",
    "segments": [
      {
        "en": "Zooming into extraction, I run pypdf, QPDF, and MuPDF together in memory so broken PDF syntax can't crash the scanner.",
        "vi": "Đi sâu vào hai bước đầu tiên, em cho chạy đối chiếu ba thư viện pypdf, QPDF và MuPDF ngay trong RAM để tệp cố tình làm sai cú pháp không làm sập bộ quét."
      },
      {
        "en": "Each file is then mapped to a directed graph of up to 200 priority objects, collapsing harmless wrapper nodes within an eight-hop window.",
        "vi": "Từ đó mỗi tệp được biểu diễn thành đồ thị có hướng tối đa 200 đỉnh ưu tiên, rút gọn các nút bọc trung gian vô hại trong phạm vi tám bước nối."
      },
      {
        "en": "Crucially, an embedded file counts as an active sink only when a script or action is present, keeping clean LaTeX papers safe.",
        "vi": "Điểm mấu chốt là tệp đính kèm chỉ bị đưa vào tập đích kích hoạt khi trong tài liệu có kèm script hoặc lệnh chạy, nhờ vậy các bài báo LaTeX đính kèm mã nguồn sạch không bị bắt nhầm."
      }
    ]
  },
  {
    "id": 9,
    "timeRange": "03:48 – 04:20",
    "targetSec": 32,
    "thesisPdfPage": 36,
    "thesisPdfPageVi": 36,
    "thesisLabel": "Sec. 2.4.1 · p. 22",
    "titleEn": "4) Proposed Method – Unified PDF-TransGraph",
    "titleVi": "4) Phương pháp đề xuất – Kiến trúc PDF-TransGraph",
    "stageCueVi": "Chỉ 4 đầu vào bên trái đi qua 3 tầng Graphormer và khối chú ý chéo 28 đặc trưng.",
    "intuitionVi": "Mục 4/7: Nối từ đồ thị sang mô hình: PDF-TransGraph chỉ nặng 3,6 MB ONNX; 3 tầng Graphormer nhớ khoảng cách thuận/ngược nên chèn trang không che được đường Catalog -> Script; 1 lượt đọc xuất trọng số w_i và gộp 28 tín hiệu ngữ nghĩa.",
    "segments": [
      {
        "en": "Once that graph is built, Stage 3 feeds four compact views into PDF-TransGraph, packaged as a single 3.6-megabyte ONNX model.",
        "vi": "Sau khi dựng xong đồ thị, Bước 3 đưa bốn nguồn đặc trưng gọn nhẹ vào mạng PDF-TransGraph, đóng gói chỉ trong một tệp ONNX nặng 3,6 megabyte."
      },
      {
        "en": "Its three Graphormer layers encode forward and reverse distances, so a short Catalog-to-Script path stands out even under heavy page padding.",
        "vi": "Ba tầng Graphormer bên trong ghi nhận khoảng cách đường đi theo cả hai chiều thuận và ngược, nên đường nối ngắn từ Catalog tới Script vẫn nổi bật dù tệp bị chèn thêm nhiều trang sạch."
      },
      {
        "en": "One readout pass produces weights w_i to rank suspicious objects, while cross-attention fuses 28 script, URL, and QR cues into one score.",
        "vi": "Chỉ cần một lượt đọc là mô hình xuất ra ngay trọng số w_i để xếp hạng đối tượng đáng ngờ, đồng thời kết hợp 28 dấu hiệu script, URL và mã QR qua tầng chú ý chéo để ra một điểm rủi ro duy nhất."
      }
    ]
  },
  {
    "id": 10,
    "timeRange": "04:20 – 04:52",
    "targetSec": 32,
    "thesisPdfPage": 41,
    "thesisPdfPageVi": 41,
    "thesisLabel": "Sec. 2.4.2 · p. 27",
    "titleEn": "4) Proposed Method – Training, Conformal & CDR",
    "titleVi": "4) Phương pháp đề xuất – Huấn luyện, Conformal & CDR",
    "stageCueVi": "Đi qua 3 khối bên phải: huấn luyện 3 giai đoạn, kiểm soát sai số Conformal và khử độc pikepdf.",
    "intuitionVi": "Mục 4/7: Huấn luyện 3 giai đoạn + lấy mẫu từ 236 nút đính kèm sạch thật; lúc chạy dùng Mondrian Conformal khống chế sai số 1% mỗi lớp, rồi dùng pikepdf gỡ khóa độc và quét kiểm tra lại.",
    "segments": [
      {
        "en": "To make those representations reliable, I train the network in three stages: self-supervised pretraining, grafting-resistant fine-tuning, and semantic alignment.",
        "vi": "Để mạng học được biểu diễn vững vàng, em huấn luyện qua ba giai đoạn: tiền huấn luyện tự giám sát, tinh chỉnh chống chèn trang sạch và căn chỉnh nhánh ngữ nghĩa."
      },
      {
        "en": "To keep the model from overreacting to clean attachments, I sample directly from 236 real benign attachment nodes on normal reference links.",
        "vi": "Để mô hình không nhạy cảm quá mức với tệp đính kèm hợp lệ, trong lúc huấn luyện em lấy mẫu trực tiếp từ 236 nút đính kèm sạch có thật nối qua cạnh tham chiếu thông thường."
      },
      {
        "en": "At runtime, Mondrian Conformal holds a one-percent error bound per class, and pikepdf strips triggers in place before a clean rescan.",
        "vi": "Khi vận hành, Mondrian Conformal kiểm soát ngưỡng sai số 1% riêng cho từng lớp để giữ lại các ca chưa chắc chắn, còn pikepdf gỡ khóa độc ngay trên tệp gốc rồi quét kiểm tra lại một lần nữa."
      }
    ]
  },
  {
    "id": 11,
    "timeRange": "04:52 – 05:22",
    "targetSec": 30,
    "thesisPdfPage": 45,
    "thesisPdfPageVi": 45,
    "thesisLabel": "Sec. 2.7 · p. 31",
    "titleEn": "4) Proposed Method – CPU Inference & Tier-2 Extension",
    "titleVi": "4) Phương pháp đề xuất – Suy luận CPU & Mở rộng Tầng 2",
    "stageCueVi": "Chỉ Dải A ở trên cho gói ONNX 7,62 MB chạy thuần CPU, rồi chỉ Dải B bên dưới cho nhánh mở rộng Tầng 2 bắt mồi ảnh.",
    "intuitionVi": "Mục 4/7: Xuất cả 3 mạng sang ONNX không rẽ nhánh (7,62 MB) chạy thuần CPU; phần dưới thử nghiệm ghép thêm Tầng 2 (OCR + LLM) cho những tệp lừa đảo chỉ có hình ảnh.",
    "segments": [
      {
        "en": "In deployment, all three neural heads compile into 7.62 megabytes of branch-free ONNX, running purely on standard CPUs with no sandbox.",
        "vi": "Khi triển khai thực tế, cả ba mạng nơ-ron đều được biên dịch sang đồ thị ONNX không rẽ nhánh chỉ nặng 7,62 megabyte, chạy hoàn toàn trên CPU phổ thông mà không cần sandbox."
      },
      {
        "en": "Below that, I also test an optional Tier-2 extension pairing the frozen model with local OCR and an LLM for image lures.",
        "vi": "Ở nửa dưới slide, em thử nghiệm thêm nhánh mở rộng Tầng 2, kết hợp mô hình Tầng 1 đã đóng băng với bộ đọc chữ OCR cục bộ và LLM để bắt các mồi lừa đảo thuần hình ảnh."
      },
      {
        "en": "Clearly benign files exit right away at Tier-1. Only suspicious image-heavy PDFs with almost no text trigger OCR and a prompt-guarded LLM check.",
        "vi": "Những tệp sạch rõ ràng sẽ đi qua ngay từ Tầng 1. Chỉ những tệp ít chữ, chủ yếu là ảnh đáng ngờ mới chuyển sang đọc OCR và kiểm tra qua LLM có rào chắn chống tiêm lệnh."
      }
    ]
  },
  {
    "id": 12,
    "timeRange": "05:22 – 05:54",
    "targetSec": 32,
    "thesisPdfPage": 47,
    "thesisPdfPageVi": 47,
    "thesisLabel": "Sec. 3.1 · p. 33",
    "titleEn": "5) Experimental Evaluation – Setup & Datasets",
    "titleVi": "5) Thực nghiệm & Đánh giá – Thiết lập & Dữ liệu",
    "stageCueVi": "Chuyển sang Thực nghiệm bằng một câu hỏi tự nhiên, chỉ cấu hình CPU Core i5 & REMnux ngắt mạng rồi điểm 3 tập dữ liệu.",
    "intuitionVi": "Mục 5/7: Chuyển ý tự nhiên 'Thiết kế này đem đo thực tế ra sao?' -> Train trên RTX 5060 Ti, đo hoàn toàn trên CPU Core i5 & REMnux ngắt mạng; gom cụm TLSH >= 31 chống trùng mẫu; kiểm thử trên 4.318 tệp sạch ngoài nguồn và 1.600 mã độc MalwareBazaar 2020–2026.",
    "segments": [
      {
        "en": "So how well does this design hold up in practice? I trained all models on an RTX 5060 Ti, while every runtime scan ran on a Core i5 CPU and offline REMnux.",
        "vi": "Vậy thiết kế này khi đem kiểm nghiệm thực tế cho kết quả ra sao? Em huấn luyện các mô hình trên GPU RTX 5060 Ti, còn toàn bộ phép đo tốc độ và quét kiểm thử đều chạy trên CPU Core i5 và máy ảo REMnux ngắt mạng."
      },
      {
        "en": "To prevent near-duplicate leakage, I grouped 42,875 internal PDFs at TLSH distance 31 and fit feature scalers on training data only.",
        "vi": "Để ngăn rò rỉ các mẫu gần trùng nhau giữa tập học và tập thi, em gom cụm 42.875 tệp nội bộ theo khoảng cách TLSH từ 31 trở lên và chỉ khớp bộ chuẩn hóa trên tập huấn luyện."
      },
      {
        "en": "Beyond internal splits, I evaluated 4,318 external clean PDFs, 1,600 real MalwareBazaar samples from 2020 to 2026, and 105 byte-level control files.",
        "vi": "Ngoài bộ dữ liệu nội bộ, em còn kiểm thử độc lập trên 4.318 tài liệu sạch bên ngoài, 1.600 mẫu mã độc MalwareBazaar giai đoạn 2020–2026 và 105 tệp đối chứng."
      }
    ]
  },
  {
    "id": 13,
    "timeRange": "05:54 – 06:24",
    "targetSec": 30,
    "thesisPdfPage": 51,
    "thesisPdfPageVi": 51,
    "thesisLabel": "Sec. 3.2 · p. 37",
    "titleEn": "5) Experimental Evaluation – RQ1 Grafting Resilience",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ1 Độ bền ghép trang",
    "stageCueVi": "Chỉ các đường mô hình phẳng lao dốc trên biểu đồ bên trái đối lập với đường ngang 99,08% của PDF-TransGraph.",
    "intuitionVi": "Mục 5/7 (RQ1): Ghép tới 100 nhánh trang sạch: MLP tụt còn 26,2%, LightGBM 78,4%, XGBoost 89,9%; PDF-TransGraph giữ vững 99,08% và bắt đủ 25/25 tệp ghép byte thật.",
    "segments": [
      {
        "en": "Starting with RQ1 on page padding, I attached up to 100 clean page branches onto each of 218 malicious test graphs.",
        "vi": "Bắt đầu với câu hỏi RQ1 về trò chèn trang sạch, em ghép thêm tới 100 nhánh trang lành tính vào từng đồ thị trong 218 mẫu mã độc kiểm thử."
      },
      {
        "en": "On the left chart, we can see flat models drop quickly: MLP falls to 26.2 percent, LightGBM to 78.4, and XGBoost to 89.9.",
        "vi": "Nhìn lên biểu đồ bên trái, các mô hình đặc trưng phẳng suy giảm rất nhanh: MLP rơi xuống 26,2%, LightGBM còn 78,4% và XGBoost còn 89,9%."
      },
      {
        "en": "By contrast, PDF-TransGraph holds steady at 99.08 percent and catches all 25 real byte-grafted PDFs. GIN keeps similar recall, but suffers 1.17 percent external false alarms and weak object localization.",
        "vi": "Ngược lại, PDF-TransGraph giữ vững mức 99,08% và bắt đủ cả 25 tệp PDF ghép byte thực tế. Mạng GIN tuy giữ được độ nhạy gần bằng nhưng lại bị 1,17% báo nhầm ngoài nguồn và chỉ vị trí đối tượng độc rất kém."
      }
    ]
  },
  {
    "id": 14,
    "timeRange": "06:24 – 06:52",
    "targetSec": 28,
    "thesisPdfPage": 52,
    "thesisPdfPageVi": 52,
    "thesisLabel": "Sec. 3.3.1 · p. 38",
    "titleEn": "5) Experimental Evaluation – RQ2 Internal (5 Seeds)",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ2 Nội bộ (5 seed)",
    "stageCueVi": "Chỉ hàng cuối cùng in đậm của bảng kết quả 5 seed và hai ô điểm nhấn bên dưới.",
    "intuitionVi": "Mục 5/7 (RQ2 nội bộ): Trung bình 5 seed đạt F1-macro 0,99930; seed 42 đạt 99,95% với 0 báo nhầm và bắt hết 910 mẫu hỏng cấu trúc; che cả nhánh đồ thị đi vẫn giữ 99,09%.",
    "segments": [
      {
        "en": "Beyond page grafting, RQ2 asks about overall classification accuracy. Across five random seeds on 2,027 test files, PDF-TransGraph leads at 0.99930 Macro-F1 and 0.999999 PR-AUC.",
        "vi": "Bên cạnh khả năng chống chèn trang, câu hỏi RQ2 xét độ chính xác phân loại. Qua 5 lần chạy seed ngẫu nhiên trên 2.027 tệp kiểm thử, PDF-TransGraph dẫn đầu với F1-macro 0,99930 và PR-AUC 0,999999."
      },
      {
        "en": "On the deployed seed 42, it reaches 99.95 percent accuracy with zero false positives and catches all 910 malformed threats.",
        "vi": "Ở mô hình triển khai tại seed 42, độ chính xác đạt 99,95%, không báo nhầm một tệp sạch nào và bắt đủ cả 910 mẫu mã độc hỏng cấu trúc."
      },
      {
        "en": "It also cuts calibration error in half versus LightGBM, and still holds 99.09 percent recall even when graph branches are hidden.",
        "vi": "Sai số hiệu chuẩn xác suất cũng giảm một nửa so với LightGBM, và ngay cả khi thử che toàn bộ nhánh đồ thị thì độ nhạy vẫn giữ ở mức 99,09%."
      }
    ]
  },
  {
    "id": 15,
    "timeRange": "06:52 – 07:28",
    "targetSec": 36,
    "thesisPdfPage": 54,
    "thesisPdfPageVi": 54,
    "thesisLabel": "Sec. 3.3.2 · p. 40",
    "titleEn": "5) Experimental Evaluation – RQ2 External & Wild Audit",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ2 Ngoài nguồn hai lớp",
    "stageCueVi": "Đi qua 3 ô số liệu bên phải song song với biểu đồ kiểm định ngoài nguồn hai lớp bên trái.",
    "intuitionVi": "Mục 5/7 (RQ2 ngoài nguồn): Đo tập nội bộ thôi chưa đủ -> quét ngoài nguồn không train lại: Tầng 1 không báo nhầm gói arXiv nào, hạ báo động giả xuống 0,22% và bắt 100% mã độc có khóa kích hoạt; bật thêm Tầng 2 thì 92,2% tệp sạch vẫn đi thẳng (0,26% FP) còn độ nhạy mã độc thực tế vọt lên 68,38%.",
    "segments": [
      {
        "en": "Internal tests aren't enough on their own, so I ran the frozen model on external archives and wild malware. Tier-1 clears all 10 arXiv LaTeX bundles and drops benign false alarms to 0.22 percent.",
        "vi": "Tất nhiên đo trên tập nội bộ thôi thì chưa đủ, nên em đem nguyên mô hình đi quét kho tài liệu bên ngoài và mã độc thực tế mà không huấn luyện lại. Tầng 1 không báo nhầm gói bài báo arXiv nào và kéo tỷ lệ cảnh báo giả xuống chỉ còn 0,22%."
      },
      {
        "en": "On 1,303 wild MalwareBazaar clusters, peer models catch under 8 percent, while Tier-1 catches 100 percent of active triggers and 33.4 percent overall.",
        "vi": "Trên 1.303 cụm mã độc thực tế từ MalwareBazaar, các mô hình cấu trúc đối sánh chỉ bắt được dưới 8%, trong khi Tầng 1 bắt đủ 100% mẫu có khóa kích hoạt và đạt 33,4% trên toàn tập."
      },
      {
        "en": "Optional Tier-2 leaves 92.2 percent of clean files on Tier-1 at 0.26 percent FPR. Meanwhile, wild recall climbs to 68.38 percent at 0.913 ROC-AUC.",
        "vi": "Khi bật thêm Tầng 2 tùy chọn, 92,2% tệp sạch vẫn xử lý xong ngay ở Tầng 1 với tỷ lệ báo nhầm chỉ 0,26%. Cùng lúc đó, tỷ lệ bắt mã độc thực tế tăng vọt lên 68,38% với ROC-AUC đạt 0,913."
      }
    ]
  },
  {
    "id": 16,
    "timeRange": "07:28 – 07:56",
    "targetSec": 28,
    "thesisPdfPage": 60,
    "thesisPdfPageVi": 59,
    "thesisLabel": "Sec. 3.6.1 · p. 46",
    "titleEn": "5) Experimental Evaluation – RQ3 Mondrian Conformal",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ3 Mondrian Conformal",
    "stageCueVi": "Đặt câu hỏi 'Khi nào cổng bảo mật dám tin quyết định tự động?' rồi nối 3 ô bên phải với biểu đồ bên trái.",
    "intuitionVi": "Mục 5/7 (RQ3 Conformal): Với trần sai số 1%, đúng 100% trên 1.980 ca chắc chắn nội bộ; cho qua tự động 99,63% tệp sạch ngoài nguồn (chỉ nhầm 0,20%); giữ lại 29 cụm mã độc biến đổi lạ để rà soát thêm.",
    "segments": [
      {
        "en": "That brings up RQ3: when can a gateway trust an automated verdict? At a one-percent error bound, Mondrian Conformal hits 100 percent accuracy on 1,980 confident cases while holding 47 borderline files for review.",
        "vi": "Từ đây dẫn sang câu hỏi RQ3: khi nào hệ thống có thể yên tâm giao quyết định tự động? Với trần sai số 1%, Mondrian Conformal đạt đúng 100% trên 1.980 ca kết luận rõ ràng và tách riêng 47 tệp nằm giáp ranh để kiểm tra thêm."
      },
      {
        "en": "On 3,558 external clean PDFs, it clears 99.63 percent automatically with only 0.20 percent false alerts.",
        "vi": "Trên 3.558 tệp sạch ngoài nguồn, cơ chế này cho qua tự động 99,63% và chỉ báo nhầm 0,20%, thấp hơn nhiều so với mức trần 1%."
      },
      {
        "en": "When facing unfamiliar wild malware, it also routes 29 shifted clusters to review, raising post-2022 Tier-1 interception to 48.1 percent.",
        "vi": "Khi gặp các mẫu mã độc mới biến đổi mạnh, nó cũng giữ lại được 29 cụm lạ để đưa đi rà soát, nâng tỷ lệ chặn nhóm mã độc sau năm 2022 ngay từ Tầng 1 lên 48,1%."
      }
    ]
  },
  {
    "id": 17,
    "timeRange": "07:56 – 08:24",
    "targetSec": 28,
    "thesisPdfPage": 62,
    "thesisPdfPageVi": 61,
    "thesisLabel": "Sec. 3.6.2 · p. 48",
    "titleEn": "5) Experimental Evaluation – RQ3 Trigger Localization",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ3 Định vị đối tượng",
    "stageCueVi": "So sánh cột 36,2% của luật cấu trúc và 40,9% của GIN với mức 93,6% và 12/12 tệp thật của trọng số w_i.",
    "intuitionVi": "Mục 5/7 (RQ3 Định vị): Báo độc xong còn phải chỉ đúng nút nào gây độc! Trộn thêm 6–16 link sạch gây nhiễu: luật cấu trúc (36,2%) và đạo hàm GIN (40,9%) đều hụt, còn trọng số w_i một lượt đạt 93,6% ở seed 42 và chỉ trúng cả 12/12 tệp thật.",
    "segments": [
      {
        "en": "When an alert fires, analysts also need to see which object caused it. I tested this by surrounding each real trigger with 6 to 16 clean web links.",
        "vi": "Khi đã bật cảnh báo, người phân tích còn cần biết chính xác đối tượng nào trong tệp gây hại. Để thử thách điều này, em rải thêm từ 6 đến 16 đường link sạch quanh mỗi khóa độc làm nhiễu."
      },
      {
        "en": "With those distractors, rule ranking drops to 36.2 percent top-one accuracy, and GIN gradients reach only 40.9 percent.",
        "vi": "Khi bị nhiễu như vậy, cách xếp hạng theo luật cấu trúc rơi xuống 36,2% ở vị trí đầu tiên, còn tính đạo hàm trên mạng GIN cũng chỉ đạt 40,9%."
      },
      {
        "en": "Without node labels, my one-pass weights w_i hit 93.6 percent on seed 42 and all 12 real files. Across five seeds, validation-picked readout averages 88.70 percent internally and 96.67 percent live.",
        "vi": "Dù lúc học không hề gán nhãn từng nút, trọng số đọc một lượt w_i của em vẫn đạt 93,6% ở seed 42 và chỉ trúng cả 12 tệp thật. Tính trung bình 5 seed sau khi chọn chế độ đọc trên tập xác thực, kết quả đạt 88,70% nội bộ và 96,67% trên tệp thực tế."
      }
    ]
  },
  {
    "id": 18,
    "timeRange": "08:24 – 08:56",
    "targetSec": 32,
    "thesisPdfPage": 66,
    "thesisPdfPageVi": 65,
    "thesisLabel": "Sec. 3.6.4 · p. 52",
    "titleEn": "5) Experimental Evaluation – RQ3 CPU Speed & CDR",
    "titleVi": "5) Thực nghiệm & Đánh giá – RQ3 Tốc độ CPU & CDR",
    "stageCueVi": "Nối từ độ chính xác sang tốc độ thực tế trên CPU, rồi chỉ 3 ô bên phải: 1,66 ms suy luận ONNX, 134,4 ms toàn trình và SSIM 1,00.",
    "intuitionVi": "Mục 5/7 (RQ3 Tốc độ & CDR): Chính xác mà chậm thì vẫn khó dùng -> nhờ trần 200 đỉnh và ONNX không rẽ nhánh, mạng chính chạy 1,66 ms (nhanh hơn PyTorch 3,31 lần), quét toàn trình 134,4 ms (5,03 tệp/giây), khử độc 8/8 tệp giữ nguyên diện mạo SSIM = 1,00.",
    "segments": [
      {
        "en": "Of course, accuracy only helps if scanning stays fast on a normal CPU. That speed comes from a 200-node cap, fast structural features, and branch-free ONNX.",
        "vi": "Tất nhiên độ chính xác chỉ thật sự hữu ích khi tốc độ quét đủ nhanh trên CPU thông thường. Hiệu năng này đến từ thiết kế thuật toán: giới hạn 200 đỉnh, đặc trưng cấu trúc gọn nhẹ và chạy ONNX không cần sandbox."
      },
      {
        "en": "ONNX inference itself takes just 1.66 milliseconds, running 3.31 times faster than PyTorch and under three percent of total scan time.",
        "vi": "Riêng bước chạy mạng nơ-ron trên ONNX chỉ mất 1,66 mili-giây, nhanh gấp 3,31 lần PyTorch và chiếm chưa tới 3% tổng thời gian quét."
      },
      {
        "en": "A full scan finishes in 134.4 milliseconds, or 5.03 PDFs per second on four CPU threads. Meanwhile, pikepdf disarming cleans all eight live threats at an exact 1.00 SSIM.",
        "vi": "Tính trọn cả khâu đọc phân tích tệp, một lượt quét mất trung vị 134,4 mili-giây, đạt 5,03 tệp mỗi giây trên bốn luồng CPU. Ở bước cuối, khâu khử độc pikepdf làm sạch cả 8 tệp độc thực tế mà hình ảnh trang vẫn giữ nguyên ở mức SSIM 1,00."
      }
    ]
  },
  {
    "id": 19,
    "timeRange": "08:56 – 09:26",
    "targetSec": 30,
    "thesisPdfPage": 75,
    "thesisPdfPageVi": 74,
    "thesisLabel": "Part 3 · p. 61",
    "titleEn": "6) Conclusion & Future Work – Core Contributions",
    "titleVi": "6) Kết luận & Hướng phát triển – Bốn đóng góp",
    "stageCueVi": "Điểm gãy gọn bốn đóng góp chính xuyên suốt từ khâu trích xuất, mô hình, suy luận CPU đến bộ kiểm định thực tế.",
    "intuitionVi": "Mục 6/7: Nhìn tổng thể lại ('Stepping back'), luận văn đóng góp 4 kết quả gắn kết: (1) Bộ trích xuất 3 thư viện trong RAM chống sập; (2) Mạng PDF-TransGraph + lấy mẫu 236 đính kèm sạch & 28 dấu hiệu ngữ nghĩa; (3) Gói ONNX 7,62 MB + Conformal + định vị + khử độc; (4) Kiểm định ngoài nguồn chống rò rỉ & nhánh Tầng 2.",
    "segments": [
      {
        "en": "Stepping back, my thesis brings together four contributions for practical static PDF defense on everyday CPUs.",
        "vi": "Nhìn tổng thể lại, luận văn của em đóng góp bốn kết quả chính cho bài toán phòng vệ PDF tĩnh trên CPU phổ thông."
      },
      {
        "en": "First, I built a fault-tolerant three-parser extractor in memory. Second, I designed PDF-TransGraph, combining directional graph attention, real benign-attachment sampling, and 28 semantic cues.",
        "vi": "Thứ nhất là bộ trích xuất đối chiếu ba thư viện ngay trong RAM, không bị sập khi gặp tệp lỗi. Thứ hai là mạng PDF-TransGraph kết hợp chú ý đồ thị có hướng, lấy mẫu đính kèm sạch thực tế và tích hợp 28 dấu hiệu ngữ nghĩa."
      },
      {
        "en": "Third, I packaged a 7.62-megabyte ONNX engine uniting Conformal confidence, one-pass localization, and lossless disarming. Fourth, a leak-free wild audit with sandbox-free Tier-2 reaches 68.38 percent recall at 0.26 percent FPR.",
        "vi": "Thứ ba là gói suy luận ONNX 7,62 megabyte kết hợp đánh giá độ tin cậy Conformal, định vị đối tượng một lượt và khử độc giữ nguyên bố cục trang. Và thứ tư là bộ kiểm định chống rò rỉ trên mã độc thực tế, cùng nhánh Tầng 2 không cần sandbox nâng độ nhạy lên 68,38% với chỉ 0,26% báo nhầm."
      }
    ]
  },
  {
    "id": 20,
    "timeRange": "09:26 – 09:52",
    "targetSec": 26,
    "thesisPdfPage": 76,
    "thesisPdfPageVi": 75,
    "thesisLabel": "Part 3 · p. 62",
    "titleEn": "6) Conclusion & Future Work – Limitations",
    "titleVi": "6) Kết luận & Hướng phát triển – Hạn chế",
    "stageCueVi": "Nối thẳng từng hạn chế bên trái với hướng khắc phục tiếp theo bên phải.",
    "intuitionVi": "Mục 6/7: 3 hạn chế -> hướng mở: (1) 412 mồi ảnh/tên miền uy tín tinh vi -> chưng cất về ONNX chạy cục bộ; (2) trần 200 đỉnh & URL cấp tệp -> gộp phân cấp & gắn URL từng đỉnh; (3) 1 seed đảo dấu cổng đọc ở B=100 -> ràng buộc trọng số không âm & hiệu chuẩn lại định kỳ.",
    "segments": [
      {
        "en": "At the same time, three practical limitations shape what I plan to work on next.",
        "vi": "Song song với những kết quả đó, đề tài vẫn còn ba hạn chế thực tế định hình hướng em muốn làm tiếp theo."
      },
      {
        "en": "First, 412 subtle image or trusted-domain lures still slip past Tier-2, so I plan to distill those checks into a local ONNX model. Second, the 200-node cap and file-level URL cues point to hierarchical pooling and per-node URL features.",
        "vi": "Thứ nhất, vẫn còn 412 mẫu mồi ảnh tinh vi hoặc dùng link tên miền uy tín lọt qua Tầng 2, nên sắp tới em muốn chưng cất bước kiểm tra này về một mô hình ONNX nhỏ chạy cục bộ. Thứ hai, đồ thị hiện giới hạn 200 đỉnh và gom tín hiệu URL ở mức cả tệp, nên hướng tới sẽ bổ sung gộp phân cấp và gắn đặc trưng URL vào từng đỉnh."
      },
      {
        "en": "Third, one seed showed gate sign flipping at 100 grafted pages, which I can fix with non-negative weights and periodic recalibration.",
        "vi": "Thứ ba, có một seed ngẫu nhiên bị đảo dấu trọng số cổng đọc khi ghép tới 100 trang; điểm này có thể khắc phục bằng ràng buộc trọng số không âm và hiệu chuẩn lại ngưỡng Conformal định kỳ."
      }
    ]
  },
  {
    "id": 21,
    "timeRange": "09:52 – 10:14",
    "targetSec": 22,
    "thesisPdfPage": 67,
    "thesisPdfPageVi": 66,
    "thesisLabel": "Sec. 3.6 · p. 53",
    "titleEn": "7) Live Demonstration – Visual Model Verification",
    "titleVi": "7) Minh họa trực tiếp – Kiểm chứng mô hình",
    "stageCueVi": "Giới thiệu nhẹ nhàng giao diện web bên trái là công cụ hỗ trợ Hội đồng quan sát trực quan mô hình qua 4 kịch bản tệp thật bên phải.",
    "intuitionVi": "Mục 7/7: Giao diện web chỉ là công cụ phụ trợ để Hội đồng tiện quan sát trực quan đầu ra của lõi ONNX khi chạy 4 bài test thực tế.",
    "segments": [
      {
        "en": "To make these model outputs easy to inspect live, I wrapped the CPU ONNX engine in a simple web interface.",
        "vi": "Để Quý Thầy Cô tiện quan sát trực tiếp cách mô hình xử lý tệp thật, em có bọc lõi ONNX trên CPU vào một giao diện web gọn nhẹ."
      },
      {
        "en": "In a moment, I'll walk through four quick checks. First, I'll scan and disarm a weaponized PDF, then verify zero false alarms on a clean paper.",
        "vi": "Ngay sau đây em xin chạy thử bốn tình huống. Đầu tiên là quét và khử độc một tệp PDF chứa khóa kích hoạt thật, tiếp theo là kiểm tra trên một bài báo khoa học sạch."
      },
      {
        "en": "After that, I'll test an image-only invoice scam through Tier-2 and run parallel scanning on a mixed batch of files.",
        "vi": "Sau đó em thử một hóa đơn lừa đảo dạng ảnh không hề có script qua Tầng 2, và cuối cùng là tải quét song song một lô nhiều tệp trộn lẫn."
      }
    ]
  },
  {
    "id": 22,
    "timeRange": "10:14 – 10:24",
    "targetSec": 10,
    "thesisPdfPage": 77,
    "thesisPdfPageVi": 76,
    "thesisLabel": "End",
    "titleEn": "Closing & Transition to Live Demo",
    "titleVi": "Lời cảm ơn & Chuyển sang phần minh họa",
    "stageCueVi": "Mỉm cười, cúi đầu cảm ơn Quý Thầy Cô rồi mở sang tab trình duyệt chạy demo trực tiếp.",
    "intuitionVi": "Cảm ơn tự nhiên, trực tiếp tới Hội đồng đang ngồi trước mặt, rồi chuyển mượt sang phần demo.",
    "segments": [
      {
        "en": "Thank you very much for listening. I'll switch over to the live demo now, and I'd be glad to take any questions right after.",
        "vi": "Em xin chân thành cảm ơn Quý Thầy Cô và Thầy hướng dẫn đã lắng nghe. Ngay bây giờ em xin phép chuyển sang phần chạy demo trực tiếp, và rất mong nhận được câu hỏi cùng góp ý của Quý Thầy Cô ạ."
      }
    ]
  }
];

export const DEMO_SCRIPTS = [
  {
    "id": "demo-1",
    "durationLabel": "~2.5 phút",
    "titleEn": "1. Multi-Trigger Threat + XAI + Lossless CDR",
    "titleVi": "1. Quét tệp đa khóa kích hoạt, xem giải thích XAI & khử độc giữ nguyên trang",
    "clicksVi": "Tải `artifacts/demo_kit/01_pdf_scanner/02_active_trigger_js_openaction.pdf` -> Chỉ nhãn `MALICIOUS`, tập dự đoán `{malicious}`, thẻ giải thích mô hình tách rời bằng chứng tĩnh & tab Sơ đồ cấu trúc -> Qua tab Làm sạch CDR bấm Disarm -> Chỉ SSIM `1.00`, `9,839` ký tự và kết quả quét lại `{benign}`.",
    "segments": [
      {
        "en": "Here on screen is the lightweight web demo connected to my CPU ONNX engine. First, I'll upload a weaponized PDF that carries active execution triggers.",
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
        "en": "In under 200 milliseconds, the ONNX model scores it near zero, confirms a confident benign verdict, and leaves Tier-2 completely idle. That means normal everyday documents finish right on the fast local path without spending a single OCR or LLM call. I can also toggle the language button in the top corner to switch every label between English and Vietnamese on the fly without reloading.",
        "vi": "Chưa tới 200 mili-giây, mô hình ONNX chấm điểm rủi ro sát 0%, xác nhận chắc chắn tệp an toàn và không hề gọi tới Tầng 2. Nhờ vậy các tài liệu sạch hằng ngày đều đi thẳng qua luồng xử lý nhanh tại chỗ, không tốn bất kỳ lượt OCR hay gọi LLM nào. Ở góc trên bên phải, nút chuyển ngôn ngữ cũng đổi tức thì toàn bộ giao diện giữa Tiếng Anh và Tiếng Việt mà không cần tải lại trang."
      }
    ]
  },
  {
    "id": "demo-3",
    "durationLabel": "~1.5 phút",
    "titleEn": "3. Scriptless Image Phishing Lure via Sandbox-Free Tier-2",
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
    "questionEn": "How does the frozen model perform on real out-of-source wild malicious PDFs, and how does optional sandbox-free Tier-2 OCR and LLM triage address scriptless lure drift?",
    "questionVi": "Mô hình đóng băng hoạt động ra sao trên tệp PDF mã độc thực tế ngoài nguồn, và Tầng 2 OCR cộng LLM không cần sandbox cải thiện độ nhạy mồi lừa đảo không script như thế nào?",
    "intuitionVi": "Quét 1.600 mẫu MalwareBazaar 2020–2026 (1.315 cụm TLSH, 1.303 cụm chấm trực tiếp, 662 cụm mới sau 2022) trên REMnux ngắt mạng không train lại: Tầng 1 bắt đủ 100% mẫu có khóa kích hoạt (93/93 cụm TLSH) và 33,38% toàn tập, cao gấp 4,45–7,69 lần 3 mô hình cấu trúc đối sánh. Bật thêm Tầng 2 giữ 92,20% tệp sạch không cần gọi LLM (báo nhầm chỉ 8/3.127 = 0,26%), nâng tỷ lệ bắt mồi URI/QR lên 79,84% và tổng mã độc lên 68,38% (891/1.303, ROC-AUC 0,9126).",
    "segments": [
      {
        "en": "Thank you for that question. To test real-world generalization fairly, I ran 1,600 raw MalwareBazaar PDFs collected between 2020 and 2026 inside an air-gapped REMnux VM with zero retraining and zero threshold tuning, matching PyTorch and ONNX outputs across all 1,586 valid files. Grouping near-duplicates at TLSH distance 31 gave 1,315 independent clusters, with 1,303 scored directly, including 662 clusters from 2023 to 2026 after my training cutoff.",
        "vi": "Dạ em cảm ơn câu hỏi của Quý Thầy Cô. Để đánh giá khách quan trên mã độc thực tế, em đã quét 1.600 tệp PDF độc hại lấy từ MalwareBazaar giai đoạn 2020–2026 ngay trong máy ảo REMnux ngắt mạng, giữ nguyên mô hình và ngưỡng quyết định không chỉnh sửa gì, kết quả khớp hoàn toàn giữa PyTorch và ONNX trên cả 1.586 tệp đọc được. Sau khi gom các mẫu gần trùng ở ngưỡng TLSH 31 thì còn 1.315 cụm độc lập, trong đó 1.303 cụm chấm điểm trực tiếp, bao gồm 662 cụm mới xuất hiện từ 2023 đến 2026 tức là sau mốc dữ liệu huấn luyện."
      },
      {
        "en": "On files with active executable triggers like JavaScript, OpenAction, Launch, XFA, or weaponized attachments, frozen Tier-1 caught 100 percent, covering all 93 TLSH clusters and all 113 raw files. The big shift in modern wild PDFs is that most samples are now scriptless phishing links or QR lures: on those 972 clusters, three peer structural models caught only 4.34 to 7.50 percent, whereas Tier-1's 28-feature cross-attention reached 33.38 percent overall and 44.12 percent on post-2022 clusters at a 0.8638 ROC-AUC.",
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
    "intuitionVi": "Tầng 2 chỉ bọc thêm bên ngoài Tầng 1 đã đóng băng (92,20% tệp sạch thoát ngay từ Tầng 1, không tốn sandbox hay gọi LLM). Để chống tiêm lệnh (prompt injection) và báo nhầm do ảo giác, có 4 chốt chặn: (1) lọc ký tự điều khiển và nhốt chữ OCR vào khung rào mã ngẫu nhiên (nonce) cấm làm theo lệnh trong văn bản; (2) gọi JSON chuẩn ở temperature = 0; (3) chỉ cho phép nâng lên độc hại khi độ tự tin >= 0,88 VÀ có bằng chứng tĩnh khách quan đi kèm (URL lạ, mã QR, số điện thoại mồi...); (4) hễ lỗi mạng hay quá hạn sẽ tự quay về kết quả Tầng 1.",
    "segments": [
      {
        "en": "First, Tier-2 never replaces the frozen Tier-1 ONNX model; it sits strictly on the side as an optional filter for ambiguous files. Because 92.20 percent of clean archive PDFs clear immediately at Tier-1 (with only 2.01 percent needing local ONNX OCR and 7.80 percent reaching Tier-2), a gateway avoids spinning up heavy sandboxes or paying LLM latency on normal traffic.",
        "vi": "Dạ trước hết Tầng 2 không thay thế mô hình ONNX Tầng 1 mà chỉ đóng vai trò lớp kiểm tra bổ sung tùy chọn cho những tệp có dấu hiệu nghi vấn. Nhờ 92,20% tệp sạch được duyệt xong ngay từ Tầng 1 (chỉ có 2,01% cần chạy ONNX OCR cục bộ và 7,80% đi tới Tầng 2), hệ thống không phải mở máy ảo sandbox nặng nề và cũng không tốn thời gian chờ LLM trên luồng tài liệu bình thường."
      },
      {
        "en": "To block prompt injection and hallucinated alerts, I enforce four safeguards: extracted PDF and OCR text is stripped of control characters and fenced inside random nonce tags with explicit rules to treat it purely as untrusted data; every call is stateless in strict JSON mode at temperature zero; escalating a file to malicious requires at least 0.88 confidence backed by concrete static evidence like an untrusted URL, QR payload, or callback phone lure; and any timeout or schema error falls back safely to the Tier-1 verdict.",
        "vi": "Để chặn tấn công tiêm lệnh (prompt injection) trong nội dung PDF và tránh cảnh báo ảo giác từ LLM, em đặt bốn chốt bảo vệ: một là lọc bỏ ký tự điều khiển và nhốt toàn bộ văn bản trích xuất vào cặp thẻ đánh dấu ngẫu nhiên (nonce) kèm chỉ dẫn chỉ xem đây là dữ liệu thô, không làm theo mệnh lệnh bên trong; hai là gọi không lưu phiên ở chế độ khung JSON cố định với temperature bằng 0; ba là chỉ cho phép nâng cảnh báo lên độc hại khi điểm tự tin đạt từ 0,88 trở lên và phải đi kèm bằng chứng tĩnh cụ thể như tên miền lạ, mã QR hoặc số điện thoại dụ gọi lại; và bốn là nếu mạng lỗi hay quá thời gian chờ thì tự động giữ nguyên phán quyết an toàn của Tầng 1."
      },
      {
        "en": "Across all 4,727 real PDFs tested, those safeguards kept benign false positives at 8 out of 3,127 files (0.26 percent, with zero extra false-positive TLSH clusters), while lifting wild malware recall to 68.38 percent at a 0.9126 ROC-AUC and catching my image-only fake invoice in 3.07 seconds on CPU.",
        "vi": "Thử nghiệm trên toàn bộ 4.727 tệp PDF thực tế cho thấy bốn chốt chặn này giữ tỷ lệ báo nhầm tệp sạch ở mức 8 trong 3.127 tệp (0,26%, không phát sinh thêm cụm TLSH báo nhầm nào), đồng thời nâng độ nhạy trên mã độc thực tế lên 68,38% với ROC-AUC 0,9126 và bắt gọn mẫu hóa đơn lừa đảo thuần hình ảnh trong 3,07 giây trên CPU ạ."
      }
    ]
  }
];
