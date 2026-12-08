// Natural podium defense script (19 slides, 3 live demos, 12 Q&As) — v33 EN + VI
// Synced with BaoCao_LuanVan_B2205987_TheoHuongDanThay_v33_EN.pdf (93p) and Slide_BaoVe_..._v33_EN.pdf (19p)

export const SLIDE_SCRIPTS = [
  {
    id: 1,
    timeRange: '00:00 – 00:35',
    targetSec: 35,
    thesisPdfPage: 1,
    thesisLabel: 'Cover',
    titleEn: 'Title & Core Practical Results',
    titleVi: 'Mở đầu & Bốn kết quả thực tế',
    stageCueVi: 'Đứng thẳng, nhìn Hội đồng chào nhẹ, sau đó chỉ tay xuống 4 ô số cuối slide.',
    intuitionVi:
      'Mở bài trên bục không đọc dãy số 6 chữ số thập phân như máy. Hãy nêu câu hỏi thực tế của đề tài rồi chỉ vào 4 ô dưới đáy slide nói tròn ý dễ nghe.',
    segments: [
      {
        en: 'Good afternoon to the Evaluation Committee, and thank you for being here for my defense today. My name is Thach Nguyen Khang, Student ID B2205987, supervised by Dr. Thai Minh Tuan.',
        vi: 'Em xin kính chào Quý Thầy trong Hội đồng và cảm ơn Quý Thầy đã dành thời gian cho buổi bảo vệ của em hôm nay. Em là Thạch Nguyễn Khang, mã số B2205987, do Thầy TS. Thái Minh Tuấn hướng dẫn.',
      },
      {
        en: 'My thesis tackles a very practical security question: how can an email or document gateway catch malicious PDFs, and clean them safely, without ever opening or running the file?',
        vi: 'Đề tài của em giải quyết một câu hỏi rất thực tế ở cổng thư điện tử và cổng văn bản: làm sao phát hiện file PDF độc hại và làm sạch nó an toàn mà không bao giờ phải mở hay chạy thử file đó?',
      },
      {
        en: 'If you glance at the four boxes at the bottom, you can see what our static system delivers: over 99.9% five-seed F1, 99.08% recall even under 100-branch evasion, just 7 false alarms across 3,127 real archive PDFs, and 1.66 milliseconds of model time on an ordinary CPU.',
        vi: 'Nhìn vào bốn ô số dưới đáy slide, Quý Thầy có thể thấy kết quả thực tế của hệ thống tĩnh này: điểm F1 trung bình 5 lần chạy vượt 99,9%, giữ 99,08% độ nhạy ngay cả khi kẻ tấn công ngụy trang 100 nhánh sạch, chỉ báo nhầm 7 trên 3.127 tài liệu gốc, và thời gian chạy mô hình chỉ 1,66 mili-giây trên CPU thường.',
      },
    ],
  },
  {
    id: 2,
    timeRange: '00:35 – 00:42',
    targetSec: 7,
    thesisPdfPage: 6,
    thesisLabel: 'TOC (p. iv)',
    titleEn: 'Presentation Outline (< 8s)',
    titleVi: 'Bố cục bài nói (Lướt dưới 8 giây)',
    stageCueVi: 'Nói gọn đúng 1 câu trong 6 đến 7 giây rồi bấm sang Slide 3 ngay, tuyệt đối không đọc từng ô.',
    intuitionVi:
      'Đúng lời Thầy Tuấn dặn: slide nội dung phải có cho chỉnh tề nhưng chỉ lướt 1 câu chuyển ý dưới 8 giây.',
    segments: [
      {
        en: 'Over the next fourteen minutes, I will walk through the core problem and prior gaps, our three research questions, how the defense pipeline works, our test results, and a live demo.',
        vi: 'Trong mười bốn phút tới, em xin đi từ bài toán thực tế và khoảng trống nghiên cứu, ba câu hỏi đặt ra, cách hệ thống hoạt động, kết quả thực nghiệm, rồi chuyển sang demo trực tiếp.',
      },
    ],
  },
  {
    id: 3,
    timeRange: '00:42 – 01:32',
    targetSec: 50,
    thesisPdfPage: 15,
    thesisLabel: 'Part 1 (p. 1)',
    titleEn: 'Problem Statement: Why Flat Keyword Counters Fail',
    titleVi: 'Đặt vấn đề: Vì sao đếm từ khóa phẳng bị qua mặt?',
    stageCueVi: 'Chỉ 2 thẻ trên bên phải trước, sau đó chỉ vào đường mũi tên đỏ bên trái (giấu 1 công tắc nổ giữa 100 phòng trống).',
    intuitionVi:
      'Ví dụ đời sống: Hãy tưởng tượng kẻ gian lắp 1 công tắc kích nổ ngay sau cửa chính, rồi xây thêm 100 căn phòng trống sạch sẽ xung quanh. Nếu bảo vệ chỉ tính tỷ lệ phòng sạch trên cả tòa nhà (đếm từ khóa phẳng), thấy 99% là phòng sạch nên cho qua. Nhưng nếu lần theo sơ đồ đường dây điện có hướng, sợi dây từ cửa chính tới công tắc nổ vẫn nằm nguyên đó.',
    segments: [
      {
        en: 'So why do malicious PDFs still slip past scanners? Most people picture a PDF as flat text on a page, like a printed letter. Under the ISO specification, though, a PDF is wired like a building map of connected objects, where normal pages sit right next to auto-run actions, JavaScript, forms, and web links.',
        vi: 'Vậy tại sao PDF độc hại vẫn lọt qua nhiều bộ quét? Đa số mọi người hình dung PDF giống một trang chữ phẳng. Nhưng bên trong chuẩn ISO, PDF lại được đấu nối như sơ đồ một tòa nhà gồm các đối tượng liên kết với nhau, nơi trang văn bản bình thường nằm cạnh các lệnh tự chạy, mã JavaScript, biểu mẫu và đường link.',
      },
      {
        en: 'As shown on the top right, opening every incoming file inside a sandbox reader takes seconds per file, which bottlenecks busy mail servers and still misses passive phishing or QR traps.',
        vi: 'Như ở ô trên bên phải, nếu mở từng file trong môi trường giả lập để xem nó làm gì thì mất hàng giây mỗi file, gây nghẽn máy chủ thư mà vẫn bỏ sót các bẫy tĩnh như link lừa đảo hay mã QR.',
      },
      {
        en: 'Because of that, fast static scanners usually count keywords across the whole file. Now look at the diagram on the left to see the flaw. Imagine someone wires a hidden trigger right behind the front door, then builds a hundred clean, empty rooms around it.',
        vi: 'Vì vậy các bộ quét nhanh thường chỉ đếm tỷ lệ từ khóa trên toàn file. Quý Thầy nhìn sang sơ đồ bên trái sẽ thấy ngay điểm yếu: hãy tưởng tượng kẻ tấn công nối sẵn một công tắc kích hoạt ngay sau cửa chính, rồi xây thêm một trăm căn phòng trống sạch sẽ bao quanh.',
      },
      {
        en: 'If you only measure global ratios, all those clean rooms dilute the averages until the file looks completely harmless. Yet that red directed path from the Catalog root to the Action and Script has not changed at all. To catch it quickly, we must model that directed wiring without executing the file.',
        vi: 'Nếu chỉ đo tỷ lệ trung bình toàn cục, một trăm phòng sạch kia sẽ pha loãng mọi con số khiến file trông hoàn toàn vô hại. Thế nhưng sợi dây màu đỏ nối có hướng từ gốc Catalog sang Action và Script thì vẫn nằm nguyên tại chỗ. Muốn bắt nhanh và chuẩn, ta bắt buộc phải giữ được sơ đồ đường dây có hướng đó mà không cần chạy file.',
      },
    ],
  },
  {
    id: 4,
    timeRange: '01:32 – 02:25',
    targetSec: 53,
    thesisPdfPage: 22,
    thesisLabel: 'Sec. 1.2 (p. 8)',
    titleEn: 'Research Gap Across Five Detection Families',
    titleVi: 'Khoảng trống của 5 nhóm nghiên cứu (2016–2025)',
    stageCueVi: 'Lướt tay theo 3 cụm dòng từ trên xuống dưới bảng, rồi quét ngang hàng tiêu đề chốt khoảng trống.',
    intuitionVi:
      'Đừng đọc từng dấu tích xanh đỏ trong bảng như đọc bảng cửu chương. Hãy gom thành câu chuyện 3 thế hệ: (1) Mở trình đọc thật thì quá chậm, (2) Làm phẳng cấu trúc thì bị pha loãng hoặc mất liên kết chéo, (3) Lên đồ thị năm 2025 thì hoặc báo nhầm tài liệu có file đính kèm, hoặc nhét mô hình ngôn ngữ lớn vào từng nút làm CPU chạy quá nặng.',
    segments: [
      {
        en: 'Before designing our approach, we reviewed five representative detection families from 2016 to 2025 in this comparison table.',
        vi: 'Trước khi bắt tay thiết kế giải pháp, em đã đối chiếu năm nhóm công trình tiêu biểu giai đoạn 2016 đến 2025 trên bảng này.',
      },
      {
        en: 'At the top, Carmony hooks inside Adobe Reader at runtime, which costs seconds per document. Chen speeds things up statically with tree paths, and TRANSCENDENT adds statistical rejection for uncertain files, yet both flatten the PDF graph and lose cross-references or suffer from dilution.',
        vi: 'Ở dòng đầu, Carmony móc trực tiếp vào trình đọc Adobe lúc chạy nên tốn hàng giây mỗi tài liệu. Chen chuyển sang duyệt đường dẫn cây tĩnh cho nhanh, còn TRANSCENDENT bổ sung cơ chế từ chối mẫu đáng ngờ, nhưng cả hai vẫn làm phẳng cấu trúc PDF nên mất tham chiếu chéo và dễ bị pha loãng.',
      },
      {
        en: 'In 2025, two works moved onto object graphs. VAPD learns normal graph patterns, which unfortunately raises false alarms when clean academic papers carry legitimate attachments. Meanwhile, PDFObj2Vec runs a heavy language model on every single PDF object, spending huge CPU effort reading harmless fonts and layout blocks.',
        vi: 'Đến năm 2025 có hai nghiên cứu đưa lên đồ thị đối tượng. VAPD học khuôn mẫu đồ thị sạch, nhưng lại dễ báo động giả khi gặp bài báo khoa học đính kèm nhiều tệp hợp lệ. Còn PDFObj2Vec lại chạy mô hình ngôn ngữ nặng trên từng đối tượng một, tốn rất nhiều tài nguyên CPU chỉ để đọc các phông chữ và khung trang vô hại.',
      },
      {
        en: 'Looking across all six columns, no existing method jointly solves grafting resistance, attachment precision, calibrated abstention, object localization, and lossless file cleaning in milliseconds on a CPU.',
        vi: 'Nhìn xuyên suốt cả sáu cột trên bảng, chưa có công trình nào giải quyết trọn gói cùng lúc khả năng chống chèn nhánh, không báo nhầm đính kèm hợp pháp, tự nhận biết độ bất định, chỉ đúng đối tượng độc và làm sạch giữ nguyên hiển thị chỉ trong vài mili-giây trên CPU.',
      },
    ],
  },
  {
    id: 5,
    timeRange: '02:25 – 03:13',
    targetSec: 48,
    thesisPdfPage: 18,
    thesisLabel: 'Objectives (p. 4)',
    titleEn: 'Three Problem-Driven Research Questions',
    titleVi: 'Ba câu hỏi nghiên cứu bám sát thực tế',
    stageCueVi: 'Chỉ lần lượt 3 cột từ trái sang phải (RQ1, RQ2, RQ3), rồi chỉ nhẹ hàng ô màu phía dưới.',
    intuitionVi:
      'Nhớ cực dễ theo 3 chữ: RQ1 = Không sót độc khi bị chèn 100 nhánh rơm; RQ2 = Không bắt oan tài liệu sạch có kẹp file đính kèm; RQ3 = Đáng tin, chỉ đúng chỗ độc và phẫu thuật sạch nhanh trên CPU thường.',
    segments: [
      {
        en: 'Those exact gaps motivate the three research questions guiding my thesis.',
        vi: 'Chính những khoảng trống đó dẫn tới ba câu hỏi nghiên cứu xuyên suốt của luận văn.',
      },
      {
        en: 'First, RQ1 asks: without dynamic execution, how can a static representation keep catching hidden triggers even when an attacker buries them behind up to 100 grafted clean branches?',
        vi: 'Thứ nhất, RQ1 đặt câu hỏi: nếu không chạy thử file, làm sao biểu diễn tĩnh vẫn bắt chuẩn nhánh kích hoạt khi kẻ tấn công giấu nó sau tới 100 nhánh đối tượng sạch ghép thêm?',
      },
      {
        en: 'Second, RQ2 asks: in everyday academic and administrative documents, how do we reliably separate real exploit chains from legitimate attachments at a very low false-positive rate?',
        vi: 'Thứ hai, RQ2 hỏi rằng: trên các tài liệu học thuật và hành chính ngoài thực tế, làm sao phân biệt rạch ròi chuỗi kích hoạt độc hại với các tệp đính kèm hợp pháp mà giữ tỷ lệ báo nhầm ở mức thật thấp?',
      },
      {
        en: 'And third, RQ3 asks: can we deliver calibrated uncertainty, suspicious-object localization, and visually lossless recovery together in CPU milliseconds? The bottom tiles outline the locked test protocols we use to answer each one.',
        vi: 'Và thứ ba, RQ3 đặt ra: liệu ta có thể cung cấp đồng thời độ bất định đáng tin cậy, định vị đúng đối tượng nghi vấn và khôi phục file sạch nguyên vẹn giao diện chỉ trong vài mili-giây trên CPU hay không? Hàng ô bên dưới tóm tắt quy trình kiểm định cho từng câu hỏi.',
      },
    ],
  },
  {
    id: 6,
    timeRange: '03:13 – 04:05',
    targetSec: 52,
    thesisPdfPage: 31,
    thesisLabel: 'Sec. 2.1 (p. 17)',
    titleEn: 'System Overview: Six-Stage Static Defense Pipeline',
    titleVi: 'Tổng quan quy trình phòng vệ tĩnh 6 bước',
    stageCueVi: 'Chỉ vào sơ đồ lớn bên trái đi từ bước (1) tới (6) như đang dẫn thầy cô đi thăm dây chuyền kiểm tra ở sân bay.',
    intuitionVi:
      'Hình dung như trạm soi chiếu 6 bước ở sân bay: (1) Ba máy soi đọc an toàn trong RAM, (2) Chụp 4 góc nhìn, (3) Mạng chính PDF-TransGraph hội chẩn ra điểm, (4) Nhánh phụ phân loại kiểu tấn công và link, (5) Cổng Conformal đóng dấu chắc chắn hay giữ lại hỏi, (6) Đóng gói ONNX siêu nhẹ kèm bàn phẫu thuật pikepdf gắp kíp nổ.',
    segments: [
      {
        en: 'To answer all three questions in one system, Slide 6 shows our six-stage pipeline on the left, taking raw PDF bytes all the way to a verified safe copy.',
        vi: 'Để giải quyết cả ba câu hỏi trong cùng một hệ thống, Slide 6 bên trái trình bày dây chuyền sáu bước đi từ luồng byte thô tới bản PDF sạch đã kiểm chứng.',
      },
      {
        en: 'In Stages 1 and 2, three independent parsers inspect the bytes safely in memory under strict time and RAM caps. From that parse, we build four compact views: 29 file statistics, the directed object graph, a local neighborhood around triggers called Action-IR, and 28 fast semantic cues from scripts, links, and QR codes.',
        vi: 'Ở Bước 1 và 2, ba bộ phân tích độc lập đọc byte an toàn trong bộ nhớ dưới giới hạn thời gian và RAM chặt chẽ. Từ đó hệ thống tạo ra bốn góc nhìn gọn nhẹ: 29 thống kê cấp tệp, đồ thị đối tượng có hướng, vùng lân cận quanh điểm kích hoạt gọi là Action-IR, và 28 dấu hiệu ngữ nghĩa từ mã lệnh, đường link cùng mã QR.',
      },
      {
        en: 'In Stages 3 and 4, our unified four-modality network, PDF-TransGraph, fuses those four views into a single calibrated probability with zero hardcoded rule overrides, while parallel heads identify eight behavior families and suspicious URLs.',
        vi: 'Sang Bước 3 và 4, mạng hợp nhất bốn kênh PDF-TransGraph dung hợp cả bốn góc nhìn thành một xác suất hiệu chuẩn duy nhất mà không dùng bất kỳ luật ghi đè cứng nào, song song với các nhánh phụ nhận diện tám nhóm hành vi độc và đường dẫn đáng ngờ.',
      },
      {
        en: 'Finally, Stage 5 uses Mondrian Conformal prediction to certify confident verdicts or abstain on unfamiliar files, and Stage 6 runs compact ONNX inference alongside surgical pikepdf disarming and rescanning.',
        vi: 'Cuối cùng, Bước 5 dùng Mondrian Conformal để đóng dấu chứng nhận các ca rõ ràng hoặc chủ động từ chối phán bừa trên mẫu lạ, còn Bước 6 triển khai gói ONNX gọn nhẹ kèm mô-đun phẫu thuật pikepdf cắt bỏ mã độc và quét kiểm tra lại.',
      },
    ],
  },
  {
    id: 7,
    timeRange: '04:05 – 05:03',
    targetSec: 58,
    thesisPdfPage: 33,
    thesisLabel: 'Sec. 2.3 (p. 19)',
    titleEn: 'Directed Graph & Conditional Causal Cone',
    titleVi: 'Đồ thị có hướng & Quy tắc Kẹp ghim vs Công tắc',
    stageCueVi: 'Chỉ hình đối chiếu Sạch và Độc bên trái, rồi nhấn mạnh vào thẻ thứ 2 bên phải (Conditional Sink Set S).',
    intuitionVi:
      'Ví dụ đời sống đắt giá nhất ở slide này: Hãy so sánh chiếc kẹp ghim giấy với công tắc kích nổ. Một bài báo khoa học đính kèm file mã nguồn LaTeX giống như tập hồ sơ có kẹp ghim giấy: nếu không có công tắc tự chạy (action hay script), cái kẹp ghim đó nằm im hoàn toàn vô hại. Chỉ khi trong file có công tắc chạy mã thì hệ thống mới bật đèn khoanh vùng bán kính 8 bước quanh công tắc (vùng nón nhân quả Action-IR) để soi kỹ.',
    segments: [
      {
        en: 'Slide 7 zooms in on how we build that graph. We keep up to 200 priority objects across 9 vertex types and 8 reference codes, contracting passive containers up to 8 hops, and we separate a true measured zero from a missing null when parsing fails.',
        vi: 'Slide 7 đi sâu vào cách dựng đồ thị đối tượng. Hệ thống giữ tối đa 200 đỉnh ưu tiên thuộc 9 loại đối tượng và 8 mã tham chiếu, rút gọn các khung chứa thụ động tối đa 8 bước, đồng thời tách bạch rõ giá trị 0 đo được với giá trị khuyết khi bộ đọc gặp lỗi.',
      },
      {
        en: 'Now look at the middle card on the right: our Conditional Sink Set S. Think of the everyday difference between a paperclip and a detonator switch. Scientific papers on arXiv often attach source files or data tables, just like clipping extra sheets to a folder. Without a switch to launch them, passive attachments cannot execute on their own.',
        vi: 'Bây giờ xin Quý Thầy nhìn vào thẻ giữa bên phải: tập đích kích hoạt có điều kiện S. Hãy hình dung sự khác nhau ngoài đời giữa một chiếc ghim kẹp giấy và một công tắc kích nổ. Bài báo khoa học trên arXiv thường đính kèm tệp mã nguồn hay bảng dữ liệu giống như kẹp thêm giấy vào bìa hồ sơ. Nếu không có công tắc kích hoạt, tệp đính kèm tự nó không thể tự chạy được.',
      },
      {
        en: 'So our rule is conditional: S always collects active action and script vertices, and it admits file-attachment vertices only if at least one action or script vertex exists in the graph. On a clean paper carrying passive attachments, S stays empty and generates no false alarm.',
        vi: 'Vì vậy quy tắc của em có điều kiện rõ ràng: tập S luôn thu thập các đỉnh action và script, nhưng chỉ nhận đỉnh đính kèm khi trong đồ thị có ít nhất một đỉnh action hoặc script. Nhờ vậy trên bài báo sạch chỉ có tệp đính kèm tĩnh, tập S hoàn toàn rỗng và không gây báo động giả.',
      },
      {
        en: 'Whenever S is active, we trace the eight-hop directed cone leading into those sinks to form our 24-D Action-IR vector, paired with 29 file features without parser-error flags, 23 structural node features, and 28 semantic cues.',
        vi: 'Ngược lại, hễ tập S có công tắc hoạt động, hệ thống lập tức khoanh vùng nón có hướng 8 bước đổ về đích đó để tạo vector Action-IR 24 chiều, kết hợp cùng 29 đặc trưng tệp không chứa cờ lỗi parser, 23 đặc trưng đỉnh và 28 dấu hiệu ngữ nghĩa.',
      },
    ],
  },
  {
    id: 8,
    timeRange: '05:03 – 06:03',
    targetSec: 60,
    thesisPdfPage: 36,
    thesisLabel: 'Sec. 2.4.1 (p. 22)',
    titleEn: 'Unified 4-Modality PDF-TransGraph Architecture',
    titleVi: 'Kiến trúc PDF-TransGraph: Bản đồ GPS & Hội chẩn 28 chiều',
    stageCueVi: 'Chỉ sơ đồ kiến trúc bên trái từ trên xuống dưới tương ứng với 3 thẻ bên phải.',
    intuitionVi:
      'Có 3 hình ảnh đời thường giúp nói slide này cực trôi chảy: (1) GNN truyền thống giống trò truyền tin rỉ tai qua từng nhà nên đi xa bị loãng, còn Graphormer giống bản đồ GPS nhìn từ trên cao biết sẵn từ nút A sang nút B đi xuôi mấy bước, đi ngược mấy bước; (2) Trọng số gộp w_i giống chiếc đèn pin rọi sẵn vào nút khả nghi nhất ngay trong 1 lượt chạy; (3) Chú ý chéo 28-D giống bác sĩ hội chẩn giữa nội dung mã lệnh với cấu trúc đồ thị thay vì bảo vệ bắt cứng if-else, và có cầu dao tự ngắt về 0 khi 22 kênh sự kiện đầu bằng 0.',
    segments: [
      {
        en: 'Slide 8 presents our unified PDF-TransGraph model. Even with four input channels, the entire network stays compact at 959,992 parameters and exports to one branchless 3.60-megabyte ONNX file.',
        vi: 'Slide 8 trình bày kiến trúc PDF-TransGraph hợp nhất của đề tài. Dù kết hợp bốn kênh đầu vào, toàn bộ mạng vẫn rất gọn với 959.992 tham số và xuất ra đúng một tệp ONNX không rẽ nhánh nặng chỉ 3,60 megabyte.',
      },
      {
        en: 'First, why use Graphormer layers instead of a standard message-passing GNN? Standard GNNs pass signals one neighbor at a time like a game of telephone, so across several hops a small trigger gets washed out by dozens of normal pages. Our three Graphormer layers act like a bird\'s-eye GPS map: every object attends to every other object at once, adding forward distance, reverse distance, and edge type directly into the attention score.',
        vi: 'Đầu tiên, tại sao em chọn lớp Graphormer thay vì mạng GNN truyền tin láng giềng kiểu cũ? GNN truyền thống chuyền tín hiệu qua từng nút kề giống trò truyền tin rỉ tai, đi qua vài bước là tín hiệu từ kíp nổ nhỏ bị hàng chục trang giấy thường làm loãng mất. Ngược lại, ba lớp Graphormer hoạt động như bản đồ GPS nhìn từ trên cao: mọi đối tượng nhìn thấy nhau cùng lúc, cộng trực tiếp khoảng cách đi xuôi, đi ngược và loại dây nối vào điểm chú ý.',
      },
      {
        en: 'Second, at readout, we combine attention pooling with max pooling. Those attention weights w_i work like a built-in flashlight, ranking which PDF object looks most suspicious in the exact same forward pass.',
        vi: 'Thứ hai, ở tầng đọc ra, em ghép gộp có trọng số chú ý với gộp cực đại. Chính bộ trọng số chú ý w_i này đóng vai trò như chiếc đèn pin tích hợp sẵn, xếp hạng ngay đối tượng PDF nào đáng ngờ nhất chỉ trong một lượt chạy duy nhất.',
      },
      {
        en: 'Third, instead of bolting fragile if-else rule overrides onto the output, our 28-D semantic vector queries the file, graph, and cone embeddings through cross-attention, like specialists consulting together. And when the 22 active event channels are all zero, a zero-mask shuts this shift off completely, preserving exact bit-for-bit structural output.',
        vi: 'Thứ ba, thay vì gắn các luật if-else cứng nhắc đè lên đầu ra, vector ngữ nghĩa 28 chiều sẽ hỏi chéo trực tiếp lên ba nhánh cấu trúc giống như cuộc hội chẩn giữa các chuyên gia. Và khi 22 kênh sự kiện đầu đều bằng không, một công tắc mặt nạ sẽ ngắt hoàn toàn phần cộng thêm này, giữ nguyên kết quả cấu trúc khớp tuyệt đối đến từng bit.',
      },
    ],
  },
  {
    id: 9,
    timeRange: '06:03 – 06:58',
    targetSec: 55,
    thesisPdfPage: 41,
    thesisLabel: 'Sec. 2.4.2 (p. 27)',
    titleEn: 'Two-Stage Training & The arXiv Bootstrap Fix',
    titleVi: 'Huấn luyện 2 giai đoạn & Câu chuyện sửa lỗi 10/10 bài arXiv',
    stageCueVi: 'Chỉ cột cao rơi xuống 0 trên biểu đồ bên trái khi kể câu chuyện hình nộm số 0 cắm nhầm dây.',
    intuitionVi:
      'Kể slide này như kể chuyện bắt bệnh thật lúc làm luận văn: Lúc đầu muốn dạy máy quen với file có đính kèm sạch, ta lại tạo hình nộm toàn số 0 rồi cắm nhầm vào dây kích hoạt (mã 5). Tới khi gặp bài báo arXiv thật ngoài đời dùng file đính kèm có dung lượng thật nối bằng dây tham chiếu thường (mã 7), máy thấy lạ nên báo độc nhầm cả 10/10 bài. Mở tập train ra thấy có sẵn 236 mẫu đính kèm sạch ngoài đời thật nối dây mã 7, lấy đúng 236 mẫu thật đó dạy lại thì lỗi tụt từ 10/10 về đúng 0/10.',
    segments: [
      {
        en: 'Slide 9 covers our two-stage training and a practical false-positive lesson. Stage 1 pretrains for 6 self-supervised epochs on 36,542 PDFs by reconstructing masked features. Stage 2 then runs 24 structural epochs with a grafting monotonicity penalty, followed by 28 epochs tuning the 28-D cross-attention head while the backbone stays frozen.',
        vi: 'Slide 9 trình bày quy trình huấn luyện hai giai đoạn cùng một bài học thực tế rất thú vị khi xử lý báo động giả. Giai đoạn 1 tự học không giám sát trong 6 epoch trên 36.542 file PDF bằng cách khôi phục đặc trưng bị che. Giai đoạn 2 huấn luyện cấu trúc 24 epoch kèm hàm phạt chống pha loãng khi ghép nhánh, rồi đóng băng khung xương để tinh chỉnh nhánh chú ý chéo 28 chiều trong 28 epoch.',
      },
      {
        en: 'Now look at the left chart. In an earlier version, our model falsely flagged 10 out of 10 clean arXiv LaTeX bundles. When we inspected the graphs, the culprit was synthetic zero-padding.',
        vi: 'Xin Quý Thầy nhìn vào biểu đồ bên trái. Ở phiên bản thử nghiệm ban đầu, mô hình báo nhầm tới 10 trên 10 gói bài báo LaTeX sạch từ arXiv. Khi mở đồ thị ra kiểm tra, thủ phạm chính là cách chèn đỉnh đính kèm giả toàn số không.',
      },
      {
        en: 'To simulate benign attachments, zero-padding had been attaching empty all-zero dummy vectors using action edges, code 5. Real arXiv attachments look nothing like empty dummies: they carry real byte sizes and connect via generic reference links, code 7.',
        vi: 'Để giả lập tệp đính kèm lành tính, cách cũ lại lấy các hình nộm rỗng toàn số không rồi cắm nhầm vào dây hành động mã 5. Trong khi đó tệp đính kèm thật trên arXiv có dung lượng thật và nối qua dây tham chiếu thông thường mã 7, nên mô hình thấy lạ và bắt nhầm.',
      },
      {
        en: 'Our training split already contained 236 real benign attachment vertices wired via code-7 edges. Sampling directly from those real examples added zero parameters, eliminated all 10 out of 10 arXiv false alarms, and cut external operating FPR from 0.63% down to 0.17%.',
        vi: 'Ngay trong tập huấn luyện thực ra đã có sẵn 236 đỉnh đính kèm sạch ngoài đời thật nối đúng dây mã 7. Chỉ cần lấy mẫu trực tiếp từ 236 đỉnh thật đó để dạy lại mà không tốn thêm tham số nào, cả 10 trên 10 lỗi báo nhầm arXiv biến mất hoàn toàn, kéo tỷ lệ báo giả ngoài nguồn từ 0,63% xuống chỉ còn 0,17%.',
      },
    ],
  },
  {
    id: 10,
    timeRange: '06:58 – 07:45',
    targetSec: 47,
    thesisPdfPage: 47,
    thesisLabel: 'Sec. 3.1 (p. 33)',
    titleEn: 'Datasets & TLSH >= 31 Anti-Leakage Splits',
    titleVi: 'Dữ liệu thực nghiệm & Chống trùng đề đổi số bằng TLSH',
    stageCueVi: 'Chỉ dòng cuối bảng (RIT 24,337) trước, rồi chỉ lên 4 ô chia tập phía trên và 2 dòng dữ liệu ngoài nguồn.',
    intuitionVi:
      'Ví dụ đời sống: Nhiều tập dữ liệu mã độc lấy 1 file gốc sửa vài byte thành chục biến thể. Chia ngẫu nhiên giống như lấy bài tập về nhà chỉ đổi con số rồi cho vào đề thi cuối kỳ, điểm 99% là điểm học tủ. Băm mờ TLSH >= 31 gom toàn bộ các file hao hao giống nhau nhốt chung vào một giỏ, bắt buộc đề thi (Test) phải là họ file mới hoàn toàn.',
    segments: [
      {
        en: 'Before trusting any accuracy metric, Slide 10 shows how we prevent data leakage. Attackers often generate dozens of PDFs from the same template with minor byte edits. Splitting randomly is like putting homework problems on a final exam with only a few numbers changed.',
        vi: 'Trước khi tin vào bất kỳ con số độ chính xác nào, Slide 10 cho thấy cách đề tài khóa chặt rò rỉ dữ liệu. Kẻ tấn công thường tạo hàng chục file PDF từ cùng một khuôn mẫu chỉ sửa vài byte nhỏ. Nếu chia tập ngẫu nhiên thì chẳng khác nào lấy bài tập về nhà chỉ đổi số rồi đưa vào đề thi cuối kỳ.',
      },
      {
        en: 'We verified that exact inflation on the 24,337-row RIT benchmark at the bottom of the table, then enforced TLSH fuzzy-hash clustering with distance at least 31 across our 42,875 unique internal PDFs, while quarantining 1,452 label conflicts.',
        vi: 'Em đã kiểm chứng hiện tượng điểm ảo đó ngay trên bộ RIT 24.337 dòng ở cuối bảng, từ đó áp dụng gom cụm mã băm mờ TLSH với khoảng cách tối thiểu 31 trên toàn bộ 42.875 file PDF nội bộ duy nhất và cô lập 1.452 mã băm mâu thuẫn nhãn.',
      },
      {
        en: 'In the four boxes at the top, normalizers are fitted solely on the 36,542 training files, keeping validation, calibration, and the 2,027 internal test files strictly separate. Beyond internal data, we also audit false alarms on 474 conformance and publisher files plus an expanded 4,318-PDF external benign archive totaling 2.05 gigabytes.',
        vi: 'Ở bốn ô phía trên, bộ chuẩn hóa chỉ được khớp duy nhất trên 36.542 file huấn luyện, tách biệt hoàn toàn tập xác thực, hiệu chuẩn và 2.027 file kiểm thử. Ngoài dữ liệu nội bộ, em còn kiểm tra báo động giả trên 474 file chuẩn cú pháp và nhà xuất bản cùng kho mở rộng 4.318 file PDF sạch ngoài nguồn nặng 2,05 gigabyte.',
      },
    ],
  },
  {
    id: 11,
    timeRange: '07:45 – 08:33',
    targetSec: 48,
    thesisPdfPage: 50,
    thesisLabel: 'Sec. 3.3 (p. 36)',
    titleEn: 'Five-Seed Stability & Missing-Graph Resilience (RQ2)',
    titleVi: 'Độ ổn định 5 lần chạy & Sức chịu đựng khi hỏng đồ thị (RQ2)',
    stageCueVi: 'Chỉ biểu đồ bên trái (nhánh đồ thị gánh 60,2%), rồi điểm qua 3 ô số bên phải từ trên xuống.',
    intuitionVi:
      'Ý hay nhất ở cuối slide này: Hội đồng rất hay hỏi lỡ hacker cố tình phá hỏng mục lục PDF làm không dựng được đồ thị thì máy mù luôn à? Chỉ ngay vào ô thứ 3 bên phải: Khi cố tình che mù cả nhánh đồ thị lẫn Action-IR và chèn thêm nhiễu, cổng mặt nạ tự chuyển sang nhánh tệp và vẫn bắt được 217/219 mẫu độc (99,09%).',
    segments: [
      {
        en: 'With that leak-free split locked in, Slide 11 answers RQ2 on the 2,027 internal test PDFs across five random seeds.',
        vi: 'Trên nền phân tập không rò rỉ đó, Slide 11 trả lời câu hỏi RQ2 trên 2.027 file kiểm thử nội bộ qua năm hạt giống ngẫu nhiên.',
      },
      {
        en: 'Across five runs, PDF-TransGraph reaches 0.9993 macro-F1 and lowers calibration error by 38.4% compared to removing Action-IR. On canonical seed 42 in the top right box, it classifies 2,026 out of 2,027 files correctly, with zero false alarms across all 898 benign documents.',
        vi: 'Trung bình năm lần chạy, PDF-TransGraph đạt F1 vĩ mô 0,9993 và giảm 38,4% sai số hiệu chuẩn so với khi bỏ vùng nón Action-IR. Trên hạt giống chuẩn 42 ở ô trên cùng bên phải, mô hình phân loại đúng 2.026 trên 2.027 mẫu và không báo nhầm bất kỳ mẫu nào trong toàn bộ 898 tài liệu sạch.',
      },
      {
        en: 'On the left chart, the fusion gate gives 60.2% of its weight to the graph branch, confirming that directed structure leads the decision. Still, what if a badly corrupted PDF prevents graph parsing altogether? In the bottom right box, even when we withhold both the graph and Action-IR under file noise, our availability mask falls back cleanly and catches 217 out of 219 threats, over 99%.',
        vi: 'Ở biểu đồ bên trái, cổng dung hợp dành tới 60,2% trọng số cho nhánh đồ thị, khẳng định cấu trúc có hướng giữ vai trò chủ đạo. Tuy vậy, nếu gặp file bị phá hỏng nặng không dựng được đồ thị thì sao? Ở ô dưới cùng bên phải, ngay cả khi che khuất hoàn toàn cả đồ thị lẫn Action-IR kèm nhiễu cấp tệp, mặt nạ khả dụng vẫn tự chuyển mượt về nhánh tệp và bắt gọn 217 trên 219 mẫu độc, đạt hơn 99%.',
      },
    ],
  },
  {
    id: 12,
    timeRange: '08:33 – 09:23',
    targetSec: 50,
    thesisPdfPage: 54,
    thesisLabel: 'Sec. 3.4 (p. 40)',
    titleEn: 'Adversarial Subtree Grafting Resilience (RQ1)',
    titleVi: 'Thử lửa chèn 100 nhánh sạch: Mô hình phẳng sập, đồ thị đứng vững (RQ1)',
    stageCueVi: 'Chỉ đường đỏ và cam lao dốc trên biểu đồ bên trái trước, rồi chỉ đường nằm ngang trên đỉnh và ô 25/25 bên phải.',
    intuitionVi:
      'Biểu đồ bên trái chính là bằng chứng sống của câu chuyện xây 100 phòng sạch quanh 1 kíp nổ ở Slide 3: MLP phẳng rơi tự do từ 99% xuống 26,15%, còn mô hình của mình nằm ngang trên đỉnh ở mức 99,08% và bắt trọn 25/25 file PDF nhị phân ghép thật.',
    segments: [
      {
        en: 'Slide 12 tests RQ1 directly against the evasion attack we saw earlier: grafting anywhere from 1 up to 100 clean object branches onto 218 malicious PDFs.',
        vi: 'Slide 12 kiểm tra trực tiếp RQ1 trước đòn ngụy trang đã nêu ở đầu bài: ghép thêm từ 1 đến 100 nhánh đối tượng sạch vào 218 mẫu PDF độc hại.',
      },
      {
        en: 'Look at the curves dropping on the left. As clean branches pile up toward B equals 100, flat keyword counters get diluted and collapse: Tabular MLP plunges from 99% down to 26.15%, LightGBM drops to 78.44%, and XGBoost falls to 89.91%.',
        vi: 'Quý Thầy nhìn các đường cong lao dốc ở bên trái. Khi số nhánh sạch chèn vào tăng dần tới mức B bằng 100, các mô hình đếm đặc trưng phẳng bị pha loãng và sụp đổ: mạng MLP tụt từ 99% xuống chỉ còn 26,15%, LightGBM rớt xuống 78,44% và XGBoost giảm còn 89,91%.',
      },
      {
        en: 'Now look at the flat line holding steady at the top. Because our causal cone and shortest-path biases stay anchored on the trigger path, PDF-TransGraph retains 216 out of 218 detections, 99.08%, at both thresholds, with a 99.63% five-seed average at matched 0.5% FPR.',
        vi: 'Ngược lại, đường biểu diễn của PDF-TransGraph giữ phẳng ngay trên đỉnh. Nhờ vùng nón nhân quả và thiên lệch đường đi ngắn nhất bám chặt vào chuỗi kích hoạt, mô hình giữ vững 216 trên 218 mẫu, tức 99,08%, ở cả hai ngưỡng và đạt trung bình năm seed 99,63% tại ngưỡng 0,5% FPR.',
      },
      {
        en: 'To verify real files beyond graph projections, we also generated 25 live byte-grafted PDF binaries up to B equals 100. Both PyTorch and ONNX detected all 25 out of 25 above 99.8% probability.',
        vi: 'Để chắc chắn kết quả đúng trên tệp nhị phân thật chứ không chỉ trên đồ thị trích xuất, em đã tạo 25 tệp PDF cấy ghép byte trực tiếp tới mức 100 nhánh. Cả bản PyTorch lẫn ONNX đều bắt trọn 25 trên 25 tệp với xác suất trên 99,8%.',
      },
    ],
  },
  {
    id: 13,
    timeRange: '09:23 – 10:15',
    targetSec: 52,
    thesisPdfPage: 57,
    thesisLabel: 'Sec. 3.5 (p. 43)',
    titleEn: 'External 4,318-PDF Audit & Air-Gapped 3,127-PDF Scan',
    titleVi: 'Kiểm định 4.318 PDF ngoài nguồn & Quét thật 2,05 GiB trên máy ảo cách ly',
    stageCueVi: 'Chỉ dòng in đậm đầu bảng trên (0/3,126 và 0.17%), rồi chỉ 3 ô dưới cùng (385 xuống 25 xuống 7 lỗi báo nhầm).',
    intuitionVi:
      'Tại sao luật tĩnh báo nhầm tới 385 lần trên 3.127 tài liệu sạch? Vì tài liệu chuẩn mạng RFC có in địa chỉ IP ví dụ, còn bài arXiv có kẹp file code .tex, luật cứng thấy IP hay file đính kèm là bắt hết. Đưa vào chú ý chéo 28 chiều giúp mô hình hiểu có IP nhưng không nối vào công tắc chạy mã, kéo báo nhầm từ 385 xuống còn đúng 7 file (0,22%).',
    segments: [
      {
        en: 'Catching malware is only half the story; an inline scanner also has to stay quiet on unfamiliar clean documents. Slide 13 audits false alarms across 4,318 external benign PDFs.',
        vi: 'Bắt được mã độc mới là một nửa yêu cầu; bộ quét chặn trên luồng thực tế còn phải không được báo động giả tràn lan khi gặp tài liệu sạch lạ. Slide 13 kiểm toán tỷ lệ báo nhầm trên 4.318 file PDF sạch hoàn toàn nằm ngoài nguồn huấn luyện.',
      },
      {
        en: 'In the top table across 2,396 scorable TLSH clusters, empirical bootstrapping brings operating false positives down from 15 to just 4 clusters, 0.17%, and holds alerts at the 0.5%-FPR budget to 12 clusters, less than half of GIN plus static features.',
        vi: 'Ở bảng phía trên trên tổng số 2.396 cụm TLSH, kỹ thuật lấy mẫu đính kèm thực nghiệm kéo số cụm báo nhầm ở ngưỡng vận hành từ 15 xuống chỉ còn 4 cụm, tương ứng 0,17%, và giữ mức cảnh báo tại ngân sách 0,5% FPR ở 12 cụm, thấp hơn phân nửa so với GIN ghép đặc trưng tĩnh.',
      },
      {
        en: 'Next, look at the three bottom tiles. We cold-booted an air-gapped REMnux virtual machine with all network cards disconnected and scanned all 3,127 raw archive PDFs, 2.05 gigabytes from RFC Editor, arXiv, NIST, NASA, and government offices.',
        vi: 'Tiếp theo xin nhìn xuống ba ô bên dưới. Em đã khởi động máy ảo REMnux ngắt hoàn toàn card mạng và quét trực tiếp toàn bộ 3.127 tệp PDF gốc dung lượng 2,05 gigabyte từ kho chuẩn mạng RFC, arXiv, NIST, NASA và các cơ quan hành chính.',
      },
      {
        en: 'Raw static rules fired 385 false alarms on example IPs and code attachments, and hand-tuned rule overrides still misfired 25 times. Replacing all external overrides with our unified 28-D cross-attention cut false alarms by 98.18% down to 7 files, 0.22%, while scoring 68 out of 68 on our live verification suite.',
        vi: 'Luật tĩnh thô báo nhầm tới 385 tệp vì bắt lầm địa chỉ IP minh họa trong tài liệu RFC và tệp đính kèm mã nguồn; ngay cả khi gọt bộ lọc ghi đè thủ công vẫn sai 25 tệp. Khi xóa bỏ toàn bộ luật ghi đè ngoài và đưa vào chú ý chéo 28 chiều hợp nhất, cảnh báo giả giảm 98,18% từ 385 xuống chỉ còn 7 tệp, đạt 0,22%, đồng thời đạt tuyệt đối 68 trên 68 mẫu kiểm chứng thực tế.',
      },
    ],
  },
  {
    id: 14,
    timeRange: '10:15 – 10:58',
    targetSec: 43,
    thesisPdfPage: 59,
    thesisLabel: 'Sec. 3.6.1 (p. 45)',
    titleEn: 'Mondrian Conformal Prediction: Knowing When to Abstain',
    titleVi: 'Mondrian Conformal: Dạy máy biết nói Ca này lạ, cần người xem',
    stageCueVi: 'Chỉ thẻ 4 trạng thái trên cùng bên phải ({0}, {1}, {0,1}, ∅), rồi chỉ 2 ô 100% và 99.63% bên dưới.',
    intuitionVi:
      'Ví dụ đời sống: Một bác sĩ giỏi không phán bừa khi gặp ca chụp phim mờ hoặc ca bệnh lạ chưa từng thấy, mà sẽ ghi cần hội chẩn thêm. Mondrian Conformal cho phép máy ra 4 nhãn thay vì ép đoán mò Sạch hay Độc: {0} chắc chắn sạch, {1} chắc chắn độc, {0,1} lưng chừng 50/50 sát biên, và ∅ (tập rỗng) là file dị dạng lạ hoắc lệch phân phối cần tách riêng.',
    segments: [
      {
        en: 'Turning to RQ3 on Slide 14: even a well-calibrated neural score is still a single number, which forces a hard yes-or-no guess when a weird or corrupted document arrives. In security operations, we want the model to tell us when it is unsure.',
        vi: 'Bước sang RQ3 ở Slide 14: ngay cả khi xác suất đã hiệu chuẩn tốt thì nó vẫn chỉ là một con số đơn, ép hệ thống phải phán cứng có hoặc không khi gặp tệp lạ. Trong vận hành an toàn thông tin, ta cần hệ thống biết tự báo khi nào nó chưa chắc chắn.',
      },
      {
        en: 'We add class-conditional Mondrian Conformal prediction calibrated at a 1% error bound per class. As shown on the top right, it outputs four clear states: certified benign {0}, certified malicious {1}, the two-label set {0, 1} for borderline ambiguity, and the empty set ∅ for unfamiliar out-of-distribution files.',
        vi: 'Vì vậy em bọc thêm tầng dự đoán tập Mondrian Conformal khóa trần sai số 1% riêng cho từng lớp sạch và độc. Như ở thẻ trên cùng bên phải, hệ thống xuất ra bốn trạng thái rõ ràng: tập đơn {0} chứng nhận sạch, {1} chứng nhận độc, tập hai nhãn {0, 1} cho mẫu lưng chừng sát biên, và tập rỗng ∅ cho mẫu lạ lệch phân phối.',
      },
      {
        en: 'Internally, every single certified singleton, 1,980 out of 1,980, was 100% accurate, while 47 boundary files were routed safely to ∅. Across 3,558 external benign PDFs, it certified 99.63% directly as clean and emitted only 0.20% malicious singletons, well under our 1% target.',
        vi: 'Trên tập kiểm thử nội bộ, toàn bộ 1.980 trên 1.980 phán quyết đơn trị đạt độ chính xác tuyệt đối 100%, trong khi 47 tệp sát biên được chuyển an toàn sang tập rỗng ∅. Trên 3.558 tệp sạch ngoài nguồn, hệ thống chứng nhận sạch trực tiếp 99,63% và chỉ phát sinh 0,20% nhãn đơn độc hại, thấp hơn nhiều lần so với trần 1% thiết kế.',
      },
    ],
  },
  {
    id: 15,
    timeRange: '10:58 – 11:43',
    targetSec: 45,
    thesisPdfPage: 60,
    thesisLabel: 'Sec. 3.6.2 (p. 46)',
    titleEn: 'Zero-Retraining Forensic Top-k Localization (RQ3)',
    titleVi: 'Định vị pháp y Top-k: Chiếu đèn pin tìm đúng kíp nổ giữa 15 mồi nhử',
    stageCueVi: 'Chỉ sự chênh lệch lớn giữa cột 36.2% và cột xanh 93.6% / 100% bên trái, rồi chỉ ô chọn chiều trên tập Validation bên phải.',
    intuitionVi:
      'Ví dụ đời sống: Một cuốn báo cáo PDF có 15 đường link mục lục hoặc tài liệu tham khảo sạch và 1 nút mã độc ẩn. Nếu dùng luật cấu trúc cứ nút đích là nghi, máy bị hoa mắt giữa 16 nút (chỉ trúng 36,2%). Trọng số chú ý w_i có sẵn lúc chấm điểm chiếu thẳng vào đúng nút độc 93,6% đến 100%. Ở vài seed học ngược dấu như seed 43, ta chỉ cần nhìn tập Validation để chọn sẵn chiều đèn pin, không hề rò rỉ tập Test.',
    segments: [
      {
        en: 'When an alert fires, an analyst needs to know which exact object inside a 100-object PDF caused it. Slide 15 evaluates forensic localization with zero object-level labels and zero retraining.',
        vi: 'Khi có cảnh báo, người phân tích cần biết chính xác đối tượng nào trong hàng trăm đối tượng PDF đã gây ra nguy hiểm. Slide 15 đánh giá khả năng định vị thủ phạm mà không hề dùng nhãn cấp đỉnh và không cần huấn luyện lại.',
      },
      {
        en: 'We tested tricky multi-sink files carrying 6 to 16 harmless links, like table-of-contents jumps or references, alongside one real exploit trigger. Simple structural sink rules get lost among the decoys at 36.20% Hit-at-1, and GIN gradient attribution reaches only 40.89%.',
        vi: 'Em thử nghiệm trên các tệp khó chứa từ 6 đến 16 liên kết lành tính như mục lục hay tài liệu tham khảo nằm lẫn với một nút khai thác thật. Luật khoảng cách cấu trúc bị nhiễu giữa các mồi nhử nên chỉ trúng đích đầu tiên 36,20%, còn phương pháp đạo hàm trên GIN cũng chỉ đạt 40,89%.',
      },
      {
        en: 'By contrast, our one-pass readout weights w_i pinpoint the true trigger at 93.60% on distractor graphs, over 57 percentage points higher, and hit 12 out of 12 on live multi-sink PDFs.',
        vi: 'Ngược lại, trọng số đọc ra một lượt w_i của đề tài chỉ trúng thủ phạm tới 93,60% trên đồ thị nhiều nhánh nhiễu, cao hơn trên 57 điểm phần trăm, và đạt tuyệt đối 12 trên 12 tệp PDF đa đích thực tế.',
      },
      {
        en: 'Because linear symmetry lets some seeds route trigger spikes through max pooling and invert w_i, we select the readout polarity strictly on the validation split without touching test data, achieving an 88.70% five-seed average internally and 96.67% on live files.',
        vi: 'Do tính đối xứng tuyến tính khiến một số hạt giống đẩy tín hiệu độc qua nhánh cực đại làm đảo chiều dấu w_i, em chọn chế độ đọc duy nhất trên tập xác thực mà tuyệt đối không chạm vào tập kiểm thử, nâng độ trúng đích đầu tiên trung bình năm seed lên 88,70% nội bộ và 96,67% trên tệp thực.',
      },
    ],
  },
  {
    id: 16,
    timeRange: '11:43 – 12:23',
    targetSec: 40,
    thesisPdfPage: 64,
    thesisLabel: 'Sec. 3.6.4 (p. 50)',
    titleEn: 'CPU Latency & Stateless 7.62 MiB ONNX Deployment',
    titleVi: 'Tốc độ trên CPU phổ thông: Học sâu chỉ chiếm 2,65% thời gian quét',
    stageCueVi: 'Chỉ lát rất mỏng của phần Neural ONNX trên biểu đồ bên trái, rồi chỉ 3 chế độ triển khai bên phải.',
    intuitionVi:
      'Điểm thuyết phục hội đồng nhất khi hỏi về chi phí phần cứng: Toàn bộ 3 mạng học sâu đóng gói ONNX chỉ nặng 7,62 MB (nhẹ hơn 2 tấm ảnh điện thoại), chạy trên CPU Intel Core i5 thường mất 3,87 ms, tức là 97% thời gian quét (134 ms) là để đọc giải mã cấu trúc PDF, còn phần AI gần như tức thì.',
    segments: [
      {
        en: 'A practical question for any Graph Transformer is whether it requires a GPU server. Slide 16 shows our measurements on a standard Intel Core i5 desktop CPU with zero GPU and zero PyTorch runtime.',
        vi: 'Một câu hỏi thực tế với mọi kiến trúc Graph Transformer là liệu có bắt buộc phải sắm máy chủ GPU hay không. Slide 16 trình bày số đo thực tế trên CPU máy bàn Intel Core i5 phổ thông, hoàn toàn không dùng GPU và không cần cài đặt PyTorch.',
      },
      {
        en: 'All three exported ONNX models total just 7.62 megabytes on disk, cold-start in 178.8 milliseconds, and add only 22.3 megabytes of RAM. Backbone forward inference takes 1.66 milliseconds, and running all three ONNX models plus Conformal calibration takes 3.87 milliseconds.',
        vi: 'Cả ba mô hình xuất sang chuẩn ONNX chỉ chiếm tổng cộng 7,62 megabyte ổ cứng, khởi động lạnh mất 178,8 mili-giây và dùng thêm đúng 22,3 megabyte RAM. Riêng mạng chính suy luận mất 1,66 mili-giây, và chạy đủ cả ba mạng ONNX cộng hiệu chuẩn Conformal chỉ tốn 3,87 mili-giây.',
      },
      {
        en: 'As you can see on the left chart, neural scoring is just 2.65% of total scan time; the remaining 97% is PDF parsing. Full end-to-end median latency is 134.4 milliseconds in our SDK, 144.6 milliseconds for clean email filtering, and 5.03 PDFs per second across 2.05 gigabytes in 4-worker batch mode.',
        vi: 'Như thấy rõ trên biểu đồ bên trái, phần chấm điểm học sâu chỉ chiếm lát mỏng 2,65% tổng thời gian quét; hơn 97% còn lại là thời gian giải mã tệp PDF. Tính trọn gói từ đầu tới cuối, độ trễ trung vị là 134,4 mili-giây qua SDK, 144,6 mili-giây khi lọc thư điện tử sạch, và đạt thông lượng 5,03 tệp mỗi giây khi quét lô 4 luồng trên 2,05 gigabyte dữ liệu.',
      },
    ],
  },
  {
    id: 17,
    timeRange: '12:23 – 13:06',
    targetSec: 43,
    thesisPdfPage: 62,
    thesisLabel: 'Sec. 3.6.3 (p. 48)',
    titleEn: 'Surgical In-Place Binary CDR (SSIM = 1.00)',
    titleVi: 'Phẫu thuật khử độc pikepdf tại chỗ: Không biến PDF thành ảnh mờ',
    stageCueVi: 'Chỉ khung đối chiếu Trước và Sau giống hệt nhau bên trái, rồi nhấn vào SSIM = 1.00 và cổng quét lại fail-closed bên phải.',
    intuitionVi:
      'Ví dụ đời sống cực dễ hiểu: Nhiều công cụ CDR thương mại biến từng trang PDF thành ảnh chụp, giống như đem cuốn sách đi photocopy ra ảnh: diệt được virus nhưng người nhận không còn bôi đen copy chữ được, không bấm Ctrl+F tìm chữ được, phóng to thì nhòe nét. Giải pháp của mình là phẫu thuật nội soi bằng pikepdf ngay trên file gốc: chỉ gắp đúng các dây kíp nổ (/OpenAction, /JS, /XFA...), giữ nguyên 100% chữ và font (SSIM = 1.00), rồi đưa qua máy quét lại lần 2, sạch thật mới giao file, còn nghi ngờ là cách ly ngay.',
    segments: [
      {
        en: 'Often an organization cannot simply block an incoming PDF; the recipient still needs to read the text safely. Slide 17 shows our surgical Content Disarm and Reconstruction module.',
        vi: 'Trong thực tế cơ quan doanh nghiệp, nhiều khi không thể cứ thấy nghi là chặn mất văn bản; người nhận vẫn cần đọc nội dung bên trong một cách an toàn. Slide 17 giới thiệu mô-đun phẫu thuật làm sạch tệp CDR của đề tài.',
      },
      {
        en: 'Many CDR tools flatten pages into bitmap images. That is like photocopying a book: the script is gone, but you destroy selectable text, break Ctrl+F search, and blur vector fonts. Instead, our pikepdf engine operates directly on the original byte stream in place, stripping only active triggers like OpenAction, JavaScript, XFA, Launch, and phishing links while leaving Pages, Contents, and fonts untouched.',
        vi: 'Nhiều công cụ làm sạch hiện nay biến cả trang PDF thành ảnh phẳng, giống như chụp ảnh lại cuốn sách: mất mã chạy nhưng làm hỏng toàn bộ văn bản bôi đen, mất tính năng tìm kiếm Ctrl+F và làm nhòe phông chữ vector. Thay vì vậy, mô-đun pikepdf của em phẫu thuật trực tiếp ngay trên luồng byte gốc: chỉ cắt bỏ các khóa tự kích hoạt như OpenAction, JavaScript, XFA, Launch hay link lừa đảo và giữ nguyên vẹn cây trang, luồng chữ cùng phông chữ.',
      },
      {
        en: 'Across all 8 live threat carriers, disarming plus font, image-codec, QR, and stateless neural rescanning takes 418.5 milliseconds median. Every cleaned output retains roughly 99% of its original size, 100% of its pages and 9,840 searchable characters, and a 1.00 SSIM visual match, failing closed into quarantine if any residual anomaly remains.',
        vi: 'Trên cả 8 mẫu mang mã độc thực tế, toàn bộ quá trình phẫu thuật kèm hậu kiểm phông chữ, giải mã ảnh, mã QR và quét lại bằng mạng nơ-ron hoàn tất trung vị trong 418,5 mili-giây. Mọi tệp sau làm sạch giữ khoảng 99% dung lượng gốc, khớp 100% số trang và 9.840 ký tự tìm kiếm được với độ tương đồng hình ảnh SSIM đạt 1,00, đồng thời tự động khóa cách ly nếu còn bất kỳ dấu hiệu bất thường nào.',
      },
    ],
  },
  {
    id: 18,
    timeRange: '13:06 – 13:50',
    targetSec: 44,
    thesisPdfPage: 69,
    thesisLabel: 'Part 3 (p. 55)',
    titleEn: 'Contributions, Transparent Limits & Future Work',
    titleVi: 'Tổng kết đóng góp, Ba giới hạn trung thực & Hướng mở',
    stageCueVi: 'Điềm tĩnh chỉ lần lượt 3 cột Trái (Đóng góp), Giữa (Giới hạn), Phải (Hướng phát triển tương ứng 1-1).',
    intuitionVi:
      'Nêu giới hạn một cách chủ động và đĩnh đạc trên Slide 18 là cách ghi điểm lớn nhất với hội đồng: tự mình nói rõ 3 giới hạn (4.318 file ngoài mới là file sạch vì dataset công khai mới chỉ phát bảng CSV; trần 200 đỉnh để đổi lấy tốc độ mili-giây CPU; seed 43 nhạy dấu ở B=100) thì tới phần vấn đáp thầy cô sẽ rất thiện cảm.',
    segments: [
      {
        en: 'Slide 18 brings everything together across three columns: what we achieved, where the current boundaries are, and what comes next.',
        vi: 'Slide 18 tổng kết toàn bộ công trình qua ba cột: những đóng góp đạt được, các giới hạn hiện tại và hướng phát triển tiếp theo.',
      },
      {
        en: 'On the left, we unified directed heterogeneous graph learning, conditional causal cones, 28-D semantic cross-attention, class-conditional Conformal sets, one-pass localization, and lossless in-place CDR inside a 7.62-megabyte zero-override CPU package.',
        vi: 'Ở cột bên trái, đề tài đã hợp nhất học đồ thị dị thể có hướng, vùng nón nhân quả có điều kiện, chú ý chéo ngữ nghĩa 28 chiều, dự đoán tập bất định Conformal, định vị một lượt và làm sạch CDR nguyên vẹn hiển thị trong một gói CPU 7,62 megabyte không cần luật ghi đè.',
      },
      {
        en: 'In the middle, we state three limitations transparently. First, our 4,318 external raw PDFs are benign-only because recent public malware benchmarks publish flat CSV feature tables rather than raw binaries. Second, our 200-vertex cap and file-level 28-D semantics trade deep per-node script tokens for millisecond CPU speed. Third, seed 43\'s inverted readout mode shows sensitivity under extreme B equals 100 padding.',
        vi: 'Ở cột giữa, em xin nêu minh bạch ba giới hạn. Thứ nhất, 4.318 tệp PDF gốc bên ngoài hiện mới gồm tệp sạch vì các bộ chuẩn mã độc công khai gần đây chỉ phát hành bảng số CSV thay vì tệp nhị phân gốc. Thứ hai, mức trần 200 đỉnh và vector ngữ nghĩa 28 chiều cấp tài liệu là sự đánh đổi để giữ tốc độ vài mili-giây trên CPU. Thứ ba, chế độ đọc đảo dấu của hạt giống 43 giảm độ sắc nét khi chèn tới 100 nhánh.',
      },
      {
        en: 'Those limits map directly to our future directions on the right: assembling chronological two-class raw binary benchmarks, adding compact 16-to-32-D AST embeddings directly on sink nodes, enforcing hard cone masks, and building two-tier CDR.',
        vi: 'Ba giới hạn đó ánh xạ trực tiếp sang bốn hướng mở ở cột bên phải: xây dựng bộ chuẩn nhị phân hai lớp phân tách theo thời gian, nhúng vector AST gọn 16 đến 32 chiều ngay tại đỉnh đích, áp mặt nạ nón cứng và phát triển CDR hai tầng.',
      },
    ],
  },
  {
    id: 19,
    timeRange: '13:50 – 14:05',
    targetSec: 15,
    thesisPdfPage: 69,
    thesisLabel: 'Conclusion (p. 55)',
    titleEn: 'Closing & Transition to Live Demo',
    titleVi: 'Cảm ơn Hội đồng & Chuyển sang Demo thực tế',
    stageCueVi: 'Cúi chào lịch sự, mỉm cười, mở tab trình duyệt đã bật sẵn để chạy Demo luôn.',
    intuitionVi: 'Kết ngắn gọn, tự tin, chuyển mượt sang trình duyệt demo không để chết thời gian.',
    segments: [
      {
        en: 'Thank you very much to the Evaluation Committee and to my advisor, Dr. Thai Minh Tuan, for your time and attention. I will now switch to the live web workbench for a brief demonstration, and I welcome your questions.',
        vi: 'Em xin chân thành cảm ơn Quý Thầy trong Hội đồng và Thầy hướng dẫn TS. Thái Minh Tuấn đã lắng nghe. Sau đây em xin phép chuyển sang trình duyệt để minh họa trực tiếp hệ thống và rất mong nhận được câu hỏi góp ý của Quý Thầy.',
      },
    ],
  },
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
    thesisPdfPage: 83,
    refLabel: 'Appendix C · Tables C.3 & C.5',
    questionEn: 'Why are the 4,318 external raw PDFs benign-only instead of testing external malware from CIC-2022, RIT-2026, or EMBER2024?',
    questionVi: 'Vì sao 4.318 file PDF bên ngoài chỉ gồm file sạch mà không lấy mã độc từ CIC-2022, RIT-2026 hay EMBER2024 để test?',
    intuitionVi:
      'Hiểu gốc: Muốn dựng đồ thị đối tượng và vùng nón 8 bước thì bắt buộc phải có FILE PDF GỐC (.pdf). Các bộ mới (CIC, RIT, EMBER2024) chỉ cho bảng số CSV đã đếm sẵn nên không dựng đồ thị được; còn kho file .pdf độc công khai cũ (Contagio, Zenodo) thì đã nằm trong 42.875 file nội bộ rồi, đem ra dùng lại sẽ thành gian lận trùng đề vi phạm TLSH >= 31.',
    segments: [
      {
        en: 'Thank you for that question. There are two concrete reasons: public dataset formats and strict anti-leakage hygiene.',
        vi: 'Dạ em cảm ơn câu hỏi của Thầy. Lý do đến từ hai điểm rất thực tế là định dạng công bố dữ liệu công khai và kỷ luật chống rò rỉ dữ liệu ạ.',
      },
      {
        en: 'First, recent benchmarks like CIC-2022, RIT-2026, and the PDF slice of EMBER2024 only distribute pre-extracted flat CSV or Parquet tables rather than raw PDF binaries, so directed object graphs and causal cones cannot be built from them. Meanwhile, commercial raw malware feeds like VirusTotal require paid enterprise licenses.',
        vi: 'Thứ nhất, các bộ dữ liệu mới như CIC-2022, RIT-2026 hay phần PDF của EMBER2024 chỉ phát hành bảng đặc trưng phẳng CSV hoặc Parquet đã trích sẵn chứ không phát hành tệp PDF nhị phân gốc, nên không thể dựng đồ thị đối tượng và vùng nón nhân quả được; còn nguồn tệp thô thương mại như VirusTotal thì đòi hỏi giấy phép doanh nghiệp thu phí.',
      },
      {
        en: 'Second, older public raw malware collections like Contagio and Zenodo are already inside our 42,875-PDF internal corpus, so reusing them as external data would break our TLSH >= 31 zero-leakage boundary. We therefore test malware recall on our TLSH-disjoint test split at 99.91% plus 25 live byte-grafted PDFs at 100%, and use the 4,318 external raw PDFs to stress-test false alarms (Tables C.3 and C.5).',
        vi: 'Thứ hai, các kho PDF độc nhị phân công khai cũ như Contagio hay Zenodo đều đã nằm trong 42.875 tệp nội bộ của em; nếu lấy ra gọi là dữ liệu ngoài thì sẽ vi phạm ranh giới chống rò rỉ TLSH >= 31. Vì vậy em khóa kiểm định độ nhạy bắt độc trên tập Test tách cụm TLSH đạt 99,91% cùng 25 tệp ghép byte thực đạt 100%, và dùng 4.318 tệp gốc bên ngoài để ép kiểm tra báo động giả như trình bày ở Bảng C.3 và C.5 ạ.',
      },
    ],
  },
  {
    id: 'q2',
    code: 'Q2',
    thesisPdfPage: 60,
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
    thesisPdfPage: 76,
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
    thesisPdfPage: 83,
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
    thesisPdfPage: 59,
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
        en: 'In practice, it routes tricky conformance edge cases safely to ∅, reaches 100% accuracy across all 1,980 internal singletons, and certifies 99.63% of 3,558 external benign PDFs as clean with just 0.20% malicious singletons (Table 23, Table C.1).',
        vi: 'Thực nghiệm cho thấy tầng này tự động đẩy các tệp kiểm thử đặc tả hiểm hóc sang tập rỗng ∅ an toàn, đạt độ chính xác 100% trên toàn bộ 1.980 phán quyết đơn trị nội bộ và chứng nhận sạch 99,63% trên 3.558 tệp ngoài nguồn với tỷ lệ đơn trị độc chỉ 0,20% (Bảng 23, Bảng C.1).',
      },
    ],
  },
  {
    id: 'q7',
    code: 'Q7',
    thesisPdfPage: 78,
    refLabel: 'Chapter 3 · Table 17 & Algs. B.1/B.2',
    questionEn: 'What happens if an attacker corrupts the /XRef table or crafts broken PDF syntax so parsers cannot build a graph?',
    questionVi: 'Nếu kẻ tấn công cố tình phá hỏng bảng mục lục /XRef hoặc viết sai cú pháp PDF làm bộ đọc không dựng được đồ thị thì hệ thống có sập hay bị mù không?',
    intuitionVi:
      'Hiểu gốc: Có 3 tầng đỡ: (1) 3 bộ đọc pypdf, QPDF, MuPDF bọc trong giới hạn 45 giây và 1,5 GB RAM nên không bao giờ crash, mà còn ghi lại độ vênh giữa 3 bộ đọc làm bằng chứng bắt lẩn tránh; (2) Hỏng đồ thị thì công tắc mặt nạ m_g=0 tự chuyển 100% sang nhánh 29 đặc trưng tệp; (3) Thử che mù sạch cả đồ thị lẫn Action-IR ở Bảng 17 vẫn bắt được 217/219 (99,09%) mẫu độc.',
    segments: [
      {
        en: 'The scanner neither crashes nor goes blind, thanks to three layers of defense.',
        vi: 'Dạ hệ thống hoàn toàn không bị sập và cũng không bị mù nhờ ba tầng bảo vệ nối tiếp nhau ạ.',
      },
      {
        en: 'First, pypdf, QPDF, and MuPDF run under strict 45-second and 1,536-MiB memory caps, catching broken syntax as partial or failed states without worker crashes while logging parser disagreements into our 28-D semantic vector as evasion evidence.',
        vi: 'Thứ nhất, cả ba bộ đọc pypdf, QPDF và MuPDF đều chạy dưới trần 45 giây và 1.536 MiB RAM, phân loại cú pháp hỏng thành trạng thái một phần hoặc lỗi một cách an toàn không sập tiến trình, đồng thời ghi nhận chính sự bất đồng giữa ba bộ đọc vào vector 28 chiều làm dấu hiệu phát hiện lẩn tránh.',
      },
      {
        en: 'Second, when no graph can be built, our availability mask zeros out the graph and Action-IR gates and routes scoring cleanly to the 29-D file branch, which excludes parser-error flags to avoid shortcut bias. In Table 17, withholding both graph channels under noise still catches 217 out of 219 threats, 99.09%, and zero crashes occurred across 3,127 raw archive PDFs.',
        vi: 'Thứ hai, khi không dựng được đồ thị, mặt nạ khả dụng tự động khóa cổng đồ thị và Action-IR để chuyển quyết định sang nhánh 29 đặc trưng cấp tệp vốn đã loại bỏ cờ lỗi parser. Ở Bảng 17, ngay cả khi che khuất đồng thời cả hai nhánh đồ thị kèm nhiễu, mô hình vẫn bắt được 217 trên 219 mẫu độc đạt 99,09%, và khi quét 3.127 tệp thực tế không xảy ra bất kỳ ca sập tiến trình nào.',
      },
    ],
  },
  {
    id: 'q8',
    code: 'Q8',
    thesisPdfPage: 83,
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
    thesisPdfPage: 80,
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
    thesisPdfPage: 65,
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
    thesisPdfPage: 84,
    refLabel: 'Appendix C · Table C.5 & Live Terminal',
    questionEn: 'How can the Committee verify that all five-seed runs and the air-gapped 3,127-PDF scan were genuinely executed rather than estimated?',
    questionVi: 'Làm sao Hội đồng kiểm chứng được toàn bộ kết quả 5 seed và đợt quét 3.127 PDF trên máy ảo cách ly là số chạy thật chứ không phải ước lượng?',
    intuitionVi:
      'Hiểu gốc: Mọi bảng biểu trong luận văn đều do code Python đọc trực tiếp từ các thư mục log JSON khóa mã băm SHA-256 trong reports/experiments/ (liệt kê đủ 64 ký tự hex ở Bảng C.5), riêng đợt quét máy ảo REMnux còn có nhật ký vmware.log chứng minh 0 kết nối mạng lúc chạy. Mở cửa sổ PowerShell chiếu trực tiếp 3 lệnh Get-Content ngay tại chỗ.',
    segments: [
      {
        en: 'Every table and chart in the report is built programmatically from immutable JSON experiment logs under reports/experiments/, each indexed with its full 64-character SHA-256 digest in Appendix C, Table C.5.',
        vi: 'Dạ mọi bảng số liệu và biểu đồ trong báo cáo đều được sinh tự động bằng mã nguồn từ các thư mục nhật ký JSON bất biến lưu trong reports/experiments/, kèm mã băm SHA-256 đủ 64 ký tự đối chiếu tại Phụ lục C, Bảng C.5 ạ.',
      },
      {
        en: 'For the 3,127-PDF air-gapped scan on REMnux, our automated lifecycle runner also verifies the hypervisor vmware.log receipt confirming zero virtual network connections during execution before exporting the hashed JSON metrics.',
        vi: 'Riêng với đợt quét 3.127 tệp PDF trên máy ảo REMnux cách ly, trình điều phối tự động còn kiểm tra biên nhận vmware.log ở tầng ảo hóa để chứng minh không có bất kỳ kết nối mạng nào trong suốt lúc phân tích trước khi xuất tệp JSON khóa mã băm.',
      },
      {
        en: 'I have the PowerShell terminal open right here on my laptop and would be glad to display the raw five-seed summary, the 3,127-PDF air-gapped run log, and the CPU ONNX benchmark JSON live on screen right now.',
        vi: 'Em đã mở sẵn cửa sổ PowerShell ngay trên máy thuyết trình và rất sẵn lòng mở trực tiếp tệp JSON tổng hợp 5 seed, nhật ký quét 3.127 tệp REMnux cùng tệp đo hiệu năng CPU ONNX lên màn hình ngay bây giờ để Quý Thầy đối chiếu ạ.',
      },
    ],
  },
];
