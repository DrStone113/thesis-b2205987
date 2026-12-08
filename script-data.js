// Natural podium defense script (19 slides, 3 live demos, 12 Q&As) — v37 EN + VI
// Synced with BaoCao_LuanVan_B2205987_TheoHuongDanThay_v37_EN.pdf (95p) and Slide_BaoVe_..._v37_EN.pdf (19p)

export const SLIDE_SCRIPTS = [
  {
    "id": 1,
    "timeRange": "00:00 – 00:18",
    "targetSec": 18,
    "thesisPdfPage": 1,
    "thesisLabel": "Cover",
    "titleEn": "Official CTU Title Slide",
    "titleVi": "Trang bìa — Chào Hội đồng & Giới thiệu đề tài",
    "stageCueVi": "Đứng thẳng, nhìn Hội đồng gật đầu chào tự nhiên, nói rõ họ tên, MSSV, Thầy hướng dẫn và tên đề tài. Tuyệt đối KHÔNG đọc số liệu hay tên mô-đun ở bìa.",
    "intuitionVi": "Bìa slide chỉ để giới thiệu danh tính và tên đề tài thật đĩnh đạc, đúng phong thái bảo vệ mà Thầy Tuấn dặn — mọi con số hay phương pháp để dành đúng phần của nó phía sau.",
    "segments": [
      {
        "en": "Good afternoon, members of the Evaluation Committee, and my advisor, Dr. Thai Minh Tuan. My name is Thach Nguyen Khang, Student ID B2205987.",
        "vi": "Dạ em kính chào Quý Thầy Cô trong Hội đồng đánh giá luận văn và Thầy hướng dẫn TS. Thái Minh Tuấn. Em là Thạch Nguyễn Khang, mã số sinh viên B2205987."
      },
      {
        "en": "Today I am pleased to present my graduation thesis: Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs.",
        "vi": "Hôm nay em xin phép trình bày luận văn tốt nghiệp của mình với đề tài: Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng."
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
    "titleVi": "Bố cục bài nói (Lướt 1 câu dưới 5 giây)",
    "stageCueVi": "Đúng lời Thầy Tuấn dặn: chỉ nói đúng 1 câu lướt qua trong 4–5 giây rồi bấm sang Slide 3 ngay, KHÔNG liệt kê đọc từng ô.",
    "intuitionVi": "Khán giả và Hội đồng tự nhìn 5 ô trên màn hình rất nhanh; mình nói gọn 1 câu chuyển ý để dành toàn bộ thời gian cho nội dung chính.",
    "segments": [
      {
        "en": "Here is the outline of my presentation today. Let me start right away with the research problem.",
        "vi": "Dạ, đây là nội dung chính của buổi báo cáo hôm nay. Em xin đi ngay vào phần đặt vấn đề ạ."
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
    "stageCueVi": "Chỉ 2 ô trên bên phải trước (chậm khi mở file / pha loãng khi đếm phẳng), rồi chỉ vào đường mũi tên đỏ trên sơ đồ bên trái.",
    "intuitionVi": "Ví dụ đời sống: Hãy tưởng tượng kẻ gian nối 1 công tắc kích nổ ngay sau cửa chính, rồi xây thêm 100 căn phòng trống sạch sẽ bao quanh. Nếu bảo vệ chỉ tính tỷ lệ phòng sạch trên cả tòa nhà, thấy 99% sạch nên cho qua — nhưng nhìn sơ đồ đường dây điện có hướng, sợi dây nối từ cửa chính tới công tắc nổ vẫn nằm nguyên đó.",
    "segments": [
      {
        "en": "Most people picture a PDF like flat paper. Inside, though, a PDF is a wiring map of linked objects where normal pages sit beside auto-run actions, scripts, forms, and web links.",
        "vi": "Đa số mọi người hình dung file PDF giống một tờ giấy phẳng. Nhưng bên trong cấu trúc file, PDF lại giống một sơ đồ đường dây nối các đối tượng với nhau, nơi trang văn bản bình thường nằm ngay cạnh lệnh tự chạy, mã kịch bản, biểu mẫu và đường link."
      },
      {
        "en": "Opening every file in a viewer takes seconds and still misses static phishing links or QR traps. So fast scanners count keywords across the whole file.",
        "vi": "Nếu mở từng file trong trình đọc giả lập để theo dõi thì mất hàng giây mỗi file mà vẫn bỏ sót link lừa đảo hay mã QR tĩnh. Vì thế các bộ quét nhanh thường chỉ đếm từ khóa trên toàn bộ file."
      },
      {
        "en": "On the left, imagine hiding one trigger switch behind the front door, then adding a hundred clean pages around it. Global averages dilute until the file looks harmless, yet the directed path from Catalog to Action and Script never changes. We need a static way to keep those directed links intact.",
        "vi": "Nhìn sang sơ đồ bên trái, Quý Thầy Cô cứ hình dung kẻ tấn công giấu một công tắc kích hoạt sau cửa chính rồi chèn thêm cả trăm trang sạch xung quanh. Tỷ lệ trung bình toàn cục bị pha loãng khiến file trông vô hại, nhưng đường dây có hướng từ Catalog qua Action tới Script thì không hề đổi. Vì vậy ta cần một cách phân tích tĩnh giữ trọn được những đường nối có hướng đó."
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
    "titleVi": "Công trình liên quan: So sánh 5 hướng nghiên cứu (2016–2025)",
    "stageCueVi": "Không đọc từng ô dấu tích trong bảng; gom nhanh thành 3 nhóm từ trên xuống rồi quét ngang hàng tiêu đề chốt khoảng trống.",
    "intuitionVi": "Nhớ theo 3 thế hệ rất dễ thuộc: (1) Móc trình đọc lúc chạy -> quá chậm; (2) Làm phẳng thành cây/bảng -> mất liên kết chéo hoặc bị pha loãng; (3) Dùng đồ thị năm 2025 -> hoặc hay báo nhầm tài liệu đính kèm, hoặc nhét mô hình ngôn ngữ nặng lên từng đối tượng làm CPU chịu không nổi.",
    "segments": [
      {
        "en": "Before designing our system, I compared five detection families from 2016 to 2025.",
        "vi": "Trước khi thiết kế hệ thống, em đã đối chiếu năm nhóm hướng tiếp cận tiêu biểu từ năm 2016 đến 2025 trên bảng này."
      },
      {
        "en": "First, Carmony hooks Adobe Reader at runtime, taking seconds per file. Next, Chen uses flat tree paths and TRANSCENDENT adds conformal rejection, but both flatten the PDF and lose cross-references or dilute under extra pages.",
        "vi": "Đầu tiên, Carmony móc trực tiếp vào Adobe Reader lúc chạy nên tốn hàng giây mỗi file. Kế đến, Chen duyệt đường cây phẳng còn TRANSCENDENT bổ sung từ chối mẫu bất định, nhưng cả hai đều làm phẳng cấu trúc PDF nên mất tham chiếu chéo hoặc vẫn bị pha loãng khi chèn trang."
      },
      {
        "en": "In 2025, VAPD models normal graphs yet triggers false alarms on clean academic bundles, while PDFObj2Vec runs a heavy language model on every object, wasting CPU work on harmless fonts. Across all six columns, no prior method solves all five needs together on a standard CPU.",
        "vi": "Đến năm 2025, VAPD học đồ thị sạch nhưng lại dễ báo nhầm các gói bài báo có đính kèm hợp lệ, còn PDFObj2Vec chạy mô hình ngôn ngữ nặng lên từng đối tượng một nên tốn quá nhiều CPU cho phông chữ vô hại. Nhìn cả sáu cột, chưa có công trình nào giải quyết trọn gói cả năm yêu cầu cùng lúc trên CPU thường."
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
    "stageCueVi": "Chỉ lần lượt 3 thẻ RQ1, RQ2, RQ3 từ trái sang phải; nhấn rõ phạm vi tập trung vào chuỗi kích hoạt đồ thị và mồi nhử URI/QR tĩnh (không spoiler tên mô hình hay số liệu).",
    "intuitionVi": "Mẹo nhớ phạm vi và 3 câu hỏi cực gọn: Đề tài tập trung phát hiện tĩnh hai nhóm nguy cơ thấy được ngay từ luồng byte — chuỗi kích hoạt trên đồ thị đối tượng (JS, OpenAction, Launch, XFA, đính kèm) và mồi nhử URI/QR. RQ1 = Trích xuất & bắt bền khi bị ngụy trang 100 nhánh sạch; RQ2 = Tách bạch chuỗi độc & mồi nhử khỏi tệp đính kèm hợp pháp; RQ3 = Báo ca mơ hồ, chỉ đúng đối tượng độc và làm sạch giữ nguyên bố cục thật nhanh trên CPU thường.",
    "segments": [
      {
        "en": "Focusing statically on untrusted PDFs that embed executable object-graph trigger chains or byte-observable URI and QR lures, these gaps shape three research questions.",
        "vi": "Tập trung phân tích tĩnh trên các tệp PDF chưa tin cậy chứa chuỗi kích hoạt thực thi trên đồ thị đối tượng hoặc mồi nhử URI và mã QR quan sát được ở mức byte, những khoảng trống trên hình thành nên ba câu hỏi nghiên cứu của luận văn."
      },
      {
        "en": "First, RQ1: without opening or running the file, how can static extraction and modeling keep catching hidden triggers buried behind up to 100 grafted clean branches?",
        "vi": "Thứ nhất, RQ1 đặt câu hỏi: nếu không mở hay chạy tệp, làm sao khâu trích xuất và mô hình hóa tĩnh vẫn bắt ổn định các khóa kích hoạt bị giấu sau tới 100 nhánh sạch ghép thêm?"
      },
      {
        "en": "Second, RQ2: how can we separate real trigger chains and static lures from legitimate academic and office attachments while keeping false alarms very low?",
        "vi": "Thứ hai, RQ2 hỏi: làm sao phân biệt rạch ròi chuỗi kích hoạt thực thi và mồi nhử tĩnh với các tệp đính kèm hợp pháp trong tài liệu học thuật và hành chính để giữ báo động giả ở mức rất thấp?"
      },
      {
        "en": "Third, RQ3: how can one system flag uncertain files, pinpoint suspicious objects, and clean threats without breaking layout, all in milliseconds on a regular CPU?",
        "vi": "Và thứ ba, RQ3 hỏi: làm sao một hệ thống duy nhất vừa nhận biết được ca bất định, chỉ đúng đối tượng đáng ngờ, vừa làm sạch giữ nguyên bố cục chỉ trong vài mili-giây trên CPU phổ thông?"
      }
    ]
  },
  {
    "id": 6,
    "timeRange": "02:40 – 03:25",
    "targetSec": 45,
    "thesisPdfPage": 31,
    "thesisLabel": "Sec. 2.1 · p. 17",
    "titleEn": "Proposed System: Six-Stage Static Defense Pipeline",
    "titleVi": "Hệ thống đề xuất: Quy trình phòng vệ tĩnh 6 bước",
    "stageCueVi": "Trỏ theo sơ đồ luồng bên trái từ Bước (1) xuống Bước (6), mỗi cặp bước chỉ gói trong 1 câu ngắn.",
    "intuitionVi": "Ví dụ sân bay: Bước 1–2 là soi chiếu đa góc và tách 4 tờ hồ sơ; Bước 3–4 là ban giám khảo chấm điểm rủi ro và chỉ rõ chỗ nghi vấn; Bước 5 là chốt kiểm duyệt (chắc ăn mới cho qua, lấn cấn giữ lại kiểm tra); Bước 6 là tháo gỡ riêng phần nguy hiểm và trả hành lý nguyên vẹn.",
    "segments": [
      {
        "en": "To answer all three questions together, here is our six-stage static pipeline.",
        "vi": "Để giải quyết đồng thời cả ba câu hỏi trên, em thiết kế quy trình phòng vệ PDF tĩnh sáu bước như sơ đồ bên trái."
      },
      {
        "en": "In Stages 1 and 2, three parsers read the raw bytes in memory and build four compact static views. In Stage 3, our unified PDF-TransGraph model outputs one calibrated risk score with zero external rule overrides, plus object salience weights.",
        "vi": "Ở bước 1 và 2, ba bộ đọc phân tích thẳng luồng byte trong RAM để tạo bốn kênh dữ liệu tĩnh gọn nhẹ. Sang bước 3, mô hình hợp nhất PDF-TransGraph xuất ra một điểm rủi ro đã hiệu chuẩn mà không dùng luật ghi đè bên ngoài, đồng thời trả về trọng số chỉ vị trí đối tượng."
      },
      {
        "en": "In Stage 4, two parallel heads classify eight behavior families and score web links. In Stage 5, Mondrian Conformal certifies clear decisions or flags uncertain files. Finally, Stage 6 runs in-place cleaning across our Web UI, email filter, SDK, and REST API.",
        "vi": "Ở bước 4, hai đầu phụ chạy song song để phân loại tám nhóm hành vi và chấm điểm đường link. Bước 5 dùng Mondrian Conformal chứng nhận ca rõ ràng hoặc cảnh báo ca bất định. Cuối cùng, bước 6 thực hiện làm sạch tại chỗ tích hợp vào Web UI, cổng lọc thư, SDK và REST API."
      }
    ]
  },
  {
    "id": 7,
    "timeRange": "03:25 – 04:15",
    "targetSec": 50,
    "thesisPdfPage": 33,
    "thesisLabel": "Sec. 2.3.1 · p. 19",
    "titleEn": "Stages 1–2: Directed Object Graph & Conditional Causal Cone",
    "titleVi": "Bước 1–2: Đồ thị đối tượng có hướng & Vùng nón có điều kiện",
    "stageCueVi": "Chỉ so sánh hai khung (a) và (b) bên trái, sau đó nhấn vào thẻ giữa (Conditional Sink Set S).",
    "intuitionVi": "Ví dụ đời sống: Một chiếc kẹp giấy đính kèm trong bài báo khoa học giống như mang theo tập tài liệu nguồn — bản thân nó vô hại. Nó chỉ đáng nghi khi đi cùng một nút bấm tự động (action) hoặc đoạn mã (script). Luật có điều kiện này giúp bài báo sạch không bao giờ bị chụp mũ nhầm.",
    "segments": [
      {
        "en": "Looking closer at Stages 1 and 2, we cross-check pypdf, QPDF, and MuPDF in memory under strict time and RAM limits, keeping measured zeros distinct from missing values.",
        "vi": "Đi sâu vào bước 1 và 2, hệ thống không bao giờ tin một bộ đọc duy nhất mà đối chiếu chéo cả pypdf, QPDF và MuPDF ngay trong RAM dưới trần thời gian và bộ nhớ chặt chẽ, tách bạch hoàn toàn giá trị 0 đo được với giá trị bị thiếu."
      },
      {
        "en": "Each PDF becomes a directed graph of up to 200 priority objects with 9 vertex types and 8 edge codes, contracting hops up to 8 steps. One simple rule protects clean academic files: active sink set S always includes actions and scripts, but adds attachment nodes only when an action or script also exists.",
        "vi": "Mỗi tệp PDF được dựng thành đồ thị có hướng tối đa 200 đối tượng ưu tiên gồm 9 loại đỉnh và 8 mã cạnh, rút gọn đường dẫn tối đa 8 bước. Một quy tắc đơn giản nhưng rất quan trọng để bảo vệ bài báo sạch là: tập đích S luôn nhận các đỉnh action và script, nhưng chỉ nhận đỉnh đính kèm khi tệp có kèm ít nhất một action hoặc script."
      },
      {
        "en": "So clean papers bundling source files keep an empty sink set and trigger zero false cones. Together, this builds 29 file features, 23 node features, 24-D Action-IR, and 28-D AST, URI, and QR cues.",
        "vi": "Nhờ vậy các bài báo khoa học đính kèm mã nguồn thụ động sẽ giữ tập đích S rỗng và không bao giờ sinh vùng nón giả. Tổng hợp lại ta có bốn kênh gọn nhẹ: 29 đặc trưng tệp, 23 đặc trưng đỉnh, 24 chiều Action-IR và 28 chiều ngữ nghĩa AST, URI, QR."
      }
    ]
  },
  {
    "id": 8,
    "timeRange": "04:15 – 05:00",
    "targetSec": 45,
    "thesisPdfPage": 36,
    "thesisLabel": "Sec. 2.4.1 · p. 22",
    "titleEn": "Stages 3–4: Unified Four-Modality PDF-TransGraph",
    "titleVi": "Bước 3–4: Kiến trúc hợp nhất 4 kênh PDF-TransGraph",
    "stageCueVi": "Trỏ theo sơ đồ kiến trúc bên trái từ 3 nhánh trên cùng xuống tầng hợp nhất, chú ý chéo 28 chiều và đầu ra hiệu chuẩn.",
    "intuitionVi": "Ví dụ đời sống: Graphormer biết khoảng cách thực tế đi xuôi và đi ngược giữa hai phòng, nên dù người ta thêm 100 phòng trống ở hành lang khác, đường từ cửa chính tới công tắc kích nổ vẫn chỉ cách đúng 2 bước. Nhờ cổng trọng số w_i, mạng tự tô sáng nút đáng ngờ nhất ngay trong 1 lần chạy.",
    "segments": [
      {
        "en": "Those four views enter our unified PDF-TransGraph model, totaling under one million parameters in a single 3.60 MiB ONNX file.",
        "vi": "Bốn kênh dữ liệu đó đi vào mô hình hợp nhất PDF-TransGraph, chỉ gồm chưa tới một triệu tham số và đóng gói thành một tệp ONNX duy nhất nặng 3,60 MiB."
      },
      {
        "en": "Three Graphormer layers add forward, reverse, and edge-type distance biases into attention, keeping the short Catalog-to-Script path sharp even with a hundred added pages. At readout, combining an attention gate w_i with max-pooling lets us rank suspicious objects in one pass.",
        "vi": "Ba tầng Graphormer cộng trực tiếp thiên lệch khoảng cách xuôi, ngược và loại cạnh vào cơ chế chú ý, nhờ đó chuỗi ngắn từ Catalog tới Script luôn nổi bật dù có chèn thêm cả trăm trang sạch. Ở tầng đọc ra, việc ghép cổng trọng số w_i với max-pooling cho phép xếp hạng đối tượng đáng ngờ ngay trong một lượt chạy."
      },
      {
        "en": "Finally, a 28-D semantic cross-attention block fuses AST, URI, and QR cues cleanly without brittle rule overrides, preserving exact identity whenever active cues are absent.",
        "vi": "Cuối cùng, khối chú ý chéo ngữ nghĩa 28 chiều hòa trộn mượt mà các dấu hiệu AST, URI và mã QR vào mạng thay vì dùng luật if-else ghi đè dễ lỗi, đồng thời giữ nguyên tuyệt đối kết quả cấu trúc khi không có sự kiện ngữ nghĩa nào."
      }
    ]
  },
  {
    "id": 9,
    "timeRange": "05:00 – 05:50",
    "targetSec": 50,
    "thesisPdfPage": 41,
    "thesisLabel": "Sec. 2.4.2 & 2.6 · p. 27",
    "titleEn": "Stages 3–5: Two-Stage Training, Attachment Sampling & Conformal Gate",
    "titleVi": "Bước 3–5: Huấn luyện 2 giai đoạn, Lấy mẫu đính kèm & Cổng Mondrian",
    "stageCueVi": "Lướt từ trái sang phải theo 3 cột phương pháp: Huấn luyện -> Sửa lỗi lấy mẫu đính kèm -> Cổng bất định Mondrian.",
    "intuitionVi": "Ví dụ đời sống: Muốn dạy bảo vệ phân biệt cặp sách học sinh thật với ba-lô chứa đồ cấm thì phải cho xem cặp sách thật (236 đỉnh đính kèm thật nối dây mã 7), chứ không thể đưa hình nộm toàn số 0. Còn Mondrian Conformal giống bác sĩ cẩn trọng: ca rõ ràng thì kết luận ngay, ca mập mờ hoặc lạ quá thì ghi phiếu chuyển hội chẩn thay vì đoán mò.",
    "segments": [
      {
        "en": "Next, how do we train and calibrate this model? First, training uses two stages: six self-supervised epochs masking file features and nodes, followed by 24 monotonic structural epochs against grafting and 28 semantic alignment epochs.",
        "vi": "Tiếp theo, hệ thống huấn luyện và hiệu chuẩn mô hình này như thế nào? Đầu tiên, quá trình huấn luyện gồm hai giai đoạn: 6 epoch tự giám sát che đặc trưng tệp và đỉnh đồ thị để học cấu trúc chuẩn, tiếp theo là 24 epoch có phạt đơn điệu chống ghép trang và 28 epoch căn chỉnh nhánh ngữ nghĩa."
      },
      {
        "en": "Second, error analysis showed why zero-padded fake attachments caused false alarms on clean papers: zero vectors on action edges do not match real PDFs. Instead, we sample from 236 real benign training attachments over generic code-7 edges.",
        "vi": "Thứ hai, khi phân tích lỗi, em phát hiện cách chèn đỉnh đính kèm giả toàn số 0 qua cạnh hành động làm lệch phân phối bài báo sạch. Do đó em thay bằng cách lấy mẫu trực tiếp từ 236 đỉnh đính kèm sạch có thật trong tập huấn luyện nối qua cạnh tham chiếu chung mã 7."
      },
      {
        "en": "Third, Mondrian Conformal calibrates separate thresholds per class at alpha equals 0.01, issuing {0} or {1} on clear files and {0, 1} or empty set on uncertain ones.",
        "vi": "Thứ ba, tầng Mondrian Conformal hiệu chuẩn ngưỡng riêng cho từng lớp ở mức alpha bằng 0,01: các ca rõ ràng nhận quyết định đơn {0} hoặc {1}, còn ca mơ hồ hay quá lạ sẽ ra {0, 1} hoặc tập rỗng để tránh đoán bừa."
      }
    ]
  },
  {
    "id": 10,
    "timeRange": "05:50 – 06:35",
    "targetSec": 45,
    "thesisPdfPage": 45,
    "thesisLabel": "Sec. 2.7 · p. 31",
    "titleEn": "Stage 6: In-Place Binary CDR & System Deployment Workflow",
    "titleVi": "Bước 6: Làm sạch nhị phân tại chỗ & Luồng triển khai hệ thống",
    "stageCueVi": "Trỏ theo sơ đồ quy trình bên trái từ Web/Email -> Quét -> Phẫu thuật CDR -> Hậu kiểm -> Trả bản sạch hoặc Cách ly.",
    "intuitionVi": "Ví dụ đời sống: Cách cũ biến PDF thành ảnh phẳng giống như photocopy lại cả cuốn sách — mất khả năng bôi đen copy chữ hay bấm Ctrl+F. Cách của mình giống bác sĩ phẫu thuật vi phẫu: giữ nguyên cuốn sách gốc, chỉ gắp đúng kíp nổ, rồi chụp X-quang quét AI kiểm tra lại lần 2 chắc chắn sạch mới giao trả.",
    "segments": [
      {
        "en": "After detection comes safe recovery in Stage 6. Rather than converting pages into blurry images — which breaks selectable text and fonts — our pikepdf CDR edits the original bytes in place. It strips active keys like OpenAction, JS, XFA, and Launch while keeping Pages and fonts intact.",
        "vi": "Sau khi phát hiện mối đe dọa là bước làm sạch an toàn ở Bước 6. Thay vì biến các trang PDF thành ảnh phẳng làm mất chữ tìm kiếm và nhòe phông, mô-đun pikepdf CDR chỉnh trực tiếp trên luồng byte gốc: chỉ cắt bỏ các khóa tự chạy như OpenAction, JS, XFA, Launch nhưng giữ nguyên vẹn cây trang và phông chữ."
      },
      {
        "en": "Every cleaned file then goes through a fail-closed check: we reinspect images, fonts, and QR codes, and rescan with our stateless ONNX engine. Any residual risk is quarantined immediately. One stateless package powers our Web UI, email filter, Python SDK, and REST API.",
        "vi": "Mọi tệp sau phẫu thuật đều phải qua cổng hậu kiểm đóng an toàn: soi lại ảnh, phông chữ, mã QR và đưa qua mô hình ONNX quét độc lập lần hai. Nếu còn bất kỳ rủi ro tồn dư nào, hệ thống lập tức cách ly. Toàn bộ lõi ONNX này phục vụ chung cho bốn giao diện: Web UI, cổng lọc thư điện tử, Python SDK và REST API."
      }
    ]
  },
  {
    "id": 11,
    "timeRange": "06:35 – 07:25",
    "targetSec": 50,
    "thesisPdfPage": 47,
    "thesisLabel": "Sec. 3.1–3.2 · p. 33",
    "titleEn": "Experimental Setup: Hardware & TLSH ≥ 31 Leak-Free Datasets",
    "titleVi": "Thiết lập thực nghiệm: Cấu hình máy & Dữ liệu hai lớp chống rò rỉ TLSH ≥ 31",
    "stageCueVi": "Chỉ hàng 4 ô chia tập dữ liệu ở trên, sau đó chỉ dòng đầu của bảng (cấu hình RTX 5060 Ti / i5-14400F / REMnux) rồi nhấn dòng 3 (bộ ngoài nguồn hai lớp: 4.318 sạch + 1.600 mã độc 2020–2026 / 1.315 cụm TLSH).",
    "intuitionVi": "Ví dụ đời sống: Chia dữ liệu ngẫu nhiên giống như cho học sinh ôn trước đề thi gần giống hệt rồi khen điểm cao. Chia theo cụm TLSH >= 31 giống như tách hẳn các bài gần giống nhau sang khác phòng thi — và ta còn mang tới 1.600 đề thi mã độc thực tế trải dài 7 năm (2020–2026, gồm 662 cụm hoàn toàn hậu huấn luyện 2023–2026) cùng 4.318 tệp sạch ngoài nguồn vào chấm trực tiếp không sửa lại mô hình.",
    "segments": [
      {
        "en": "Before looking at results, here is our test setup. Models were trained on an RTX 5060 Ti GPU, while all ONNX speed tests ran on an Intel Core i5-14400F CPU plus an air-gapped REMnux VM for raw archives.",
        "vi": "Trước khi xem kết quả thực nghiệm, em xin nêu rõ cấu hình và dữ liệu kiểm thử. Mô hình được huấn luyện trên GPU RTX 5060 Ti, còn toàn bộ phép đo tốc độ ONNX chạy hoàn toàn trên CPU Intel Core i5-14400F kết hợp máy ảo REMnux ngắt mạng để quét kho tệp thô."
      },
      {
        "en": "On data hygiene, checking RIT-PDFMal-2026 confirmed that random splits leak near-duplicates. So we partitioned our 42,875 internal PDFs at TLSH distance at least 31, quarantined 1,452 conflicting hashes, and fit normalizers strictly on the 36,542 training files. Outside that corpus, we built a large two-class external benchmark: 4,318 benign PDFs totaling 2.05 GiB plus 1,600 wild 2020–2026 MalwareBazaar malicious PDFs spanning 609 calendar days, deduplicated to 1,315 TLSH-disjoint clusters including 662 strictly post-training 2023–2026 clusters.",
        "vi": "Về kỷ luật dữ liệu, kiểm chứng trên RIT-PDFMal-2026 cho thấy chia ngẫu nhiên gây rò rỉ mẫu gần trùng. Do đó em tách 42.875 PDF nội bộ theo cụm TLSH khoảng cách từ 31 trở lên, cô lập 1.452 mẫu mâu thuẫn nhãn và chỉ khớp bộ chuẩn hóa trên đúng 36.542 tệp huấn luyện. Bên ngoài tập nội bộ, em xây dựng bộ kiểm định ngoài nguồn hai lớp quy mô lớn gồm 4.318 PDF sạch nặng 2,05 GiB cộng với 1.600 PDF mã độc thực tế giai đoạn 2020–2026 từ MalwareBazaar trên 609 ngày nộp, khử trùng thành 1.315 cụm TLSH độc lập trong đó có 662 cụm hậu huấn luyện 2023–2026."
      }
    ]
  },
  {
    "id": 12,
    "timeRange": "07:25 – 08:10",
    "targetSec": 45,
    "thesisPdfPage": 55,
    "thesisLabel": "Sec. 3.4 · p. 41",
    "titleEn": "Results (RQ1): Resilience Under Benign Subtree Grafting",
    "titleVi": "Kết quả RQ1: Độ bền khi ghép đến 100 nhánh đối tượng sạch",
    "stageCueVi": "Chỉ khoảng cách chênh lệch lớn trên đồ thị bên trái giữa đường xanh đi ngang trên cùng và đường đỏ lao dốc xuống đáy.",
    "intuitionVi": "Bức ảnh này trả lời thẳng câu hỏi đặt ra ở Slide 3: khi kẻ gian chèn tới 100 nhánh trang sạch, bộ đếm phẳng (MLP) gần như mù hoàn toàn (rớt còn 26,15%), còn đồ thị có hướng của mình gần như đi ngang ở 99,08% và bắt sạch 25/25 file PDF ghép thật.",
    "segments": [
      {
        "en": "Now let us answer RQ1. On the left, we test 218 malicious graphs as an attacker grafts up to 100 clean branches onto each file.",
        "vi": "Bắt đầu với câu hỏi nghiên cứu thứ nhất RQ1. Biểu đồ bên trái thử thách 218 đồ thị độc hại khi kẻ tấn công ghép dần từ 0 lên tới 100 nhánh đối tượng sạch vào từng tệp."
      },
      {
        "en": "Flat models break down fast: Tabular MLP drops from over 99 percent down to 26.15 percent. In contrast, PDF-TransGraph holds 216 out of 218 — 99.08 percent recall — at both our operating threshold and the 0.5 percent FPR threshold. On 25 real byte-grafted PDFs from B equals 1 to 100, both PyTorch and ONNX catch all 25 out of 25.",
        "vi": "Các mô hình bảng phẳng sụp rất nhanh: Tabular MLP tụt từ trên 99% xuống chỉ còn 26,15%. Ngược lại, PDF-TransGraph giữ vững 216 trên 218 mẫu — đạt 99,08% độ nhạy — ở cả ngưỡng vận hành lẫn ngưỡng đối sánh 0,5% FPR. Kiểm chứng thêm trên 25 tệp PDF ghép nhánh cấp byte thật từ B bằng 1 đến 100, cả PyTorch lẫn ONNX đều bắt đủ 25 trên 25."
      }
    ]
  },
  {
    "id": 13,
    "timeRange": "08:10 – 08:55",
    "targetSec": 45,
    "thesisPdfPage": 50,
    "thesisLabel": "Sec. 3.3.1 & 3.5 · p. 36",
    "titleEn": "Results (RQ2 — Internal): Five-Seed & Missing-Graph Ablation",
    "titleVi": "Kết quả RQ2 (Nội bộ): Ổn định 5 lần chạy & Chịu khuyết đồ thị",
    "stageCueVi": "Chỉ biểu đồ trên (5 seed F1) và biểu đồ dưới (60,2% trọng số đồ thị), rồi chỉ ô màu vàng dưới cùng bên phải (217/219).",
    "intuitionVi": "Ngoài việc chạy 5 lần đều đạt trên 99,9% ổn định, còn một bài kiểm tra khó: giả sử file bị phá cấu trúc khiến máy không vẽ được đồ thị (ẩn sạch nhánh đồ thị + nhiễu), nhánh đặc trưng tệp dự phòng vẫn đỡ được 217/219 mẫu độc (99,09%).",
    "segments": [
      {
        "en": "Moving to RQ2, we first check internal stability on the 2,027-PDF test set across five random seeds.",
        "vi": "Chuyển sang câu hỏi nghiên cứu thứ hai RQ2, trước hết em kiểm tra độ ổn định trên tập kiểm thử nội bộ 2.027 tệp qua năm hạt giống ngẫu nhiên."
      },
      {
        "en": "Our model averages 0.99930 macro-F1. Canonical seed 42 reaches 99.95 percent accuracy — 2,026 out of 2,027 — with zero false alarms on 898 benign files, cutting calibration error by 38.4 percent versus the two-branch ablation.",
        "vi": "Mô hình đạt F1-macro trung bình 0,99930. Ở hạt giống chuẩn 42, độ chính xác đạt 99,95% — đúng 2.026 trên 2.027 tệp — với 0 ca báo nhầm trên 898 tệp sạch, đồng thời giảm 38,4% sai số hiệu chuẩn so với bản bỏ nhánh Action-IR."
      },
      {
        "en": "The graph branch receives 60.2 percent fusion weight. Even when we withhold both the graph and Action-IR under file noise, recall still holds at 217 out of 219, or 99.09 percent.",
        "vi": "Nhánh đồ thị chiếm 60,2% trọng số quyết định. Đáng chú ý, ngay cả khi cố tình ẩn cả nhánh đồ thị lẫn Action-IR kèm nhiễu cấp tệp, cơ chế hợp nhất theo mặt nạ vẫn bắt được 217 trên 219 mẫu độc, đạt 99,09%."
      }
    ]
  },
  {
    "id": 14,
    "timeRange": "08:55 – 09:50",
    "targetSec": 55,
    "thesisPdfPage": 54,
    "thesisLabel": "Sec. 3.3.2 & Table 15 · p. 40",
    "titleEn": "Results (RQ2 — External): Two-Class Audit (4,318 Benign & 1,600 Wild PDFs)",
    "titleVi": "Kết quả RQ2 (Ngoài nguồn hai lớp): 4.318 PDF sạch & 1.600 PDF mã độc 2020–2026",
    "stageCueVi": "Chỉ biểu đồ giảm báo nhầm bên trái trước (10 -> 0 trên arXiv), sau đó lướt dọc 3 thẻ KPI bên phải (0,22% FPR sạch -> 93/93 active & 435/1.303 wild [44,1% hậu 2022] -> ROC-AUC 0,806 & 0,864 hậu 2022).",
    "intuitionVi": "Điểm đắt giá nhất chứng minh trên quy mô lớn: trên 2,05 GB file sạch arXiv/RFC/NIST giảm 98,18% báo nhầm (385 xuống 7); đồng thời trên 1.600 file mã độc thực tế trải dài 2020–2026 (1.315 cụm TLSH) quét trong máy ảo ngắt mạng, mô hình hợp nhất bắt sạch 100% (93/93 TLSH; 113/113 toàn tập) mẫu có khóa kích hoạt, nâng độ nhạy gấp 3,9–7,7 lần mọi mô hình thuần cấu trúc (435/1.303 = 33,38%; 289/655 = 44,12% và ROC-AUC 0,864 trên cụm hậu huấn luyện 2023–2026)!",
    "segments": [
      {
        "en": "Continuing RQ2 on our two-class external benchmark: on clean archives, real attachment sampling cuts arXiv LaTeX false alarms from 10 down to 0 and lowers pooled TLSH FPR to 0.17 percent. In the air-gapped 2.05 GiB scan of 3,127 raw PDFs with zero heuristic rule overrides, false alarms drop 98.18 percent from 385 down to just 7 files, or 0.22 percent.",
        "vi": "Tiếp tục RQ2 trên bộ kiểm định ngoài nguồn hai lớp: với kho tài liệu sạch, việc lấy mẫu đính kèm thực xóa sạch 10 ca báo nhầm LaTeX arXiv về 0 và hạ tỷ lệ báo nhầm TLSH gộp còn 0,17%. Khi quét trực tiếp toàn bộ 3.127 PDF gốc nặng 2,05 GiB trong máy ảo REMnux ngắt mạng không ghi đè luật cảm tính, báo nhầm giảm 98,18% từ 385 xuống chỉ còn đúng 7 tệp, tức 0,22%."
      },
      {
        "en": "On the companion air-gapped scan of 1,600 wild 2020–2026 MalwareBazaar PDFs across 1,315 TLSH clusters, unified four-modality scoring catches 100 percent — 93 out of 93 TLSH and 113 out of 113 raw — of active-trigger threats, lifts overall wild recall 3.9 to 7.7 times to 435 out of 1,303, or 33.38 percent, compared with just 4.34 to 8.60 percent for structural-only baselines, and reaches 44.12 percent — 289 out of 655 — on strictly post-training 2023–2026 campaigns. Paired against external benign clusters, ROC-AUC reaches 0.806 overall and 0.864 post-2022, with 1,586 out of 1,586 exact PyTorch-to-ONNX parity.",
        "vi": "Trên phép quét đối ứng trong cùng máy ảo ngắt mạng với 1.600 tệp PDF mã độc thực tế giai đoạn 2020–2026 từ MalwareBazaar (1.315 cụm TLSH), mô hình hợp nhất bốn kênh bắt trọn 100% — đúng 93 trên 93 cụm TLSH và 113 trên 113 tệp gốc — các mối đe dọa có khóa kích hoạt, nâng độ nhạy tổng thể gấp 3,9 đến 7,7 lần đạt 435 trên 1.303 tức 33,38% so với chỉ 4,34% đến 8,60% của mọi mô hình thuần cấu trúc, và đạt tới 44,12% (289 trên 655) trên các chiến dịch hậu huấn luyện 2023–2026. Khi ghép cặp với cụm sạch ngoài nguồn, ROC-AUC đạt 0,806 toàn tập và 0,864 hậu 2022, kèm đồng thuận tuyệt đối 1.586 trên 1.586 giữa PyTorch và ONNX."
      }
    ]
  },
  {
    "id": 15,
    "timeRange": "09:50 – 10:35",
    "targetSec": 45,
    "thesisPdfPage": 60,
    "thesisLabel": "Sec. 3.6.1 · p. 46",
    "titleEn": "Results (RQ3 — Uncertainty): Mondrian Conformal Verification",
    "titleVi": "Kết quả RQ3 (Bất định): Kiểm chứng tập Mondrian Conformal",
    "stageCueVi": "Chỉ khung A (100% đúng trên 1.980 tập đơn), khung B (99,63% tệp sạch ngoài nguồn an toàn) rồi nêu ngắn gọn kết quả trượt phân phối trên 1.303 cụm mã độc 2020–2026 ở thẻ dưới cùng bên phải.",
    "intuitionVi": "Nói nôm na: nội bộ đúng 100% trên 1.980 ca chắc chắn, còn 47 ca sát biên tự báo tập rỗng; ngoài nguồn sạch chỉ báo nhầm 0,20% (< trần 1%). Trên 1.303 cụm mã độc 2020–2026, nó chứng nhận 434 ca độc và đẩy 29 cụm lệch phân phối sang tập rỗng ∅ (đạt 48,09% không lọt sạch hậu 2022), đồng thời chỉ ra trung thực chỗ nào chiêu lừa đảo không mã thực thi làm gãy giả định đồng phân phối.",
    "segments": [
      {
        "en": "Turning to RQ3, we check uncertainty control with Mondrian Conformal at alpha equals 0.01.",
        "vi": "Sang câu hỏi nghiên cứu thứ ba RQ3, trước hết em kiểm chứng khả năng kiểm soát bất định của Mondrian Conformal ở mức alpha bằng 0,01."
      },
      {
        "en": "Internally, every certified singleton prediction is right: 1,980 out of 1,980, or 100 percent, while 47 boundary files go safely to empty abstention. Across 3,558 external benign PDFs, the system certifies 99.63 percent as benign and flags only 7 files — 0.20 percent — as malicious. Across 1,303 wild malware clusters, it certifies 434 malicious and routes 29 shifted clusters to empty set — reaching 48.09 percent non-benign interception post-2022 — while honestly showing where triggerless social-engineering decoys break exchangeability.",
        "vi": "Trên tập kiểm thử nội bộ, toàn bộ phán quyết đơn trị đều chính xác tuyệt đối 1.980 trên 1.980 tức 100%, còn 47 tệp sát biên được đẩy an toàn sang tập rỗng ∅. Trên 3.558 tệp sạch ngoài nguồn, hệ thống chứng nhận 99,63% lành tính và chỉ gắn độc đúng 7 tệp tức 0,20%. Trên 1.303 cụm mã độc thực tế 2020–2026, nó chứng nhận 434 cụm độc và chuyển 29 cụm lệch phân phối sang tập rỗng ∅ — nâng tỷ lệ chặn/chuyển duyệt hậu 2022 lên 48,09% — đồng thời chỉ ra thẳng thắn nơi các mồi nhử lừa đảo không chứa khóa thực thi làm gãy giả định hoán đổi phân phối."
      }
    ]
  },
  {
    "id": 16,
    "timeRange": "10:35 – 11:15",
    "targetSec": 40,
    "thesisPdfPage": 61,
    "thesisLabel": "Sec. 3.6.2 · p. 47",
    "titleEn": "Results (RQ3 — Localization): Zero-Retraining Top-k Localization",
    "titleVi": "Kết quả RQ3 (Định vị): Chỉ đúng đối tượng kích hoạt không cần huấn luyện lại",
    "stageCueVi": "Chỉ nhóm cột 'Mixed sinks (203)' trên biểu đồ bên trái (36,2% nhảy vọt lên 93,6%) và dòng 'Live multi-sink (12)' đạt 100%.",
    "intuitionVi": "Ví dụ đời sống: Một tệp PDF có 10 link sạch và 1 link độc. Nếu dùng quy tắc đơn giản kiểu 'cứ thấy link là nghi' thì đoán trúng hên xui chỉ 36,2%. Trọng số chú ý w_i của mô hình tự nhìn ngữ cảnh và chỉ trúng ngay mục tiêu độc đạt 93,6% và trúng đủ 12/12 file PDF thực nhiều đích.",
    "segments": [
      {
        "en": "Second for RQ3, can the model pinpoint the suspicious object without retraining?",
        "vi": "Ý thứ hai của RQ3 là liệu mô hình có thể chỉ đích danh đối tượng gây hại mà không cần gắn nhãn hay huấn luyện lại hay không?"
      },
      {
        "en": "When a file mixes 6 to 16 benign distractor annotations beside one malicious trigger, the structural heuristic drops to 36.20 percent Top-1 accuracy. Our seed-42 readout gate w_i holds 93.60 percent — 57.4 points higher — and catches all 12 out of 12 live multi-sink PDFs. Validation-only mode selection lifts five-seed mean Hit-at-1 to 88.70 percent internally and 96.67 percent live with zero leakage.",
        "vi": "Khi tệp trộn từ 6 đến 16 chú thích lành gây nhiễu bên cạnh một khóa kích hoạt độc, quy tắc cấu trúc đơn giản rớt xuống chỉ còn 36,20%. Ngược lại, cổng đọc w_i ở hạt giống 42 giữ vững 93,60% — cao hơn tới 57,4 điểm phần trăm — và chỉ trúng đủ 12 trên 12 tệp PDF thực đa đích. Chọn chế độ đọc hoàn toàn trên tập xác thực nâng trung bình năm hạt giống lên 88,70% nội bộ và 96,67% thực tế mà không rò rỉ dữ liệu."
      }
    ]
  },
  {
    "id": 17,
    "timeRange": "11:15 – 12:05",
    "targetSec": 50,
    "thesisPdfPage": 65,
    "thesisLabel": "Sec. 3.6.4–3.6.5 · p. 51",
    "titleEn": "Results (RQ3 — CPU & CDR): CPU Latency & Lossless CDR",
    "titleVi": "Kết quả RQ3 (CPU & CDR): Tốc độ CPU phổ thông & Làm sạch nguyên vẹn",
    "stageCueVi": "Chỉ thanh đầu tiên siêu nhỏ trên biểu đồ (3,87 ms = 2,65%), rồi chốt 3 ô KPI bên phải (7,62 MiB / 134,4 ms / SSIM 1,00).",
    "intuitionVi": "Con số gây ấn tượng nhất cho triển khai thực tế: phần học sâu AI chỉ tốn 2,65% thời gian quét (1,66 ms) trên CPU thường, còn lại là thời gian đọc file PDF; còn phẫu thuật CDR giữ đẹp 100% hình ảnh (SSIM = 1,00) và khử sạch toàn bộ 8/8 file độc dưới nửa giây.",
    "segments": [
      {
        "en": "Third for RQ3, we measure speed and recovery on an Intel Core i5-14400F CPU with zero GPU.",
        "vi": "Ý thứ ba của RQ3 là đo hiệu năng triển khai và khả năng khử độc thực tế trên CPU Intel Core i5-14400F không có GPU."
      },
      {
        "en": "All three ONNX models total 7.62 MiB and add 22.3 MiB RAM. Forward inference takes 1.66 milliseconds — just 2.65 percent of scan time, so parsing is the only bottleneck. SDK scanning takes 134.4 milliseconds, clean email filtering 144.6 milliseconds, and four workers scan 2.05 GiB at 5.03 PDFs per second with zero crashes.",
        "vi": "Cả ba mô hình ONNX gộp lại chỉ nặng 7,62 MiB và chiếm thêm 22,3 MiB RAM. Thời gian chạy mô hình chính chỉ 1,66 mili-giây — chiếm đúng 2,65% thời gian quét, nghĩa là nút thắt duy nhất chỉ còn ở khâu đọc cú pháp PDF. Quét trọn gói SDK mất 134,4 mili-giây, lọc thư sạch mất 144,6 mili-giây và 4 luồng CPU quét hết kho 2,05 GiB đạt 5,03 tệp mỗi giây không hề sập tiến trình."
      },
      {
        "en": "In-place CDR disarms all 8 live threats at SSIM 1.00 and rescans back to benign in 418.5 milliseconds median.",
        "vi": "Về làm sạch, mô-đun CDR tại chỗ khử độc thành công trọn 8 trên 8 tệp độc thực tế với độ tương đồng hình ảnh SSIM đạt 1,00 và quét lại về lành tính trong trung vị 418,5 mili-giây."
      }
    ]
  },
  {
    "id": 18,
    "timeRange": "12:05 – 12:55",
    "targetSec": 50,
    "thesisPdfPage": 70,
    "thesisLabel": "Part 3 · p. 56–57",
    "titleEn": "Contributions, Limitations, and Future Work",
    "titleVi": "Bốn đóng góp toàn quy trình, Giới hạn minh bạch & Hướng mở",
    "stageCueVi": "Đi dứt khoát 4 đóng góp toàn quy trình ở cột 1 (mở đầu bằng Bộ trích xuất Bước 1–2 rồi đến Mô hình, Runtime CPU/CDR và Kiểm định TLSH/mã độc thực tế), rồi nói thẳng 3 giới hạn ở cột 2 và nối sang 3 hướng mở ở cột 3.",
    "intuitionVi": "Bí quyết ghi điểm cuối bài: không chỉ nói mỗi mô hình AI mà nêu bật trọn 4 mắt xích đóng góp của cả quy trình — (1) Bộ trích xuất 3 parser trong RAM chịu 97,35% thời gian quét, không crash và chống học lối tắt; (2) Mô hình 4 kênh PDF-TransGraph & lấy mẫu 236 đính kèm sạch; (3) Runtime CPU 7,62 MiB tích hợp Conformal, định vị w_i và CDR SSIM 1,00; (4) Kỷ luật TLSH ≥ 31 & kiểm định 1.600 mã độc thực tế 2020–2026 — rồi biến 3 giới hạn minh bạch thành 3 hướng phát triển có số liệu chống lưng.",
    "segments": [
      {
        "en": "To conclude, this thesis delivers four end-to-end pipeline contributions on a standard CPU. First, a zero-crash three-parser differential extractor that keeps observed zeros distinct from missing nulls, projects up to 200 priority objects with eight-hop container contraction, and applies a conditional sink set to protect clean attachments. Second, our unified PDF-TransGraph model with 236-node benign attachment bootstrap, holding 99.08 percent recall under 100-branch grafting and 0.17 percent external benign FPR.",
        "vi": "Tổng kết lại, luận văn mang lại bốn đóng góp xuyên suốt toàn quy trình trên CPU phổ thông. Thứ nhất là bộ trích xuất đối chiếu ba bộ đọc không sập tiến trình, tách bạch giá trị 0 đo được với giá trị thiếu, chiếu xuống tối đa 200 đối tượng ưu tiên kèm rút gọn khung chứa 8 bước và tập đích có điều kiện S để bảo vệ tệp đính kèm sạch. Thứ hai là mô hình hợp nhất PDF-TransGraph kết hợp lấy mẫu 236 đỉnh đính kèm lành tính có thật, giữ vững độ nhạy 99,08% khi ghép 100 nhánh và báo nhầm sạch ngoài nguồn chỉ 0,17%."
      },
      {
        "en": "Third, a 7.62 MiB millisecond CPU runtime uniting Mondrian uncertainty sets, one-pass w_i localization at 96.7 percent live Hit-at-1, and SSIM 1.00 in-place CDR. Fourth, a leak-free TLSH at least 31 benchmark verified across 4,318 benign and 1,600 wild 2020–2026 PDFs with 100 percent active-trigger recall and a 3.9-to-7.7-times gain.",
        "vi": "Thứ ba là gói thực thi CPU 7,62 MiB chạy trong vài mili-giây, tích hợp tập bất định Mondrian, định vị một lượt w_i đạt 96,7% Hit@1 thực tế và làm sạch tại chỗ SSIM 1,00. Thứ tư là chuẩn kiểm định không rò rỉ TLSH từ 31 trở lên được chứng thực trên 4.318 tệp sạch và 1.600 mã độc thực tế giai đoạn 2020–2026, bắt trọn 100% khóa kích hoạt thực thi và nâng độ nhạy gấp 3,9 đến 7,7 lần."
      },
      {
        "en": "Honestly, three limits remain: all 868 of 1,303 wild MalwareBazaar misses lack active triggers, splitting into abused-domain phishing links and triggerless decoys; graphs cap at 200 nodes with document-level semantics; and seed 43 shows gate sign sensitivity at B equals 100. Those guide our future work on offline URL intelligence, OCR lure cues, sink-level AST embeddings, and hard cone masking.",
        "vi": "Em cũng nhìn nhận thẳng ba giới hạn hiện tại: cả 868 trên 1.303 ca bỏ sót trên mã độc MalwareBazaar đều không chứa khóa kích hoạt thực thi, chia thành link lừa đảo ẩn trên tên miền sạch bị lạm dụng và mồi nhử không mã; đồ thị giới hạn ở 200 đỉnh với ngữ nghĩa cấp tài liệu; và hạt giống 43 còn nhạy dấu cổng định vị ở mức B bằng 100. Đó là cơ sở trực tiếp cho hướng mở về dữ liệu uy tín URL ngoại tuyến, nhận diện mồi nhử OCR, nhúng AST tại đỉnh đích và mặt nạ vùng nón cứng."
      }
    ]
  },
  {
    "id": 19,
    "timeRange": "12:55 – 13:10",
    "targetSec": 15,
    "thesisPdfPage": 68,
    "thesisLabel": "Sec. 3.6.5 · p. 54",
    "titleEn": "Closing & Transition to Live Demo",
    "titleVi": "Cảm ơn Hội đồng & Chuyển sang Demo trực tiếp",
    "stageCueVi": "Mỉm cười, cảm ơn gọn gàng rồi chuyển thẳng sang tab trình duyệt đã bật sẵn Hugging Face Space (hoặc localhost:8785).",
    "intuitionVi": "Kết ngắn gọn, tự tin, không vòng vo để bước ngay vào phần demo trực tiếp.",
    "segments": [
      {
        "en": "Thank you very much to the Evaluation Committee and Dr. Thai Minh Tuan for listening. I will now show a short live demo and welcome your questions.",
        "vi": "Dạ em xin chân thành cảm ơn Quý Thầy Cô trong Hội đồng và Thầy TS. Thái Minh Tuấn đã lắng nghe. Sau đây em xin phép minh họa nhanh hệ thống trực tiếp và rất mong nhận được góp ý cùng câu hỏi của Quý Thầy Cô ạ."
      }
    ]
  }
];

export const DEMO_SCRIPTS = [
  {
    id: 'demo-1',
    durationLabel: '~1.5 phút',
    titleEn: '1. Clean PDF Scan & Instant Bilingual Switch',
    titleVi: '1. Quét tài liệu sạch & Đổi ngôn ngữ tức thì',
    clicksVi:
      'Tab Scan PDF -> Chọn tests/fixtures/real_benign_document.pdf -> Chỉ nhãn BENIGN + {benign} + policy_override: false -> Bấm nút EN/VI góc phải trên 1 lần rồi bấm lại EN.',
    segments: [
      {
        en: 'Here is our live ONNX workbench running in English mode. First, let me upload a real multi-page benign document.',
        vi: 'Đây là giao diện hệ thống chạy trực tiếp trên nền ONNX ở chế độ Tiếng Anh. Đầu tiên, em xin tải lên một tài liệu nhiều trang lành tính có thật.',
      },
      {
        en: 'In well under 200 milliseconds, the engine scores it at 0.14%, Mondrian Conformal certifies the singleton {benign}, and notice that policy_override is false: this score comes purely from the calibrated four-modality network.',
        vi: 'Chỉ chưa đầy 200 mili-giây, hệ thống chấm xác suất 0,14%, tầng Mondrian Conformal đóng dấu tập đơn {benign}, và Quý Thầy để ý cờ policy_override bằng false, nghĩa là điểm số đến hoàn toàn từ mạng bốn kênh đã hiệu chuẩn.',
      },
      {
        en: 'If I toggle the language button at the top right, the entire forensic interface switches cleanly between English and Vietnamese without reloading or losing our scan result.',
        vi: 'Khi em bấm nút chuyển ngôn ngữ ở góc trên bên phải, toàn bộ giao diện phân tích đổi tức thì giữa Tiếng Anh và Tiếng Việt mà không cần tải lại trang hay làm mất kết quả vừa quét.',
      },
    ],
  },
  {
    id: 'demo-2',
    durationLabel: '~3.5 phút',
    titleEn: '2. Threat Detection, XAI/Graph Pinpointing & Surgical CDR',
    titleVi: '2. Bắt file độc, Soi đồ thị / XAI & Phẫu thuật làm sạch CDR',
    clicksVi:
      'Tải tests/fixtures/real_threat_document.pdf -> Chỉ MALICIOUS (100%, {malicious}) -> Bấm mở tab Model Attribution (XAI) -> Bấm Static Evidence & Object Graph -> Chuyển sang Sanitize File (CDR) bấm Disarm -> Chỉ SSIM 100%, 9,840 ký tự & kết quả quét lại {benign}.',
    segments: [
      {
        en: 'Next, I upload a real threat carrier containing active triggers. The scanner immediately flags it as MALICIOUS at 100% probability, certifies the {malicious} singleton, and highlights four active behavior heads with MITRE ATT&CK mappings.',
        vi: 'Tiếp theo, em tải lên một tệp mang mã kích hoạt thực tế. Hệ thống lập tức cảnh báo ĐỘC HẠI ở mức 100%, chứng nhận tập đơn {malicious} và bật sáng bốn nhóm hành vi nguy hiểm kèm mã MITRE ATT&CK.',
      },
      {
        en: 'Notice how we keep two forensic views strictly separated so analysts are never misled: Model Attribution shows true neural salience weights and faithfulness scores, while Static Evidence and the interactive Object Graph pinpoint the exact OpenAction and JavaScript objects.',
        vi: 'Xin Quý Thầy lưu ý cách em tách bạch hoàn toàn hai góc nhìn pháp y để không gây nhầm lẫn: tab Giải thích mô hình (XAI) hiển thị trọng số đóng góp thực sự của mạng nơ-ron, còn tab Bằng chứng tĩnh và Đồ thị đối tượng chỉ đích danh nút OpenAction cùng nút JavaScript gây hại.',
      },
      {
        en: 'Now let\'s clean this file in the Sanitize File tab. Clicking disarm mutates the PDF bytes in place: five active triggers are stripped out, while both pages, all 9,840 searchable characters, 99.84% of the byte size, and a 100% visual SSIM match stay intact.',
        vi: 'Bây giờ em chuyển sang tab Làm sạch tệp (CDR) để khử độc ngay tại chỗ. Hệ thống cắt bỏ đúng năm khóa kích hoạt trên luồng byte gốc nhưng vẫn giữ nguyên cả hai trang, đủ 9.840 ký tự tìm kiếm được, 99,84% dung lượng và độ giống hình ảnh SSIM đạt 100%.',
      },
      {
        en: 'Most importantly, before offering the download button, the backend runs a fresh stateless neural rescan on the cleaned bytes and confirms it now certifies as {benign}.',
        vi: 'Quan trọng nhất là trước khi cho phép tải về, máy chủ tự động đưa luồng byte vừa phẫu thuật qua một lượt quét mạng nơ-ron độc lập lần hai và xác nhận tệp đã trở về chứng nhận an toàn {benign}.',
      },
    ],
  },
  {
    id: 'demo-3',
    durationLabel: '~1.5 phút',
    titleEn: '3. Inline Email Gateway (.eml) & Password Quarantine',
    titleVi: '3. Cổng lọc thư điện tử (.eml) & Cách ly file khóa mật khẩu',
    clicksVi:
      'Mở tab Email Gateway -> Thử mẫu thư sạch (PASSED) -> Thử mẫu thư đính kèm PDF độc (DISARMED_AND_QUARANTINED, giao bản sạch) -> Thử mẫu PDF khóa mật khẩu không có pass (QUARANTINED_PASSWORD_LOCKED).',
    segments: [
      {
        en: 'Finally, in the Email Gateway tab, we show how this engine sits inline on RFC 5322 email traffic.',
        vi: 'Cuối cùng ở tab Cổng thư điện tử, em minh họa cách bộ máy này đặt chặn trực tiếp trên luồng thư chuẩn RFC 5322.',
      },
      {
        en: 'Clean email attachments pass straight through in about 145 milliseconds. When an email carries a malicious PDF, the gateway disarms the attachment in place and delivers the verified clean copy to the inbox.',
        vi: 'Thư đính kèm tài liệu sạch đi qua nguyên vẹn trong khoảng 145 mili-giây. Khi gặp thư đính kèm PDF chứa mã độc, cổng thư tự động phẫu thuật gắp bỏ phần kích hoạt và chuyển bản sạch đã kiểm định tới hộp thư người nhận.',
      },
      {
        en: 'And if an attacker sends an encrypted, password-locked PDF without an explicit password in the email body to blind static inspection, the gateway fails closed in 42 milliseconds and quarantines the attachment with a plain-text notice.',
        vi: 'Còn nếu kẻ tấn công gửi file PDF khóa mật khẩu mà không ghi mật khẩu trong nội dung thư nhằm làm mù bước phân tích tĩnh, cổng thư lập tức đóng an toàn trong 42 mili-giây, giữ file vào vùng cách ly và gửi thông báo văn bản thuần cho người nhận.',
      },
    ],
  },
];

export const QA_SCRIPTS = [
  {
    id: 'q1',
    code: 'Q1',
    thesisPdfPage: 54,
    refLabel: 'Chapter 3 · Sec. 3.3.2, Table 15 & Table C.5',
    questionEn: 'How did your frozen model perform on real out-of-source wild malicious PDFs, and why did overall wild recall drop to 33.38% (435/1,303) compared with 99.91% internally?',
    questionVi: 'Mô hình đóng băng hoạt động ra sao trên PDF mã độc thực tế ngoài nguồn, và vì sao độ nhạy chung trên 1.600 tệp mã độc thực tế đạt 33,38% (435/1.303) so với 99,91% nội bộ?',
    intuitionVi:
      'Hiểu gốc: Ta đã mở rộng quét tới 1.600 PDF mã độc MalwareBazaar trải dài 7 năm 2020–2026 (717,6 MiB trên 609 ngày, khử trùng TLSH >= 31 thành 1.315 cụm độc lập gồm 662 cụm hậu huấn luyện 2023–2026) trong máy ảo REMnux ngắt mạng mà KHÔNG huấn luyện lại hay sửa ngưỡng. Kết quả bóc tách cực đẹp: (1) Với mã độc có khóa kích hoạt thật (JS/OpenAction/Launch/XFA/nhúng), bắt sạch 100% (93/93 TLSH; 113/113 toàn tập)! (2) Gần 75% mẫu thực tế là link/QR lừa đảo không script -> cả 6 mô hình thuần cấu trúc chỉ bắt được 4,34%–8,60% (55–109/1.267), còn nhánh chú ý chéo 28 chiều của ta kéo lên gấp 3,88–7,69 lần đạt 435/1.303 (33,38%; ROC-AUC 0,8060) toàn tập và 289/655 (44,12%; ROC-AUC 0,8638, Macro-F1 73,82%) trên cụm hậu huấn luyện 2023–2026! (3) Cả 868 cụm lọt đều không có mã khai thác thật: 636 link đặt trên tên miền sạch bị lợi dụng và 232 tệp hóa đơn giả/gọi điện/khóa mật khẩu (19 tệp khóa mật khẩu được cổng thư cách ly).',
    segments: [
      {
        en: 'Thank you for that critical question. We evaluated 1,600 multi-year 2020–2026 MalwareBazaar raw malicious PDFs spanning 609 calendar days — deduplicated at TLSH >= 31 into 1,315 disjoint clusters, 1,303 live-scored, including 662 strictly post-training 2023–2026 clusters — inside our air-gapped REMnux VM with zero retraining or threshold changes and 1,586/1,586 exact PyTorch-to-ONNX parity.',
        vi: 'Dạ em cảm ơn câu hỏi rất trọng tâm của Thầy. Em đã quét trực tiếp 1.600 tệp PDF mã độc thực tế giai đoạn 2020–2026 từ MalwareBazaar trên 609 ngày nộp — khử trùng ở mức TLSH >= 31 thành 1.315 cụm độc lập, chấm trực tiếp 1.303 cụm, trong đó có 662 cụm hậu huấn luyện 2023–2026 — trong máy ảo REMnux ngắt mạng hoàn toàn không huấn luyện lại hay chỉnh ngưỡng, đạt đồng thuận tuyệt đối 1.586 trên 1.586 giữa PyTorch và ONNX.',
      },
      {
        en: 'Breaking down all 1,303 clusters exposes a sharp threat-mechanism shift from 2012–2022 exploits to modern social engineering. On active executable triggers (JS, OpenAction, Launch, XFA, EmbeddedFile), our unified model caught 100% — 93 out of 93 TLSH and 113 out of 113 raw. On scriptless URI and QR phishing lures (972/1,303), every structural-only baseline caught just 4.34% to 8.60% overall, whereas our 28-D semantic cross-attention lifted wild recall 3.88 to 7.69 times to 435/1,303 (33.38%; ROC-AUC 0.8060) overall and 289/655 (44.12%; ROC-AUC 0.8638, macro-F1 73.82%) on strictly post-training 2023–2026 campaigns.',
        vi: 'Khi phân rã toàn bộ 1.303 cụm sẽ thấy sự dịch chuyển rất rõ từ khai thác lỗ hổng 2012–2022 sang lừa đảo phi kỹ thuật hiện đại. Trên nhóm có khóa kích hoạt thực thi (JS, OpenAction, Launch, XFA, tệp nhúng), mô hình hợp nhất bắt trọn 100% (93/93 TLSH; 113/113 tệp gốc). Trên 972 cụm lừa đảo URI/QR không script, toàn bộ sáu mô hình thuần cấu trúc chỉ bắt được 4,34% đến 8,60%, trong khi nhánh chú ý chéo ngữ nghĩa 28 chiều nâng độ nhạy lên gấp 3,88 đến 7,69 lần đạt 435/1.303 (33,38%; ROC-AUC 0,8060) toàn tập và 289/655 (44,12%; ROC-AUC 0,8638, Macro-F1 73,82%) trên cụm hậu huấn luyện 2023–2026.',
      },
      {
        en: 'Among all 868 missed clusters, zero were active exploits: 636 were phishing links on abused legitimate domains or below the lexical gate (protecting our 0.17%–0.22% benign FPR), and 232 were completely triggerless decoy invoices, callback scams, or 19 password-locked files quarantined at the email gateway. That directly motivates adding offline URL reputation and OCR lure cues in Future Work (Table 15, Table C.5).',
        vi: 'Trong toàn bộ 868 cụm bỏ sót không hề có mẫu khai thác mã nào: 636 mẫu đặt link lừa đảo trên tên miền hợp lệ bị lạm dụng hoặc dưới ngưỡng từ vựng tĩnh (giữ chặt mức báo nhầm sạch 0,17%–0,22%), còn 232 mẫu là hóa đơn giả, lừa gọi điện hoặc 19 tệp khóa mật khẩu được cổng thư cách ly hoàn toàn không chứa khóa PDF tĩnh. Đây là căn cứ định lượng rõ ràng cho hướng mở tích hợp uy tín URL ngoại tuyến và OCR ở Phần 3 ạ (Bảng 15, Bảng C.5).',
      },
    ],
  },
  {
    id: 'q2',
    code: 'Q2',
    thesisPdfPage: 61,
    refLabel: 'Chapter 3 · Table 20 & Alg. B.2',
    questionEn: 'Why did raw readout weights w_i drop on seeds 43 and 46 before validation mode selection, and does selecting the mode leak test data?',
    questionVi: 'Tại sao trọng số định vị w_i thô bị giảm ở seed 43 và 46 trước khi hiệu chỉnh chế độ đọc, và việc chọn chế độ đó có làm lộ tập Test không?',
    intuitionVi:
      'Hiểu gốc: Ta dạy mô hình bằng nhãn cả file (Sạch/Độc) chứ không chỉ tay từng nút, mà tầng đọc ra có 2 đường song song (trung bình có trọng số w_i và lấy giá trị lớn nhất max). Ba seed (42, 44, 45) chiếu thẳng đèn w_i lớn nhất vào nút độc; seed 46 chiếu vào nút gốc Catalog ngay sát trên nút độc; còn seed 43 lại đẩy nút độc đi đường max và dùng w_i gom nền sạch (nên nút độc có w_i nhỏ nhất, ngược dấu). Ta chỉ mở tập Validation ra xem seed đó thuận dấu hay ngược dấu rồi khóa cứng trước khi chấm tập Test nên hoàn toàn không rò rỉ.',
    segments: [
      {
        en: 'Zero test leakage occurs, because the test split is never touched when choosing the readout mode.',
        vi: 'Dạ hoàn toàn không có rò rỉ tập kiểm thử, vì quá trình chọn chế độ đọc không hề đụng tới bất kỳ tệp nào của tập Test ạ.',
      },
      {
        en: 'During training, we only supervise file-level binary labels, and our readout layer combines attention pooling sum(w_i h_i) alongside channel-wise max pooling. Because of linear symmetry, seeds 42, 44, and 45 put maximum w_i directly on the trigger node, seed 46 peaks one step up on the Catalog container, and seed 43 sends the trigger spike through max pooling while using w_i to average benign background, making the trigger the minimum w_i.',
        vi: 'Lúc huấn luyện em chỉ dùng nhãn nhị phân cấp tệp, và tầng đọc ra ghép song song nhánh trung bình trọng số w_i với nhánh lấy cực đại max. Do tính đối xứng tuyến tính, các seed 42, 44, 45 đặt w_i lớn nhất thẳng vào nút độc, seed 46 đặt ở nút gốc Catalog ngay phía trên, riêng seed 43 đẩy tín hiệu mã độc qua nhánh max và dùng w_i gom nền sạch khiến nút độc lại mang w_i nhỏ nhất.',
      },
      {
        en: 'We pick among four fixed one-pass readout modes exclusively on the 2,154-file validation split with zero retraining. That lifts five-seed mean Hit-at-1 from 58.52% to 88.70% internally and 96.67% on live multi-sink PDFs, while we honestly note seed 43\'s sensitivity at B equals 100 in Table 20.',
        vi: 'Em chỉ dùng duy nhất tập xác thực 2.154 tệp để chọn sẵn một trong bốn chế độ đọc cố định mà không huấn luyện lại. Nhờ đó Hit@1 trung bình năm seed tăng từ 58,52% lên 88,70% nội bộ và đạt 96,67% trên PDF thực nhiều đích, đồng thời em cũng ghi nhận trung thực độ nhạy dấu của seed 43 ở mức B bằng 100 tại Bảng 20 ạ.',
      },
    ],
  },
  {
    id: 'q3',
    code: 'Q3',
    thesisPdfPage: 79,
    refLabel: 'Appendix A · Table A.6 & Alg. D.2',
    questionEn: 'Without a per-node language model like PDFObj2Vec, how do 23 node features tell benign app.alert() scripts apart from scriptless phishing URIs or QR lures?',
    questionVi: 'Mỗi đỉnh chỉ có 23 con số cấu trúc mà không chạy mô hình ngôn ngữ trên từng nút, làm sao phân biệt được hàm app.alert() hiền lành với link lừa đảo hay mã QR không có script?',
    intuitionVi:
      'Hiểu gốc: Không cần vác đại bác LLM bắn vào từng phông chữ hay trang giấy. Ta rút sẵn 28 dấu hiệu tinh gọn cấp tài liệu (cây cú pháp AST của JS/XFA, 36 đặc trưng từ vựng URL, mã QR, lệch parser) cho hỏi chéo với cấu trúc đồ thị trong 1,66 ms. Nếu không có sự kiện nào ở 22 kênh đầu (0..21) thì mặt nạ L1 ngắt về đúng 0 (0-ULP).',
    segments: [
      {
        en: 'Running a language model on every object wastes most CPU time encoding passive fonts and page coordinates. Instead, we keep node features lean at 23 structural dimensions and pair them with our 28-D semantic evidence vector through cross-attention, keeping ONNX inference at 1.66 milliseconds.',
        vi: 'Dạ, nếu chạy mô hình ngôn ngữ trên từng đối tượng PDF thì phần lớn thời gian CPU bị lãng phí vào việc đọc phông chữ và tọa độ trang thụ động. Thay vào đó, em giữ đặc trưng đỉnh gọn ở 23 chiều cấu trúc và phối hợp với vector bằng chứng ngữ nghĩa 28 chiều qua cơ chế chú ý chéo, giữ thời gian suy luận ONNX chỉ 1,66 mili-giây.',
      },
      {
        en: 'For harmless scripts like a simple app.alert box or layout-only XFA forms, the AST channels in our 28-D vector stay low-risk, so cross-attention with the graph predicts near-zero risk with zero false positives on our benign script fixtures.',
        vi: 'Với các đoạn mã tiện ích hiền lành như hộp thoại app.alert đơn giản hay biểu mẫu XFA thuần bố cục, các kênh cây cú pháp AST trong vector 28 chiều ghi nhận mức rủi ro thấp, nên khi đối chiếu chéo với đồ thị vẫn cho xác suất sát không và không báo nhầm mẫu sạch nào.',
      },
      {
        en: 'Conversely, scriptless phishing links and QR lures light up the 36-feature lexical URI scorer and lure-context channels in that 28-D vector, catching all 37 out of 37 real threats in one pass. And whenever active event channels 0 through 21 have zero L1 norm, our branchless mask guarantees exact 0-ULP structural identity (Table A.6, Algorithm D.2).',
        vi: 'Ngược lại, các mẫu lừa đảo qua link URI hoặc mã QR không dùng script sẽ kích hoạt bộ chấm điểm từ vựng URL 36 đặc trưng và các kênh ngữ cảnh mồi nhử trong vector 28 chiều, bắt trọn 37 trên 37 mẫu độc thực tế ngay trong một lượt chạy. Khi 22 kênh sự kiện hoạt động từ 0 đến 21 đều bằng không, mặt nạ chuẩn L1 sẽ khóa nhánh này về không tuyệt đối với sai lệch 0-ULP như ở Bảng A.6 và Thuật toán D.2 ạ.',
      },
    ],
  },
  {
    id: 'q4',
    code: 'Q4',
    thesisPdfPage: 85,
    refLabel: 'Appendix B · Algs. B.1/B.3 & Table C.2',
    questionEn: 'Why does PDF-TransGraph hold 216/218 (99.08%) at B = 100 while MLP drops to 26.15%, yet still lose 1 boundary graph instead of 100% mathematical invariance?',
    questionVi: 'Vì sao PDF-TransGraph giữ được 216/218 (99,08%) ở B = 100 trong khi MLP sập xuống 26,15%, nhưng sao vẫn hụt 1 mẫu biên từ 217 xuống 216 mà chưa bất biến toán học 100%?',
    intuitionVi:
      'Hiểu gốc: Giữ được 99,08% là nhờ 3 chốt chặn: (1) Vùng nón 8 bước Action-IR không nhìn đám trang sạch ghép ở xa, (2) Khoảng cách từ Catalog tới JS vẫn chỉ 2 bước, (3) Hàm phạt L_mono lúc học cấm giảm điểm khi ghép nhánh sạch. Còn hụt đúng 1 mẫu sát ngưỡng là vì hàm Softmax trong Attention vẫn chia mẫu số trên toàn bộ 200 đỉnh và nhánh File 29 chiều thấy tổng số trang tăng lên. Muốn bất biến đại số 100% thì phải che cứng âm vô cực ngoài vùng nón (đã nêu ở Hướng phát triển).',
    segments: [
      {
        en: 'Three mechanisms keep recall at 99.08% on graphs and 25 out of 25 on live byte-grafted PDFs: first, Action-IR isolates the 8-hop causal cone around active sinks; second, shortest-path attention biases keep the 1-to-2-hop Catalog-to-Script distance unchanged; and third, our asymmetric training penalty L_mono penalizes score drops under grafting.',
        vi: 'Dạ có ba cơ chế phối hợp giữ độ nhạy 99,08% trên đồ thị và 25 trên 25 trên tệp PDF ghép byte thật: một là Action-IR cô lập vùng nón 8 bước quanh đích kích hoạt; hai là thiên lệch đường đi ngắn nhất giữ nguyên khoảng cách 1 đến 2 bước từ Catalog tới Script; và ba là hàm phạt bất đối xứng L_mono phạt nặng nếu xác suất tụt khi ghép thêm nhánh sạch.',
      },
      {
        en: 'One borderline graph shifts from 217 to 216 at seed 42\'s operating threshold because Softmax attention still normalizes across all retained vertices up to 200, and the 29-D file branch observes higher total page and object counts. At matched 0.5% FPR, the five-seed mean reaches 99.63%, hitting 218 out of 218 on seeds 43 and 45.',
        vi: 'Sở dĩ có đúng một đồ thị sát biên dịch chuyển từ 217 xuống 216 tại ngưỡng vận hành của seed 42 là vì hàm Softmax trong lớp chú ý vẫn chuẩn hóa mẫu số trên toàn bộ tối đa 200 đỉnh, đồng thời nhánh tệp 29 chiều ghi nhận tổng số trang và đối tượng tăng lên. Tại ngưỡng đối sánh 0,5% FPR, trung bình năm seed đạt 99,63%, trong đó seed 43 và 45 bắt đủ 218 trên 218.',
      },
      {
        en: 'Achieving strict 100% algebraic invariance would require hard negative-infinity attention masks outside the causal cone plus non-negative constraints on count features, which we outline directly in Future Work.',
        vi: 'Để đạt tính bất biến đại số tuyệt đối 100% thì cần áp mặt nạ chú ý âm vô cực cứng bên ngoài vùng nón kết hợp ràng buộc trọng số không âm cho các đặc trưng đếm, và đây chính là hướng mở em đã đề xuất rõ ở Phần 3 ạ.',
      },
    ],
  },
  {
    id: 'q5',
    code: 'Q5',
    thesisPdfPage: 43,
    refLabel: 'Chapter 2 · Table 6 & Chapter 3 · Table 15',
    questionEn: 'Explain again simply: why did zero-padded attachment augmentation fail on 10/10 arXiv bundles, and how did bootstrapping fix it to 0/10?',
    questionVi: 'Giải thích lại thật gọn: tại sao chèn đỉnh đính kèm toàn số 0 lại làm bắt nhầm 10/10 bài báo arXiv, và lấy mẫu thực nghiệm sửa bằng cách nào?',
    intuitionVi:
      'Hiểu gốc: Cách cũ lấy hình nộm rỗng toàn số 0 cắm vào dây hành động (code 5). Thực tế arXiv là file .tex/.bib có kích thước thật cắm vào dây tham chiếu thường (code 7). Cách sửa là lấy đúng 236 đỉnh đính kèm sạch có thật trong tập Train cắm đúng dây code 7 dạy lại, lỗi tụt từ 10/10 về 0/10.',
    segments: [
      {
        en: 'arXiv LaTeX bundles embed real .tex and .bib files as filespec vertices, type 7. In our training set, all 236 real benign filespec vertices connect through generic reference links, edge code 7.',
        vi: 'Dạ các gói bài báo LaTeX trên arXiv nhúng tệp .tex và .bib thật dưới dạng đỉnh filespec loại 7. Trong tập huấn luyện của em, cả 236 đỉnh filespec lành tính có thật đều nối qua cạnh tham chiếu chung mang mã 7.',
      },
      {
        en: 'Early zero-padded augmentation attached synthetic all-zero vectors using action edges, code 5, straight from the Catalog. That accidentally taught the model that non-zero attachment vectors sitting on code-7 edges looked suspicious.',
        vi: 'Cách tăng cường dữ liệu ban đầu lại tạo các vector giả toàn số không rồi gắn qua cạnh hành động mã 5 nối từ Catalog, vô tình dạy mô hình rằng cứ gặp đỉnh đính kèm khác không nằm trên cạnh mã 7 là bất thường.',
      },
      {
        en: 'Sampling with replacement from those 236 real benign filespec vectors over code-7 edges removed that mismatch completely, dropping arXiv false alarms from 10 out of 10 to 0 out of 10 with zero added parameters (Table 6, Table 15).',
        vi: 'Khi em chuyển sang lấy mẫu có hoàn lại trực tiếp từ đúng 236 vector đính kèm sạch có thật đó và nối đúng cạnh mã 7, sự lệch phân phối biến mất hoàn toàn, kéo lỗi báo nhầm arXiv từ 10 trên 10 xuống 0 trên 10 mà không thêm bất kỳ tham số nào (Bảng 6 và Bảng 15).',
      },
    ],
  },
  {
    id: 'q6',
    code: 'Q6',
    thesisPdfPage: 60,
    refLabel: 'Chapter 3 · Fig. 20, Table 23 & Table C.1',
    questionEn: 'Since Temperature Scaling already lowers ECE to 0.001595, why do we still need Mondrian Conformal Prediction?',
    questionVi: 'Đã có Temperature Scaling kéo sai số hiệu chuẩn ECE xuống 0,001595 rồi, cần thêm Mondrian Conformal để làm gì?',
    intuitionVi:
      'Hiểu gốc: Temperature Scaling chỉnh vạch nhiệt kế cho chuẩn trên bệnh quen, nhưng vẫn chỉ ra 1 con số bắt phải chọn Sạch hoặc Độc. Mondrian Conformal cấp giấy bảo hành sai số dưới 1% cho từng lớp và cho phép máy nói Ca này 50/50 ({0,1}) hoặc Ca này dị dạng chưa gặp bao giờ (∅) để chuyển người thật kiểm tra.',
    segments: [
      {
        en: 'They solve two different operational problems. Temperature Scaling aligns average probabilities on familiar data, yet it still emits a single point score that forces a binary decision even on strange or drifting files.',
        vi: 'Dạ hai kỹ thuật này giải quyết hai bài toán vận hành khác nhau ạ. Temperature Scaling giúp xác suất dự đoán khớp với tần suất thực tế trên dữ liệu quen thuộc, nhưng nó vẫn chỉ xuất ra một con số đơn và ép hệ thống phải cắt ngưỡng nhị phân ngay cả khi gặp tệp lạ.',
      },
      {
        en: 'Class-conditional Mondrian Conformal gives finite-sample 1% error guarantees separately for benign and malicious classes, and lets the gateway abstain cleanly via {0, 1} on borderline ambiguity or ∅ on out-of-distribution drift.',
        vi: 'Trong khi đó Mondrian Conformal theo lớp đảm bảo trần sai số mẫu hữu hạn 1% độc lập cho cả lớp sạch lẫn lớp độc, đồng thời mở ra quyền từ chối phán bừa qua tập {0, 1} khi mẫu nằm sát ranh giới hoặc tập rỗng ∅ khi mẫu lệch khỏi phân phối đã học.',
      },
      {
        en: 'In practice, it routes tricky conformance edge cases and 29 shifted wild malware clusters safely to ∅ (48.09% non-benign post-2022), reaches 100% accuracy across all 1,980 internal singletons, and certifies 99.63% of 3,558 external benign PDFs as clean with just 0.20% malicious singletons, while our 1,600-PDF 2020–2026 wild audit honestly shows that triggerless social-engineering drift breaks exchangeability and motivates periodic recalibration (Table 23, Table C.1).',
        vi: 'Thực nghiệm cho thấy tầng này tự động đẩy các tệp kiểm thử đặc tả hiểm hóc và 29 cụm mã độc lệch phân phối sang tập rỗng ∅ an toàn (48,09% không lọt sạch hậu 2022), đạt độ chính xác 100% trên toàn bộ 1.980 phán quyết đơn trị nội bộ và chứng nhận sạch 99,63% trên 3.558 tệp ngoài nguồn với tỷ lệ đơn trị độc chỉ 0,20%, đồng thời phép kiểm định 1.600 tệp mã độc 2020–2026 cũng chỉ ra trung thực rằng mồi nhử lừa đảo không khóa thực thi làm gãy giả định hoán đổi và cần hiệu chuẩn định kỳ (Bảng 23, Bảng C.1).',
      },
    ],
  },
  {
    id: 'q7',
    code: 'Q7',
    thesisPdfPage: 80,
    refLabel: 'Chapter 3 · Table 17 & Algs. B.1/B.2',
    questionEn: 'What happens if an attacker corrupts the /XRef table or crafts broken PDF syntax so parsers cannot build a graph?',
    questionVi: 'Nếu kẻ tấn công cố tình phá hỏng bảng mục lục /XRef hoặc viết sai cú pháp PDF làm bộ đọc không dựng được đồ thị thì hệ thống có sập hay bị mù không?',
    intuitionVi:
      'Hiểu gốc: Bộ trích xuất Bước 1–2 chiếm tới 97,35% thời gian quét cốt lõi và có 3 tầng đỡ: (1) 3 bộ đọc pypdf, QPDF, MuPDF bọc trong trần 45 giây và 1.536 MiB RAM, bung /ObjStm, hex, %%EOF và rút gọn khung chứa 8 bước mà không sập trên cả 42.875 nội bộ + 3.127 sạch + 1.600 mã độc thực tế, đồng thời tách rõ số 0 đo được với giá trị thiếu (null); (2) Hỏng đồ thị thì mặt nạ m_g=0 chuyển 100% sang nhánh 29 đặc trưng tệp đã bỏ cờ lỗi parser; (3) Thử che mù sạch cả đồ thị lẫn Action-IR ở Bảng 17 vẫn bắt 217/219 (99,09%).',
    segments: [
      {
        en: 'The scanner neither crashes nor goes blind, thanks to three resilience layers built into our Stage 1–2 extractor and availability-masked fusion.',
        vi: 'Dạ hệ thống hoàn toàn không bị sập và cũng không bị mù nhờ ba tầng bảo vệ nối tiếp nhau trong bộ trích xuất Bước 1–2 và tầng hợp nhất có mặt nạ khả dụng ạ.',
      },
      {
        en: 'First, our bounded differential extractor — which accounts for 97.35% of core scan time — runs pypdf, QPDF, and MuPDF in memory under 45-second and 1,536-MiB caps, unpacking /ObjStm, hex escapes, multi-%%EOF revisions, and 8-hop container contractions. It classifies broken syntax cleanly as partial or failed with zero worker crashes, separates observed zeros from missing nulls, and logs parser disagreements into our 28-D vector as evasion evidence.',
        vi: 'Thứ nhất, bộ trích xuất đối chiếu có giới hạn — vốn chiếm tới 97,35% thời gian quét cốt lõi — chạy cả ba bộ đọc pypdf, QPDF và MuPDF ngay trong RAM dưới trần 45 giây và 1.536 MiB, bung trọn /ObjStm, chuỗi hex, các phiên bản %%EOF nối đuôi và rút gọn khung chứa 8 bước. Nó phân loại cú pháp hỏng thành trạng thái một phần hoặc lỗi an toàn không sập tiến trình, tách bạch số 0 đo được với giá trị bị thiếu và ghi chính độ vênh giữa ba bộ đọc vào vector 28 chiều làm bằng chứng lẩn tránh.',
      },
      {
        en: 'Second, when no graph can be built, our availability mask zeros out the graph and Action-IR gates and routes 100% of scoring cleanly to the 29-D file branch, which excludes parser-error flags to avoid shortcut bias. In Table 17, withholding both graph channels under noise still catches 217 out of 219 threats (99.09%), with zero worker crashes across all 42,875 internal, 3,127 clean archive, and 1,600 wild MalwareBazaar PDFs.',
        vi: 'Thứ hai, khi không dựng được đồ thị, mặt nạ khả dụng tự động khóa cổng đồ thị và Action-IR để chuyển 100% quyết định sang nhánh 29 đặc trưng tệp vốn đã loại bỏ cờ lỗi parser nhằm chống học lối tắt. Ở Bảng 17, ngay cả khi che khuất đồng thời cả hai nhánh đồ thị kèm nhiễu, mô hình vẫn bắt được 217 trên 219 mẫu độc đạt 99,09%, và hoàn toàn không xảy ra ca sập tiến trình nào trên cả 42.875 tệp nội bộ, 3.127 tệp sạch thực tế lẫn 1.600 tệp mã độc MalwareBazaar ạ.',
      },
    ],
  },
  {
    id: 'q8',
    code: 'Q8',
    thesisPdfPage: 85,
    refLabel: 'Appendix A · Table A.6 & Table C.3',
    questionEn: 'Why eliminate external static rule overrides (policy fusion), and how did that affect the 3,127-PDF archive scan?',
    questionVi: 'Vì sao đề tài loại bỏ hoàn toàn tầng luật tĩnh ghi đè bên ngoài (policy fusion), và việc đó tác động thế nào trên 3.127 tệp quét thực tế?',
    intuitionVi:
      'Hiểu gốc: Luật if-else đứng ngoài giống ông sếp ngang ngược: mạng AI đã bảo file RFC này sạch nhưng luật thấy có chuỗi địa chỉ IP ví dụ là tự ý sửa kết quả thành ĐỘC (sai 385 file thô, lọc kỹ vẫn sai 25 file và cãi nhau với nhãn Conformal). Đưa 28 dấu hiệu vào bên trong mạng để hội chẩn cùng đồ thị nên 0 lần ghi đè, hết sạch mâu thuẫn Conformal, lỗi giảm còn 7/3.127 (0,22%).',
    segments: [
      {
        en: 'On our 3,127 raw archive PDFs from RFC Editor, arXiv, NIST, NASA, Federal Register, and the U.S. Copyright Office (USCO), raw static rules triggered 385 false alarms because clean standards documents print example IPs and attach source files.',
        vi: 'Dạ trên 3.127 tệp PDF gốc từ RFC Editor, arXiv, NIST, NASA, Công báo Liên bang và Văn phòng Bản quyền Hoa Kỳ USCO, bộ luật tĩnh thô báo động giả tới 385 lần vì các tài liệu tiêu chuẩn sạch thường in địa chỉ IP minh họa hoặc đính kèm tệp nguồn.',
      },
      {
        en: 'Even after adding four context filters, external overrides still overruled correct neural predictions on 25 clean files and contradicted our Mondrian Conformal sets.',
        vi: 'Ngay cả sau khi gọt thêm bốn bộ lọc ngữ cảnh, luật ghi đè bên ngoài vẫn bác bỏ nhầm dự đoán đúng của mạng nơ-ron trên 25 tệp sạch và gây mâu thuẫn trực tiếp với tập chứng nhận Mondrian Conformal.',
      },
      {
        en: 'Moving all 28 curated cues inside PDF-TransGraph\'s cross-attention removed every heuristic override, cut false positives a further 72% down to 7 out of 3,127 files (0.22%), eliminated all Conformal contradictions, and preserved 68 out of 68 accuracy on live verification PDFs (Table C.3).',
        vi: 'Khi đưa toàn bộ 28 dấu hiệu này vào tầng chú ý chéo bên trong PDF-TransGraph, hệ thống xóa bỏ hoàn toàn ghi đè cảm tính, giảm thêm 72% báo nhầm xuống chỉ còn 7 trên 3.127 tệp tức 0,22%, triệt tiêu mọi mâu thuẫn với Conformal và vẫn giữ nguyên độ chính xác 68 trên 68 tệp đối chứng thực tế (Bảng C.3).',
      },
    ],
  },
  {
    id: 'q9',
    code: 'Q9',
    thesisPdfPage: 83,
    refLabel: 'Appendix B · Alg. B.4 & Table C.4',
    questionEn: 'Why use surgical in-place pikepdf CDR instead of rasterizing PDF pages into flat images?',
    questionVi: 'Sao không chuyển trang PDF thành ảnh phẳng (rasterize) để khử độc cho nhàn, mà phải phẫu thuật nhị phân tại chỗ bằng pikepdf?',
    intuitionVi:
      'Hiểu gốc: Biến thành ảnh giống photocopy phẳng cuốn sách (mất copy chữ, mất Ctrl+F, mờ chữ vector, phình dung lượng). Phẫu thuật pikepdf giữ nguyên sách thật (SSIM = 1.00, đủ 9.840 ký tự), chỉ gắp kíp nổ, và khóa an toàn bằng cổng hậu kiểm fail-closed (soi lại font, ảnh JBIG2/JPX, QR cộng quét AI lại lần 2 phải ra {benign} mới trả file, không thì cách ly luôn).',
    segments: [
      {
        en: 'Rasterizing pages into flat bitmaps destroys selectable and searchable text, blurs vector typography, breaks internal navigation, and bloats file sizes.',
        vi: 'Dạ biến các trang PDF thành ảnh bitmap phẳng sẽ làm mất hoàn toàn văn bản có thể bôi đen hay bấm Ctrl+F tìm kiếm, làm nhòe chữ vector, hỏng mục lục nội bộ và làm phình to dung lượng tệp.',
      },
      {
        en: 'Instead, our surgical pikepdf engine mutates the original byte stream in place under strict container budgets, stripping only executable keys like OpenAction, JS, XFA, Launch, GoToR, 3D, and deceptive URIs while leaving Pages, Contents, and fonts intact, retaining about 99% byte size and 1.00 SSIM.',
        vi: 'Thay vì vậy, mô-đun pikepdf của em phẫu thuật trực tiếp trên luồng byte gốc dưới ngân sách duyệt khung chứa chặt chẽ, chỉ gỡ bỏ các khóa thực thi như OpenAction, JS, XFA, Launch, GoToR, 3D và link URI lừa đảo trong khi giữ nguyên vẹn cây trang, nội dung chữ và phông chữ, bảo toàn khoảng 99% dung lượng cùng SSIM bằng 1,00.',
      },
      {
        en: 'To match the safety of image flattening, we enforce a fail-closed post-CDR gate: we reinspect fonts, JBIG2 and JPX media codecs, polyglot headers, and QR codes, and require a fresh stateless neural rescan to certify {benign} before releasing the file; otherwise it is automatically quarantined (Algorithm B.4).',
        vi: 'Để đảm bảo độ an toàn chặt chẽ tương đương hướng phẳng hóa ảnh, em khóa cổng hậu kiểm đóng an toàn: kiểm tra lại toàn bộ phông chữ, bộ giải mã ảnh JBIG2/JPX, chữ ký tệp ghép và mã QR, đồng thời bắt buộc quét mạng nơ-ron độc lập lần hai phải đạt chứng nhận {benign} mới giao tệp, nếu không sẽ tự động cách ly ngay (Thuật toán B.4).',
      },
    ],
  },
  {
    id: 'q10',
    code: 'Q10',
    thesisPdfPage: 66,
    refLabel: 'Chapter 3 · Tables 22 & 23 & Table D.2',
    questionEn: 'Can this system actually run on CPU-only school, enterprise, or e-government mail gateways without a GPU?',
    questionVi: 'Hệ thống này có triển khai thực tế được trên máy chủ cổng thư trường học, doanh nghiệp hay dịch vụ công chỉ có CPU không có GPU không?',
    intuitionVi:
      'Hiểu gốc: Chạy cực nhẹ! Cả 3 file ONNX gộp lại chỉ 7,62 MiB, ăn thêm 22,3 MiB RAM, không cần cài PyTorch nặng hàng GB. Trên CPU i5-14400F, phần AI tốn có 3,87 ms (1,66 ms cho mạng chính), quét cả lá thư .eml mất khoảng 145 ms, quét lô đạt 5,03 PDF/giây (hơn 18.100 file/giờ).',
    segments: [
      {
        en: 'Yes, it is built specifically for commodity CPU gateways with zero GPU and zero PyTorch runtime required.',
        vi: 'Dạ hoàn toàn được ạ, toàn bộ gói sản phẩm được thiết kế chuyên biệt cho máy chủ cổng thư chỉ có CPU phổ thông, không cần GPU và không cần cài thư viện PyTorch nặng nề.',
      },
      {
        en: 'Measured on an Intel Core i5-14400F CPU, all three ONNX models total just 7.62 MiB on disk, cold-load in 178.8 milliseconds, and add only 22.33 MiB of RAM. Backbone inference takes 1.662 milliseconds, and all three ONNX models plus Conformal take 3.87 milliseconds, just 2.65% of core scan time.',
        vi: 'Đo thực tế trên CPU Intel Core i5-14400F, cả ba mô hình ONNX chỉ nặng tổng cộng 7,62 MiB, nạp khởi động lạnh mất 178,8 mili-giây và tăng thêm đúng 22,33 MiB RAM. Suy luận mạng chính tốn 1,662 mili-giây, và chạy đủ ba mạng ONNX kèm Conformal chỉ mất 3,87 mili-giây, tức 2,65% thời gian quét cốt lõi.',
      },
      {
        en: 'End-to-end median latency is 134.4 ms in the SDK, 144.6 ms on clean .eml mail, and 418.5 ms for full surgical CDR plus rescanning, sustaining 5.03 PDFs per second, over 18,000 PDFs an hour, across four CPU workers (Tables 22 and 23).',
        vi: 'Tính trọn gói đầu-cuối, độ trễ trung vị là 134,4 mili-giây ở SDK, 144,6 mili-giây cho thư .eml sạch và 418,5 mili-giây cho cả phẫu thuật CDR kèm quét lại, đạt thông lượng 5,03 tệp mỗi giây tức hơn 18.000 tệp PDF mỗi giờ chỉ với 4 luồng CPU (Bảng 22 và 23).',
      },
    ],
  },
  {
    id: 'q11',
    code: 'Q11',
    thesisPdfPage: 38,
    refLabel: 'Sec. 1.2.4, Sec. 2.4.1 & Sec. 3.6.4',
    questionEn: 'Why design a compact 959,992-parameter Graph Transformer instead of using a large pretrained LLM or Transformer on every PDF object?',
    questionVi: 'Sao không dùng mô hình ngôn ngữ lớn (LLM) hoặc Transformer tiền huấn luyện thật to đọc từng đối tượng PDF, mà lại thiết kế mạng gọn chưa tới 1 triệu tham số?',
    intuitionVi:
      'Hiểu gốc: Đúng tinh thần đánh đổi kỹ thuật Thầy Tuấn nhấn mạnh: hơn 90% đối tượng trong PDF là phông chữ, tọa độ dòng kẻ và trang văn bản vô hại. Đem LLM đọc từng đối tượng như PDFObj2Vec tốn hàng trăm mili-giây hoặc phải có GPU đắt tiền, trong khi mạng 960 nghìn tham số của mình đã đạt F1 0.9993 và PR-AUC 0.999999 chỉ trong 1,66 ms CPU.',
    segments: [
      {
        en: 'This was a deliberate engineering trade-off between accuracy and inline gateway deployment budgets.',
        vi: 'Dạ đây là sự đánh đổi kỹ thuật có chủ đích giữa độ chính xác và ngân sách phần cứng khi đặt chặn trực tiếp trên cổng mạng ạ.',
      },
      {
        en: 'In a typical PDF, over 90% of indirect objects are passive fonts, color spaces, and page-layout streams that can never trigger code. Running a pretrained language model over every node, as in PDFObj2Vec, burns hundreds of CPU milliseconds on passive layout without solving structural dilution.',
        vi: 'Trong một tệp PDF thông thường, hơn 90% đối tượng gián tiếp chỉ là phông chữ, hệ màu và luồng tọa độ dàn trang không bao giờ có khả năng kích hoạt mã. Việc chạy một mô hình ngôn ngữ lớn trên từng đỉnh như PDFObj2Vec tiêu tốn hàng trăm mili-giây CPU vào phần bố cục thụ động đó mà vẫn không giải quyết triệt để bài toán pha loãng cấu trúc.',
      },
      {
        en: 'Our results show that pairing a compact 959,992-parameter Graphormer with 28-D AST, URI, and QR cross-attention already achieves 0.9993 macro-F1 and 0.999999 PR-AUC while keeping neural time at 3.87 ms inside a 7.62 MiB package that runs anywhere.',
        vi: 'Thực nghiệm của đề tài chứng minh rằng kết hợp khung Graphormer gọn 959.992 tham số với chú ý chéo 28 chiều từ AST, URI và QR đã đạt F1 vĩ mô 0,9993 và PR-AUC 0,999999, trong khi gói gọn toàn bộ phần học sâu trong 3,87 mili-giây và 7,62 MiB để triển khai được ở bất cứ đâu.',
      },
    ],
  },
  {
    id: 'q12',
    code: 'Q12',
    thesisPdfPage: 86,
    refLabel: 'Appendix C · Table C.5 & Live Terminal',
    questionEn: 'How can the Committee verify that all five-seed runs and the air-gapped 3,127-PDF benign + 1,600-PDF wild malware scans were genuinely executed rather than estimated?',
    questionVi: 'Làm sao Hội đồng kiểm chứng được toàn bộ kết quả 5 seed cùng đợt quét 3.127 PDF sạch và 1.600 PDF mã độc trên máy ảo cách ly là số chạy thật chứ không phải ước lượng?',
    intuitionVi:
      'Hiểu gốc: Mọi bảng biểu trong luận văn đều do code Python đọc trực tiếp từ các thư mục log JSON khóa mã băm SHA-256 trong reports/experiments/ (liệt kê đủ 64 ký tự hex ở Bảng C.5), riêng cả hai đợt quét máy ảo REMnux (3.127 tệp sạch và 1.600 tệp mã độc 2020–2026) đều có nhật ký vmware.log chứng minh 0 kết nối mạng lúc chạy. Mở cửa sổ PowerShell chiếu trực tiếp lệnh Get-Content ngay tại chỗ.',
    segments: [
      {
        en: 'Every table and chart in the report is built programmatically from immutable JSON experiment logs under reports/experiments/, each indexed with its full 64-character SHA-256 digest in Appendix C, Table C.5.',
        vi: 'Dạ mọi bảng số liệu và biểu đồ trong báo cáo đều được sinh tự động bằng mã nguồn từ các thư mục nhật ký JSON bất biến lưu trong reports/experiments/, kèm mã băm SHA-256 đủ 64 ký tự đối chiếu tại Phụ lục C, Bảng C.5 ạ.',
      },
      {
        en: 'For both the 3,127-PDF benign scan and the 1,600-PDF 2020–2026 MalwareBazaar wild scan on REMnux, our automated lifecycle runner also verifies the hypervisor vmware.log receipt confirming zero virtual network connections during execution before exporting the hashed JSON metrics.',
        vi: 'Riêng với cả đợt quét 3.127 tệp sạch lẫn đợt quét 1.600 tệp mã độc MalwareBazaar 2020–2026 trên máy ảo REMnux cách ly, trình điều phối tự động còn kiểm tra biên nhận vmware.log ở tầng ảo hóa để chứng minh không có bất kỳ kết nối mạng nào trong suốt lúc phân tích trước khi xuất tệp JSON khóa mã băm.',
      },
      {
        en: 'I have the PowerShell terminal open right here on my laptop and would be glad to display the raw five-seed summary, the 3,127-PDF benign and 1,600-PDF wild air-gapped logs, and the CPU ONNX benchmark JSON live on screen right now.',
        vi: 'Em đã mở sẵn cửa sổ PowerShell ngay trên máy thuyết trình và rất sẵn lòng mở trực tiếp tệp JSON tổng hợp 5 seed, nhật ký quét 3.127 tệp sạch và 1.600 tệp mã độc trên REMnux cùng tệp đo hiệu năng CPU ONNX lên màn hình ngay bây giờ để Quý Thầy đối chiếu ạ.',
      },
    ],
  },
];
