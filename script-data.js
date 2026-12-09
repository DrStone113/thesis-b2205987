// Cohesive podium defense script (19 slides, 4 live demos, 13 Q&As) — v39 EN + VI
// Polite academic 'we' register (zero 'you'/'your'), complete-sentence flow, TTS-clean symbols
// Synced with BaoCao_LuanVan_B2205987_TheoHuongDanThay_v39_EN.pdf (96p) and Slide_BaoVe_..._v39_EN.pdf (19p)

export const SLIDE_SCRIPTS = [
  {
    "id": 1,
    "timeRange": "00:00 – 00:18",
    "targetSec": 18,
    "thesisPdfPage": 1,
    "thesisLabel": "Cover",
    "titleEn": "Official CTU Title Slide",
    "titleVi": "Trang bìa — Chào Hội đồng & Giới thiệu đề tài",
    "stageCueVi": "Đứng thẳng, nhìn Quý Thầy Cô trong Hội đồng gật đầu chào đĩnh đạc, nói rõ họ tên, MSSV, Giảng viên hướng dẫn và tên đề tài. Tuyệt đối KHÔNG đọc số liệu hay tên mô-đun ở trang bìa.",
    "intuitionVi": "Trang bìa chỉ để chào Hội đồng và giới thiệu tên đề tài thật trang trọng, đúng phong thái bảo vệ mà Thầy Tuấn dặn; mọi số liệu và phương pháp để dành đúng phần của nó ở các slide sau.",
    "segments": [
      {
        "en": "Good afternoon, respected members of the Evaluation Committee, and our advisor, Dr. Thai Minh Tuan. My name is Thach Nguyen Khang, Student ID B2205987.",
        "vi": "Dạ em kính chào Quý Thầy Cô trong Hội đồng đánh giá luận văn và Giảng viên hướng dẫn TS. Thái Minh Tuấn. Em là Thạch Nguyễn Khang, mã số sinh viên B2205987."
      },
      {
        "en": "Today we are honored to present our graduation thesis, Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Hôm nay em xin trân trọng trình bày luận văn tốt nghiệp với đề tài: Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
      }
    ]
  },
  {
    "id": 2,
    "timeRange": "00:18 – 00:23",
    "targetSec": 5,
    "thesisPdfPage": 6,
    "thesisLabel": "TOC · p. iv",
    "titleEn": "Presentation Outline (< 5s)",
    "titleVi": "Bố cục bài nói (Lướt gọn 1 câu dưới 5 giây)",
    "stageCueVi": "Đúng lời Thầy Tuấn dặn: chỉ nói đúng một câu chuyển ý thật gọn trong 4 đến 5 giây rồi bấm sang Slide 3 ngay, KHÔNG liệt kê đọc từng ô.",
    "intuitionVi": "Quý Thầy Cô nhìn lướt năm ô bố cục trên màn hình rất nhanh; mình chỉ nói một câu chuyển mạch trang nhã để dành trọn thời gian cho nội dung chuyên môn.",
    "segments": [
      {
        "en": "With our presentation outline on screen, we now move directly into the core research problem.",
        "vi": "Với bố cục trình bày hiển thị trên màn hình, em xin đi thẳng vào phần đặt vấn đề nghiên cứu."
      }
    ]
  },
  {
    "id": 3,
    "timeRange": "00:23 – 01:10",
    "targetSec": 47,
    "thesisPdfPage": 15,
    "thesisLabel": "Part 1 · p. 1",
    "titleEn": "Problem Statement: Why Flat Counters Fail Under Grafting",
    "titleVi": "Đặt vấn đề: Vì sao đếm từ khóa phẳng thất bại khi ghép trang sạch?",
    "stageCueVi": "Chỉ hai khung giới hạn phía trên bên phải trước, rồi chỉ vào đường mũi tên đỏ có hướng trên sơ đồ bên trái.",
    "intuitionVi": "Ví dụ đời sống: Hãy hình dung kẻ tấn công đấu một công tắc kích nổ ngay sau cửa chính rồi xây thêm 100 căn phòng trống sạch sẽ bao quanh. Nếu bảo vệ chỉ tính tỷ lệ phòng sạch trên cả tòa nhà thì thấy 99% sạch nên cho qua, nhưng trên sơ đồ đường dây có hướng, sợi dây từ cửa chính tới công tắc nổ vẫn nằm nguyên vẹn.",
    "segments": [
      {
        "en": "Most users view a PDF like a flat page, yet internally it is a directed network where normal pages sit beside scripts, automatic actions, forms, and web links.",
        "vi": "Phần lớn người dùng nhìn tệp PDF như một trang giấy phẳng, nhưng bên trong nó là mạng lưới có hướng nơi các trang bình thường nằm ngay cạnh kịch bản, lệnh tự chạy, biểu mẫu và đường dẫn web."
      },
      {
        "en": "Opening every file in an instrumented reader takes seconds and still misses static phishing links or QR lures. Because of that latency, fast scanners usually count keywords across the whole document.",
        "vi": "Mở từng tệp trong trình đọc có giám sát mất hàng giây mà vẫn bỏ sót link lừa đảo hay mã QR tĩnh. Do độ trễ đó, các bộ quét nhanh thường chỉ đếm từ khóa trên toàn bộ tài liệu."
      },
      {
        "en": "On the left, an attacker can hide one trigger behind the root and graft a hundred clean pages around it. Global counts dilute until the file looks safe, yet the directed path from Catalog to Action and Script never changes, so we need a static graph representation.",
        "vi": "Trên sơ đồ bên trái, kẻ tấn công chỉ cần giấu một khóa kích hoạt sau gốc tài liệu rồi ghép thêm cả trăm trang sạch xung quanh. Bộ đếm toàn cục bị pha loãng khiến tệp trông vô hại, nhưng đường đi có hướng từ Catalog qua Action tới Script không hề đổi, vì thế chúng ta cần biểu diễn đồ thị tĩnh."
      }
    ]
  },
  {
    "id": 4,
    "timeRange": "01:10 – 01:55",
    "targetSec": 45,
    "thesisPdfPage": 22,
    "thesisLabel": "Sec. 1.2 · p. 8",
    "titleEn": "Related Work: Detection Families (2016–2025)",
    "titleVi": "Công trình liên quan: Đối chiếu 5 nhóm phương pháp (2016–2025)",
    "stageCueVi": "Không đọc rời từng ô dấu tích trong bảng; gom mạch lạc thành ba thế hệ từ trên xuống rồi quét ngang hàng tiêu đề chốt khoảng trống.",
    "intuitionVi": "Nhớ theo ba thế hệ rất liền mạch: thế hệ chạy thử trình đọc thì quá chậm; thế hệ làm phẳng thành cây hoặc bảng thì mất tham chiếu chéo và dễ bị pha loãng; thế hệ đồ thị năm 2025 thì hoặc báo nhầm bài báo có đính kèm, hoặc chạy mô hình ngôn ngữ nặng lên từng đối tượng làm quá tải CPU.",
    "segments": [
      {
        "en": "Before designing our system, we compared five representative detection families published from 2016 to 2025.",
        "vi": "Trước khi thiết kế hệ thống, em đã đối chiếu năm nhóm phương pháp phát hiện tiêu biểu công bố từ năm 2016 đến 2025."
      },
      {
        "en": "First, Carmony hooks Adobe Reader at runtime, costing seconds per file. Next, Chen uses flat tree paths and TRANSCENDENT adds conformal rejection, yet both flatten cross-references and dilute under added pages.",
        "vi": "Thứ nhất, Carmony móc vào Adobe Reader lúc chạy nên tốn hàng giây mỗi tệp. Kế đến, Chen dùng đường cây phẳng còn TRANSCENDENT bổ sung từ chối bảo toàn, nhưng cả hai đều làm mất tham chiếu chéo và bị pha loãng khi chèn thêm trang."
      },
      {
        "en": "In 2025, VAPD models normal graphs but triggers false alarms on clean academic bundles, while PDFObj2Vec runs a heavy language model on every object, wasting CPU effort on passive fonts. Across all columns, no prior work meets every requirement on a standard CPU.",
        "vi": "Đến năm 2025, VAPD học đồ thị sạch nhưng lại báo nhầm các gói bài báo có đính kèm, còn PDFObj2Vec chạy mô hình ngôn ngữ nặng lên từng đối tượng làm lãng phí CPU cho phông chữ thụ động. Nhìn tổng thể bảng, chưa có công trình nào đáp ứng đồng thời mọi yêu cầu trên CPU phổ thông."
      }
    ]
  },
  {
    "id": 5,
    "timeRange": "01:55 – 02:40",
    "targetSec": 45,
    "thesisPdfPage": 18,
    "thesisLabel": "Part 1 · p. 4",
    "titleEn": "Static Objectives: Object-Graph Triggers & Byte-Level Lures",
    "titleVi": "Mục tiêu tĩnh: Chuỗi kích hoạt đồ thị & Mồi nhử cấp byte",
    "stageCueVi": "Quét tay từ trái sang phải qua ba thẻ RQ1, RQ2, RQ3; nhấn rõ phạm vi tập trung vào chuỗi kích hoạt đồ thị và mồi nhử URI hay mã QR ở mức byte mà không lộ tên mô hình.",
    "intuitionVi": "Khóa chặt phạm vi ngay đây: đề tài phát hiện tĩnh hai nhóm nguy cơ đọc được từ luồng byte là chuỗi kích hoạt trên đồ thị đối tượng và mồi nhử URI hay QR. Từ đó dẫn tự nhiên sang ba câu hỏi: RQ1 về độ bền khi ghép 100 nhánh sạch, RQ2 về phân tách chuỗi độc khỏi đính kèm hợp lệ, và RQ3 về kiểm soát bất định, định vị cùng làm sạch nguyên vẹn trên CPU.",
    "segments": [
      {
        "en": "To close these gaps, we focus statically on untrusted PDFs that embed executable object-graph trigger chains or byte-observable URI and QR lures. This scope defines three research questions.",
        "vi": "Để lấp các khoảng trống đó, nghiên cứu tập trung phân tích tĩnh các tệp PDF chưa tin cậy chứa chuỗi kích hoạt thực thi trên đồ thị đối tượng hoặc mồi nhử URI và mã QR quan sát được từ luồng byte. Phạm vi này định hình ba câu hỏi nghiên cứu."
      },
      {
        "en": "First, RQ1 asks how static extraction and modeling can keep catching hidden triggers behind up to 100 grafted clean branches without running the file.",
        "vi": "Thứ nhất, RQ1 đặt câu hỏi: làm sao khâu trích xuất và mô hình hóa tĩnh vẫn bắt ổn định các khóa kích hoạt giấu sau tới 100 nhánh sạch ghép thêm mà không thực thi tệp?"
      },
      {
        "en": "Second, RQ2 asks how we can separate real trigger chains and static lures from legitimate academic and office attachments with very low false alarms. Third, RQ3 asks how one system can flag uncertain files, pinpoint suspicious objects, and clean threats losslessly in CPU milliseconds.",
        "vi": "Thứ hai, RQ2 hỏi làm sao phân tách chuỗi kích hoạt thực thi và mồi nhử tĩnh với tệp đính kèm hợp lệ trong tài liệu học thuật hay hành chính ở mức báo động giả rất thấp. Thứ ba, RQ3 hỏi làm sao một hệ thống duy nhất vừa nhận diện ca bất định, chỉ đúng đối tượng đáng ngờ, vừa làm sạch nguyên vẹn trong vài mili-giây trên CPU."
      }
    ]
  },
  {
    "id": 6,
    "timeRange": "02:40 – 03:28",
    "targetSec": 48,
    "thesisPdfPage": 31,
    "thesisLabel": "Sec. 2.1 · p. 17",
    "titleEn": "Proposed System: Six-Stage Static Defense Pipeline",
    "titleVi": "Hệ thống đề xuất: Quy trình phòng vệ tĩnh 6 bước",
    "stageCueVi": "Trỏ theo dòng chảy từ Bước 1 xuống Bước 6 trên sơ đồ bên trái để thể hiện rõ bước trước nuôi bước sau thành một quy trình khép kín.",
    "intuitionVi": "Ví dụ cổng kiểm soát sân bay: Bước 1 và 2 soi chiếu đa góc và tách bốn hồ sơ dữ liệu; Bước 3 và 4 chấm điểm rủi ro, phân loại hành vi và chỉ đúng vị trí nghi vấn; Bước 5 chốt kiểm duyệt ca chắc chắn và giữ lại ca mơ hồ; Bước 6 tháo riêng kíp nổ rồi trả lại hành lý nguyên vẹn.",
    "segments": [
      {
        "en": "To answer all three questions within one unified workflow, we build the six-stage static defense pipeline shown on the left.",
        "vi": "Để trả lời đồng thời cả ba câu hỏi trong một quy trình khép kín, em xây dựng hệ thống phòng vệ PDF tĩnh sáu bước như sơ đồ bên trái."
      },
      {
        "en": "First, in Stages 1 and 2, three parsers read raw bytes in memory to construct four complementary views. Those views feed Stage 3, where unified PDF-TransGraph outputs one calibrated risk score and object salience weights with zero external rule overrides.",
        "vi": "Trước hết ở Bước 1 và Bước 2, ba bộ đọc phân tích luồng byte trong RAM để dựng bốn góc nhìn bổ trợ nhau. Bốn kênh này đi vào Bước 3, nơi mô hình hợp nhất PDF-TransGraph xuất một điểm rủi ro đã hiệu chuẩn cùng trọng số nổi bật của từng đối tượng mà không dùng luật ghi đè bên ngoài."
      },
      {
        "en": "In parallel during Stage 4, two lightweight heads classify eight threat behaviors and score suspicious links. Stage 5 then certifies clear files or flags uncertain cases via Mondrian Conformal, and Stage 6 disarms threats in place across our Web UI, email filter, SDK, and REST API.",
        "vi": "Song song ở Bước 4, hai đầu gọn nhẹ phân loại tám nhóm hành vi độc hại và chấm điểm đường link đáng ngờ. Bước 5 dùng Mondrian Conformal chứng nhận ca rõ ràng hoặc tách ca bất định, rồi Bước 6 khử độc tại chỗ trên Web UI, cổng lọc thư, SDK và REST API."
      }
    ]
  },
  {
    "id": 7,
    "timeRange": "03:28 – 04:18",
    "targetSec": 50,
    "thesisPdfPage": 33,
    "thesisLabel": "Sec. 2.3.1 · p. 19",
    "titleEn": "Stages 1–2: Directed Object Graph & Conditional Causal Cone",
    "titleVi": "Bước 1–2: Đồ thị đối tượng có hướng & Vùng nón nhân quả có điều kiện",
    "stageCueVi": "So sánh hai khung (a) và (b) bên trái trước, sau đó nhấn vào thẻ giữa giải thích quy tắc tập đích có điều kiện S.",
    "intuitionVi": "Ví dụ đời sống: Một tệp đính kèm mã nguồn trong bài báo khoa học giống chiếc kẹp giấy đi kèm bản thảo, bản thân nó hoàn toàn vô hại. Nó chỉ đáng nghi khi đi cùng một công tắc tự chạy hay đoạn mã kịch bản. Nhờ quy tắc có điều kiện này, bài báo sạch không bao giờ sinh vùng nón giả.",
    "segments": [
      {
        "en": "Zooming into Stages 1 and 2, we cross-check pypdf, QPDF, and MuPDF in memory under strict time and RAM caps, keeping observed zeros distinct from missing values.",
        "vi": "Đi sâu vào Bước 1 và Bước 2, chúng ta đối chiếu chéo pypdf, QPDF và MuPDF ngay trong RAM dưới trần thời gian và bộ nhớ chặt chẽ, tách bạch hoàn toàn giá trị 0 đo được với giá trị bị thiếu."
      },
      {
        "en": "We then project each file into a directed graph of up to 200 priority objects with 9 vertex types and 8 edge codes, contracting passive containers across up to 8 hops.",
        "vi": "Sau đó, mỗi tệp được chiếu thành đồ thị có hướng tối đa 200 đối tượng ưu tiên gồm 9 loại đỉnh và 8 mã cạnh, đồng thời rút gọn các khung chứa thụ động qua tối đa 8 bước nhảy."
      },
      {
        "en": "One targeted rule protects clean papers: active sink set S always includes actions and scripts, yet admits attachments only when an action or script exists. Thus clean bundles keep an empty sink set and trigger zero false cones, yielding 29 file features, 23 vertex features, 24-D Action-IR, and 28-D AST, URI, and QR cues.",
        "vi": "Một quy tắc trọng yếu bảo vệ bài báo sạch: tập đích S luôn nhận hành động và kịch bản, nhưng chỉ nhận nút đính kèm khi tệp có kèm hành động hoặc kịch bản. Nhờ đó các gói tài liệu sạch giữ tập đích rỗng không sinh vùng nón giả, tạo ra 29 đặc trưng tệp, 23 đặc trưng đỉnh, 24 chiều Action-IR và 28 chiều ngữ nghĩa AST, URI cùng QR."
      }
    ]
  },
  {
    "id": 8,
    "timeRange": "04:18 – 05:04",
    "targetSec": 46,
    "thesisPdfPage": 36,
    "thesisLabel": "Sec. 2.4.1 · p. 22",
    "titleEn": "Stages 3–4: Unified Four-Modality PDF-TransGraph",
    "titleVi": "Bước 3–4: Kiến trúc hợp nhất 4 kênh PDF-TransGraph",
    "stageCueVi": "Trỏ dọc sơ đồ kiến trúc bên trái từ bốn nhánh đầu vào qua ba tầng Graphormer, tầng chú ý chéo 28 chiều tới đầu ra hiệu chuẩn.",
    "intuitionVi": "Ví dụ đời sống: Graphormer biết khoảng cách đi xuôi và đi ngược thực tế giữa hai đối tượng, nên dù kẻ gian thêm 100 trang sạch ở nhánh khác thì đường từ cửa chính tới công tắc kích hoạt vẫn chỉ cách đúng 2 bước. Nhờ cổng đọc trọng số, mạng còn tự chiếu sáng đối tượng đáng ngờ nhất trong đúng một lượt chạy.",
    "segments": [
      {
        "en": "Those four views enter our unified PDF-TransGraph backbone, totaling under one million parameters inside a single 3.60-megabyte ONNX file.",
        "vi": "Bốn kênh dữ liệu đó đi thẳng vào mô hình hợp nhất PDF-TransGraph, gọn dưới một triệu tham số trong duy nhất một tệp ONNX nặng 3,60 megabyte."
      },
      {
        "en": "Three Graphormer layers inject forward, reverse, and edge-type shortest-path biases into attention, keeping the short Catalog-to-Script path sharp even with a hundred added pages. At readout, pairing an attention gate with max pooling lets us rank suspicious objects in one pass.",
        "vi": "Ba tầng Graphormer cộng thiên lệch đường đi ngắn nhất theo chiều xuôi, chiều ngược và loại cạnh vào cơ chế chú ý, giữ chuỗi Catalog tới Script sắc nét ngay cả khi thêm cả trăm trang. Ở tầng đọc ra, ghép cổng chú ý với phép lấy cực đại giúp xếp hạng đối tượng đáng ngờ trong một lượt."
      },
      {
        "en": "Finally, a 28-D semantic cross-attention block fuses AST, URI, and QR cues without external overrides, preserving exact structural identity whenever active cues are absent.",
        "vi": "Cuối cùng, khối chú ý chéo ngữ nghĩa 28 chiều hòa trộn bằng chứng AST, URI và mã QR mà không dùng luật ghi đè bên ngoài, đồng thời bảo toàn nguyên vẹn điểm cấu trúc khi không có sự kiện ngữ nghĩa."
      }
    ]
  },
  {
    "id": 9,
    "timeRange": "05:04 – 05:54",
    "targetSec": 50,
    "thesisPdfPage": 41,
    "thesisLabel": "Sec. 2.4.2 & 2.6 · p. 27",
    "titleEn": "Stages 3–5: Two-Stage Training, Attachment Sampling & Conformal Gate",
    "titleVi": "Bước 3–5: Huấn luyện 2 giai đoạn, Lấy mẫu đính kèm & Cổng Mondrian",
    "stageCueVi": "Lướt đều từ trái sang phải qua ba cột phương pháp: lịch huấn luyện hai giai đoạn, lấy mẫu đính kèm thực nghiệm và cổng bất định Mondrian.",
    "intuitionVi": "Ví dụ đời sống: Muốn dạy bảo vệ phân biệt cặp sách thật với ba-lô chứa đồ cấm thì phải cho xem cặp sách thật thay vì hình nộm rỗng toàn số không. Còn Mondrian Conformal giống bác sĩ cẩn trọng: ca rõ ràng thì kết luận ngay, ca mập mờ hoặc lạ phân phối thì ghi phiếu chuyển hội chẩn thay vì đoán mò.",
    "segments": [
      {
        "en": "Next, we train and calibrate this architecture through three coordinated steps.",
        "vi": "Tiếp theo, chúng ta huấn luyện và hiệu chuẩn kiến trúc này qua ba bước gắn kết."
      },
      {
        "en": "First, training uses two stages: six self-supervised masked epochs learn baseline structure, followed by 24 monotonic structural epochs against grafting and 28 semantic alignment epochs.",
        "vi": "Thứ nhất, huấn luyện gồm hai giai đoạn: sáu epoch tự giám sát che đặc trưng để nắm cấu trúc nền, theo sau là 24 epoch có phạt đơn điệu chống ghép nhánh và 28 epoch căn chỉnh nhánh ngữ nghĩa."
      },
      {
        "en": "Second, error analysis showed that synthetic zero-padded attachments on action edges caused false alarms on clean papers. We replaced them by sampling from 236 real benign training attachments over generic code-7 reference edges.",
        "vi": "Thứ hai, phân tích lỗi chỉ ra các đỉnh đính kèm giả toàn số không trên cạnh hành động gây báo nhầm bài báo sạch. Vì vậy, chúng ta thay bằng việc lấy mẫu từ 236 đỉnh đính kèm lành tính có thật trong tập huấn luyện qua cạnh tham chiếu mã 7."
      },
      {
        "en": "Third, Mondrian Conformal calibrates separate class thresholds at alpha equals 0.01, issuing a clear singleton decision on confident files and a two-label or empty abstention set on uncertain ones.",
        "vi": "Thứ ba, Mondrian Conformal hiệu chuẩn ngưỡng riêng cho từng lớp ở mức alpha bằng 0,01, đưa ra quyết định đơn trị cho tệp rõ ràng và tập hai nhãn hoặc tập rỗng cho các ca bất định."
      }
    ]
  },
  {
    "id": 10,
    "timeRange": "05:54 – 06:40",
    "targetSec": 46,
    "thesisPdfPage": 45,
    "thesisLabel": "Sec. 2.7 · p. 31",
    "titleEn": "Stage 6: In-Place Binary CDR & System Deployment Workflow",
    "titleVi": "Bước 6: Làm sạch nhị phân tại chỗ & Luồng triển khai hệ thống",
    "stageCueVi": "Trỏ theo sơ đồ luồng bên trái từ cổng Web hay Email qua bước quét, phẫu thuật CDR, cổng hậu kiểm đóng an toàn rồi đến trả bản sạch hoặc cách ly.",
    "intuitionVi": "Ví dụ đời sống: Chuyển PDF sang ảnh phẳng giống như photocopy lại cuốn sách nên mất hẳn khả năng bôi đen hay bấm Ctrl+F. Phẫu thuật tại chỗ bằng pikepdf giống vi phẫu giữ nguyên cuốn sách thật, chỉ gắp đúng kíp nổ, rồi đưa qua máy quét AI lần hai chắc chắn sạch mới giao trả.",
    "segments": [
      {
        "en": "After detection, Stage 6 delivers lossless recovery. Rather than flattening pages into blurry images that break selectable text and fonts, our pikepdf CDR edits original bytes in place, removing OpenAction, JavaScript, XFA, and Launch keys while keeping pages and fonts intact.",
        "vi": "Sau khi phát hiện, Bước 6 đảm nhiệm khử độc nguyên vẹn. Thay vì phẳng hóa trang thành ảnh mờ làm hỏng chữ tìm kiếm và phông chữ, mô-đun CDR dùng pikepdf chỉnh trực tiếp luồng byte gốc, gỡ các khóa OpenAction, JavaScript, XFA và Launch nhưng giữ nguyên nội dung trang cùng phông chữ."
      },
      {
        "en": "Every cleaned file then passes a fail-closed gate: we reinspect media codecs, fonts, and QR codes, and run a fresh stateless ONNX rescan. Any residual risk triggers immediate quarantine, and one stateless package powers our Web UI, email filter, Python SDK, and REST API.",
        "vi": "Mọi tệp sau làm sạch đều qua cổng hậu kiểm đóng an toàn: hệ thống soi lại ảnh, phông chữ, mã QR và chạy quét ONNX độc lập lần hai. Bất kỳ rủi ro tồn dư nào đều bị cách ly ngay, và chung một gói lõi vận hành cả Web UI, cổng lọc thư, Python SDK lẫn REST API."
      }
    ]
  },
  {
    "id": 11,
    "timeRange": "06:40 – 07:32",
    "targetSec": 52,
    "thesisPdfPage": 47,
    "thesisLabel": "Sec. 3.1–3.2 · p. 33",
    "titleEn": "Experimental Setup: Hardware & TLSH ≥ 31 Leak-Free Datasets",
    "titleVi": "Thiết lập thực nghiệm: Phần cứng & Bộ dữ liệu hai lớp chống rò rỉ TLSH ≥ 31",
    "stageCueVi": "Chỉ hàng bốn ô chia tập dữ liệu ở trên trước, tiếp theo tóm tắt dòng phần cứng và nhấn mạnh dòng bộ kiểm định ngoài nguồn hai lớp.",
    "intuitionVi": "Ví dụ đời sống: Chia tập dữ liệu ngẫu nhiên giống như cho học sinh ôn trước đề thi gần giống hệt rồi khen điểm cao. Chia theo cụm TLSH từ 31 trở lên tách hẳn các bài gần giống sang khác phòng thi, và chúng ta còn chấm lạnh trên cả 4.318 tệp sạch lẫn 1.600 tệp mã độc thực tế trải dài bảy năm 2020 đến 2026.",
    "segments": [
      {
        "en": "Before sharing results across RQ1 through RQ3, we review our hardware and data setup. Models trained on an RTX 5060 Ti GPU, while ONNX benchmarks ran on an Intel Core i5-14400F CPU alongside an air-gapped REMnux VM.",
        "vi": "Trước khi báo cáo kết quả từ RQ1 đến RQ3, em điểm qua môi trường phần cứng và dữ liệu. Mô hình huấn luyện trên GPU RTX 5060 Ti, còn toàn bộ phép đo ONNX chạy trên CPU Intel Core i5-14400F kết hợp máy ảo REMnux ngắt mạng."
      },
      {
        "en": "Auditing RIT-PDFMal-2026 confirmed that random splits leak near-duplicates. We therefore partitioned 42,875 internal PDFs at TLSH distance at least 31, quarantined 1,452 conflicting hashes, and fit normalizers strictly on the 36,542 training files.",
        "vi": "Kiểm chứng trên RIT-PDFMal-2026 xác nhận chia ngẫu nhiên gây rò rỉ mẫu gần trùng. Vì vậy, chúng ta chia 42.875 tệp nội bộ ở khoảng cách TLSH từ 31 trở lên, cách ly 1.452 mẫu mâu thuẫn nhãn và chỉ khớp bộ chuẩn hóa trên đúng 36.542 tệp huấn luyện."
      },
      {
        "en": "Outside that corpus, we built a two-class external benchmark pairing 4,318 benign PDFs totaling 2.05 gigabytes with 1,600 wild 2020 to 2026 MalwareBazaar malicious PDFs spanning 609 days. Deduplication yielded 1,315 TLSH-disjoint clusters, including 662 strictly post-training 2023 to 2026 clusters.",
        "vi": "Ngoài kho nội bộ, đề tài xây dựng bộ kiểm định ngoài nguồn hai lớp gồm 4.318 tệp sạch nặng 2,05 gigabyte cùng 1.600 tệp mã độc thực tế giai đoạn 2020 đến 2026 từ MalwareBazaar trên 609 ngày. Bước khử trùng cho 1.315 cụm TLSH độc lập, trong đó có 662 cụm hoàn toàn hậu huấn luyện từ 2023 đến 2026."
      }
    ]
  },
  {
    "id": 12,
    "timeRange": "07:32 – 08:16",
    "targetSec": 44,
    "thesisPdfPage": 55,
    "thesisLabel": "Sec. 3.4 · p. 41",
    "titleEn": "Results (RQ1): Resilience Under Benign Subtree Grafting",
    "titleVi": "Kết quả RQ1: Độ bền khi ghép tới 100 nhánh đối tượng sạch",
    "stageCueVi": "Chỉ thẳng vào khoảng cách rộng dần trên đồ thị bên trái giữa đường xanh giữ ngang phía trên và đường đỏ lao dốc xuống đáy.",
    "intuitionVi": "Biểu đồ này trả lời trực diện vấn đề mở ra ở Slide 3: khi kẻ tấn công chèn tới 100 nhánh trang sạch, bộ đếm phẳng MLP gần như mù hoàn toàn khi rớt xuống 26,15%, còn đồ thị có hướng của chúng ta vẫn vững ở 99,08% và bắt đủ 25 trên 25 tệp PDF ghép thật.",
    "segments": [
      {
        "en": "Turning to RQ1, we stress-test 218 malicious graphs as an attacker grafts up to 100 clean branches onto each document.",
        "vi": "Bước sang câu hỏi nghiên cứu thứ nhất RQ1, chúng ta thử thách 218 đồ thị độc hại khi kẻ tấn công ghép dần tới 100 nhánh sạch vào mỗi tài liệu."
      },
      {
        "en": "On the left curve, Tabular MLP collapses from over 99 percent down to 26.15 percent recall. In contrast, PDF-TransGraph holds 216 out of 218 detections, or 99.08 percent, at both thresholds and catches all 25 out of 25 live byte-grafted PDFs across PyTorch and ONNX.",
        "vi": "Trên đồ thị bên trái, Tabular MLP sụp nhanh từ trên 99% xuống chỉ còn 26,15%. Trái lại, PDF-TransGraph giữ vững 216 trên 218 mẫu tức 99,08% ở cả hai ngưỡng và bắt trọn 25 trên 25 tệp PDF ghép nhánh cấp byte thật trên cả PyTorch lẫn ONNX."
      }
    ]
  },
  {
    "id": 13,
    "timeRange": "08:16 – 09:00",
    "targetSec": 44,
    "thesisPdfPage": 50,
    "thesisLabel": "Sec. 3.3.1 & 3.5 · p. 36",
    "titleEn": "Results (RQ2 — Internal): Five-Seed & Missing-Graph Ablation",
    "titleVi": "Kết quả RQ2 (Nội bộ): Độ ổn định 5 hạt giống & Khuyết đồ thị",
    "stageCueVi": "Chỉ biểu đồ ổn định 5 hạt giống phía trên, tiếp đến biểu đồ 60,2% trọng số nhánh đồ thị, và chốt ở thẻ chịu khuyết đồ thị 217 trên 219 phía dưới bên phải.",
    "intuitionVi": "Ngoài việc chạy 5 lần đều giữ F1 trên 99,9% rất ổn định, bài thử khuyết đồ thị còn chứng minh tính an toàn dự phòng: ngay cả khi tệp bị phá cú pháp khiến nhánh đồ thị và Action-IR bị ẩn kèm nhiễu, nhánh đặc trưng tệp vẫn giữ độ nhạy tới 217 trên 219 mẫu độc.",
    "segments": [
      {
        "en": "Moving to RQ2, we first verify internal stability on our 2,027-PDF test split across five random seeds.",
        "vi": "Chuyển sang RQ2, trước hết chúng ta kiểm tra độ ổn định nội bộ trên tập kiểm thử 2.027 tệp qua năm hạt giống ngẫu nhiên."
      },
      {
        "en": "Our model averages 0.99930 macro-F1, while seed 42 reaches 99.95 percent accuracy with zero false alarms across 898 benign files and cuts calibration error by 38.4 percent. The graph branch holds 60.2 percent fusion weight, yet withholding both graph channels under noise still catches 217 out of 219 threats, or 99.09 percent.",
        "vi": "Mô hình đạt F1 vĩ mô trung bình 0,99930, riêng hạt giống 42 đạt 99,95% độ chính xác với 0 báo động giả trên 898 tệp sạch và giảm 38,4% sai số hiệu chuẩn. Nhánh đồ thị chiếm 60,2% trọng số, nhưng ngay cả khi ẩn cả hai nhánh đồ thị kèm nhiễu, hệ thống vẫn bắt 217 trên 219 mẫu độc tức 99,09%."
      }
    ]
  },
  {
    "id": 14,
    "timeRange": "09:00 – 10:08",
    "targetSec": 68,
    "thesisPdfPage": 54,
    "thesisLabel": "Sec. 3.3.2 & Table 15 · p. 40–41",
    "titleEn": "Results (RQ2 — External): Two-Class Audit & Sandbox-Free Tier-2 Cascade",
    "titleVi": "Kết quả RQ2 (Ngoài nguồn hai lớp): 4.318 sạch, 1.600 độc & Tầng 2 OCR/LLM không sandbox",
    "stageCueVi": "Chỉ biểu đồ hạ báo nhầm arXiv từ 10 về 0 bên trái trước, sau đó đi từ trên xuống dưới qua ba thẻ kết quả bên phải đối chiếu tầng 1 đóng băng với tầng 2 OCR cộng LLM không cần sandbox.",
    "intuitionVi": "Điểm sáng mạnh nhất ở phần ngoài nguồn: tầng 1 giữ báo nhầm sạch chỉ 0,22% và bắt trọn 100% mã độc có khóa kích hoạt; khi ghép tùy chọn thêm tầng 2 ONNX OCR và bộ định tuyến LLM mà không cần dựng sandbox nặng nề, 92,20% tệp sạch vẫn đi thẳng tầng 1 với báo nhầm chỉ 8 trên 3.127 (0,26%), trong khi độ nhạy mồi URI/QR nhảy vọt lên 79,84% và độ nhạy tổng tăng lên 891 trên 1.303 tức 68,38% với ROC-AUC 0,913.",
    "segments": [
      {
        "en": "Next, we test RQ2 out of source without retraining. On clean archives, empirical attachment sampling cuts arXiv LaTeX false alarms from 10 to 0 at 0.17 percent pooled TLSH FPR. In the air-gapped 3,127-PDF scan, false alarms drop 98.18 percent from 385 down to 7 files, or 0.22 percent.",
        "vi": "Tiếp theo, chúng ta kiểm định RQ2 ngoài nguồn mà không huấn luyện lại. Trên kho sạch, lấy mẫu đính kèm thực nghiệm đưa báo nhầm arXiv từ 10 về 0 với tỷ lệ báo nhầm TLSH gộp 0,17%, và giảm 98,18% báo nhầm trên 3.127 tệp gốc từ 385 xuống chỉ còn 7 tệp tức 0,22%."
      },
      {
        "en": "On 1,600 wild 2020 to 2026 MalwareBazaar PDFs, frozen Tier-1 catches 100 percent of active triggers and lifts overall recall up to 7.7 times to 435 out of 1,303.",
        "vi": "Trên 1.600 tệp mã độc thực tế 2020 đến 2026 từ MalwareBazaar, tầng 1 đóng băng bắt trọn 100% mối đe dọa có khóa kích hoạt và nâng độ nhạy chung lên gấp 7,7 lần đạt 435 trên 1.303 cụm."
      },
      {
        "en": "To show modular composability without a slow dynamic sandbox, we selectively pair Tier-1 with ONNX OCR and hosted LLM triage. Across 3,127 benign PDFs, 92.20 percent stay zero-LLM at 8 false positives, or 0.26 percent FPR, with zero added TLSH false alarms.",
        "vi": "Để chứng minh khả năng kết hợp mô-đun mà không phụ thuộc sandbox động cồng kềnh, chúng ta ghép chọn lọc tầng 1 với ONNX OCR và tầng phân loại ngữ nghĩa LLM. Trên 3.127 tệp sạch, 92,20% đi thẳng không gọi LLM với chỉ 8 ca báo nhầm tức 0,26% và không tăng thêm ca báo nhầm TLSH nào."
      },
      {
        "en": "Meanwhile, wild URI and QR lure recall more than doubles to 79.84 percent, lifting overall wild recall to 891 out of 1,303, or 68.38 percent, at 0.913 ROC-AUC and 0.927 PR-AUC.",
        "vi": "Trong khi đó, độ nhạy phát hiện mồi lừa đảo URI và mã QR tăng hơn gấp đôi lên 79,84%, nâng độ nhạy tổng trên mã độc thực tế lên 891 trên 1.303 cụm tức 68,38% với ROC-AUC 0,913 và PR-AUC 0,927."
      }
    ]
  },
  {
    "id": 15,
    "timeRange": "10:08 – 10:52",
    "targetSec": 44,
    "thesisPdfPage": 60,
    "thesisLabel": "Sec. 3.6.1 · p. 46",
    "titleEn": "Results (RQ3 — Uncertainty): Mondrian Conformal Verification",
    "titleVi": "Kết quả RQ3 (Bất định): Kiểm chứng tập Mondrian Conformal",
    "stageCueVi": "Trình bày lần lượt khung (a) độ chính xác đơn trị nội bộ 100%, khung (b) chứng nhận 99,63% sạch ngoài nguồn và thẻ trượt phân phối mã độc thực tế ở góc dưới bên phải.",
    "intuitionVi": "Nói thật dễ nắm: trên tập nội bộ, hễ hệ thống đã đóng dấu quyết định đơn trị thì đúng 100% trên 1.980 tệp, còn 47 ca sát biên được tách sang tập rỗng. Ngoài nguồn sạch chỉ gắn nhầm độc 0,20%, nhỏ hơn nhiều mức ngân sách 1%, còn trên mã độc thực tế 2020 đến 2026 nó giúp chỉ rõ nơi các mồi nhử không mã làm gãy giả định đồng phân phối.",
    "segments": [
      {
        "en": "Turning to RQ3, we first verify uncertainty control under Mondrian Conformal calibration at alpha equals 0.01.",
        "vi": "Sang câu hỏi nghiên cứu thứ ba RQ3, trước hết chúng ta kiểm chứng khả năng kiểm soát bất định của Mondrian Conformal ở mức alpha bằng 0,01."
      },
      {
        "en": "Internally, all 1,980 certified singletons are 100 percent accurate, while 47 boundary files route safely to the empty abstention set. Across 3,558 external benign PDFs, the gate certifies 99.63 percent as benign and flags only 0.20 percent as malicious.",
        "vi": "Trên tập nội bộ, toàn bộ 1.980 phán quyết đơn trị đều đúng 100%, còn 47 tệp sát biên được định tuyến an toàn sang tập rỗng. Trên 3.558 tệp sạch ngoài nguồn, cổng chứng nhận 99,63% là lành tính và chỉ gắn độc 0,20%."
      },
      {
        "en": "Across 1,303 wild malware clusters, it certifies 434 malicious and routes 29 shifted clusters to abstention, lifting post-2022 non-benign interception to 48.09 percent while exposing where triggerless decoys break exchangeability.",
        "vi": "Trên 1.303 cụm mã độc thực tế, tầng này chứng nhận 434 cụm độc và đẩy 29 cụm lệch phân phối sang tập rỗng, nâng tỷ lệ chặn và chuyển duyệt hậu 2022 lên 48,09% đồng thời chỉ rõ nơi mồi nhử không mã làm gãy giả định hoán đổi."
      }
    ]
  },
  {
    "id": 16,
    "timeRange": "10:52 – 11:32",
    "targetSec": 40,
    "thesisPdfPage": 62,
    "thesisLabel": "Sec. 3.6.2 & Table 20 · p. 48",
    "titleEn": "Results (RQ3 — Localization): Zero-Retraining Top-k Localization",
    "titleVi": "Kết quả RQ3 (Định vị): Chỉ đúng đối tượng kích hoạt không cần huấn luyện lại",
    "stageCueVi": "Nhấn mạnh bước nhảy từ 36,2% lên 93,6% ở nhóm cột Mixed sinks trên biểu đồ bên trái, rồi chốt kết quả đúng đủ 12 trên 12 tệp PDF thực đa đích.",
    "intuitionVi": "Ví dụ đời sống: Một tệp PDF có chục đường link sạch trộn lẫn một khóa độc. Nếu chỉ dùng quy tắc đơn giản kiểu thấy link là nghi thì đoán trúng đầu tiên chỉ đạt 36,2%, còn cổng đọc của mô hình nhìn trọn ngữ cảnh đồ thị nên chỉ trúng tới 93,6% và trúng trọn 12 trên 12 tệp thực đa đích.",
    "segments": [
      {
        "en": "Continuing RQ3 on forensic localization, we test whether our backbone pinpoints suspicious objects without vertex-level retraining.",
        "vi": "Tiếp tục RQ3 về định vị pháp y, chúng ta kiểm tra khả năng chỉ đích danh đối tượng nghi ngờ mà không cần gắn nhãn đỉnh hay huấn luyện lại."
      },
      {
        "en": "When files mix 6 to 16 benign distractor annotations beside one trigger, the structural heuristic falls to 36.20 percent Top-1 accuracy. Our seed-42 readout gate holds 93.60 percent, 57.4 points higher, and locates all 12 out of 12 live multi-sink PDFs. Validation-only mode selection lifts five-seed mean Hit at 1 to 88.70 percent internally and 96.67 percent live.",
        "vi": "Khi tệp trộn 6 đến 16 chú thích lành gây nhiễu bên cạnh một khóa kích hoạt, quy tắc cấu trúc rớt xuống 36,20%. Cổng đọc ở hạt giống 42 giữ 93,60%, cao hơn 57,4 điểm phần trăm, chỉ đúng 12 trên 12 tệp thực đa đích, và chọn chế độ đọc trên tập xác thực nâng trung bình năm hạt giống lên 88,70% nội bộ và 96,67% thực tế."
      }
    ]
  },
  {
    "id": 17,
    "timeRange": "11:32 – 12:20",
    "targetSec": 48,
    "thesisPdfPage": 65,
    "thesisLabel": "Sec. 3.6.4–3.6.5 · p. 51",
    "titleEn": "Results (RQ3 — CPU & CDR): CPU Latency & Lossless CDR",
    "titleVi": "Kết quả RQ3 (CPU & CDR): Tốc độ CPU phổ thông & Làm sạch nguyên vẹn",
    "stageCueVi": "Chỉ lát cắt siêu nhỏ 2,65% của phần học sâu trên biểu đồ độ trễ bên trái, sau đó lướt qua ba thẻ KPI bên phải về dung lượng, độ trễ và độ giống hình ảnh SSIM 1,00.",
    "intuitionVi": "Điểm ấn tượng nhất khi triển khai thực tế: toàn bộ phần AI chỉ chiếm 2,65% thời gian quét trên CPU thường, nút thắt duy nhất chỉ còn ở khâu đọc cú pháp PDF; còn bước phẫu thuật CDR giữ nguyên vẹn 100% hình ảnh và khử sạch cả 8 trên 8 tệp độc dưới nửa giây.",
    "segments": [
      {
        "en": "To complete RQ3, we measure deployment speed and recovery on an Intel Core i5-14400F CPU with zero GPU.",
        "vi": "Khép lại RQ3, chúng ta đo tốc độ triển khai và chất lượng khử độc trên CPU Intel Core i5-14400F hoàn toàn không dùng GPU."
      },
      {
        "en": "All three ONNX models total 7.62 megabytes and add 22.3 megabytes of RAM. Backbone inference takes 1.66 milliseconds, leaving neural scoring at just 2.65 percent of scan time so parsing remains the only bottleneck.",
        "vi": "Cả ba mô hình ONNX chỉ nặng 7,62 megabyte và thêm 22,3 megabyte RAM. Lượt suy luận mạng chính tốn 1,66 mili-giây, khiến phần học sâu chỉ chiếm 2,65% thời gian quét và khâu đọc cú pháp là nút thắt duy nhất."
      },
      {
        "en": "SDK scanning takes 134.4 milliseconds, clean email filtering takes 144.6 milliseconds, and four CPU workers scan 2.05 gigabytes at 5.03 PDFs per second with zero crashes. In-place CDR disarms all 8 live threats at SSIM 1.00 back to singleton benign in 418.5 milliseconds median.",
        "vi": "Quét SDK mất 134,4 mili-giây, lọc thư sạch mất 144,6 mili-giây và bốn luồng CPU xử lý 2,05 gigabyte ở tốc độ 5,03 tệp mỗi giây không sập tiến trình. Mô-đun CDR tại chỗ khử độc trọn 8 trên 8 tệp độc với SSIM 1,00 và quét lại về tập đơn lành tính trong trung vị 418,5 mili-giây."
      }
    ]
  },
  {
    "id": 18,
    "timeRange": "12:20 – 13:26",
    "targetSec": 66,
    "thesisPdfPage": 71,
    "thesisLabel": "Part 3 · p. 57–58",
    "titleEn": "Contributions, Limitations, and Future Work",
    "titleVi": "Bốn đóng góp toàn quy trình, Tầng 2 không sandbox, Giới hạn & Hướng phát triển",
    "stageCueVi": "Trình bày rành mạch trọn bốn đóng góp xuyên suốt quy trình ở cột 1 kèm điểm mở rộng tầng 2 OCR/LLM không sandbox, sau đó nêu thẳng giới hạn ở cột 2 và nối sang hướng phát triển ở cột 3.",
    "intuitionVi": "Điểm chốt hạ đầy đủ nhất của bài báo cáo: nhấn rõ đủ bốn mắt xích đóng góp từ Bộ trích xuất đa parser chiếm 97,35% thời gian quét, Mô hình PDF-TransGraph, Gói vận hành CPU kèm CDR, chuẩn kiểm định 4.318 sạch cộng 1.600 mã độc cùng phần mở rộng tầng 2 OCR/LLM nâng độ nhạy lên 68,38% không cần sandbox, rồi chuyển giới hạn thành hướng chưng cất cục bộ trên CPU.",
    "segments": [
      {
        "en": "To summarize, our thesis delivers four end-to-end pipeline contributions on a standard CPU.",
        "vi": "Tổng kết lại, luận văn đóng góp bốn kết quả xuyên suốt toàn quy trình trên CPU phổ thông."
      },
      {
        "en": "First, in Stages 1 and 2, we build a zero-crash three-parser extractor separating observed zeros from nulls, projecting 200 priority objects with eight-hop contraction, and applying conditional sink set S. Second, in Stages 3 and 4, we introduce unified PDF-TransGraph with 236-node attachment bootstrapping, sustaining 99.08 percent grafted recall and 0.17 percent external FPR.",
        "vi": "Thứ nhất, ở Bước 1 và Bước 2, đề tài xây dựng bộ trích xuất ba bộ đọc không sập tiến trình, tách bạch số 0 đo được với giá trị thiếu, chiếu 200 đối tượng ưu tiên kèm rút gọn 8 bước và tập đích có điều kiện S. Thứ hai, ở Bước 3 và Bước 4, đề tài đề xuất PDF-TransGraph hợp nhất với lấy mẫu 236 đính kèm thực, giữ 99,08% độ nhạy ghép nhánh và 0,17% báo nhầm ngoài nguồn."
      },
      {
        "en": "Third, in Stages 5 and 6, we package a 7.62-megabyte CPU runtime uniting Mondrian sets, 96.7 percent live localization, and SSIM 1.00 CDR. Fourth, we establish a leak-free TLSH-at-least-31 benchmark across 4,318 benign and 1,600 wild PDFs, and show sandbox-free Tier-2 OCR and LLM composability lifting wild recall to 68.38 percent at 0.26 percent FPR.",
        "vi": "Thứ ba, ở Bước 5 và Bước 6, đề tài đóng gói lõi CPU 7,62 megabyte kết hợp tập Mondrian, định vị thực tế 96,7% và CDR đạt SSIM 1,00. Thứ tư, đề tài thiết lập chuẩn kiểm định không rò rỉ TLSH từ 31 trở lên trên 4.318 tệp sạch và 1.600 tệp mã độc, đồng thời chứng minh khả năng ghép tầng 2 OCR và LLM không cần sandbox nâng độ nhạy mã độc lên 68,38% ở mức báo nhầm 0,26%."
      },
      {
        "en": "We also acknowledge three transparent limits: 868 standalone misses, cut to 412 post-Tier-2 largely from benign cover decoys, plus the 200-node cap and seed-43 readout sensitivity. Those limits directly guide our future work on distilling Tier-2 locally for offline CPUs, sink-level AST embeddings, and hard cone masking.",
        "vi": "Đề tài cũng nhìn nhận thẳng ba giới hạn: 868 ca bỏ sót ở tầng 1, giảm xuống còn 412 ca sau tầng 2 chủ yếu do tệp vỏ bọc lành tính đi kèm tệp chạy ngoài, trần 200 đỉnh và độ nhạy dấu định vị ở hạt giống 43. Ba giới hạn này dẫn trực tiếp sang hướng chưng cất tầng 2 chạy cục bộ trên CPU ngoại tuyến, nhúng AST tại đỉnh đích và mặt nạ vùng nón cứng."
      }
    ]
  },
  {
    "id": 19,
    "timeRange": "13:26 – 13:45",
    "targetSec": 19,
    "thesisPdfPage": 68,
    "thesisLabel": "Sec. 3.6.5 · p. 54",
    "titleEn": "Closing & Transition to Live Demo",
    "titleVi": "Cảm ơn Hội đồng & Chuyển sang Minh họa trực tiếp",
    "stageCueVi": "Mỉm cười đĩnh đạc, cảm ơn Quý Thầy Cô trong Hội đồng và Giảng viên hướng dẫn rồi chuyển mượt sang tab trình duyệt đã mở sẵn hệ thống trực tiếp.",
    "intuitionVi": "Kết bài trang trọng, gọn gàng và lịch sự để chuyển ngay sang phần minh họa hệ thống trực tiếp.",
    "segments": [
      {
        "en": "We sincerely thank the Evaluation Committee and our advisor, Dr. Thai Minh Tuan, for listening. We will now move to a short live demonstration of our system and welcome the Committee's questions.",
        "vi": "Em xin chân thành cảm ơn Quý Thầy Cô trong Hội đồng và Thầy hướng dẫn TS. Thái Minh Tuấn đã lắng nghe. Sau đây em xin phép chuyển sang phần minh họa ngắn hệ thống trực tiếp và rất mong nhận được góp ý cùng câu hỏi của Quý Thầy Cô ạ."
      }
    ]
  }
];

export const DEMO_SCRIPTS = [
  {
    "id": "demo-1",
    "durationLabel": "~1.5 phút",
    "titleEn": "1. Clean PDF Scan & Instant Bilingual Switch",
    "titleVi": "1. Quét tài liệu sạch & Chuyển ngôn ngữ tức thì",
    "clicksVi": "Tab Scan PDF -> Mở artifacts\\demo_kit\\01_pdf_scanner\\ -> Chọn 01..03 rồi bấm '+ Thêm' chọn 04 (hoặc Ctrl+A cả 4 để trình diễn vừa tải vừa quét song song) -> Chỉ 01_clean_academic_paper.pdf (BENIGN 0,14%, tập đơn lành tính, 0 OCR/LLM) -> Bấm nút EN/VI góc phải trên 1 lần rồi bấm lại EN.",
    "segments": [
      {
        "en": "On screen is our live ONNX workbench running in English mode. First, we upload a real multi-page benign scientific document to verify clean handling.",
        "vi": "Trên màn hình là giao diện hệ thống chạy trực tiếp trên nền ONNX ở chế độ Tiếng Anh. Trước hết, em tải lên một tài liệu khoa học nhiều trang lành tính có thật để kiểm chứng khả năng xử lý tệp sạch."
      },
      {
        "en": "In well under 200 milliseconds, our engine scores the file at 0.14 percent, Mondrian Conformal certifies it as singleton benign, and Tier-2 escalation stays inactive, confirming that routine clean documents exit on our fast static ONNX path with zero OCR and zero LLM calls.",
        "vi": "Chỉ chưa đầy 200 mili-giây, hệ thống chấm xác suất 0,14%, tầng Mondrian Conformal chứng nhận tập đơn lành tính, và tầng 2 hoàn toàn không kích hoạt, khẳng định tài liệu sạch thông thường đi thẳng qua lõi ONNX tĩnh mà không tốn một lượt OCR hay LLM nào."
      },
      {
        "en": "When we toggle the language button at the top right, the entire forensic interface switches cleanly between English and Vietnamese without reloading the page or losing our current scan result.",
        "vi": "Khi em bấm nút chuyển ngôn ngữ ở góc trên bên phải, toàn bộ giao diện phân tích đổi mượt mà giữa Tiếng Anh và Tiếng Việt mà không cần tải lại trang hay làm mất kết quả vừa quét."
      }
    ]
  },
  {
    "id": "demo-2",
    "durationLabel": "~3.5 phút",
    "titleEn": "2. Threat Detection, XAI/Graph Pinpointing & Surgical CDR",
    "titleVi": "2. Bắt tệp độc, Soi đồ thị / XAI & Phẫu thuật làm sạch CDR",
    "clicksVi": "Nhấp 02_active_trigger_js_openaction.pdf trong hàng đợi bên trái -> Chỉ nhãn MALICIOUS (100%, tập đơn độc hại) -> Tách bạch Model Attribution (XAI) vs Static Evidence & Tab 2 Object Graph -> Sang Tab 3 Sanitize File (CDR) bấm Disarm -> Chỉ gỡ 5 trigger, giữ 99,84% size, 9.839 ký tự, SSIM 100% & quét lại về BENIGN 0,14%.",
    "segments": [
      {
        "en": "Next, we upload a real threat carrier containing active triggers. Our scanner immediately flags it as malicious at 100 percent probability, certifies singleton malicious, and activates four behavior heads mapped to MITRE ATT&CK techniques.",
        "vi": "Tiếp theo, em tải lên một tệp mang khóa kích hoạt thực tế. Hệ thống lập tức cảnh báo độc hại ở mức 100%, chứng nhận tập đơn độc hại và bật sáng bốn nhóm hành vi nguy hiểm ánh xạ sang mã MITRE ATT&CK."
      },
      {
        "en": "Here we keep two forensic views strictly separated so analysts are never misled: Model Attribution reports genuine neural salience and faithfulness metrics, while Static Evidence and the interactive Object Graph pinpoint the exact OpenAction and JavaScript trigger objects.",
        "vi": "Kính mời Quý Thầy Cô theo dõi cách hệ thống tách bạch hoàn toàn hai góc nhìn pháp y để không gây nhầm lẫn: tab Giải thích mô hình hiển thị trọng số đóng góp thực sự cùng chỉ số trung thực của mạng nơ-ron, còn tab Bằng chứng tĩnh và Đồ thị đối tượng chỉ đích danh nút OpenAction cùng nút JavaScript gây hại."
      },
      {
        "en": "We then move to the Sanitize File tab to disarm this document in place. Clicking disarm strips five active triggers directly from the byte stream while preserving both pages, all 9,840 searchable characters, 99.84 percent of the original size, and a 100 percent visual SSIM match.",
        "vi": "Kế tiếp, em chuyển sang tab Làm sạch tệp để khử độc ngay tại chỗ. Thao tác làm sạch gỡ bỏ đúng năm khóa kích hoạt trên luồng byte gốc nhưng vẫn giữ nguyên cả hai trang, đủ 9.840 ký tự tìm kiếm được, 99,84% dung lượng và độ giống hình ảnh SSIM đạt 100%."
      },
      {
        "en": "Crucially, before enabling the download button, our backend runs a fresh stateless neural rescan on the cleaned bytes and confirms that the disarmed document now certifies as singleton benign.",
        "vi": "Quan trọng nhất là trước khi mở nút tải về, máy chủ tự động chạy một lượt quét mạng nơ-ron độc lập lần hai trên luồng byte đã phẫu thuật và xác nhận tài liệu nay đạt chứng nhận tập đơn lành tính."
      }
    ]
  },
  {
    "id": "demo-3",
    "durationLabel": "~1.5 phút",
    "titleEn": "3. Optional Sandbox-Free Tier-2 OCR & Hosted LLM Triage on a Triggerless Image Lure",
    "titleVi": "3. Tầng 2 ONNX OCR & LLM không sandbox trên hóa đơn ảnh không khóa kích hoạt",
    "clicksVi": "Nhấp 03_phishing_uri_lure_tier1_28d.pdf (Tầng 1 28-D bắt 99,95% không LLM) -> Nhấp 04_toad_invoice_ocr_llm_tier2.pdf (hóa đơn ảnh Norton 499 USD không JS, không URI) -> Chỉ Tầng 1 chấm 0,14% -> Tầng 2 chạy RapidOCR đọc 265 ký tự + số 1-888-555-0199 -> 9Router nâng lên MALICIOUS (94,55%) trên CPU không cần sandbox.",
    "segments": [
      {
        "en": "To demonstrate how our frozen Tier-1 backbone composes cleanly with external semantic engines without launching a heavy PDF sandbox, we upload a triggerless, linkless rasterized callback-invoice PDF containing zero scripts and zero URI objects.",
        "vi": "Để minh họa cách lõi tầng 1 đóng băng kết hợp mượt mà với các công cụ ngữ nghĩa bên ngoài mà không cần dựng sandbox PDF nặng nề, em tải lên một tệp PDF hóa đơn lừa đảo dạng ảnh không chứa script và không có đường link URI nào."
      },
      {
        "en": "Tier-1 completes in milliseconds at 0.14 percent probability, recognizing no executable object-graph trigger, and selectively routes this sparse image-only candidate to Tier-2. Headless ONNX OCR extracts 265 characters and the callback phone lure, and our prompt-injection-hardened hosted multi-model LLM router escalates the file to malicious at 94.55 percent confidence in 3.07 seconds on commodity CPU.",
        "vi": "Tầng 1 chạy xong trong vài mili-giây ở mức 0,14% vì không có khóa kích hoạt đồ thị, rồi chuyển chọn lọc tệp ảnh thưa chữ này sang tầng 2. Bộ đọc ONNX OCR trích xuất 265 ký tự kèm số điện thoại mồi gọi lại, và bộ định tuyến LLM đã chống tiêm lệnh nâng cảnh báo lên độc hại với độ tin cậy 94,55% chỉ trong 3,07 giây trên CPU."
      }
    ]
  },
  {
    "id": "demo-4",
    "durationLabel": "~1.5 phút",
    "titleEn": "4. Inline Email Gateway (.eml) & Password Quarantine",
    "titleVi": "4. Cổng lọc thư điện tử (.eml) & Cách ly tệp khóa mật khẩu",
    "clicksVi": "Mở Tab 4 Email Gateway -> Mở artifacts\\demo_kit\\02_email_gateway_eml\\ -> Tải 01_email_clean_bulletin.eml (PASSED ~203 ms) -> Tải 02_email_malicious_trigger_cdr.eml (DISARMED_AND_QUARANTINED, có nút tải .eml sạch) -> Tải 03_email_encrypted_no_password.eml (QUARANTINED_PASSWORD_LOCKED ~45 ms). Dự phòng Q&A: 04_email_encrypted_with_password_in_body.eml (mật khẩu Ctu2026!Safe -> PASSED).",
    "segments": [
      {
        "en": "Finally, in the Email Gateway tab, we demonstrate how our stateless engine operates inline on RFC 5322 mail traffic.",
        "vi": "Cuối cùng ở tab Cổng thư điện tử, em minh họa cách lõi xử lý này đặt chặn trực tiếp trên luồng thư chuẩn RFC 5322."
      },
      {
        "en": "Clean email attachments pass straight through in roughly 145 milliseconds. When an incoming message carries a malicious PDF, our gateway disarms the attachment in place and delivers the verified clean copy to the recipient inbox.",
        "vi": "Thư đính kèm tài liệu sạch đi qua nguyên vẹn trong khoảng 145 mili-giây. Khi gặp thư đính kèm PDF chứa mã độc, cổng thư tự động phẫu thuật gắp bỏ phần kích hoạt và chuyển bản sạch đã kiểm định tới hộp thư người nhận."
      },
      {
        "en": "If an attacker sends an encrypted, password-locked PDF without an explicit password in the email body to blind static inspection, our gateway fails closed in 42 milliseconds and quarantines the attachment with a plain-text security notice.",
        "vi": "Còn nếu kẻ tấn công gửi tệp PDF khóa mật khẩu mà không cung cấp mật khẩu rõ ràng trong nội dung thư nhằm làm mù bước phân tích tĩnh, cổng thư lập tức đóng an toàn trong 42 mili-giây, giữ tệp vào vùng cách ly và gửi thông báo văn bản thuần cho người nhận."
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
    "intuitionVi": "Hiểu gốc: Ta quét 1.600 PDF mã độc MalwareBazaar trải dài bảy năm 2020 đến 2026 (1.315 cụm TLSH gồm 662 cụm hậu 2022) ngắt mạng trong REMnux không huấn luyện lại: tầng 1 bắt trọn 100% khóa kích hoạt (93/93 TLSH; 113/113 gốc) và đạt 435/1.303 (33,38%; 44,12% hậu 2022). Khi ghép chọn lọc tầng 2 ONNX OCR + 9Router LLM không cần sandbox trên toàn bộ 4.727 PDF (3.127 sạch + 1.600 độc), 92,20% tệp sạch vẫn đi thẳng tầng 1 (chỉ 8/3.127 = 0,26% FPR; 6/1.228 TLSH không tăng báo nhầm), độ nhạy mồi URI/QR nhảy từ 34,57% lên 79,84% và độ nhạy tổng đạt 891/1.303 (68,38%, ROC-AUC 0,9126, PR-AUC 0,9267).",
    "segments": [
      {
        "en": "We appreciate that important question from the Committee. We evaluated 1,600 multi-year 2020 to 2026 MalwareBazaar raw malicious PDFs spanning 609 submission days inside our air-gapped REMnux VM with zero retraining, zero threshold changes, and 1,586 out of 1,586 exact PyTorch-to-ONNX parity. Deduplicating at TLSH distance at least 31 yielded 1,315 disjoint clusters, with 1,303 live-scored including 662 strictly post-training 2023 to 2026 clusters.",
        "vi": "Dạ em rất trân trọng câu hỏi trọng tâm này của Quý Thầy Cô. Em đã đánh giá trực tiếp 1.600 tệp PDF mã độc thực tế giai đoạn 2020 đến 2026 từ MalwareBazaar trên 609 ngày nộp trong máy ảo REMnux ngắt mạng, hoàn toàn không huấn luyện lại hay sửa ngưỡng và đạt đồng thuận tuyệt đối 1.586 trên 1.586 giữa PyTorch và ONNX. Sau khi khử trùng ở khoảng cách TLSH từ 31 trở lên thu được 1.315 cụm độc lập, trong đó 1.303 cụm được chấm trực tiếp gồm 662 cụm hậu huấn luyện giai đoạn 2023 đến 2026."
      },
      {
        "en": "On active executable triggers such as JavaScript, OpenAction, Launch, XFA, and embedded files, frozen Tier-1 caught 100 percent, covering all 93 TLSH clusters and all 113 raw files. On 972 scriptless URI and QR lures, structural-only baselines caught just 4.34 to 8.60 percent, while Tier-1's 28-D cross-attention lifted wild recall 3.88 to 7.69 times to 33.38 percent overall (435 out of 1,303) and 44.12 percent after 2022 at 0.8638 ROC-AUC.",
        "vi": "Trên nhóm mang khóa kích hoạt thực thi như JavaScript, OpenAction, Launch, XFA và tệp nhúng, tầng 1 đóng băng bắt trọn 100%, phủ đủ 93 cụm TLSH và 113 tệp gốc. Trên 972 cụm mồi nhử URI và mã QR không script, các mô hình thuần cấu trúc chỉ bắt được 4,34% đến 8,60%, trong khi nhánh chú ý chéo 28 chiều của tầng 1 nâng độ nhạy lên gấp 3,88 đến 7,69 lần đạt 33,38% toàn tập (435 trên 1.303) và 44,12% giai đoạn hậu 2022 với ROC-AUC 0,8638."
      },
      {
        "en": "To address the 868 remaining triggerless misses without introducing a slow, resource-heavy dynamic PDF sandbox, we tested an optional selective Tier-2 ONNX OCR plus hosted multi-model LLM cascade across all 3,127 archive benign and 1,600 wild PDFs. Fully 92.20 percent of benign PDFs stayed on the zero-LLM fast-path, holding benign FPR at 8 out of 3,127 (0.26 percent) and 6 out of 1,228 TLSH (zero added false positives), while URI and QR lure recall jumped from 34.57 to 79.84 percent (776 out of 972), overall wild recall reached 891 out of 1,303 (68.38 percent; 60.00 percent post-2022), ROC-AUC rose from 0.8060 to 0.9126, and PR-AUC reached 0.9267, as documented in Table 23 and Table C.5.",
        "vi": "Để xử lý 868 ca không khóa kích hoạt còn lại mà không cần dựng sandbox động chậm và tốn tài nguyên, em kiểm thử thêm tầng 2 tùy chọn ghép ONNX OCR với bộ định tuyến LLM trên toàn bộ 3.127 tệp sạch và 1.600 tệp độc. Có tới 92,20% tệp sạch đi thẳng tầng 1 không gọi LLM, giữ tỷ lệ báo nhầm ở mức 8 trên 3.127 tức 0,26% và 6 trên 1.228 TLSH (không tăng ca nhầm nào), trong khi độ nhạy mồi URI/QR nhảy từ 34,57% lên 79,84% (776 trên 972), độ nhạy tổng đạt 891 trên 1.303 tức 68,38% (60,00% hậu 2022), ROC-AUC tăng từ 0,8060 lên 0,9126 và PR-AUC đạt 0,9267 tại Bảng 23 và Bảng C.5 ạ."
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
    "intuitionVi": "Hiểu gốc: Ta huấn luyện bằng nhãn cấp tệp chứ không gắn nhãn từng nút, mà tầng đọc ra có hai đường song song là trung bình có trọng số và lấy cực đại. Ba hạt giống 42, 44, 45 chiếu trọng số lớn nhất thẳng vào nút độc; hạt giống 46 chiếu vào nút gốc Catalog ngay sát trên nút độc; riêng hạt giống 43 đẩy nút độc đi đường cực đại và dùng trọng số gom nền sạch khiến nút độc mang giá trị nhỏ nhất. Ta chỉ mở tập xác thực chọn chế độ một lần trước khi khóa nên hoàn toàn không rò rỉ tập kiểm thử.",
    "segments": [
      {
        "en": "Zero test leakage occurs, because the held-out test split is never inspected when choosing the readout mode.",
        "vi": "Dạ hoàn toàn không có rò rỉ tập kiểm thử, vì quá trình chọn chế độ đọc tuyệt đối không chạm tới bất kỳ tệp nào thuộc tập kiểm thử ạ."
      },
      {
        "en": "During training, we supervise only document-level binary labels, while our readout layer combines attention-weighted pooling with channel-wise max pooling. Because linear projections permit sign symmetries, seeds 42, 44, and 45 place peak attention directly on the trigger node while seed 46 peaks one step above on Catalog. Meanwhile, seed 43 routes trigger spikes through max pooling and uses the attention gate to pool benign background.",
        "vi": "Trong lúc huấn luyện, chúng ta chỉ giám sát bằng nhãn nhị phân cấp tài liệu, còn tầng đọc ra kết hợp song song nhánh gộp trung bình theo trọng số chú ý với nhánh lấy cực đại theo kênh. Do tính đối xứng dấu của phép chiếu tuyến tính, hạt giống 42, 44 và 45 đặt đỉnh chú ý thẳng vào nút kích hoạt còn hạt giống 46 đặt ở nút gốc Catalog ngay phía trên. Trong khi đó, hạt giống 43 đẩy xung kích hoạt qua nhánh cực đại và dùng cổng chú ý để gom nền sạch."
      },
      {
        "en": "We select among four fixed one-pass readout modes exclusively on the 2,154-file validation split with zero retraining. That lifts five-seed mean Hit at 1 from 58.52 to 88.70 percent internally and 96.67 percent on live multi-sink PDFs, while we transparently report seed 43's sensitivity under 100-branch grafting in Table 20.",
        "vi": "Chúng ta chỉ sử dụng duy nhất tập xác thực 2.154 tệp để chọn sẵn một trong bốn chế độ đọc cố định mà không huấn luyện lại. Nhờ đó tỷ lệ trúng đích đầu tiên trung bình năm hạt giống tăng từ 58,52% lên 88,70% nội bộ và đạt 96,67% trên tệp PDF thực đa đích, đồng thời báo cáo cũng ghi nhận trung thực độ nhạy dấu của hạt giống 43 khi ghép 100 nhánh tại Bảng 20 ạ."
      }
    ]
  },
  {
    "id": "q3",
    "code": "Q3",
    "thesisPdfPage": 80,
    "refLabel": "Appendix A · Table A.6 & Alg. D.2",
    "questionEn": "Without a per-node language model like PDFObj2Vec, how do 23 structural vertex features distinguish benign app.alert() scripts from scriptless phishing URIs or QR lures?",
    "questionVi": "Không chạy mô hình ngôn ngữ trên từng nút như PDFObj2Vec, làm sao 23 đặc trưng cấu trúc đỉnh phân biệt được hàm app.alert() lành tính với link lừa đảo hay mã QR không có script?",
    "intuitionVi": "Hiểu gốc: Không cần đem mô hình ngôn ngữ lớn đọc từng phông chữ hay trang giấy. Ta rút gọn 28 dấu hiệu ngữ nghĩa cấp tài liệu gồm cây cú pháp AST của JS và XFA, 36 đặc trưng từ vựng URL, mã QR và độ lệch giữa các bộ đọc rồi cho đối chiếu chéo với đồ thị chỉ trong 1,66 mili-giây. Khi 22 kênh sự kiện đầu bằng 0, mặt nạ chuẩn L1 ngắt nhánh này về đúng 0 tuyệt đối.",
    "segments": [
      {
        "en": "Running a language model over every PDF object spends most CPU time encoding passive fonts and page coordinates. Instead, we keep vertex features compact at 23 structural dimensions and pair them with our 28-D semantic evidence vector through cross-attention, keeping ONNX forward time at 1.66 milliseconds.",
        "vi": "Dạ, việc chạy mô hình ngôn ngữ trên từng đối tượng PDF sẽ lãng phí phần lớn thời gian CPU cho các phông chữ và tọa độ trang thụ động. Thay vào đó, đề tài giữ đặc trưng đỉnh gọn ở 23 chiều cấu trúc và ghép nối với vector bằng chứng ngữ nghĩa 28 chiều qua cơ chế chú ý chéo, giữ thời gian suy luận ONNX ở mức 1,66 mili-giây."
      },
      {
        "en": "When a document contains harmless utility scripts such as a simple app.alert dialog or layout-only XFA forms, the AST channels in our 28-D vector stay low-risk. Cross-attention with the surrounding graph therefore keeps predicted probability near zero, yielding zero false positives on our benign script verification fixtures.",
        "vi": "Khi tài liệu chứa đoạn mã tiện ích hiền lành như hộp thoại app.alert đơn giản hoặc biểu mẫu XFA thuần bố cục, các kênh cây cú pháp AST trong vector 28 chiều ghi nhận rủi ro thấp. Nhờ đối chiếu chéo với ngữ cảnh đồ thị, xác suất dự đoán vẫn sát không và không gây báo nhầm nào trên bộ tệp kịch bản lành tính."
      },
      {
        "en": "Conversely, scriptless phishing links and embedded QR lures activate our 36-feature lexical URI scorer and lure-context channels, catching all 37 out of 37 controlled real threats and lifting wild recall up to 7.69 times. Whenever active event channels 0 through 21 have zero L1 norm, our branchless mask guarantees exact floating-point structural identity, as specified in Table A.6 and Algorithm D.2.",
        "vi": "Ngược lại, các đường link lừa đảo không script và mã QR nhúng sẽ kích hoạt bộ chấm điểm từ vựng URL 36 đặc trưng cùng các kênh ngữ cảnh mồi nhử, bắt trọn 37 trên 37 mối đe dọa đối chứng thực tế và nâng độ nhạy trên mã độc thực tế lên tới 7,69 lần. Khi 22 kênh sự kiện hoạt động từ 0 đến 21 đều bằng không, mặt nạ chuẩn L1 khóa nhánh này về không tuyệt đối để bảo toàn nguyên vẹn điểm cấu trúc theo Bảng A.6 và Thuật toán D.2 ạ."
      }
    ]
  },
  {
    "id": "q4",
    "code": "Q4",
    "thesisPdfPage": 86,
    "refLabel": "Appendix B · Algs. B.1/B.3 & Table C.2",
    "questionEn": "Why does PDF-TransGraph hold 216/218 (99.08%) recall at B = 100 while Tabular MLP drops to 26.15%, yet still lose one boundary graph instead of achieving 100% algebraic invariance?",
    "questionVi": "Vì sao PDF-TransGraph giữ được 216/218 (99,08%) ở B = 100 trong khi Tabular MLP rớt xuống 26,15%, nhưng vẫn hụt một đồ thị sát biên thay vì đạt bất biến đại số 100%?",
    "intuitionVi": "Hiểu gốc: Giữ vững 99,08% nhờ ba cơ chế: vùng nón 8 bước Action-IR bỏ qua trang sạch ở xa, thiên lệch đường đi ngắn nhất giữ khoảng cách 1 đến 2 bước từ Catalog tới Script, và hàm phạt L_mono phạt khi xác suất tụt lúc ghép nhánh. Hụt đúng một mẫu sát biên vì hàm Softmax vẫn chuẩn hóa trên toàn bộ 200 đỉnh và nhánh tệp 29 chiều thấy tổng số trang tăng. Muốn bất biến đại số 100% cần mặt nạ âm vô cực cứng ngoài vùng nón như đã nêu ở Hướng phát triển.",
    "segments": [
      {
        "en": "Three mechanisms work together to maintain 99.08 percent recall on grafted graphs and 25 out of 25 on live byte-grafted PDFs. Action-IR isolates the 8-hop causal cone around active sinks, shortest-path attention biases keep the short Catalog-to-Script distance invariant, and our asymmetric monotonicity penalty discourages score drops during grafting.",
        "vi": "Dạ có ba cơ chế phối hợp giữ vững 99,08% độ nhạy trên đồ thị ghép nhánh và 25 trên 25 trên tệp PDF ghép byte thật: Action-IR cô lập vùng nón 8 bước quanh đích kích hoạt, thiên lệch đường đi ngắn nhất giữ bất biến khoảng cách ngắn từ Catalog tới Script, và hàm phạt đơn điệu bất đối xứng ngăn điểm rủi ro bị tụt khi ghép thêm trang sạch."
      },
      {
        "en": "One borderline graph shifts from 217 to 216 at seed 42's operating threshold because Softmax attention still normalizes over all retained vertices up to 200, while the 29-D file branch observes larger page and object counts. At the matched 0.5 percent false positive threshold, the five-seed mean reaches 99.63 percent, achieving 218 out of 218 on seeds 43 and 45.",
        "vi": "Có đúng một đồ thị sát biên dịch chuyển từ 217 xuống 216 tại ngưỡng vận hành của hạt giống 42 là do hàm Softmax trong lớp chú ý vẫn chuẩn hóa mẫu số trên tối đa 200 đỉnh, đồng thời nhánh tệp 29 chiều ghi nhận tổng số trang và đối tượng tăng lên. Tại ngưỡng đối sánh 0,5% báo động giả, trung bình năm hạt giống đạt 99,63%, trong đó hạt giống 43 và 45 bắt đủ 218 trên 218."
      },
      {
        "en": "Strict 100 percent algebraic invariance would require hard negative-infinity attention masks outside the causal cone combined with non-negative weights on additive count features, which we explicitly outline as Future Work in Part 3.",
        "vi": "Để đạt tính bất biến đại số tuyệt đối 100% thì cần áp mặt nạ chú ý âm vô cực cứng bên ngoài vùng nón kết hợp ràng buộc trọng số không âm cho các đặc trưng đếm cộng dồn, và đây chính là hướng phát triển cụ thể mà đề tài đã đề xuất ở Phần 3 ạ."
      }
    ]
  },
  {
    "id": "q5",
    "code": "Q5",
    "thesisPdfPage": 43,
    "refLabel": "Chapter 2 · Table 6 & Chapter 3 · Table 15",
    "questionEn": "Why did zero-padded attachment augmentation trigger 10/10 false positives on arXiv LaTeX bundles, and how did empirical bootstrapping reduce that to 0/10?",
    "questionVi": "Tại sao kỹ thuật tăng cường đỉnh đính kèm toàn số 0 lại gây báo nhầm 10/10 gói bài báo LaTeX arXiv, và lấy mẫu thực nghiệm đã đưa con số này về 0/10 như thế nào?",
    "intuitionVi": "Hiểu gốc: Cách cũ cắm hình nộm toàn số không vào cạnh hành động mã 5 nối từ Catalog. Thực tế bài báo arXiv là tệp .tex và .bib có kích thước thật nối qua cạnh tham chiếu thường mã 7. Khi chuyển sang lấy mẫu trực tiếp từ đúng 236 đỉnh đính kèm sạch có thật nối đúng cạnh mã 7, sự lệch phân phối biến mất hoàn toàn và báo nhầm rớt từ 10 về 0.",
    "segments": [
      {
        "en": "Scientific LaTeX bundles from arXiv embed real source and bibliography files as filespec vertices of type 7. Across our fixed training split, all 236 real benign filespec vertices connect via generic reference links carrying edge code 7.",
        "vi": "Dạ các gói bài báo LaTeX từ arXiv nhúng tệp mã nguồn và tài liệu tham khảo thật dưới dạng đỉnh filespec loại 7. Trong tập huấn luyện cố định của đề tài, cả 236 đỉnh filespec lành tính có thật đều liên kết qua cạnh tham chiếu chung mang mã 7."
      },
      {
        "en": "Our initial zero-padded augmentation mistakenly appended synthetic all-zero vectors over action edges of code 5 directly from the Catalog. That distribution mismatch inadvertently taught the network to treat genuine non-zero attachments on code-7 edges as anomalous.",
        "vi": "Cách tăng cường toàn số không ban đầu lại gắn các vector giả rỗng qua cạnh hành động mã 5 nối thẳng từ Catalog. Sự lệch phân phối đó vô tình dạy mạng coi những tệp đính kèm thật khác không nằm trên cạnh mã 7 là bất thường."
      },
      {
        "en": "Instead, we sampled with replacement from those exact 236 real benign filespec vectors over code-7 edges. That removed the mismatch completely and cut arXiv false alarms from 10 down to 0 with zero added parameters, as reported in Tables 6 and 15.",
        "vi": "Thay vào đó, chúng ta lấy mẫu có hoàn lại trực tiếp từ đúng 236 vector filespec lành tính có thật trên cạnh mã 7. Cách làm này xóa bỏ hoàn toàn sự lệch phân phối và hạ báo nhầm arXiv từ 10 về 0 mà không tăng thêm tham số nào như trình bày tại Bảng 6 và Bảng 15 ạ."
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
    "intuitionVi": "Hiểu gốc: Temperature Scaling hiệu chỉnh thang đo xác suất trên dữ liệu quen nhưng vẫn xuất một con số đơn ép phải phán sạch hoặc độc. Mondrian Conformal cấp bảo đảm trần sai số hữu hạn 1% riêng cho mỗi lớp và mở quyền từ chối phán bừa qua tập hai nhãn hoặc tập rỗng khi gặp tệp mập mờ hay trượt phân phối.",
    "segments": [
      {
        "en": "Temperature Scaling and Mondrian Conformal address two distinct operational requirements. Temperature Scaling aligns average predicted probabilities with empirical accuracy on in-distribution data, yet it still emits a single point score that forces a hard binary decision even on unfamiliar documents.",
        "vi": "Dạ Temperature Scaling và Mondrian Conformal giải quyết hai bài toán vận hành khác nhau ạ. Temperature Scaling giúp xác suất dự đoán khớp với tần suất thực tế trên dữ liệu quen phân phối, nhưng nó vẫn chỉ xuất một giá trị điểm và buộc hệ thống phải cắt ngưỡng nhị phân ngay cả trên tài liệu lạ."
      },
      {
        "en": "By contrast, class-conditional Mondrian Conformal provides finite-sample 1 percent error guarantees separately for benign and malicious classes. It also gives the gateway a principled way to abstain through a two-label set on boundary ambiguity or an empty set under out-of-distribution drift.",
        "vi": "Ngược lại, Mondrian Conformal theo từng lớp cung cấp bảo đảm sai số mẫu hữu hạn 1% độc lập cho cả lớp lành tính lẫn lớp độc hại. Cơ chế này còn cho phép cổng mạng từ chối phán đoán vội thông qua tập hai nhãn khi tệp nằm sát ranh giới hoặc tập rỗng khi phát hiện trượt phân phối."
      },
      {
        "en": "Empirically, it routes difficult edge cases and 29 shifted wild malware clusters safely to abstention while reaching 100 percent accuracy across all 1,980 internal singletons. It also certifies 99.63 percent of 3,558 external benign PDFs with just 0.20 percent malicious singletons. Meanwhile, our 2020 to 2026 wild audit shows that triggerless drift breaks exchangeability and motivates periodic recalibration in Table 23 and Table C.1.",
        "vi": "Về mặt thực nghiệm, tầng này đẩy an toàn các tệp kiểm thử biên khó và 29 cụm mã độc lệch phân phối sang tập rỗng, đồng thời đạt độ chính xác 100% trên toàn bộ 1.980 phán quyết đơn trị nội bộ. Nó cũng chứng nhận sạch 99,63% trên 3.558 tệp ngoài nguồn với chỉ 0,20% đơn trị độc, trong khi đợt kiểm định 2020 đến 2026 chỉ ra trung thực rằng trượt phân phối không khóa thực thi làm gãy giả định hoán đổi và cần hiệu chuẩn lại định kỳ tại Bảng 23 và Bảng C.1 ạ."
      }
    ]
  },
  {
    "id": "q7",
    "code": "Q7",
    "thesisPdfPage": 81,
    "refLabel": "Chapter 3 · Table 17 & Algs. B.1/B.2",
    "questionEn": "What happens if an attacker corrupts the XRef table or crafts malformed PDF syntax so parsers cannot construct an object graph?",
    "questionVi": "Điều gì xảy ra nếu kẻ tấn công cố tình phá hỏng bảng mục lục XRef hoặc tạo cú pháp PDF lỗi khiến bộ đọc không dựng được đồ thị đối tượng?",
    "intuitionVi": "Hiểu gốc: Bộ trích xuất Bước 1 và 2 chiếm 97,35% thời gian quét cốt lõi và có ba tầng bảo vệ: ba bộ đọc pypdf, QPDF, MuPDF chạy dưới trần 45 giây và 1.536 MiB RAM không bao giờ sập tiến trình; khi hỏng đồ thị, mặt nạ khả dụng tự chuyển 100% sang nhánh 29 đặc trưng tệp đã bỏ cờ lỗi parser; và ở Bảng 17 khi ẩn sạch cả hai nhánh đồ thị kèm nhiễu, mô hình vẫn bắt 217 trên 219 mẫu độc.",
    "segments": [
      {
        "en": "Our scanner neither crashes nor turns blind, because three resilience layers protect extraction and scoring end to end.",
        "vi": "Dạ hệ thống hoàn toàn không bị sập và cũng không bị mù, nhờ có ba tầng bảo vệ nối tiếp nhau từ khâu trích xuất tới khâu chấm điểm ạ."
      },
      {
        "en": "First, our bounded differential extractor, which represents 97.35 percent of core runtime, runs pypdf, QPDF, and MuPDF in memory under 45-second and 1,536-megabyte limits. It unpacks object streams, hex escapes, multiple EOF revisions, and eight-hop container contractions, classifying malformed files cleanly as partial or failed with zero crashes while logging parser disagreements as evasion evidence.",
        "vi": "Thứ nhất, bộ trích xuất đối chiếu có giới hạn, vốn chiếm 97,35% thời gian xử lý cốt lõi, chạy đồng thời pypdf, QPDF và MuPDF trong RAM dưới trần 45 giây và 1.536 megabyte. Nó giải nén luồng đối tượng, chuỗi hex, nhiều phiên bản nối đuôi và rút gọn khung chứa 8 bước, phân loại cú pháp lỗi thành trạng thái một phần hoặc lỗi an toàn không sập tiến trình đồng thời ghi độ vênh giữa các bộ đọc làm bằng chứng lẩn tránh."
      },
      {
        "en": "Second, whenever graph construction fails, our availability mask zeros out both graph and Action-IR gates and routes 100 percent of scoring to the 29-D file branch, which excludes parser-error flags to prevent shortcut bias. In Table 17, withholding both graph channels under noise still catches 217 out of 219 threats, or 99.09 percent, with zero worker crashes across all 42,875 internal, 3,127 archive, and 1,600 wild MalwareBazaar PDFs.",
        "vi": "Thứ hai, khi không thể dựng đồ thị, mặt nạ khả dụng lập tức khóa cổng đồ thị cùng Action-IR để chuyển 100% quyết định sang nhánh 29 đặc trưng tệp vốn đã loại bỏ cờ lỗi bộ đọc nhằm tránh học lối tắt. Tại Bảng 17, ngay cả khi che khuất đồng thời cả hai nhánh đồ thị kèm nhiễu, mô hình vẫn bắt được 217 trên 219 mẫu độc đạt 99,09%, và ghi nhận không một ca sập tiến trình nào trên cả 42.875 tệp nội bộ, 3.127 tệp kho sạch lẫn 1.600 tệp mã độc MalwareBazaar ạ."
      }
    ]
  },
  {
    "id": "q8",
    "code": "Q8",
    "thesisPdfPage": 86,
    "refLabel": "Appendix A · Table A.6 & Table C.3",
    "questionEn": "Why eliminate external static rule overrides (policy fusion), and how did that change affect false alarms across the 3,127-PDF archive scan?",
    "questionVi": "Vì sao đề tài loại bỏ hoàn toàn tầng luật tĩnh ghi đè bên ngoài, và thay đổi này tác động thế nào lên tỷ lệ báo nhầm của đợt quét 3.127 tệp lưu trữ?",
    "intuitionVi": "Hiểu gốc: Luật if-else đứng ngoài hay tự ý phủ quyết kết quả đúng của mạng nơ-ron trên tài liệu tiêu chuẩn sạch như RFC hay bài báo LaTeX (sai 385 tệp thô, gọt thêm bốn bộ lọc vẫn sai 25 tệp và mâu thuẫn với Conformal). Khi đưa 28 dấu hiệu vào tầng chú ý chéo bên trong mô hình, mọi mâu thuẫn biến mất và báo nhầm hạ xuống còn đúng 7 trên 3.127 tệp.",
    "segments": [
      {
        "en": "Across our 3,127 raw archive PDFs from RFC Editor, arXiv, NIST, NASA, the Federal Register, and the U.S. Copyright Office, raw external static rules caused 385 false alarms. Clean technical standards frequently print example IP addresses and bundle source files.",
        "vi": "Dạ trên 3.127 tệp PDF lưu trữ gốc từ RFC Editor, arXiv, NIST, NASA, Công báo Liên bang và Văn phòng Bản quyền Hoa Kỳ, bộ luật tĩnh bên ngoài dạng thô gây tới 385 ca báo động giả. Nguyên nhân là các tài liệu tiêu chuẩn sạch thường in địa chỉ IP minh họa và đính kèm tệp mã nguồn."
      },
      {
        "en": "Even after adding four context filters, external overrides still overruled correct neural predictions on 25 clean files and contradicted our Mondrian Conformal sets.",
        "vi": "Ngay cả sau khi bổ sung bốn bộ lọc ngữ cảnh, luật ghi đè bên ngoài vẫn phủ quyết nhầm dự đoán đúng của mạng nơ-ron trên 25 tệp sạch và mâu thuẫn trực tiếp với tập chứng nhận Mondrian Conformal."
      },
      {
        "en": "Moving all 28 curated semantic cues inside PDF-TransGraph's cross-attention removed every heuristic override, leaving bypasses strictly for opaque password-locked files. Benign false positives fell another 72 percent to 7 out of 3,127 files, or 0.22 percent, with zero Conformal contradictions. Live verification stayed at 68 out of 68 alongside 100 percent wild active-trigger recall in Table C.3.",
        "vi": "Khi đưa toàn bộ 28 dấu hiệu ngữ nghĩa vào tầng chú ý chéo bên trong PDF-TransGraph, hệ thống loại bỏ hoàn toàn ghi đè cảm tính và chỉ giữ đường rẽ riêng cho tệp khóa mật khẩu không thể đọc. Báo nhầm sạch giảm thêm 72% xuống còn 7 trên 3.127 tệp tức 0,22% mà không còn mâu thuẫn Conformal nào. Độ chính xác đối chứng thực tế vẫn giữ trọn 68 trên 68 cùng 100% độ nhạy khóa kích hoạt trên mã độc thực tế tại Bảng C.3 ạ."
      }
    ]
  },
  {
    "id": "q9",
    "code": "Q9",
    "thesisPdfPage": 84,
    "refLabel": "Appendix B · Alg. B.4 & Table C.4",
    "questionEn": "Why perform surgical in-place pikepdf CDR instead of rasterizing PDF pages into flat images?",
    "questionVi": "Vì sao mô-đun CDR thực hiện phẫu thuật tại chỗ bằng pikepdf thay vì chuyển toàn bộ trang PDF sang ảnh phẳng?",
    "intuitionVi": "Hiểu gốc: Biến trang thành ảnh giống photocopy cuốn sách nên mất khả năng bôi đen, mất tìm kiếm Ctrl+F, nhòe chữ vector và phình dung lượng. Phẫu thuật pikepdf giữ nguyên văn bản, phông chữ và độ giống hình ảnh SSIM 1,00, đồng thời giữ độ an toàn tương đương nhờ cổng hậu kiểm đóng an toàn soi lại phông, ảnh, mã QR và quét AI độc lập lần hai.",
    "segments": [
      {
        "en": "Rasterizing PDF pages into flat bitmaps destroys selectable and searchable text, degrades vector typography, breaks internal links, and inflates file sizes.",
        "vi": "Dạ việc chuyển trang PDF sang ảnh bitmap phẳng sẽ phá hủy hoàn toàn văn bản có thể bôi đen hay tìm kiếm, làm giảm độ sắc nét chữ vector, hỏng liên kết nội bộ và làm phình to dung lượng tệp."
      },
      {
        "en": "Instead, our surgical pikepdf engine mutates the original byte stream in place under strict container budgets. It strips only executable keys such as OpenAction, JavaScript, XFA, Launch, GoToR, 3D, and deceptive URIs while keeping page content and fonts intact at roughly 99 percent byte retention and SSIM 1.00.",
        "vi": "Thay vì vậy, mô-đun pikepdf của đề tài phẫu thuật trực tiếp trên luồng byte gốc dưới ngân sách duyệt khung chứa nghiêm ngặt. Nó chỉ gỡ bỏ các khóa thực thi như OpenAction, JavaScript, XFA, Launch, GoToR, 3D và link URI lừa đảo trong khi giữ nguyên nội dung trang cùng phông chữ với khoảng 99% dung lượng gốc và SSIM bằng 1,00."
      },
      {
        "en": "To match the safety assurance of image flattening, we enforce a fail-closed post-CDR gate. Every cleaned file undergoes font, JBIG2 and JPX codec, polyglot, and QR reinspection plus a fresh stateless neural rescan that must certify singleton benign before release; otherwise it is quarantined automatically under Algorithm B.4.",
        "vi": "Để bảo đảm mức an toàn tương đương hướng phẳng hóa ảnh, hệ thống áp đặt cổng hậu kiểm đóng an toàn. Mọi tệp sau làm sạch đều phải qua bước soi lại phông chữ, bộ giải mã ảnh JBIG2 và JPX, cấu trúc tệp ghép cùng mã QR, cộng thêm một lượt quét mạng nơ-ron độc lập phải chứng nhận tập đơn lành tính mới cho giao trả, nếu không sẽ tự động cách ly theo Thuật toán B.4 ạ."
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
    "intuitionVi": "Hiểu gốc: Toàn bộ gói thực thi được thiết kế riêng cho máy chủ chỉ có CPU và không cần cài PyTorch nặng hàng GB. Cả ba tệp ONNX gộp lại chỉ 7,62 MiB, thêm 22,33 MiB RAM, phần AI tốn 3,87 mili-giây, quét thư sạch mất khoảng 145 mili-giây và đạt trên 18.000 tệp mỗi giờ trên bốn luồng CPU.",
    "segments": [
      {
        "en": "Yes, our production package is built specifically for commodity CPU gateways with zero GPU and zero PyTorch runtime dependency.",
        "vi": "Dạ hoàn toàn có thể triển khai trực tiếp ạ, vì gói vận hành được thiết kế chuyên biệt cho cổng thư chỉ có CPU phổ thông, không yêu cầu GPU hay thư viện PyTorch nặng nề."
      },
      {
        "en": "Measured on an Intel Core i5-14400F CPU, all three ONNX models total just 7.62 megabytes on disk, cold-load in 178.8 milliseconds, and add only 22.33 megabytes of RAM. Backbone inference takes 1.662 milliseconds, while all three models plus Conformal take 3.87 milliseconds, or 2.65 percent of core scan time.",
        "vi": "Đo thực tế trên CPU Intel Core i5-14400F, cả ba mô hình ONNX chỉ nặng 7,62 megabyte trên đĩa, khởi nạp lạnh trong 178,8 mili-giây và tăng thêm 22,33 megabyte RAM. Lượt suy luận mạng chính tốn 1,662 mili-giây, còn cả ba mô hình kèm Conformal chỉ mất 3,87 mili-giây tức 2,65% thời gian quét cốt lõi."
      },
      {
        "en": "End-to-end median latency is 134.4 milliseconds in our SDK, 144.6 milliseconds on clean email traffic, and 418.5 milliseconds for full surgical CDR plus rescanning. Across four CPU workers, the pipeline sustains 5.03 PDFs per second, or over 18,000 documents per hour, as detailed in Tables 22 and 23.",
        "vi": "Độ trễ trung vị đầu-cuối đạt 134,4 mili-giây trên SDK, 144,6 mili-giây cho luồng thư sạch và 418,5 mili-giây cho trọn bước phẫu thuật CDR kèm quét lại. Trên bốn luồng CPU, quy trình duy trì thông lượng 5,03 tệp mỗi giây tức hơn 18.000 tài liệu mỗi giờ theo Bảng 22 và Bảng 23 ạ."
      }
    ]
  },
  {
    "id": "q11",
    "code": "Q11",
    "thesisPdfPage": 38,
    "refLabel": "Sec. 1.2.4, Sec. 2.4.1 & Sec. 3.6.4",
    "questionEn": "Why design a compact 959,992-parameter, 3.60 MiB ONNX Graph Transformer instead of running a larger pretrained Transformer or language model on every PDF object?",
    "questionVi": "Vì sao đề tài thiết kế Graph Transformer gọn 959.992 tham số nặng 3,60 MiB thay vì dùng một mô hình Transformer lớn hoặc mô hình ngôn ngữ tiền huấn luyện trên từng đối tượng PDF?",
    "intuitionVi": "Hiểu gốc: Đây là sự đánh đổi kỹ thuật có chủ đích giữa độ chính xác và ngân sách cổng mạng. Hơn 90% đối tượng trong PDF là phông chữ, hệ màu và tọa độ dàn trang thụ động không thể kích hoạt mã; dùng mô hình ngôn ngữ lớn đọc từng đối tượng tốn hàng trăm mili-giây CPU hoặc bắt buộc có GPU, trong khi mạng gọn chưa tới một triệu tham số đã đạt F1 0,9993 và PR-AUC 0,999999 trong 1,66 mili-giây.",
    "segments": [
      {
        "en": "This design reflects a deliberate trade-off between detection accuracy and the strict latency budgets of inline security gateways.",
        "vi": "Dạ thiết kế này thể hiện sự đánh đổi kỹ thuật có chủ đích giữa độ chính xác phát hiện và ngân sách độ trễ nghiêm ngặt của các cổng bảo mật trực tuyến ạ."
      },
      {
        "en": "In a typical PDF, over 90 percent of indirect objects are passive fonts, color spaces, and layout streams that can never trigger execution. Running a pretrained language model over every node, as in PDFObj2Vec, spends hundreds of CPU milliseconds on passive layout without preventing structural dilution.",
        "vi": "Trong một tệp PDF thông thường, hơn 90% đối tượng gián tiếp là phông chữ, hệ màu và luồng tọa độ dàn trang thụ động không bao giờ có khả năng thực thi mã. Chạy mô hình ngôn ngữ tiền huấn luyện lên từng đỉnh như PDFObj2Vec tiêu tốn hàng trăm mili-giây CPU cho phần bố cục đó mà vẫn không giải quyết triệt để vấn đề pha loãng cấu trúc."
      },
      {
        "en": "Our benchmarks confirm that pairing a compact 959,992-parameter Graphormer with 28-D AST, URI, and QR cross-attention achieves 0.9993 macro-F1 and 0.999999 PR-AUC while holding total neural scoring to 3.87 milliseconds inside a 7.62-megabyte CPU package.",
        "vi": "Kết quả thực nghiệm khẳng định việc kết hợp Graphormer gọn 959.992 tham số với chú ý chéo 28 chiều từ AST, URI và mã QR đã đạt F1 vĩ mô 0,9993 cùng PR-AUC 0,999999, trong khi gói gọn toàn bộ phần suy luận nơ-ron trong 3,87 mili-giây và gói triển khai CPU 7,62 megabyte ạ."
      }
    ]
  },
  {
    "id": "q12",
    "code": "Q12",
    "thesisPdfPage": 87,
    "refLabel": "Appendix C · Table C.5 & Live Terminal",
    "questionEn": "How can the Committee verify that all five-seed runs and the air-gapped 3,127-PDF benign and 1,600-PDF wild malware scans were genuinely executed rather than estimated?",
    "questionVi": "Hội đồng có thể kiểm chứng bằng cách nào rằng toàn bộ kết quả 5 hạt giống cùng hai đợt quét ngắt mạng 3.127 PDF sạch và 1.600 PDF mã độc đều được chạy thật chứ không phải ước lượng?",
    "intuitionVi": "Hiểu gốc: Mọi bảng số liệu và biểu đồ trong luận văn đều do mã Python sinh trực tiếp từ các thư mục nhật ký JSON bất biến trong reports/experiments/, khóa mã băm SHA-256 đủ 64 ký tự tại Bảng C.5. Cả đợt quét 3.127 sạch, 1.600 độc và 4.727 tệp trích xuất OCR tầng 2 trên REMnux đều có biên nhận vmware.log chứng minh 0 kết nối mạng trong suốt quá trình chạy.",
    "segments": [
      {
        "en": "Every quantitative table and chart in our thesis is generated programmatically from immutable JSON experiment directories under reports/experiments/, with each record indexed by its full 64-character SHA-256 digest in Appendix C, Table C.5.",
        "vi": "Dạ mọi bảng số liệu và biểu đồ trong luận văn đều được sinh tự động bằng mã nguồn từ các thư mục nhật ký thí nghiệm JSON bất biến trong reports/experiments/, kèm mã băm SHA-256 đủ 64 ký tự tại Phụ lục C, Bảng C.5 ạ."
      },
      {
        "en": "Furthermore, the 3,127-PDF benign archive scan, the 1,600-PDF 2020 to 2026 MalwareBazaar wild scan, and the 4,727-PDF Tier-2 visual/OCR extraction on REMnux all ran under hypervisor-verified offline cycles whose vmware.log receipts confirm zero virtual network connections during execution before exporting hashed JSON metrics.",
        "vi": "Hơn nữa, cả đợt quét 3.127 tệp sạch, đợt quét 1.600 tệp mã độc MalwareBazaar giai đoạn 2020 đến 2026 và đợt trích xuất ảnh cùng OCR tầng 2 cho 4.727 tệp trên máy ảo REMnux đều chạy trong chu trình cách ly có kiểm chứng tầng ảo hóa, với biên nhận vmware.log chứng minh không có bất kỳ kết nối mạng nào trước khi xuất tệp JSON khóa mã băm."
      },
      {
        "en": "We have the PowerShell terminal ready on the presentation laptop and can display the raw five-seed summary, all air-gapped REMnux JSON logs, the Tier-2 cascade metrics, and the CPU ONNX benchmark record live on screen whenever the Committee wishes.",
        "vi": "Em đã chuẩn bị sẵn cửa sổ PowerShell ngay trên máy thuyết trình và rất sẵn lòng mở trực tiếp tệp JSON tổng hợp 5 hạt giống, toàn bộ nhật ký quét cách ly trên REMnux, bảng số liệu tầng 2 cùng tệp đo hiệu năng CPU ONNX lên màn hình ngay khi Quý Thầy Cô trong Hội đồng yêu cầu đối chiếu ạ."
      }
    ]
  },
  {
    "id": "q13",
    "code": "Q13",
    "thesisPdfPage": 69,
    "refLabel": "Chapter 2 · Sec. 2.7 & Chapter 3 · Sec. 3.3.2, Table 23",
    "questionEn": "How does the optional Tier-2 ONNX OCR and hosted LLM cascade defend against prompt injection, hallucinations, and sandbox costs while keeping benign false alarms low?",
    "questionVi": "Tầng 2 tùy chọn kết hợp ONNX OCR và bộ định tuyến LLM phòng chống tiêm lệnh (prompt injection), ảo giác mô hình và tránh chi phí sandbox cồng kềnh bằng cách nào mà vẫn giữ báo nhầm sạch thấp?",
    "intuitionVi": "Hiểu gốc: Tầng 2 chỉ là lớp mở rộng mô-đun chạy chọn lọc sau tầng 1 đóng băng (92,20% tệp sạch thoát ngay ở tầng 1, chỉ 2,01% chạy OCR và 7,80% qua tầng 2 nên không cần sandbox nặng). Bốn rào chắn bảo vệ: (1) lọc ký tự điều khiển và bọc văn bản PDF/OCR trong khối dữ liệu khóa nonce ngẫu nhiên chống tiêm lệnh; (2) gọi không giữ phiên với JSON chuẩn và temperature bằng 0; (3) chỉ nâng mức độc khi độ tin cậy từ 0,88 trở lên VÀ có bằng chứng tĩnh khách quan đi kèm; (4) đóng an toàn về tầng 1 khi lỗi mạng hay quá hạn.",
    "segments": [
      {
        "en": "We designed Tier-2 strictly as an optional sandbox-free composability layer around our frozen Tier-1 ONNX backbone rather than replacing it. Because 92.20 percent of archive benign PDFs exit immediately on Tier-1 (only 2.01 percent trigger headless ONNX OCR and 7.80 percent reach Tier-2), gateways avoid spinning up heavy dynamic reader sandboxes or paying LLM latency on routine documents.",
        "vi": "Dạ đề tài thiết kế tầng 2 hoàn toàn là một lớp kết hợp tùy chọn không cần sandbox bọc ngoài lõi ONNX tầng 1 đóng băng chứ không thay thế tầng 1 ạ. Vì 92,20% tệp sạch thoát ngay ở tầng 1 (chỉ 2,01% cần chạy ONNX OCR và 7,80% qua tầng 2), cổng bảo mật không phải dựng sandbox trình đọc nặng nề hay chịu độ trễ LLM trên tài liệu thông thường."
      },
      {
        "en": "Four guardrails prevent prompt injection and hallucinated alerts: untrusted PDF text and OCR transcripts are stripped of control tokens and wrapped inside strict nonce-delimited data blocks with explicit ignore-instructions rules; every request runs session-free in structured JSON mode with temperature zero; promotions require at least 0.88 semantic confidence paired with objective static corroboration such as non-authoritative URLs, QR payloads, or embedded brand/callback cues; and any network, timeout, or schema failure fails closed to the frozen Tier-1 verdict.",
        "vi": "Bốn hàng rào bảo vệ ngăn chặn tiêm lệnh và ảo giác: văn bản PDF cùng kết quả OCR bị lọc ký tự điều khiển và bọc trong khối dữ liệu đánh dấu nonce ngẫu nhiên kèm chỉ thị bỏ qua mọi câu lệnh nằm bên trong tài liệu; mỗi yêu cầu chạy hoàn toàn không lưu phiên ở định dạng JSON có cấu trúc với temperature bằng không; việc nâng phán quyết bắt buộc độ tin cậy từ 0,88 trở lên đi kèm bằng chứng tĩnh khách quan như URL lạ, mã QR hay dấu hiệu ảnh mạo danh kèm số gọi lại; và mọi lỗi mạng, quá hạn hay sai lược đồ đều đóng an toàn về kết quả của tầng 1."
      },
      {
        "en": "Across all 4,727 real PDFs, this held benign FPR at 8 out of 3,127 (0.26 percent) and 6 out of 1,228 TLSH clusters (zero added false positives) while lifting wild recall to 891 out of 1,303 (68.38 percent, 0.9126 ROC-AUC) and catching a live triggerless bitmap TOAD invoice on Hugging Face Space in 3.07 seconds on CPU.",
        "vi": "Trên toàn bộ 4.727 tệp PDF thực tế, cơ chế này giữ báo nhầm sạch ở 8 trên 3.127 tức 0,26% và 6 trên 1.228 cụm TLSH (không tăng thêm ca báo nhầm nào), đồng thời nâng độ nhạy mã độc thực tế lên 891 trên 1.303 cụm đạt 68,38% với ROC-AUC 0,9126 và bắt trực tiếp mẫu hóa đơn ảnh lừa đảo không khóa kích hoạt trên Hugging Face Space trong 3,07 giây trên CPU ạ."
      }
    ]
  }
];
