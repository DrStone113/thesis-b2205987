// Cohesive podium defense script (23 slides, 4 live demos, 13 Q&As) — v40 EN + VI
// Polite academic 'we' register (zero 'you'/'your'), complete-sentence flow, TTS-clean symbols
// Synced verbatim with BaoCao_LuanVan_B2205987_TheoHuongDanThay_v40_EN.pdf (97p) and Slide_BaoVe_..._v40_EN.pdf (23p)

export const SLIDE_SCRIPTS = [
  {
    "id": 1,
    "timeRange": "00:00 – 00:18",
    "targetSec": 18,
    "thesisPdfPage": 1,
    "thesisLabel": "Cover",
    "titleEn": "Official CTU Title Slide",
    "titleVi": "Trang bìa — Chào Hội đồng & Giới thiệu đề tài",
    "stageCueVi": "Đứng thẳng, nhìn đều Quý Thầy Cô, chào rõ ràng rồi đọc tên đề tài thật chậm rãi, không chèn số liệu.",
    "intuitionVi": "Trang bìa sạch hai cột theo mẫu chính thức của Trường Đại học Cần Thơ: chỉ chào Hội đồng và nêu tên đề tài thật đĩnh đạc, không để lộ số liệu hay mô hình ở trang bìa.",
    "segments": [
      {
        "en": "Good afternoon, respected members of the Evaluation Committee, and our advisor, Dr. Thai Minh Tuan. My name is Thach Nguyen Khang, Student ID B2205987.",
        "vi": "Dạ em kính chào Quý Thầy Cô trong Hội đồng đánh giá luận văn và Thầy hướng dẫn TS. Thái Minh Tuấn. Em là Thạch Nguyễn Khang, mã số sinh viên B2205987."
      },
      {
        "en": "Today we are honored to present our graduation thesis, Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Hôm nay em rất vinh dự được trình bày luận văn tốt nghiệp với đề tài Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
      }
    ]
  },
  {
    "id": 2,
    "timeRange": "00:18 – 00:23",
    "targetSec": 5,
    "thesisPdfPage": 6,
    "thesisLabel": "TOC · p. iv",
    "titleEn": "Outline (< 5s)",
    "titleVi": "Bố cục 8 phần bài báo cáo (Lướt gọn dưới 5 giây)",
    "stageCueVi": "Lướt tay nhẹ về màn hình, nói gọn đúng một câu rồi bấm ngay sang Slide 3, tuyệt đối không đọc lại từng mục 1 đến 8.",
    "intuitionVi": "Đúng dặn dò của Thầy hướng dẫn: Hội đồng nhìn lướt bố cục 8 phần rất nhanh nên em chỉ nói đúng một câu chuyển mạch trong dưới 5 giây để dành thời gian cho nội dung chuyên môn.",
    "segments": [
      {
        "en": "With our eight-part outline on screen, we now move directly into the core research problem.",
        "vi": "Dạ bố cục 8 phần của bài trình bày đã hiển thị trên màn hình, em xin phép đi ngay vào phần đặt vấn đề ạ."
      }
    ]
  },
  {
    "id": 3,
    "timeRange": "00:23 – 01:05",
    "targetSec": 42,
    "thesisPdfPage": 15,
    "thesisLabel": "Part 1 · p. 1",
    "titleEn": "1) Problem Statement",
    "titleVi": "1) Đặt vấn đề: Vì sao đếm từ khóa phẳng thất bại khi ghép trang sạch?",
    "stageCueVi": "Chỉ vào đường màu nâu cam nối Catalog -> Action -> Script ở sơ đồ bên trái, sau đó lướt qua bốn ý bên phải.",
    "intuitionVi": "Ví dụ đời sống: kẻ tấn công giấu một công tắc kích nổ ngay sau cửa chính rồi xây thêm 100 căn phòng trống sạch sẽ bao quanh. Đếm tỷ lệ phòng sạch thấy 99% sạch nên cho qua, nhưng sợi dây có hướng từ cửa chính tới công tắc nổ không hề thay đổi.",
    "segments": [
      {
        "en": "Most readers view a PDF as a flat page, yet internally it is a directed network where scripts and automatic actions sit beside ordinary pages.",
        "vi": "Phần lớn người dùng nhìn PDF như một trang văn bản phẳng, nhưng bên trong nó là một mạng lưới có hướng nơi mã lệnh và hành động tự động nằm xen lẫn các trang thường."
      },
      {
        "en": "When an attacker grafts a hundred clean pages onto one file, flat keyword counters dilute until the file looks clean, even though the Catalog-to-Action-to-Script path never changes.",
        "vi": "Khi kẻ tấn công ghép thêm cả trăm trang sạch vào một tệp, bộ đếm từ khóa phẳng bị pha loãng khiến tệp trông như tài liệu bình thường, dù đường kích hoạt có hướng từ Catalog sang Action và Script hoàn toàn không đổi."
      },
      {
        "en": "Meanwhile, legitimate archives bundle source attachments that confuse naive scanners, and opening files in a dynamic reader takes seconds while missing static URI or QR lures. These realities motivate a purely static structural defense.",
        "vi": "Cùng lúc đó, tài liệu học thuật hợp pháp hay đính kèm mã nguồn khiến bộ quét đơn giản dễ báo nhầm, còn mở từng tệp trong trình đọc động lại mất nhiều giây mà vẫn bỏ lọt link lừa đảo hay mã QR tĩnh. Thực tế này đòi hỏi một giải pháp phòng vệ cấu trúc thuần tĩnh."
      }
    ]
  },
  {
    "id": 4,
    "timeRange": "01:05 – 01:48",
    "targetSec": 43,
    "thesisPdfPage": 22,
    "thesisLabel": "Sec. 1.2 · p. 8",
    "titleEn": "2) History of Problem-Solving",
    "titleVi": "2) Lịch sử giải quyết bài toán: 5 nhóm phương pháp (2016–2025)",
    "stageCueVi": "Gom năm dòng bảng thành ba nhóm thế hệ thay vì đọc từng ô, rồi chốt ở khung Khoảng trống nghiên cứu phía dưới.",
    "intuitionVi": "Gom thành ba thế hệ ngắn gọn: chạy trình đọc động quá chậm; làm phẳng thành cây/bảng mất liên kết chéo và loãng khi ghép trang; các phương pháp đồ thị 2025 lại báo nhầm đính kèm sạch hoặc chạy mô hình ngôn ngữ nặng lên từng đối tượng.",
    "segments": [
      {
        "en": "Before designing our system, we reviewed five detection families published from 2016 to 2025.",
        "vi": "Trước khi thiết kế hệ thống, em đã khảo sát năm nhóm phương pháp tiêu biểu công bố trong giai đoạn 2016 đến 2025."
      },
      {
        "en": "Carmony hooks Adobe Reader dynamically and spends seconds per file. Chen uses flat tree paths and TRANSCENDENT adds conformal rejection, yet both flatten cross-references or dilute under grafted pages.",
        "vi": "Đầu tiên, Carmony móc trực tiếp vào trình đọc Adobe Reader nên tốn nhiều giây mỗi tệp. Kế đến, Chen dùng đường dẫn cây phẳng còn TRANSCENDENT bổ sung từ chối conformal, nhưng cả hai đều làm phẳng liên kết chéo hoặc bị pha loãng khi ghép trang."
      },
      {
        "en": "In 2025, VAPD raises false alarms on clean attachment bundles, while PDFObj2Vec runs a heavy language model over every object, wasting CPU cycles on passive fonts. No prior static system meets all five requirements on a standard CPU.",
        "vi": "Năm 2025, VAPD lại dễ báo nhầm trên các gói bài báo có đính kèm hợp pháp, còn PDFObj2Vec chạy mô hình ngôn ngữ nặng lên từng đối tượng nên tốn nhiều thời gian CPU cho phông chữ thụ động. Nhìn chung, chưa có hệ thống tĩnh nào trước đây đáp ứng đồng thời cả năm yêu cầu trên CPU phổ thông."
      }
    ]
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
    "intuitionVi": "Nêu rõ phạm vi nhận dạng tĩnh trên CPU (chuỗi kích hoạt đồ thị đối tượng và mồi URI/QR quan sát trên luồng byte), từ đó dẫn ra 3 câu hỏi nghiên cứu: chống ghép nhánh (RQ1), tách mã độc khỏi đính kèm sạch ngoài nguồn (RQ2), và bất định + định vị + làm sạch ở tốc độ CPU (RQ3).",
    "segments": [
      {
        "en": "Our thesis focuses statically on untrusted PDFs carrying object-graph trigger chains or static URI and QR lures on commodity CPUs. This scope shapes three research questions.",
        "vi": "Luận văn tập trung nhận dạng tĩnh trên CPU phổ thông đối với các tệp PDF chứa chuỗi kích hoạt trên đồ thị đối tượng hoặc mồi lừa đảo URI và mã QR quan sát được trên luồng byte. Phạm vi này dẫn ra ba câu hỏi nghiên cứu."
      },
      {
        "en": "RQ1 asks how a static representation sustains recall behind up to 100 grafted benign branches without executing the file.",
        "vi": "Thứ nhất, RQ1 đặt vấn đề làm sao biểu diễn tĩnh giữ vững độ nhạy phát hiện khi mã độc bị che sau tới 100 nhánh sạch ghép thêm mà không cần chạy tệp."
      },
      {
        "en": "RQ2 asks how we separate real trigger chains and lures from legitimate external attachments at a very low false-positive rate. RQ3 asks how one system delivers calibrated uncertainty, trigger localization, and lossless recovery in CPU milliseconds.",
        "vi": "Thứ hai, RQ2 hỏi cách tách chuỗi kích hoạt thật và mồi tĩnh khỏi tệp đính kèm hợp pháp ngoài nguồn với báo nhầm rất thấp. Thứ ba, RQ3 hỏi làm sao cung cấp đồng thời cảnh báo bất định, định vị đối tượng nghi ngờ và làm sạch nguyên vẹn trong vài mili-giây trên CPU."
      }
    ]
  },
  {
    "id": 6,
    "timeRange": "02:30 – 03:08",
    "targetSec": 38,
    "thesisPdfPage": 31,
    "thesisLabel": "Sec. 2.1 · p. 17",
    "titleEn": "4) System Design · Overall Six-Stage Pipeline",
    "titleVi": "4) Thiết kế hệ thống · Kiến trúc 6 bước tổng thể",
    "stageCueVi": "Di tay mượt từ Bước 1 bên trái sang Bước 6 bên phải trên sơ đồ toàn khung.",
    "intuitionVi": "Từ luồng byte PDF thô ở Bước 1–2 đến 4 góc nhìn cấu trúc/ngữ nghĩa, hợp nhất trong PDF-TransGraph (Bước 3, 0 luật ghi đè), phân loại hành vi/URI (Bước 4), chứng nhận Mondrian Conformal (Bước 5) và phẫu thuật làm sạch CDR tại chỗ (Bước 6).",
    "segments": [
      {
        "en": "To answer all three questions within one workflow, we built this six-stage static defense pipeline.",
        "vi": "Để giải quyết trọn vẹn cả ba câu hỏi trong cùng một quy trình, em xây dựng hệ thống phòng vệ tĩnh gồm sáu bước như trên hình."
      },
      {
        "en": "In Stages 1 and 2, three parsers read raw bytes in memory to construct four complementary views. Those views feed Stage 3, where unified PDF-TransGraph outputs one calibrated score and object salience weights with zero rule overrides.",
        "vi": "Ở Bước 1 và Bước 2, ba bộ đọc phân tích trực tiếp luồng byte trong RAM để dựng bốn góc nhìn bổ trợ. Dữ liệu này đi vào Bước 3, nơi PDF-TransGraph hợp nhất xuất một điểm rủi ro đã hiệu chuẩn cùng trọng số đối tượng mà không dùng luật tĩnh ghi đè."
      },
      {
        "en": "Alongside Stage 4 behavior and URI heads, Stage 5 certifies decisions through Mondrian Conformal prediction, and Stage 6 disarms threats in place.",
        "vi": "Song song với hai đầu hành vi và URI ở Bước 4, Bước 5 chứng nhận phán quyết bằng Mondrian Conformal và Bước 6 phẫu thuật khử độc ngay tại chỗ trước khi trả tệp."
      }
    ]
  },
  {
    "id": 7,
    "timeRange": "03:08 – 03:48",
    "targetSec": 40,
    "thesisPdfPage": 33,
    "thesisLabel": "Sec. 2.3 · p. 19",
    "titleEn": "4) System Design · Multi-Parser Extraction & Directed Graph",
    "titleVi": "4) Thiết kế hệ thống · Bộ trích xuất 3 bộ đọc & Đồ thị có hướng",
    "stageCueVi": "Chỉ sơ đồ đồ thị bên trái, nhấn mạnh vai trò của tập đích có điều kiện S ở ý thứ ba bên phải.",
    "intuitionVi": "Ba bộ đọc pypdf, QPDF và MuPDF đối chiếu nhau trong RAM dưới trần 45 giây / 1,5 GB. Quy tắc tập đích có điều kiện S giữ cho các gói bài báo đính kèm mã nguồn thụ động có tập S rỗng nên không sinh vùng nón giả.",
    "segments": [
      {
        "en": "Zooming into Stages 1 and 2, our extractor cross-checks pypdf, QPDF, and MuPDF in memory under 45-second and 1.5-gigabyte bounds, keeping observed zeros distinct from nulls.",
        "vi": "Đi sâu vào Bước 1 và Bước 2, bộ trích xuất đối chiếu ba bộ đọc pypdf, QPDF và MuPDF ngay trong RAM dưới trần 45 giây và 1,5 GB, giữ tách biệt giá trị 0 đo được với giá trị thiếu."
      },
      {
        "en": "Each file maps to a directed graph of up to 200 priority vertices across 9 types and 8 edge codes, contracting passive containers across up to 8 hops.",
        "vi": "Mỗi tệp được chiếu thành đồ thị có hướng tối đa 200 đỉnh ưu tiên với 9 loại đối tượng và 8 mã cạnh, kèm rút gọn các nút vỏ chứa thụ động qua tối đa 8 bước."
      },
      {
        "en": "Crucially, active sink set S always admits actions and scripts, yet includes attachments only when an action or script exists, keeping passive academic source bundles free of false cones.",
        "vi": "Một quy tắc gọn giúp tránh báo nhầm đính kèm: tập đích hoạt động S luôn nhận hành động và script, nhưng chỉ nhận tệp đính kèm khi tài liệu có ít nhất một hành động hay script. Nhờ vậy gói bài báo đính kèm mã nguồn thụ động giữ tập S rỗng và không sinh vùng nón giả."
      }
    ]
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
    "intuitionVi": "Toàn mạng chính gọn chỉ 959.992 tham số trong 1 tệp ONNX 3,60 MiB không nhánh điều khiển. Ba tầng Graphormer dùng thiên lệch đường đi ngắn nhất hai chiều để giữ sắc nét đường Catalog -> Script, còn cổng đọc w_i định vị nút độc ngay trong 1 lượt chạy.",
    "segments": [
      {
        "en": "Those four views enter unified PDF-TransGraph, totaling 959,992 parameters inside one 3.60-megabyte branchless ONNX file.",
        "vi": "Bốn góc nhìn gọn này đi vào mạng chính PDF-TransGraph hợp nhất, chỉ có 959.992 tham số trong một tệp ONNX không nhánh điều khiển nặng 3,60 megabyte."
      },
      {
        "en": "Three Graphormer layers add forward, reverse, and edge-type shortest-path biases so the short Catalog-to-Script path stays sharp despite grafted pages.",
        "vi": "Ba tầng Graphormer cộng thiên lệch đường đi ngắn nhất theo chiều xuôi, chiều ngược và mã cạnh vào tầng chú ý, giúp giữ sắc nét đường ngắn từ Catalog tới Script dù bị ghép thêm nhiều trang sạch."
      },
      {
        "en": "Pairing an attention gate with max pooling exposes one-pass salience weights w_i to pinpoint triggers directly. Meanwhile, 28-D cross-attention fuses AST, URI, and QR cues via a zero-masked shift with zero heuristic overrides.",
        "vi": "Ở tầng đọc ra, việc ghép cổng chú ý với lấy cực đại cho phép trích trọng số w_i để định vị nút độc chỉ trong một lượt chạy. Sau cùng, khối chú ý chéo 28 chiều hòa trộn dấu hiệu AST, URI và QR bằng độ dịch có mặt nạ 0, loại bỏ hoàn toàn luật ghi đè cứng nhắc."
      }
    ]
  },
  {
    "id": 9,
    "timeRange": "04:28 – 05:10",
    "targetSec": 42,
    "thesisPdfPage": 41,
    "thesisLabel": "Sec. 2.4.2 · p. 27",
    "titleEn": "4) System Design · Training, Calibration & In-Place CDR",
    "titleVi": "4) Thiết kế hệ thống · Huấn luyện, Hiệu chuẩn Conformal & CDR tại chỗ",
    "stageCueVi": "Đi qua ba mục bên phải song song với sơ đồ quyết định và khử độc bên trái.",
    "intuitionVi": "Ba giai đoạn huấn luyện kết hợp lấy mẫu thực nghiệm từ đúng 236 đỉnh đính kèm sạch trên cạnh mã 7, nối tiếp bằng hiệu chuẩn Mondrian Conformal (α = 0,01) tách lớp và phẫu thuật pikepdf có cổng quét lại đóng an toàn.",
    "segments": [
      {
        "en": "Training runs through 6 self-supervised masked epochs, 24 monotonic structural epochs against grafting, and 28 semantic alignment epochs.",
        "vi": "Tiếp theo, mô hình được huấn luyện và hiệu chuẩn qua ba bước phối hợp: 6 epoch tiền huấn luyện tự giám sát, 24 epoch tinh chỉnh đơn điệu chống ghép nhánh và 28 epoch căn chỉnh nhánh ngữ nghĩa."
      },
      {
        "en": "To handle legitimate attachments cleanly, we bootstrap directly from 236 real benign training attachment vertices linked over generic code-7 reference edges.",
        "vi": "Để nhận diện chính xác tệp đính kèm hợp pháp, em lấy mẫu trực tiếp từ 236 đỉnh đính kèm sạch có thật trong tập huấn luyện nối qua cạnh tham chiếu chung mã 7."
      },
      {
        "en": "After scoring, Mondrian Conformal calibrates separate class thresholds at alpha equals 0.01 to certify clear verdicts or abstain on uncertain files. Confirmed threats undergo container-bounded pikepdf surgery followed by a fail-closed stateless rescan.",
        "vi": "Sau bước chấm điểm, Mondrian Conformal đặt ngưỡng riêng cho từng lớp ở mức alpha bằng 0,01 để chứng nhận phán quyết chắc chắn hoặc từ chối với ca mập mờ. Khi xác định có mã độc, phẫu thuật pikepdf cắt khóa kích hoạt ngay trên luồng byte gốc và quét lại độc lập trước khi trả tệp."
      }
    ]
  },
  {
    "id": 10,
    "timeRange": "05:10 – 05:48",
    "targetSec": 38,
    "thesisPdfPage": 45,
    "thesisLabel": "Sec. 2.7 · p. 31",
    "titleEn": "4) System Design · Technology Stack & Sandbox-Free Tier-2",
    "titleVi": "4) Thiết kế hệ thống · Công nghệ lõi CPU & Tầng 2 không sandbox",
    "stageCueVi": "Quét ngang dải A ở nửa trên cho lõi CPU, rồi chỉ dải B ở nửa dưới cho cơ chế chuyển tầng 2 tùy chọn không cần sandbox.",
    "intuitionVi": "Dải A là lõi chạy thuần CPU với 3 tệp ONNX nặng tổng cộng 7,62 MiB (không cần GPU/PyTorch). Dải B là tầng 2 tùy chọn không cần sandbox: tài liệu sạch thoát ngay không gọi OCR/LLM, chỉ tệp ảnh/thưa chữ nghi vấn mới qua ONNX OCR và LLM bọc nonce.",
    "segments": [
      {
        "en": "Band A shows our stateless CPU technology stack requiring zero GPU and zero PyTorch runtime. Three branchless ONNX models totaling 7.62 megabytes power our FastAPI workbench, email gateway, and SDK.",
        "vi": "Về công nghệ triển khai, dải A phía trên là lõi chạy thuần CPU không cần GPU và không phụ thuộc PyTorch. Ba mô hình ONNX chỉ nặng tổng cộng 7,62 megabyte vận hành đồng bộ giao diện FastAPI, cổng thư điện tử và bộ SDK Python."
      },
      {
        "en": "Band B shows an optional sandbox-free Tier-2 cascade for scriptless image or QR phishing lures. Confident clean documents exit with zero OCR and zero LLM calls.",
        "vi": "Dải B phía dưới minh họa tầng 2 tùy chọn không cần sandbox dành cho các mồi ảnh chụp hay mã QR không chứa script. Các tài liệu sạch rõ ràng thoát thẳng ngay lập tức mà không tốn một lượt OCR hay LLM nào."
      },
      {
        "en": "Only uncertain sparse, image, or linked files escalate to headless ONNX OCR and a nonce-fenced hosted LLM requiring static corroboration, failing closed to frozen Tier-1 on any error.",
        "vi": "Chỉ các tệp thưa chữ, thuần ảnh hoặc có liên kết đáng ngờ mới đi qua bộ đọc ONNX OCR và tầng LLM bọc khóa nonce đòi hỏi đối chứng dấu hiệu tĩnh khách quan. Mọi lỗi mạng hay quá hạn đều quay an toàn về phán quyết gốc của tầng 1."
      }
    ]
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
    "intuitionVi": "Tách bạch rõ phần cứng huấn luyện (RTX 5060 Ti 8 GiB) với phần cứng đo vận hành (CPU Intel Core i5-14400F, 0 GPU, máy ảo REMnux ngắt mạng). Mọi dữ liệu đều phân cụm TLSH ≥ 31 để tuyệt đối không lọt tệp gần trùng sang tập kiểm thử.",
    "segments": [
      {
        "en": "Before results, we summarize our setup and leak-free datasets. Models trained on an RTX 5060 Ti GPU, while runtime tests ran on an Intel Core i5-14400F CPU and an air-gapped REMnux VM.",
        "vi": "Trước khi đi vào kết quả, em xin tóm tắt môi trường phần cứng và bộ dữ liệu chống rò rỉ. Mô hình huấn luyện trên GPU RTX 5060 Ti, còn toàn bộ đo tốc độ triển khai chạy trên CPU Intel Core i5-14400F và máy ảo REMnux ngắt mạng."
      },
      {
        "en": "Because random splits leak near-duplicates, we clustered 42,875 internal PDFs at TLSH distance at least 31 and fit normalizers strictly on training data, paired with 912 degraded holdout files.",
        "vi": "Vì chia ngẫu nhiên dễ lọt tệp gần trùng, em phân cụm 42.875 tệp nội bộ theo khoảng cách TLSH từ 31 trở lên và chỉ khớp bộ chuẩn hóa trên tập huấn luyện, đi kèm 912 tệp kiểm thử cú pháp lỗi."
      },
      {
        "en": "Externally, we combined 4,318 clean documents from arXiv, government, and RFC archives with 1,600 wild 2020 to 2026 MalwareBazaar PDFs across 1,315 TLSH clusters and 105 live controls.",
        "vi": "Ngoài nguồn, em xây dựng tập hai lớp gồm 4.318 tài liệu sạch từ arXiv, cơ quan chính phủ và RFC cùng 1.600 tệp mã độc thực tế MalwareBazaar giai đoạn 2020 đến 2026 trên 1.315 cụm TLSH, bổ sung 105 tệp kiểm chứng trực tiếp cấp byte."
      }
    ]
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
    "intuitionVi": "So sánh thẳng với các mô hình độc lập bên ngoài: khi ghép 100 nhánh sạch, MLP phẳng rơi xuống 26,15%, LightGBM còn 78,44%, XGBoost còn 89,91%, trong khi PDF-TransGraph giữ vững 99,08% (216/218) và bắt trọn 25/25 tệp PDF ghép byte thật.",
    "segments": [
      {
        "en": "Turning to RQ1, we graft up to 100 benign branches onto 218 malicious graphs and compare strictly against external peer models.",
        "vi": "Trả lời RQ1, em thử nghiệm ghép tối đa 100 nhánh sạch vào 218 đồ thị mã độc và so sánh thẳng với các mô hình độc lập khác."
      },
      {
        "en": "At B equals 100, flat Tabular MLP collapses to 26.15 percent recall, LightGBM drops to 78.44 percent, and XGBoost falls to 89.91 percent.",
        "vi": "Ở mức ghép 100 nhánh, mạng phẳng Tabular MLP tụt sâu xuống 26,15%, LightGBM giảm còn 78,44% và XGBoost còn 89,91%."
      },
      {
        "en": "PDF-TransGraph holds 216 out of 218 detections, or 99.08 percent, at both thresholds and catches all 25 out of 25 live byte-grafted PDFs. Although GIN matches operating recall, its 0.5 percent FPR threshold triggers 1.17 percent external false alarms and weak localization.",
        "vi": "Trong khi đó, PDF-TransGraph giữ vững 216 trên 218 tức 99,08% ở cả hai ngưỡng và bắt trọn 25 trên 25 tệp PDF ghép byte thật trên cả PyTorch lẫn ONNX. Dù GIN bắt kịp ở ngưỡng vận hành, ngưỡng 0,5% FPR của nó lại gây 1,17% báo nhầm ngoài nguồn và định vị kém hơn nhiều."
      }
    ]
  },
  {
    "id": 13,
    "timeRange": "07:08 – 07:48",
    "targetSec": 40,
    "thesisPdfPage": 50,
    "thesisLabel": "Sec. 3.3.1 · p. 36",
    "titleEn": "5) Evaluation (RQ2) · Internal Classification vs. Peer Models",
    "titleVi": "5) Đánh giá RQ2 · Phân loại nội bộ đối chiếu các mô hình ngoài",
    "stageCueVi": "Quét qua dòng tô nổi cuối bảng rồi nhấn mạnh sai số hiệu chuẩn ECE và khả năng dự phòng khi thiếu đồ thị.",
    "intuitionVi": "Trên 2.027 tệp kiểm thử qua 5 hạt giống, PDF-TransGraph vượt các mô hình độc lập với F1 vĩ mô 0,99930, PR-AUC 0,999999 và hạ sai số hiệu chuẩn ECE tới 49%–74%, đồng thời giữ 99,09% (217/219) ngay cả khi mất hoàn toàn hai nhánh đồ thị.",
    "segments": [
      {
        "en": "Evaluating RQ2 internally on 2,027 test PDFs across five seeds, PDF-TransGraph leads external peer models with 0.99930 macro-F1 and 0.999999 PR-AUC.",
        "vi": "Sang RQ2 trên 2.027 tệp kiểm thử nội bộ qua 5 hạt giống ngẫu nhiên, PDF-TransGraph dẫn đầu các mô hình đối chiếu với F1 vĩ mô 0,99930 và PR-AUC 0,999999."
      },
      {
        "en": "Canonical seed 42 reaches 99.95 percent accuracy with zero false alarms across 898 benign files. Five-seed calibration error drops 49.0 percent versus LightGBM and 73.7 percent versus XGBoost, while catching all 910 out of 910 degraded threats.",
        "vi": "Hạt giống chuẩn 42 đạt độ chính xác 99,95% với không một ca báo nhầm nào trên 898 tệp sạch. Qua 5 hạt giống, sai số hiệu chuẩn giảm 49,0% so với LightGBM và 73,7% so với XGBoost, đồng thời bắt đủ 910 trên 910 tệp độc lỗi cú pháp."
      },
      {
        "en": "The graph branch holds 60.2 percent fusion weight, yet withholding both graph views under noise still retains 217 out of 219 detections, or 99.09 percent.",
        "vi": "Nhánh đồ thị chiếm 60,2% trọng số hợp nhất, nhưng ngay cả khi che khuất đồng thời hai nhánh đồ thị kèm nhiễu, mô hình vẫn giữ được 217 trên 219 tức 99,09%."
      }
    ]
  },
  {
    "id": 14,
    "timeRange": "07:48 – 08:38",
    "targetSec": 50,
    "thesisPdfPage": 53,
    "thesisLabel": "Sec. 3.3.2 · p. 39",
    "titleEn": "5) Evaluation (RQ2) · Out-of-Source Benign & Wild Malware Audit",
    "titleVi": "5) Đánh giá RQ2 · Kiểm định sạch ngoài nguồn & Mã độc thực tế 2020–2026",
    "stageCueVi": "Đối chiếu khung A (giảm báo nhầm sạch từ 385 xuống 7) với khung B (độ nhạy mã độc thực tế tăng vọt từ 4–7% lên 33,4% rồi 68,4%).",
    "intuitionVi": "Không huấn luyện lại: báo nhầm trên 3.127 tệp lưu trữ giảm 98,18% từ 385 (luật tĩnh) xuống 7 tệp (0,22%) và xóa sạch 10/10 ca arXiv; trên 1.303 cụm mã độc MalwareBazaar, Tầng 1 bắt 100% khóa kích hoạt và nâng độ nhạy lên 33,38% (vs 4,34%–7,50% mô hình cấu trúc), còn Tầng 2 nâng lên 68,38% ở mức 0,26% FPR.",
    "segments": [
      {
        "en": "Next, we test RQ2 out of source with zero retraining. Empirical attachment bootstrapping clears all 10 arXiv LaTeX bundles offline at 0.17 percent pooled TLSH FPR. Across 3,127 air-gapped benign PDFs, Tier-1 cuts raw static alerts 98.18 percent from 385 down to 7 files, or 0.22 percent.",
        "vi": "Tiếp theo là kiểm định RQ2 ngoài nguồn mà không huấn luyện lại. Ở khung A trên 3.127 tệp sạch chạy ngắt mạng, bộ luật tĩnh báo nhầm tới 385 tệp tức 12,31%, còn PDF-TransGraph tầng 1 kéo giảm 98,18% xuống chỉ còn 7 tệp tức 0,22% và xóa sạch 10 ca lỗi trên gói LaTeX arXiv."
      },
      {
        "en": "Across 1,303 wild MalwareBazaar TLSH clusters, peer structural models catch just 4.34 to 7.50 percent. Frozen Tier-1 catches 100 percent of active triggers and lifts overall wild recall to 33.38 percent, or 435 clusters.",
        "vi": "Ở khung B trên 1.303 cụm mã độc MalwareBazaar, các mô hình cấu trúc đối chiếu chỉ bắt được 4,34% đến 7,50%. Tầng 1 đóng băng bắt trọn 100% khóa kích hoạt thực thi và nâng độ nhạy tổng lên 33,38% tức 435 cụm."
      },
      {
        "en": "Adding optional sandbox-free Tier-2 keeps 92.2 percent of clean files zero-LLM at 0.26 percent FPR while lifting wild recall to 891 clusters, or 68.38 percent, at 0.913 ROC-AUC.",
        "vi": "Khi ghép thêm tầng 2 tùy chọn không cần sandbox, 92,2% tệp sạch vẫn đi thẳng không gọi LLM với báo nhầm chỉ 0,26%, trong khi độ nhạy mã độc thực tế nhảy lên 891 cụm tức 68,38% với ROC-AUC 0,913."
      }
    ]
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
    "intuitionVi": "Ở mức α = 0,01, Mondrian Conformal đạt chính xác 100% trên cả 1.980 phán quyết đơn trị nội bộ, chứng nhận sạch 99,63% trên 3.558 tệp ngoài nguồn (chỉ 0,20% nhầm độc, 0 mâu thuẫn) và chuyển 29 cụm mã độc trượt phân phối sang từ chối.",
    "segments": [
      {
        "en": "Turning to RQ3 uncertainty control at alpha equals 0.01, Mondrian Conformal reaches 100 percent accuracy on all 1,980 internal singletons while routing 47 boundary files to empty abstention.",
        "vi": "Sang RQ3 về kiểm soát bất định ở mức alpha bằng 0,01, Mondrian Conformal đạt độ chính xác 100% trên toàn bộ 1.980 phán quyết đơn trị nội bộ và tách an toàn 47 tệp sát biên sang tập rỗng."
      },
      {
        "en": "Across 3,558 external benign PDFs, it certifies 99.63 percent as benign with only 7 malicious singletons, or 0.20 percent, well below the 1 percent budget and with zero contradictions.",
        "vi": "Trên 3.558 tệp sạch ngoài nguồn, tầng này chứng nhận 99,63% là lành tính và chỉ gắn nhầm độc 7 tệp tức 0,20%, thấp xa ngưỡng 1% và không có bất kỳ mâu thuẫn phán quyết nào."
      },
      {
        "en": "Under wild malware drift, it routes 29 shifted clusters to abstention, reaching 48.09 percent post-2022 non-benign interception.",
        "vi": "Trên dữ liệu mã độc biến đổi theo thời gian, cơ chế này định tuyến 29 cụm lệch phân phối sang từ chối, nâng mức chặn hậu 2022 lên 48,09% và chỉ rõ giới hạn của giả định hoán đổi trước mồi không khóa thực thi."
      }
    ]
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
    "intuitionVi": "Khi có 6 đến 16 chú thích sạch gây nhiễu, luật cấu trúc tụt còn 36,20% và gradient trên GIN chỉ đạt 40,89%. Trọng số đọc một lượt w_i đạt 93,60% ở hạt giống 42, bắt đủ 12/12 tệp đa đích thật và trung bình 5 hạt giống đạt 96,67% thực tế.",
    "segments": [
      {
        "en": "Continuing RQ3 on explainability, we evaluate trigger pinpointing beside 6 to 16 benign distractor annotations.",
        "vi": "Tiếp tục RQ3 về khả năng giải thích pháp y, em kiểm thử độ chính xác định vị khi tệp trộn từ 6 đến 16 chú thích lành gây nhiễu bên cạnh một khóa kích hoạt độc."
      },
      {
        "en": "The structural heuristic falls to 36.20 percent Hit at 1, and GIN gradient attribution reaches only 40.89 percent due to neighborhood over-smoothing.",
        "vi": "Luật cấu trúc đơn giản tụt xuống chỉ còn 36,20% trúng đích đầu tiên, còn phương pháp quy gán gradient trên GIN chỉ đạt 40,89% do hiện tượng làm trơn lân cận."
      },
      {
        "en": "Without retraining, our one-pass readout gate w_i reaches 93.60 percent on mixed sinks at seed 42 and locates all 12 out of 12 live multi-sink PDFs. Validation selection averages 88.70 percent internally, 78.92 percent on mixed sinks, and 96.67 percent live.",
        "vi": "Không cần gắn nhãn đỉnh hay huấn luyện lại, cổng đọc một lượt w_i đạt 93,60% ở hạt giống 42 và định vị trúng trọn 12 trên 12 tệp đa đích thật. Chọn chế độ đọc trên tập xác thực nâng trung bình 5 hạt giống lên 88,70% nội bộ và 96,67% thực tế."
      }
    ]
  },
  {
    "id": 17,
    "timeRange": "09:50 – 10:35",
    "targetSec": 45,
    "thesisPdfPage": 65,
    "thesisLabel": "Sec. 3.6.4 · p. 51",
    "titleEn": "5) Evaluation (RQ3) · CPU Speed, Algorithmic Trade-Off & CDR",
    "titleVi": "5) Đánh giá RQ3 · Tốc độ CPU từ thiết kế thuật toán & CDR SSIM 1,00",
    "stageCueVi": "Nhấn rõ tốc độ đến từ thiết kế thuật toán chứ không phải mẹo phần cứng, rồi đối chiếu bảng 4 nhóm phương pháp bên phải và kết quả CDR SSIM 1,00.",
    "intuitionVi": "Nhấn mạnh tốc độ đến hoàn toàn từ 5 lựa chọn thuật toán minh bạch trên cùng phần cứng CPU (không gian lận hay cắt bỏ đầu vào): 1,66 ms lõi, 3,87 ms cả 3 ONNX + Conformal (2,65% thời gian quét), 134,4 ms SDK, 5,03 PDF/giây và CDR giữ SSIM = 1,00 trong 418,5 ms.",
    "segments": [
      {
        "en": "Completing RQ3 on speed and recovery, our efficiency comes strictly from algorithmic choices rather than hardware tricks. Capping graphs at 200 nodes, using constant-time features, exporting a 3.60-megabyte branchless ONNX graph for 3.31 times speedup, and avoiding per-node language models or VM sandboxes keep neural cost minimal.",
        "vi": "Khép lại RQ3 về tốc độ và khử độc, tốc độ nhanh của hệ thống đến hoàn toàn từ thiết kế thuật toán chứ không dùng mẹo phần cứng: giới hạn đồ thị 200 đỉnh ưu tiên, đặc trưng cấu trúc thời gian hằng số, xuất tệp ONNX không nhánh 3,60 megabyte nhanh gấp 3,31 lần và tránh chạy mô hình ngôn ngữ trên từng đỉnh hay dựng máy ảo sandbox."
      },
      {
        "en": "Backbone inference takes 1.66 milliseconds, while all three ONNX heads plus Conformal take 3.87 milliseconds, just 2.65 percent of scan time. End-to-end SDK scanning takes 134.4 milliseconds, and four CPU workers sustain 5.03 PDFs per second.",
        "vi": "Suy luận mạng chính chỉ tốn 1,66 mili-giây, cả ba mô hình ONNX kèm Conformal mất 3,87 mili-giây tức 2,65% thời gian quét, quét SDK đầu-cuối đạt 134,4 mili-giây và bốn luồng CPU xử lý 2,05 GB với tốc độ 5,03 tệp mỗi giây."
      },
      {
        "en": "In-place CDR disarms all 8 live threats at SSIM 1.00 back to benign in 418.5 milliseconds median.",
        "vi": "Phẫu thuật pikepdf tại chỗ khử độc trọn 8 trên 8 tệp độc thực với SSIM đạt 1,00 và quét lại về lành tính trong trung vị 418,5 mili-giây, giữ hơn 98,9% dung lượng gốc."
      }
    ]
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
    "intuitionVi": "Từ cùng một lõi ONNX không trạng thái, hệ thống đóng gói sẵn 4 chế độ triển khai: Python SDK/CLI trong RAM, giao diện web FastAPI song ngữ tải-quét song song, cổng lọc thư RFC 5322 (144,6 ms thư sạch) và Tầng 2 tùy chọn đóng an toàn.",
    "segments": [
      {
        "en": "From this stateless engine, we implemented four deployment modes for commodity CPUs.",
        "vi": "Từ lõi xử lý gọn nhẹ này, em hoàn thiện bốn chế độ triển khai thực tế trên máy chủ chỉ có CPU."
      },
      {
        "en": "Our Python SDK and CLI scan raw bytes in memory with zero disk writes. Our bilingual FastAPI workbench supports concurrent folder streaming, split XAI and static evidence views, and one-click CDR.",
        "vi": "Thứ nhất là bộ SDK Python và dòng lệnh quét trực tiếp luồng byte trong RAM không ghi tệp tạm. Thứ hai là giao diện web FastAPI song ngữ Việt–Anh hỗ trợ vừa tải vừa quét song song nhiều tệp, tách rõ thẻ XAI với bằng chứng tĩnh và làm sạch một chạm."
      },
      {
        "en": "Our inline email gateway clears clean mail in 144.6 milliseconds and disarms weaponized attachments in 693.1 milliseconds, while optional Tier-2 triage handles scriptless lures with fail-closed fallback.",
        "vi": "Thứ ba là cổng lọc thư chuẩn RFC 5322 cho thư sạch đi qua trong 144,6 mili-giây và khử độc đính kèm nguy hiểm trong 693,1 mili-giây. Thứ tư là tầng 2 tùy chọn hỗ trợ phân loại mồi không script với cơ chế đóng an toàn."
      }
    ]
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
    "intuitionVi": "Hai màn hình chạy thật của ứng dụng: ảnh trái tách bạch xác suất hiệu chuẩn, tập Conformal, 4 nhóm hành vi MITRE khỏi dấu hiệu tĩnh thô; ảnh phải đối chiếu song song trang gốc và trang đã khử độc ở SSIM = 1,00 trước khi tải về.",
    "segments": [
      {
        "en": "Here we show two actual screens from our live bilingual workbench.",
        "vi": "Trên đây là hai ảnh chụp thực tế từ giao diện phân tích song ngữ của hệ thống."
      },
      {
        "en": "On the left, analysts review the calibrated score, Mondrian Conformal set, and MITRE behavior heads kept separate from raw static indicators, with Top-k localized objects available in the Structure Graph tab.",
        "vi": "Bên trái, người vận hành theo dõi xác suất hiệu chuẩn, tập Mondrian Conformal, nhãn hành vi MITRE và danh sách đối tượng Top-k được tách biệt rõ ràng với dấu hiệu tĩnh thô."
      },
      {
        "en": "On the right, analysts compare original and disarmed pages side by side at SSIM 1.00 before downloading a verified clean PDF with selectable text preserved.",
        "vi": "Bên phải, người dùng đối chiếu trực tiếp hai trang trước và sau khi khử độc với độ giống SSIM 1,00 trước khi tải về tệp sạch vẫn bôi đen tìm chữ và giữ nguyên phông."
      }
    ]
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
    "intuitionVi": "Nêu bật trọn vẹn 4 mắt xích đóng góp: (1) Bộ trích xuất 3 bộ đọc không sập tiến trình với rút gọn 8 bước và tập S có điều kiện; (2) PDF-TransGraph 4 góc nhìn + lấy mẫu 236 đính kèm thực; (3) Lõi ONNX CPU 7,62 MiB tích hợp Conformal, w_i và CDR; (4) Chuẩn kiểm định TLSH ≥ 31 đa năm kèm Tầng 2 không sandbox.",
    "segments": [
      {
        "en": "To summarize, our thesis delivers four end-to-end pipeline contributions on standard CPUs.",
        "vi": "Tổng kết lại, luận văn đóng góp bốn kết quả xuyên suốt toàn bộ quy trình xử lý trên CPU phổ thông."
      },
      {
        "en": "First, a zero-crash three-parser RAM extractor with eight-hop contraction and conditional sink set S. Second, unified four-view PDF-TransGraph with 236-node benign attachment bootstrapping and zero rule overrides.",
        "vi": "Thứ nhất là bộ trích xuất ba bộ đọc trong RAM không sập tiến trình, kèm rút gọn 8 bước và tập đích có điều kiện S bảo vệ đính kèm sạch. Thứ hai là mô hình bốn góc nhìn PDF-TransGraph kết hợp lấy mẫu 236 đỉnh đính kèm thực và bỏ hẳn luật ghi đè tĩnh."
      },
      {
        "en": "Third, a 7.62-megabyte CPU ONNX runtime uniting Mondrian sets, one-pass w_i localization, and SSIM 1.00 CDR. Fourth, a leak-free benchmark at TLSH distance at least 31 over 4,318 benign and 1,600 wild PDFs plus sandbox-free Tier-2 reaching 68.38 percent wild recall at 0.26 percent FPR.",
        "vi": "Thứ ba là lõi ONNX CPU 7,62 megabyte tích hợp đồng bộ tập bất định Mondrian, định vị một lượt w_i và CDR tại chỗ SSIM 1,00. Thứ tư là chuẩn kiểm định chống rò rỉ TLSH từ 31 trên 4.318 tệp sạch và 1.600 tệp mã độc thực tế cùng tầng 2 không sandbox đạt 68,38% độ nhạy với chỉ 0,26% báo nhầm."
      }
    ]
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
    "intuitionVi": "Nhìn nhận trung thực 3 giới hạn (412/1.303 cụm mồi tinh vi/tên miền sạch sau Tầng 2, trần 200 đỉnh cấp tệp, và độ nhạy dấu hạt giống 43 ở B = 100) gắn liền 3 hướng nghiên cứu kế tiếp: chưng cất Tầng 2 xuống ONNX cục bộ, gộp phân cấp thưa cấp đỉnh, và ràng buộc trọng số không âm.",
    "segments": [
      {
        "en": "Three transparent limitations guide future work. First, 412 out of 1,303 wild decoys remain subtle visual or benign-domain lures after Tier-2, motivating offline distillation into a local CPU ONNX model.",
        "vi": "Em cũng nhìn nhận thẳng ba hạn chế hiện tại làm cơ sở phát triển tiếp. Thứ nhất, 412 trên 1.303 cụm mồi nhử tinh vi về hình ảnh hoặc tên miền sạch vẫn khó bắt ngay cả sau tầng 2, định hướng chưng cất tri thức tầng 2 thành bộ phân loại ONNX ngoại tuyến."
      },
      {
        "en": "Second, graphs cap at 200 nodes with file-level semantics, motivating sparse hierarchical pooling and node-aligned URI and image features.",
        "vi": "Thứ hai, đồ thị hiện giới hạn ở 200 đỉnh ưu tiên và ngữ nghĩa gộp cấp tệp, nên hướng tới cần bổ sung gộp phân cấp thưa và gắn đặc trưng URI hay ảnh trực tiếp lên từng đỉnh."
      },
      {
        "en": "Third, seed 43 shows readout gate sign sensitivity at B equals 100, motivating non-negative salience constraints and rolling Conformal recalibration.",
        "vi": "Thứ ba, hạt giống 43 còn nhạy về dấu ở cổng định vị khi ghép 100 nhánh, dẫn đến hướng ràng buộc trọng số không âm và hiệu chuẩn Conformal định kỳ."
      }
    ]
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
    "intuitionVi": "Tóm gọn 4 bước demo sắp trình chiếu trên tệp thật: làm sạch tệp đa khóa kích hoạt kèm XAI/CDR, kiểm chứng 0 báo nhầm trên gói tài liệu sạch/LaTeX, bắt hóa đơn ảnh không script qua Tầng 2 không sandbox, và tải quét song song thư mục hỗn hợp.",
    "segments": [
      {
        "en": "We will now demonstrate four workflows live on real files. First, we disarm a multi-trigger PDF with XAI and lossless CDR, then confirm zero false alarms on a LaTeX bundle. Next, we escalate an image phishing lure via sandbox-free Tier-2 and stream a mixed folder concurrently.",
        "vi": "Tiếp theo em xin trình diễn trực tiếp bốn tình huống trên tệp thật: bắt và làm sạch nguyên vẹn tệp đa khóa kích hoạt, kiểm chứng không báo nhầm trên gói bài báo LaTeX, bắt mồi hóa đơn ảnh không script qua tầng 2 không sandbox và tải quét song song thư mục hỗn hợp."
      }
    ]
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
    "intuitionVi": "Cảm ơn Hội đồng đánh giá và Thầy hướng dẫn TS. Thái Minh Tuấn thật trang trọng, gọn gàng rồi chuyển ngay sang tab hệ thống trực tiếp đã mở sẵn.",
    "segments": [
      {
        "en": "We sincerely thank the Evaluation Committee and our advisor, Dr. Thai Minh Tuan, for listening. We will now run our brief live demonstration and welcome the Committee's questions.",
        "vi": "Dạ em xin chân thành cảm ơn Quý Thầy Cô trong Hội đồng và Thầy hướng dẫn TS. Thái Minh Tuấn đã lắng nghe. Sau đây em xin phép thực hiện phần minh họa ngắn và rất mong nhận được ý kiến góp ý cùng câu hỏi của Quý Thầy Cô ạ."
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
    "clicksVi": "Tab Scan PDF -> Tải artifacts\\demo_kit\\01_pdf_scanner\\02_active_trigger_js_openaction.pdf -> Chỉ nhãn MALICIOUS (100%, tập đơn {malicious}, 4 nhóm MITRE ATT&CK), tách bạch Model Attribution (XAI) với Static Evidence & tab Structure Graph -> Sang tab CDR Disarm bấm Disarm -> Chỉ gỡ 5 trigger, giữ 2/2 trang, 9.839 ký tự, 99,84% dung lượng, SSIM 1,00 & lượt quét lại về {benign}.",
    "segments": [
      {
        "en": "On screen is our live CPU ONNX workbench in English mode. First, we upload a real weaponized PDF carrying active triggers.",
        "vi": "Trên màn hình là giao diện hệ thống chạy trực tiếp lõi CPU ONNX ở chế độ Tiếng Anh. Trước tiên em tải lên một tệp PDF chứa nhiều khóa kích hoạt thật."
      },
      {
        "en": "Our engine immediately flags the file as malicious at 100 percent probability, certifies singleton malicious under Mondrian Conformal, and activates four MITRE ATT&CK behavior heads. We keep Model Attribution strictly separate from Static Evidence and the interactive Object Graph so analysts see exact neural salience alongside the OpenAction and JavaScript objects.",
        "vi": "Hệ thống lập tức báo độc hại ở mức 100%, chứng nhận tập đơn độc hại và bật bốn nhóm hành vi MITRE ATT&CK. Phần giải thích trọng số mạng nơ-ron được tách biệt rõ với bằng chứng tĩnh và đồ thị đối tượng để người phân tích soi đúng đối tượng OpenAction và JavaScript gây hại."
      },
      {
        "en": "Moving to the CDR Disarm tab, clicking Disarm strips five active triggers directly from the original bytes while preserving both pages, all 9,839 searchable characters, 99.84 percent of file size, and SSIM 1.00 visual fidelity. Before unlocking download, our backend executes a fresh stateless ONNX rescan confirming singleton benign certification.",
        "vi": "Chuyển sang tab Làm sạch tệp, thao tác Disarm cắt bỏ năm khóa kích hoạt trực tiếp trên luồng byte gốc nhưng giữ trọn cả hai trang, 9.839 ký tự tìm kiếm được, 99,84% dung lượng và độ giống SSIM 1,00. Trước khi mở nút tải về, máy chủ chạy một lượt quét độc lập xác nhận bản sạch đã đạt chứng nhận tập đơn lành tính."
      }
    ]
  },
  {
    "id": "demo-2",
    "durationLabel": "~1.2 phút",
    "titleEn": "2. Academic LaTeX Attachment Bundle & Instant Bilingual Switch",
    "titleVi": "2. Kiểm chứng gói tài liệu sạch / LaTeX & Chuyển ngôn ngữ EN/VI tức thì",
    "clicksVi": "Tab Scan PDF -> Tải artifacts\\demo_kit\\01_pdf_scanner\\01_clean_academic_paper.pdf (hoặc gói bài báo sạch) -> Chỉ độ trễ < 200 ms, điểm sát 0, tập đơn {benign}, Tier-2 không kích hoạt (0 OCR · 0 LLM) -> Bấm nút chuyển ngôn ngữ EN/VI ở góc phải trên rồi chuyển lại EN.",
    "segments": [
      {
        "en": "Next, we scan a real multi-attachment academic LaTeX bundle that previously triggered naive static rules.",
        "vi": "Tiếp theo em quét một gói bài báo LaTeX đính kèm nhiều tệp nguồn vốn hay bị luật tĩnh đơn giản báo nhầm."
      },
      {
        "en": "In under 200 milliseconds, our engine scores the document near zero, certifies singleton benign, and keeps Tier-2 escalation completely inactive, showing that legitimate attachments exit on our fast static ONNX path with zero OCR and zero LLM calls. Toggling the language button at top right switches the entire workbench smoothly between English and Vietnamese without reloading or losing results.",
        "vi": "Dưới 200 mili-giây, hệ thống chấm sát 0, chứng nhận tập đơn lành tính và không hề kích hoạt tầng 2, cho thấy tài liệu sạch thoát thẳng không tốn OCR hay LLM. Nút chuyển ngôn ngữ ở góc phải đổi mượt giữa Tiếng Anh và Tiếng Việt mà không mất kết quả đang xem."
      }
    ]
  },
  {
    "id": "demo-3",
    "durationLabel": "~1.5 phút",
    "titleEn": "3. Scriptless Image Phishing Lure via Sandbox-Free Tier-2",
    "titleVi": "3. Bắt mồi hóa đơn ảnh không script qua Tầng 2 ONNX OCR & LLM không sandbox",
    "clicksVi": "Tab Scan PDF -> Tải artifacts\\demo_kit\\01_pdf_scanner\\04_toad_invoice_ocr_llm_tier2.pdf (và có thể kèm 03_phishing_uri_lure_tier1_28d.pdf để so Tầng 1 28-D) -> Chỉ Tầng 1 chấm 0,14% vì 0 script/0 link -> Quan sát Tầng 2 chạy RapidOCR đọc 265 ký tự + số tổng đài và nâng lên MALICIOUS (94,55%) trong 3,07 giây trên CPU.",
    "segments": [
      {
        "en": "To demonstrate modular composability without a dynamic PDF sandbox, we upload a scriptless, linkless rasterized callback-invoice lure.",
        "vi": "Để minh họa khả năng ghép tầng 2 không cần sandbox động, em tải lên một tệp hóa đơn lừa đảo dạng ảnh không chứa script và không có đường link."
      },
      {
        "en": "Frozen Tier-1 completes in milliseconds at 0.14 percent because no object-graph trigger exists, then selectively routes this sparse image-only file to Tier-2. Headless ONNX OCR extracts 265 characters and the callback phone lure, and our nonce-fenced hosted LLM router escalates the verdict to malicious at 94.55 percent confidence in 3.07 seconds on CPU.",
        "vi": "Tầng 1 chạy xong trong vài mili-giây ở mức 0,14% vì tệp không có khóa kích hoạt đồ thị, rồi chuyển chọn lọc tệp ảnh thưa chữ này sang tầng 2. Bộ đọc ONNX OCR trích 265 ký tự kèm số điện thoại mồi, và tầng LLM bọc khóa nonce nâng phán quyết lên độc hại với độ tin cậy 94,55% chỉ trong 3,07 giây trên CPU."
      }
    ]
  },
  {
    "id": "demo-4",
    "durationLabel": "~1.5 phút",
    "titleEn": "4. Concurrent Streaming Batch Triage & Inline Email Gateway",
    "titleVi": "4. Tải quét song song lô tệp hỗn hợp & Cổng lọc thư .eml",
    "clicksVi": "Tab Scan PDF -> Ctrl+A chọn cả 4 tệp trong artifacts\\demo_kit\\01_pdf_scanner\\ (01..04) xem vừa tải vừa quét song song 2 làn -> Sang tab Email Gateway tải artifacts\\demo_kit\\02_email_gateway_eml\\01_email_clean_bulletin.eml (~145 ms PASSED), 02_email_malicious_trigger_cdr.eml (DISARMED_AND_QUARANTINED) và 03_email_encrypted_no_password.eml (QUARANTINED_PASSWORD_LOCKED ~42 ms; dự phòng 04 kèm mật khẩu Ctu2026!Safe).",
    "segments": [
      {
        "en": "Finally, we upload a mixed batch folder of clean and malicious PDFs simultaneously. Because uploads and scanning stream concurrently rather than blocking sequentially, analysts watch per-file verdicts, Conformal badges, and millisecond CPU timings arrive live. On the Email Gateway tab, clean RFC 5322 messages clear in roughly 145 milliseconds while encrypted password-locked PDFs without a password fail closed into quarantine in 42 milliseconds.",
        "vi": "Cuối cùng em tải đồng thời cả thư mục gồm tệp sạch và tệp độc. Nhờ cơ chế vừa tải vừa quét song song không chờ tuần tự, kết quả từng tệp, nhãn Conformal và độ trễ mili-giây hiển thị trực tiếp theo thời gian thực. Ở tab Cổng thư điện tử, thư sạch đi qua trong khoảng 145 mili-giây, còn tệp khóa mật khẩu không kèm mật khẩu sẽ đóng an toàn vào cách ly trong 42 mili-giây."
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
    "questionVi": "Mô hình đóng băng hoạt động ra sao trên tệp PDF mã độc thực tế ngoài nguồn, và tầng 2 OCR cộng LLM không cần sandbox cải thiện độ nhạy mồi lừa đảo không script như thế nào?",
    "intuitionVi": "Đánh giá 1.600 tệp MalwareBazaar 2020–2026 (1.315 cụm TLSH, 1.303 chấm trực tiếp, 662 hậu 2022) trên REMnux ngắt mạng không huấn luyện lại: Tầng 1 bắt 100% khóa kích hoạt (93/93 TLSH) và 33,38% tổng (435/1.303) so với chỉ 4,34%–7,50% của các mô hình cấu trúc khác. Ghép chọn lọc tầng 2 ONNX OCR + LLM không cần sandbox giữ 92,20% tệp sạch không gọi LLM (FPR 8/3.127 = 0,26%, không tăng ca nhầm TLSH), nâng độ nhạy mồi URI/QR lên 79,84% và tổng mã độc lên 891/1.303 (68,38%, ROC-AUC 0,9126, PR-AUC 0,9267).",
    "segments": [
      {
        "en": "We appreciate that key question from the Committee. We evaluated 1,600 multi-year 2020 to 2026 MalwareBazaar raw malicious PDFs spanning 609 submission days inside our air-gapped REMnux VM with zero retraining, zero threshold tuning, and 1,586 out of 1,586 exact PyTorch-to-ONNX parity. Deduplicating at TLSH distance at least 31 yielded 1,315 disjoint clusters, with 1,303 live-scored including 662 strictly post-training 2023 to 2026 clusters.",
        "vi": "Dạ em rất trân trọng câu hỏi trọng tâm này của Quý Thầy Cô. Em đã đánh giá trực tiếp 1.600 tệp PDF mã độc thực tế giai đoạn 2020 đến 2026 từ MalwareBazaar trải dài 609 ngày nộp trong máy ảo REMnux ngắt mạng, hoàn toàn không huấn luyện lại hay sửa ngưỡng và đạt đồng thuận tuyệt đối 1.586 trên 1.586 giữa PyTorch và ONNX. Khử trùng ở khoảng cách TLSH từ 31 trở lên thu được 1.315 cụm độc lập, trong đó 1.303 cụm chấm trực tiếp gồm 662 cụm hậu huấn luyện giai đoạn 2023 đến 2026."
      },
      {
        "en": "On active executable triggers such as JavaScript, OpenAction, Launch, XFA, and embedded files, frozen Tier-1 caught 100 percent, covering all 93 TLSH clusters and all 113 raw files. On 972 scriptless URI and QR lures, external structural baselines caught just 4.34 to 7.50 percent, while Tier-1's 28-D cross-attention lifted wild recall to 33.38 percent overall (435 out of 1,303) and 44.12 percent after 2022 at 0.8638 ROC-AUC.",
        "vi": "Trên nhóm mang khóa kích hoạt thực thi như JavaScript, OpenAction, Launch, XFA và tệp nhúng, tầng 1 đóng băng bắt trọn 100%, phủ đủ 93 cụm TLSH và 113 tệp gốc. Trên 972 cụm mồi nhử URI và mã QR không script, các mô hình cấu trúc độc lập chỉ bắt được 4,34% đến 7,50%, trong khi nhánh chú ý chéo 28 chiều của tầng 1 nâng độ nhạy lên 33,38% toàn tập (435 trên 1.303) và 44,12% sau năm 2022 ở mức ROC-AUC 0,8638."
      },
      {
        "en": "To address the 868 remaining triggerless misses without introducing a slow dynamic PDF sandbox, we evaluated an optional selective Tier-2 ONNX OCR plus hosted multi-model LLM cascade across all 3,127 benign and 1,600 wild PDFs. Fully 92.20 percent of benign PDFs stayed on the zero-LLM fast-path, holding benign FPR at 8 out of 3,127 (0.26 percent) and 6 out of 1,228 TLSH (zero added false positives), while URI and QR lure recall jumped from 34.57 to 79.84 percent, overall wild recall reached 891 out of 1,303 (68.38 percent), ROC-AUC rose from 0.8060 to 0.9126, and PR-AUC reached 0.9267.",
        "vi": "Để xử lý 868 ca không khóa kích hoạt còn lại mà không cần dựng sandbox PDF động chậm chạp, em kiểm thử thêm tầng 2 tùy chọn ghép ONNX OCR với bộ định tuyến LLM trên toàn bộ 3.127 tệp sạch và 1.600 tệp độc. Có tới 92,20% tệp sạch đi thẳng đường nhanh không gọi LLM, giữ tỷ lệ báo nhầm ở mức 8 trên 3.127 (0,26%) và 6 trên 1.228 cụm TLSH (không tăng thêm ca nhầm nào), trong khi độ nhạy mồi URI/QR nhảy từ 34,57% lên 79,84%, độ nhạy tổng đạt 891 trên 1.303 (68,38%), ROC-AUC tăng từ 0,8060 lên 0,9126 và PR-AUC đạt 0,9267 ạ."
      }
    ]
  },
  {
    "id": "q2",
    "code": "Q2",
    "thesisPdfPage": 62,
    "refLabel": "Chapter 3 · Table 20 & Alg. B.2",
    "questionEn": "Why did raw readout weights w_i drop on seeds 43 and 46 before validation mode selection, and does selecting the mode leak test data?",
    "questionVi": "Tại sao trọng số định vị w_i thô giảm ở hạt giống 43 và 46 trước khi chọn chế độ đọc trên tập xác thực, và thao tác này có gây rò rỉ tập kiểm thử không?",
    "intuitionVi": "Hoàn toàn không rò rỉ tập kiểm thử vì chế độ đọc chỉ chọn trên 2.154 tệp xác thực. Do chỉ giám sát nhãn nhị phân cấp tệp và tầng đọc ghép hai đường song song (chú ý có trọng số + max pooling), hạt giống 42/44/45 đặt đỉnh chú ý thẳng vào nút độc, hạt giống 46 đặt ở nút gốc Catalog, còn hạt giống 43 đẩy nút độc qua nhánh max pooling. Chọn một trong bốn chế độ đọc cố định trên tập xác thực nâng trung bình 5 hạt giống lên 88,70% nội bộ và 96,67% trên 12 tệp đa đích thật.",
    "segments": [
      {
        "en": "Zero test leakage occurs, because the held-out test split is never touched when choosing the readout mode.",
        "vi": "Dạ hoàn toàn không xảy ra rò rỉ tập kiểm thử, vì quá trình chọn chế độ đọc tuyệt đối không chạm tới tập kiểm thử ạ."
      },
      {
        "en": "Training supervises only document-level binary labels, while readout combines attention-weighted pooling with channel-wise max pooling. Because linear projections permit sign symmetries, seeds 42, 44, and 45 place peak attention directly on the trigger vertex while seed 46 peaks one step above on Catalog, and seed 43 routes trigger spikes through max pooling while using the attention gate to pool benign background.",
        "vi": "Trong lúc huấn luyện, hệ thống chỉ giám sát nhãn nhị phân cấp tài liệu, còn tầng đọc ra kết hợp gộp trung bình theo trọng số chú ý với lấy cực đại theo kênh. Do phép chiếu tuyến tính có tính đối xứng dấu, hạt giống 42, 44 và 45 đặt đỉnh chú ý trực tiếp lên nút kích hoạt còn hạt giống 46 đặt cao hơn một bước ở Catalog, trong khi hạt giống 43 đẩy xung kích hoạt qua nhánh cực đại và dùng cổng chú ý gom nền lành tính."
      },
      {
        "en": "Selecting among four fixed one-pass readout modes strictly on the 2,154-file validation split with zero retraining lifts five-seed mean Hit at 1 from 58.52 to 88.70 percent internally and 96.67 percent on live multi-sink PDFs, while we transparently document seed 43's sensitivity at B equals 100 in Table 20.",
        "vi": "Việc chọn một trong bốn chế độ đọc cố định một lượt thuần túy trên 2.154 tệp xác thực mà không huấn luyện lại đã nâng trung bình 5 hạt giống Hit@1 từ 58,52% lên 88,70% nội bộ và 96,67% trên tệp PDF thực đa đích, đồng thời báo cáo ghi nhận trung thực độ nhạy của hạt giống 43 ở mức ghép B = 100 tại Bảng 20 ạ."
      }
    ]
  },
  {
    "id": "q3",
    "code": "Q3",
    "thesisPdfPage": 81,
    "refLabel": "Appendix A · Table A.6 & Alg. D.2",
    "questionEn": "Without a per-node language model like PDFObj2Vec, how do 23 structural vertex features distinguish benign app.alert() scripts from scriptless phishing URIs or QR lures?",
    "questionVi": "Không chạy mô hình ngôn ngữ trên từng nút như PDFObj2Vec, làm sao 23 đặc trưng cấu trúc đỉnh phân biệt được hàm app.alert() lành tính với link lừa đảo hay mã QR không có script?",
    "intuitionVi": "Hơn 90% đối tượng PDF là phông chữ và tọa độ trang thụ động, chạy mô hình ngôn ngữ từng đỉnh sẽ lãng phí hàng trăm mili-giây CPU. Thay vào đó em giữ 23 đặc trưng cấu trúc đỉnh kết hợp vector ngữ nghĩa 28 chiều (AST JS/XFA, 36 đặc trưng từ vựng URL, QR, độ lệch parser) qua chú ý chéo: script lành như `app.alert()` cho điểm AST thấp nên không báo nhầm, còn link lừa đảo và mã QR bật đúng kênh ngữ nghĩa, bắt 37/37 mẫu kiểm chứng và tăng độ nhạy mã độc thực tế gấp tới 7,69 lần trong 1,66 ms.",
    "segments": [
      {
        "en": "Running a language model over every PDF object spends most CPU time encoding passive fonts and page coordinates. Keeping vertex features compact at 23 structural dimensions and pairing them with our 28-D semantic evidence vector through cross-attention holds ONNX forward time to 1.66 milliseconds.",
        "vi": "Dạ việc chạy mô hình ngôn ngữ trên từng đối tượng PDF tiêu tốn phần lớn thời gian CPU để mã hóa phông chữ và tọa độ trang thụ động. Giữ đặc trưng đỉnh gọn ở 23 chiều cấu trúc và ghép với vector bằng chứng ngữ nghĩa 28 chiều qua chú ý chéo giúp giữ thời gian suy luận ONNX ở mức 1,66 mili-giây."
      },
      {
        "en": "When a PDF contains harmless utility scripts such as a simple app.alert dialog or layout-only XFA forms, the AST channels in our 28-D vector stay low-risk, keeping predicted probability near zero with zero false alarms on benign script verification fixtures.",
        "vi": "Khi tệp PDF chứa đoạn mã tiện ích vô hại như hộp thoại app.alert đơn giản hoặc biểu mẫu XFA thuần bố cục, các kênh cây cú pháp AST trong vector 28 chiều giữ mức rủi ro thấp, nhờ đó xác suất dự đoán sát không và không gây báo nhầm nào trên bộ kiểm chứng kịch bản lành tính."
      },
      {
        "en": "Conversely, scriptless phishing links and embedded QR lures activate our 36-feature lexical URI scorer and lure-context channels, catching all 37 out of 37 controlled real threats and lifting wild recall up to 7.69 times over peer structural baselines. Whenever active event channels 0 through 21 have zero L1 norm, our branchless mask guarantees exact structural identity.",
        "vi": "Ngược lại, liên kết lừa đảo không script và mã QR nhúng kích hoạt bộ chấm từ vựng URI 36 đặc trưng cùng các kênh ngữ cảnh mồi nhử, bắt trọn 37 trên 37 mối đe dọa thực tế đối chứng và nâng độ nhạy mã độc thực tế gấp tới 7,69 lần so với các mô hình cấu trúc khác. Khi 22 kênh sự kiện từ 0 đến 21 có chuẩn L1 bằng không, mặt nạ không nhánh bảo đảm giữ nguyên điểm cấu trúc tuyệt đối ạ."
      }
    ]
  },
  {
    "id": "q4",
    "code": "Q4",
    "thesisPdfPage": 87,
    "refLabel": "Appendix B · Algs. B.1/B.3 & Table C.2",
    "questionEn": "Why does PDF-TransGraph hold 216/218 (99.08%) recall at B = 100 while Tabular MLP drops to 26.15%, yet still lose one boundary graph instead of achieving 100% algebraic invariance?",
    "questionVi": "Vì sao PDF-TransGraph giữ được 216/218 (99,08%) ở B = 100 trong khi Tabular MLP rớt xuống 26,15%, nhưng vẫn hụt một đồ thị sát biên thay vì đạt bất biến đại số 100%?",
    "intuitionVi": "Giữ 99,08% (và 25/25 tệp PDF ghép byte thật) nhờ ba cơ chế: Action-IR cô lập vùng nón 8 bước, thiên lệch đường đi ngắn nhất giữ khoảng cách Catalog–Script bất biến, và hàm phạt đơn điệu. Đúng một đồ thị sát biên tụt từ 217 xuống 216 vì Softmax chuẩn hóa trên tối đa 200 đỉnh và nhánh tệp 29 chiều thấy tổng trang tăng; muốn bất biến đại số tuyệt đối 100% cần mặt nạ âm vô cực cứng ngoài vùng nón như đã nêu ở Hướng phát triển.",
    "segments": [
      {
        "en": "Three mechanisms sustain 99.08 percent grafted recall and 25 out of 25 live byte-grafted detections: Action-IR isolates the 8-hop causal cone around active sinks, shortest-path attention biases preserve the short Catalog-to-Script distance, and our asymmetric monotonicity penalty discourages score drops under grafting.",
        "vi": "Dạ ba cơ chế cùng giữ vững 99,08% độ nhạy khi ghép nhánh và 25 trên 25 tệp PDF ghép byte thật: Action-IR cô lập vùng nón nhân quả 8 bước quanh đích kích hoạt, thiên lệch đường đi ngắn nhất bảo toàn khoảng cách ngắn từ Catalog tới Script, và hàm phạt đơn điệu bất đối xứng ngăn điểm dự đoán tụt xuống khi ghép thêm trang sạch."
      },
      {
        "en": "One borderline graph shifts from 217 to 216 at seed 42's operating threshold because Softmax attention still normalizes across all retained vertices up to 200 while the 29-D file branch observes higher total page and object counts. At the matched 0.5 percent FPR threshold, the five-seed mean reaches 99.63 percent, achieving 218 out of 218 on seeds 43 and 45.",
        "vi": "Có đúng một đồ thị sát biên chuyển từ 217 xuống 216 ở ngưỡng vận hành của hạt giống 42 vì Softmax vẫn chuẩn hóa trên toàn bộ các đỉnh giữ lại tới trần 200 trong khi nhánh tệp 29 chiều nhìn thấy tổng số trang và đối tượng tăng lên. Tại ngưỡng đối sánh 0,5% FPR, trung bình 5 hạt giống đạt 99,63%, bắt trọn 218 trên 218 ở hạt giống 43 và 45."
      },
      {
        "en": "Strict 100 percent algebraic invariance would require hard negative-infinity attention masks outside the causal cone paired with non-negative weights on additive count features, which we outline in Future Work.",
        "vi": "Tính bất biến đại số tuyệt đối 100% đòi hỏi mặt nạ chú ý âm vô cực cứng ngoài vùng nón kết hợp trọng số không âm cho các đặc trưng đếm cộng dồn, nội dung mà em đã trình bày rõ ở phần Hướng phát triển ạ."
      }
    ]
  },
  {
    "id": "q5",
    "code": "Q5",
    "thesisPdfPage": 43,
    "refLabel": "Chapter 2 · Table 6 & Chapter 3 · Table 17",
    "questionEn": "How does empirical attachment bootstrapping over 236 real benign training filespec nodes eliminate arXiv LaTeX false positives compared with unbootstrapped augmentation?",
    "questionVi": "Kỹ thuật lấy mẫu thực nghiệm trên 236 đỉnh đính kèm sạch thật trong tập huấn luyện loại bỏ báo nhầm trên gói bài báo LaTeX arXiv như thế nào so với tăng cường dữ liệu chưa lấy mẫu?",
    "intuitionVi": "Gói bài báo arXiv nhúng tệp `.tex`/`.bib` thật dưới dạng đỉnh filespec loại 7 nối qua cạnh tham chiếu chung mã 7. Trong nghiên cứu cắt bỏ thành phần Bảng 17, Mục 3.5, nếu gắn vector đính kèm rỗng giả lập lên cạnh hành động mã 5 sẽ tạo lệch phân phối khiến 10/10 gói arXiv báo nhầm; lấy mẫu trực tiếp từ đúng 236 đỉnh đính kèm sạch có thật trên cạnh mã 7 xóa sạch lệch phân phối, đưa báo nhầm về 0/10 mà không thêm tham số nào.",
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
        "vi": "Việc lấy mẫu có hoàn lại trực tiếp từ đúng 236 vector filespec sạch có thật nối qua cạnh mã 7 đã xóa sạch sự lệch phân phối này và hạ báo nhầm arXiv từ 10 xuống 0 mà không tăng thêm tham số nào, như trình bày tại Bảng 6 và Bảng 17 ạ."
      }
    ]
  },
  {
    "id": "q6",
    "code": "Q6",
    "thesisPdfPage": 60,
    "refLabel": "Chapter 3 · Fig. 20, Table 23 & Table C.1",
    "questionEn": "Since Temperature Scaling already lowers ECE to 0.001595 (T* = 1.12551), why is class-conditional Mondrian Conformal Prediction still necessary?",
    "questionVi": "Khi Temperature Scaling đã kéo sai số hiệu chuẩn ECE xuống 0,001595 (T* = 1,12551), vì sao hệ thống vẫn cần thêm dự đoán Mondrian Conformal theo từng lớp?",
    "intuitionVi": "Temperature Scaling chỉ căn chỉnh xác suất trung bình trên dữ liệu quen phân phối nhưng vẫn buộc cắt ngưỡng cứng nhị phân. Mondrian Conformal cấp bảo đảm sai số mẫu hữu hạn 1% riêng từng lớp và cho phép từ chối phán đoán vội qua tập hai nhãn hoặc tập rỗng khi gặp ca sát biên hay trượt phân phối: đạt 100% trên 1.980 đơn trị nội bộ, chứng nhận 99,63% trên 3.558 tệp sạch ngoài nguồn (chỉ 0,20% nhầm độc) và đẩy 29 cụm mã độc trượt phân phối sang kiểm duyệt.",
    "segments": [
      {
        "en": "Temperature Scaling and Mondrian Conformal serve two distinct operational roles. Temperature Scaling calibrates average predicted probabilities on in-distribution documents, yet still outputs a single point score forcing a binary decision even on unfamiliar files.",
        "vi": "Dạ Temperature Scaling và Mondrian Conformal đảm nhiệm hai vai trò vận hành riêng biệt ạ. Temperature Scaling hiệu chuẩn xác suất trung bình trên tài liệu quen phân phối, nhưng vẫn xuất một con số đơn buộc phải ra quyết định nhị phân ngay cả trên tệp lạ."
      },
      {
        "en": "Class-conditional Mondrian Conformal delivers finite-sample 1 percent error guarantees separately for benign and malicious classes and gives gateways a principled abstention signal via a two-label set on boundary ambiguity or an empty set under out-of-distribution drift.",
        "vi": "Mondrian Conformal theo từng lớp cung cấp bảo đảm sai số mẫu hữu hạn 1% độc lập cho từng lớp lành tính và độc hại, đồng thời mang lại tín hiệu từ chối phán đoán có cơ sở cho cổng mạng thông qua tập hai nhãn khi tệp nằm sát biên hoặc tập rỗng khi gặp trượt phân phối."
      },
      {
        "en": "Empirically, it achieves 100 percent accuracy across all 1,980 internal singletons, certifies 99.63 percent of 3,558 external benign PDFs with just 0.20 percent malicious singletons, and routes 29 drifted wild malware clusters safely to abstention.",
        "vi": "Về mặt thực nghiệm, cơ chế này đạt chính xác 100% trên toàn bộ 1.980 phán quyết đơn trị nội bộ, chứng nhận 99,63% trên 3.558 tệp sạch ngoài nguồn với chỉ 0,20% đơn trị độc, và chuyển an toàn 29 cụm mã độc trượt phân phối sang diện từ chối ạ."
      }
    ]
  },
  {
    "id": "q7",
    "code": "Q7",
    "thesisPdfPage": 58,
    "refLabel": "Chapter 3 · Table 17 & Algs. B.1/B.2",
    "questionEn": "What happens if an attacker corrupts the XRef table or crafts malformed PDF syntax so parsers cannot construct an object graph?",
    "questionVi": "Điều gì xảy ra nếu kẻ tấn công cố tình phá hỏng bảng mục lục XRef hoặc tạo cú pháp PDF lỗi khiến bộ đọc không dựng được đồ thị đối tượng?",
    "intuitionVi": "Hệ thống không sập và không bị mù nhờ ba lớp bảo vệ: bộ trích xuất 3 bộ đọc chạy trong trần 45 s / 1,5 GiB ghi nhận lỗi cú pháp an toàn và lấy độ lệch giữa các bộ đọc làm dấu hiệu; khi không dựng được đồ thị, mặt nạ khả dụng tự chuyển 100% quyết định sang nhánh 29 đặc trưng tệp (đã bỏ cờ lỗi parser tránh học lối tắt); ở Bảng 17 khi ẩn sạch hai nhánh đồ thị kèm nhiễu vẫn bắt 217/219 (99,09%) với 0 ca sập trên gần 48.000 tệp.",
    "segments": [
      {
        "en": "Our scanner neither crashes nor turns blind, because three resilience layers guard extraction and scoring end to end.",
        "vi": "Dạ bộ quét của đề tài không bị sập và cũng không bị mù, nhờ ba lớp bảo vệ độ bền từ khâu trích xuất đến khâu chấm điểm ạ."
      },
      {
        "en": "First, our bounded differential extractor, representing 97.35 percent of core runtime, runs pypdf, QPDF, and MuPDF in memory under 45-second and 1,536-megabyte limits, classifying malformed files cleanly as partial or failed with zero crashes while recording parser disagreements as evasion cues.",
        "vi": "Thứ nhất, bộ trích xuất đối chiếu có giới hạn chiếm 97,35% thời lượng cốt lõi chạy đồng thời pypdf, QPDF và MuPDF trong RAM dưới trần 45 giây và 1.536 megabyte, phân loại tệp lỗi cú pháp gọn gàng thành trạng thái một phần hoặc lỗi với không một ca sập nào đồng thời ghi nhận sai biệt giữa các bộ đọc làm dấu hiệu lẩn tránh."
      },
      {
        "en": "Second, whenever graph extraction fails, our availability mask zeros both graph and Action-IR gates and routes 100 percent of scoring to the 29-D file branch, which excludes parser-error flags to avoid shortcut bias. In Table 17, withholding both graph channels under noise still catches 217 out of 219 threats (99.09 percent), with zero worker crashes across all 42,875 internal, 3,127 archive, and 1,600 wild PDFs.",
        "vi": "Thứ hai, mỗi khi dựng đồ thị thất bại, mặt nạ khả dụng khóa cả cổng đồ thị lẫn Action-IR về không và chuyển 100% quyết định sang nhánh 29 đặc trưng tệp vốn đã loại bỏ cờ lỗi bộ đọc để tránh học lối tắt. Tại Bảng 17, ngay cả khi che khuất đồng thời hai nhánh đồ thị kèm nhiễu vẫn bắt được 217 trên 219 mối đe dọa (99,09%), với 0 ca sập tiến trình trên toàn bộ 42.875 tệp nội bộ, 3.127 tệp lưu trữ và 1.600 tệp mã độc thực tế ạ."
      }
    ]
  },
  {
    "id": "q8",
    "code": "Q8",
    "thesisPdfPage": 87,
    "refLabel": "Appendix A · Table A.6 & Table C.3",
    "questionEn": "Why eliminate external static rule overrides (policy fusion), and how did that change affect false alarms across the 3,127-PDF archive scan?",
    "questionVi": "Vì sao đề tài loại bỏ hoàn toàn tầng luật tĩnh ghi đè bên ngoài, và thay đổi này tác động thế nào lên tỷ lệ báo nhầm của đợt quét 3.127 tệp lưu trữ?",
    "intuitionVi": "Luật tĩnh bên ngoài ở dạng thô báo nhầm 385/3.127 tài liệu tiêu chuẩn (RFC, NIST, arXiv hay in ví dụ IP và đính kèm mã nguồn), và dù lọc thêm ngữ cảnh vẫn ghi đè sai 25 tệp sạch làm mâu thuẫn với Conformal. Đưa toàn bộ 28 dấu hiệu vào chú ý chéo bên trong PDF-TransGraph đã xóa sạch ghi đè cảm tính, giảm báo nhầm xuống còn 7/3.127 (0,22%), 0 mâu thuẫn Conformal, giữ 68/68 mẫu đối chứng và 100% khóa kích hoạt thực tế.",
    "segments": [
      {
        "en": "Across our 3,127 raw archive PDFs from RFC Editor, arXiv, NIST, NASA, the Federal Register, and the U.S. Copyright Office, raw external static rules caused 385 false alarms because clean technical standards print example IP addresses and bundle source attachments.",
        "vi": "Dạ trên 3.127 tệp PDF lưu trữ gốc từ RFC Editor, arXiv, NIST, NASA, Công báo Liên bang và Văn phòng Bản quyền Hoa Kỳ, bộ luật tĩnh bên ngoài dạng thô gây tới 385 ca báo nhầm vì tài liệu tiêu chuẩn sạch hay in địa chỉ IP ví dụ và đính kèm mã nguồn."
      },
      {
        "en": "Even after adding context filters, external overrides still overruled correct neural predictions on 25 clean files and contradicted our Mondrian Conformal sets.",
        "vi": "Ngay cả sau khi bổ sung bộ lọc ngữ cảnh, luật ghi đè bên ngoài vẫn phủ quyết sai dự đoán đúng của mạng nơ-ron trên 25 tệp sạch và mâu thuẫn với các tập Mondrian Conformal."
      },
      {
        "en": "Moving all 28 curated semantic cues inside PDF-TransGraph's cross-attention removed every heuristic override, leaving bypasses strictly for opaque password-locked PDFs. Benign false alarms fell to 7 out of 3,127 files (0.22 percent) with zero Conformal contradictions while keeping 68 out of 68 live accuracy and 100 percent wild active-trigger recall.",
        "vi": "Đưa toàn bộ 28 dấu hiệu ngữ nghĩa chọn lọc vào tầng chú ý chéo bên trong PDF-TransGraph đã xóa sạch mọi ghi đè cảm tính, chỉ giữ nhánh rẽ riêng cho tệp khóa mật khẩu không thể đọc. Báo nhầm sạch giảm xuống còn 7 trên 3.127 tệp (0,22%) với 0 mâu thuẫn Conformal, trong khi vẫn giữ trọn 68 trên 68 mẫu kiểm chứng trực tiếp và 100% độ nhạy khóa kích hoạt thực tế ạ."
      }
    ]
  },
  {
    "id": "q9",
    "code": "Q9",
    "thesisPdfPage": 85,
    "refLabel": "Appendix B · Alg. B.4 & Table C.4",
    "questionEn": "Why perform surgical in-place pikepdf CDR instead of rasterizing PDF pages into flat images?",
    "questionVi": "Vì sao mô-đun CDR thực hiện phẫu thuật tại chỗ bằng pikepdf thay vì chuyển toàn bộ trang PDF sang ảnh phẳng?",
    "intuitionVi": "Chuyển trang sang ảnh phẳng làm mất khả năng bôi đen, mất tìm kiếm văn bản, nhòe chữ vector và phình dung lượng. Phẫu thuật pikepdf tại chỗ cắt đúng các khóa thực thi trên luồng byte gốc, giữ nguyên văn bản và phông chữ với ~99% dung lượng và SSIM 1,00, đồng thời giữ độ an toàn tương đương nhờ cổng hậu kiểm đóng an toàn kiểm tra lại phông, codec ảnh, tệp ghép, mã QR và quét ONNX độc lập về tập đơn `{benign}` trước khi cho tải.",
    "segments": [
      {
        "en": "Rasterizing pages into bitmaps destroys selectable and searchable text, degrades vector typography, breaks internal links, and inflates file size.",
        "vi": "Dạ chuyển trang sang ảnh bitmap phẳng làm mất hoàn toàn văn bản có thể bôi đen và tìm kiếm, làm nhòe chữ vector, hỏng liên kết nội bộ và làm phình dung lượng tệp."
      },
      {
        "en": "Surgical pikepdf CDR modifies the original byte stream in place under strict container budgets, stripping executable keys such as OpenAction, JavaScript, XFA, Launch, GoToR, 3D, and deceptive URIs while retaining roughly 99 percent of bytes and SSIM 1.00.",
        "vi": "Phẫu thuật pikepdf sửa trực tiếp luồng byte gốc dưới ngân sách duyệt khung chứa nghiêm ngặt, chỉ gỡ các khóa thực thi như OpenAction, JavaScript, XFA, Launch, GoToR, 3D và URI lừa đảo trong khi giữ khoảng 99% dung lượng byte và độ giống hình ảnh SSIM bằng 1,00."
      },
      {
        "en": "To guarantee safety comparable to rasterization, every cleaned copy passes a fail-closed post-CDR gate reinspecting fonts, JBIG2 and JPX codecs, polyglots, and QR payloads alongside a fresh stateless ONNX rescan that must certify singleton benign before release.",
        "vi": "Để bảo đảm độ an toàn tương đương hướng phẳng hóa ảnh, mọi bản sạch đều phải vượt qua cổng hậu kiểm đóng an toàn kiểm tra lại phông chữ, bộ giải mã JBIG2 và JPX, tệp ghép đa dạng và mã QR cùng một lượt quét ONNX độc lập bắt buộc chứng nhận tập đơn lành tính trước khi phát hành ạ."
      }
    ]
  },
  {
    "id": "q10",
    "code": "Q10",
    "thesisPdfPage": 67,
    "refLabel": "Chapter 3 · Tables 22 & 23 & Table D.2",
    "questionEn": "Can this system deploy directly on CPU-only university, enterprise, or e-government mail gateways without GPU acceleration?",
    "questionVi": "Hệ thống này có thể triển khai trực tiếp trên cổng thư trường học, doanh nghiệp hoặc dịch vụ công chỉ có CPU mà không cần GPU không?",
    "intuitionVi": "Dạ hoàn toàn triển khai trực tiếp được ạ: gói thực thi hoàn toàn không cần GPU hay PyTorch, cả 3 tệp ONNX chỉ nặng 7,62 MiB (+22,33 MiB RAM), nạp lạnh trong 178,8 ms, toàn bộ phần AI + Conformal tốn 3,87 ms (2,65% thời gian quét), quét SDK 134,4 ms, lọc thư sạch 144,6 ms, CDR + quét lại 418,5 ms và đạt 5,03 tệp/giây (~18.000 tệp/giờ) trên 4 luồng CPU Intel Core i5-14400F.",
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
        "en": "Median end-to-end latency is 134.4 milliseconds in our SDK, 144.6 milliseconds on clean emails, and 418.5 milliseconds for full surgical CDR plus rescanning, sustaining 5.03 PDFs per second across four CPU workers, or over 18,000 files per hour.",
        "vi": "Độ trễ trung vị đầu-cuối đạt 134,4 mili-giây trên SDK, 144,6 mili-giây cho luồng thư sạch và 418,5 mili-giây cho trọn bước phẫu thuật CDR kèm quét lại, duy trì 5,03 tệp mỗi giây trên bốn luồng CPU hay hơn 18.000 tài liệu mỗi giờ ạ."
      }
    ]
  },
  {
    "id": "q11",
    "code": "Q11",
    "thesisPdfPage": 65,
    "refLabel": "Chapter 1 · Sec. 1.2.4, Chapter 2 · Sec. 2.4.1 & Chapter 3 · Sec. 3.6.4",
    "questionEn": "How does the system achieve 1.66 ms neural inference and 134.4 ms end-to-end CPU scanning fairly from algorithmic design rather than hardware tricks, and how does it compare with external detection paradigms?",
    "questionVi": "Hệ thống đạt tốc độ 1,66 ms suy luận và 134,4 ms quét đầu-cuối trên CPU công bằng từ thiết kế thuật toán ra sao thay vì mẹo phần cứng, và so sánh thế nào với các hướng tiếp cận khác?",
    "intuitionVi": "Toàn bộ ưu thế tốc độ đến từ năm lựa chọn thuật toán minh bạch trên cùng phần cứng CPU, không gian lận hay cắt bỏ đầu vào: (1) trần 200 đỉnh ưu tiên chặn độ phức tạp chú ý ở tối đa 40.000 cặp; (2) dùng 23 đặc trưng cấu trúc thời gian hằng số thay vì chạy BERT trên từng đối tượng; (3) xuất ONNX Opset 17 không nhánh nhanh gấp 3,31 lần PyTorch với sai lệch dưới 2,86e-6; (4) định vị một lượt từ `w_i` không cần lan truyền ngược gradient; và (5) không mở máy ảo sandbox trình đọc. So với các hướng ngoài ở Mục 3.6.4, luật tĩnh/GBDT chấm nhanh hơn chút nhưng tụt xuống 26–89% khi ghép nhánh và không có định vị hay CDR, còn sandbox động và GNN kèm mô hình ngôn ngữ mất hàng trăm mili-giây đến nhiều giây mỗi tệp trên CPU.",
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
    ]
  },
  {
    "id": "q12",
    "code": "Q12",
    "thesisPdfPage": 88,
    "refLabel": "Appendix C · Table C.5 & Live Terminal",
    "questionEn": "How can the Committee verify that all five-seed runs and the air-gapped 3,127-PDF benign and 1,600-PDF wild malware scans were genuinely executed rather than estimated?",
    "questionVi": "Hội đồng có thể kiểm chứng bằng cách nào rằng toàn bộ kết quả 5 hạt giống cùng hai đợt quét ngắt mạng 3.127 PDF sạch và 1.600 PDF mã độc đều được chạy thật chứ không phải ước lượng?",
    "intuitionVi": "Mọi bảng và biểu đồ đều sinh tự động từ các tệp JSON bất biến trong `reports/experiments/` có mã băm SHA-256 đủ 64 ký tự tại Bảng C.5. Các đợt quét 3.127 tệp sạch, 1.600 tệp mã độc và 4.727 tệp OCR tầng 2 trong REMnux đều có nhật ký `vmware.log` chứng minh 0 kết nối mạng trong suốt quá trình chạy, và em đã mở sẵn cửa sổ PowerShell trên máy thuyết trình để đối chiếu trực tiếp khi Quý Thầy Cô yêu cầu.",
    "segments": [
      {
        "en": "Every quantitative table and chart in our thesis is built programmatically from immutable JSON experiment directories under reports/experiments/, with each file indexed by its full 64-character SHA-256 digest in Appendix C, Table C.5.",
        "vi": "Dạ mọi bảng số liệu và biểu đồ định lượng trong luận văn đều được dựng bằng mã nguồn từ các thư mục thí nghiệm JSON bất biến trong reports/experiments/, với từng tệp được lập chỉ mục bằng mã băm SHA-256 đủ 64 ký tự tại Phụ lục C, Bảng C.5 ạ."
      },
      {
        "en": "Furthermore, the 3,127-PDF benign archive scan, the 1,600-PDF 2020 to 2026 MalwareBazaar wild scan, and the 4,727-PDF Tier-2 visual and OCR extraction on REMnux all ran inside hypervisor-verified offline cycles whose vmware.log receipts confirm zero virtual network connections during execution.",
        "vi": "Hơn nữa, đợt quét 3.127 tệp lưu trữ sạch, đợt quét 1.600 tệp mã độc MalwareBazaar giai đoạn 2020 đến 2026 và đợt trích xuất ảnh cùng OCR tầng 2 cho 4.727 tệp trên REMnux đều chạy trong các chu trình ngoại tuyến kiểm chứng ở tầng ảo hóa với biên nhận vmware.log xác nhận 0 kết nối mạng ảo trong suốt quá trình chạy."
      },
      {
        "en": "We have a PowerShell terminal ready on the presentation laptop to display the raw five-seed summary, air-gapped REMnux JSON logs, Tier-2 metrics, and CPU ONNX benchmark records live on screen upon request.",
        "vi": "Em đã mở sẵn cửa sổ PowerShell ngay trên máy thuyết trình để hiển thị trực tiếp tệp JSON tổng hợp 5 hạt giống, toàn bộ nhật ký REMnux ngắt mạng, số liệu tầng 2 và bản ghi đo hiệu năng CPU ONNX lên màn hình bất cứ khi nào Quý Thầy Cô yêu cầu ạ."
      }
    ]
  },
  {
    "id": "q13",
    "code": "Q13",
    "thesisPdfPage": 70,
    "refLabel": "Chapter 2 · Sec. 2.7 & Chapter 3 · Sec. 3.3.2, Sec. 3.6.5, Table 23",
    "questionEn": "How does the optional Tier-2 ONNX OCR and hosted LLM cascade defend against prompt injection, hallucinations, and sandbox costs while keeping benign false alarms low?",
    "questionVi": "Tầng 2 tùy chọn kết hợp ONNX OCR và bộ định tuyến LLM phòng chống tiêm lệnh (prompt injection), ảo giác mô hình và tránh chi phí sandbox cồng kềnh bằng cách nào mà vẫn giữ báo nhầm sạch thấp?",
    "intuitionVi": "Tầng 2 chỉ là lớp mở rộng mô-đun tùy chọn bọc ngoài tầng 1 đóng băng (92,20% tệp sạch thoát ngay ở tầng 1 nên không tốn sandbox hay LLM). Bốn hàng rào bảo vệ chống tiêm lệnh và ảo giác: lọc ký tự điều khiển và bọc văn bản/OCR trong khối đánh dấu nonce ngẫu nhiên; gọi không giữ phiên bằng JSON chuẩn ở `temperature = 0`; chỉ nâng cảnh báo khi độ tin cậy từ 0,88 trở lên kèm đối chứng dấu hiệu tĩnh khách quan; và tự động quay đóng an toàn về phán quyết tầng 1 khi có lỗi mạng hay quá hạn.",
    "segments": [
      {
        "en": "Tier-2 operates strictly as an optional sandbox-free composability layer around our frozen Tier-1 ONNX backbone rather than replacing it. Because 92.20 percent of archive benign PDFs exit immediately on Tier-1 (only 2.01 percent trigger headless ONNX OCR and 7.80 percent reach Tier-2), gateways avoid spinning up heavy reader sandboxes or paying LLM latency on clean documents.",
        "vi": "Dạ Tầng 2 vận hành thuần túy như một lớp mở rộng mô-đun không cần sandbox bọc quanh lõi ONNX Tầng 1 đóng băng chứ không thay thế nó. Nhờ 92,20% tệp lưu trữ sạch thoát ngay ở Tầng 1 (chỉ 2,01% gọi ONNX OCR và 7,80% đi tới Tầng 2), cổng mạng tránh phải dựng sandbox trình đọc nặng nề và không tốn độ trễ LLM trên tài liệu sạch."
      },
      {
        "en": "Four guardrails prevent prompt injection and hallucinated alerts: untrusted PDF text and OCR transcripts are stripped of control tokens and wrapped inside random nonce-delimited data blocks with explicit ignore-instructions rules; every request runs statelessly in structured JSON mode at temperature zero; promotions require at least 0.88 semantic confidence paired with objective static corroboration such as non-authoritative URLs, QR payloads, or embedded brand and callback cues; and any network, timeout, or schema error fails closed back to the frozen Tier-1 verdict.",
        "vi": "Bốn hàng rào kỹ thuật ngăn chặn tiêm lệnh và cảnh báo ảo giác: văn bản PDF cùng kết quả OCR bị lọc sạch ký tự điều khiển và bọc trong khối dữ liệu đánh dấu nonce ngẫu nhiên kèm luật cấm thực thi chỉ dẫn từ dữ liệu; mọi yêu cầu chạy không giữ phiên ở chế độ JSON chuẩn với temperature bằng 0; chỉ nâng cảnh báo khi độ tin cậy ngữ nghĩa từ 0,88 trở lên kèm đối chứng dấu hiệu tĩnh khách quan như URL không chính chủ, mã QR hoặc dấu hiệu thương hiệu và số gọi lại; và mọi lỗi mạng, quá hạn hay sai lược đồ đều quay đóng an toàn về phán quyết Tầng 1 gốc."
      },
      {
        "en": "Across all 4,727 real PDFs, this held benign FPR at 8 out of 3,127 (0.26 percent) and 6 out of 1,228 TLSH clusters (zero added false positives) while lifting wild recall to 891 out of 1,303 (68.38 percent, 0.9126 ROC-AUC) and catching a live triggerless bitmap invoice lure in 3.07 seconds on CPU.",
        "vi": "Trên toàn bộ 4.727 tệp thực tế, thiết kế này giữ báo nhầm sạch ở 8 trên 3.127 (0,26%) và 6 trên 1.228 cụm TLSH (không tăng ca nhầm nào), đồng thời nâng độ nhạy mã độc thực tế lên 891 trên 1.303 (68,38%, ROC-AUC 0,9126) và bắt thành công mẫu hóa đơn ảnh không khóa kích hoạt trong 3,07 giây trên CPU ạ."
      }
    ]
  }
];
