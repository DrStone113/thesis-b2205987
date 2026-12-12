# CTU Graduation Thesis B2205987 (`v49` Bilingual EN + VI · Research Thesis Edition) — Quick PDF Reader & Speaking Coach

- **Student:** Thach Nguyen Khang (`B2205987`, High-Quality IT Program, Cohort K48)
- **Advisor:** Dr. Thai Minh Tuan (`TS. Thái Minh Tuấn`)
- **Thesis (EN):** *Malicious PDF Detection Using Machine Learning on Directed Heterogeneous Graphs*
- **Luận văn (VI):** *Phát hiện tập tin PDF độc hại sử dụng học máy trên đồ thị dị thể có hướng*
- **Live Reader, Full Script & Bilingual Project Handbook (`v52` Bilingual `EN | VI`):** https://drstone113.github.io/thesis-b2205987/
  - **Toàn bộ Script nói (`22` Slide + `4` bước Live Demo + `13` câu Hỏi Đáp · Song ngữ `EN | VI`, Đọc TTS & In A4):** https://drstone113.github.io/thesis-b2205987/?doc=fullscript
  - **Sổ tay dự án Song ngữ Anh–Việt (`9` chuyên đề · `EN + VI` / `English` / `Tiếng Việt`):** https://drstone113.github.io/thesis-b2205987/?doc=guide
    - **20 Công thức Toán học MathML (`Eq. (1)–(11)` + `Found. (A)–(I)` gồm cả Multi-Label MITRE & URI Lexical MLP):** https://drstone113.github.io/thesis-b2205987/?doc=guide&gtab=cong-thuc-toan
    - **Giải phẫu ONNX Runtime, 3 Mô hình CPU (`7.62 MiB`), Hợp đồng `14+4` Tensor & Tốc độ Opset 17:** https://drstone113.github.io/thesis-b2205987/?doc=guide&gtab=onnx-toc-do
    - **Mục 9 — Toàn bộ Script nói tích hợp ngay trong Sổ tay:** https://drstone113.github.io/thesis-b2205987/?doc=guide&gtab=toan-bo-script
  - **Slide Deck + Synced Bilingual Script & Read Aloud (`EN` / `VI`):**
    - English (`EN`): https://drstone113.github.io/thesis-b2205987/?doc=slides&lang=en
    - Tiếng Việt (`VI`): https://drstone113.github.io/thesis-b2205987/?doc=slides&lang=vi
  - **Direct Thesis PDFs:**
    - English (`97` pages): https://drstone113.github.io/thesis-b2205987/thesis.pdf
    - Tiếng Việt (`96` pages): https://drstone113.github.io/thesis-b2205987/thesis_vi.pdf
  - **Direct Defense Slides PDFs (`22` slides · 7-Part ML Research Flow):**
    - English (`22` slides): https://drstone113.github.io/thesis-b2205987/slides.pdf
    - Tiếng Việt (`22` slides): https://drstone113.github.io/thesis-b2205987/slides_vi.pdf
  - **Editable Thesis DOCX (`EN` / `VI`):**
    - https://drstone113.github.io/thesis-b2205987/BaoCao_LuanVan_B2205987_TheoHuongDanThay_v49_EN.docx
    - https://drstone113.github.io/thesis-b2205987/BaoCao_LuanVan_B2205987_TheoHuongDanThay_v49_VI.docx
  - **Editable Slides PPTX (`EN` / `VI`):**
    - https://drstone113.github.io/thesis-b2205987/Slide_BaoVe_LuanVan_B2205987_ThachNguyenKhang_v49_EN.pptx
    - https://drstone113.github.io/thesis-b2205987/Slide_BaoVe_LuanVan_B2205987_ThachNguyenKhang_v49_VI.pptx

## Features

- **Pure 7-Part ML Research Thesis Alignment (`v49`, `22` Slides matching the Printed Thesis 1-to-1):** Follows the exact research structure of the printed thesis (`1) Problem Statement` -> `2) Background & Related Work` -> `3) Objectives & Research Questions` -> `4) Proposed Method` -> `5) Experimental Evaluation` -> `6) Conclusion & Future Work` -> `7) Live Demonstration`), removing software-engineering *"Functions & Interface"* slides and framing the lightweight web interface strictly inside `7) Live Demonstration` as a visual helper so the Evaluation Committee can easily inspect live model outputs.
- **1-Tap Bilingual `EN | VI` Document Switch (`v49`):** Switch instantaneously between the `97`-page English CTU thesis / `22`-slide English deck (`?lang=en`) and the full `96`-page Vietnamese CTU thesis / `22`-slide Vietnamese deck (`?lang=vi`) with automatic PDF page mapping, synced `PDF gốc` / `DOCX` / `PPTX` downloads, and localized Vietnamese charts and screenshots.
- **Clean Solo-Author `I`/`my` vs. Inclusive `we` Defense Script (`~10.5 min`, `<= 23` words/sentence):** Separates solo-author ownership (`my advisor`, `my defense`, `my graduation thesis`, `I chose`, `I built`, `I trained`, `I tested`) from shared observations with the Evaluation Committee (`we usually treat a PDF...`, `when we survey existing methods...`, `on the left chart, we can see...`), opens Slide 1 with immediate gratitude right after the afternoon greeting, and syncs verbatim across PPTX speaker notes, `KichBan_v49`, `SoTay_v49`, and `script-data.js?v=49`.
- **Large-Scale Two-Class External Audit (`2020–2026`) & Optional Sandbox-Free Tier-2:** Pairs `4,318` external benign PDFs (`2,398` TLSH clusters) with `1,600` multi-year `2020–2026` wild MalwareBazaar malicious PDFs (`717.60 MiB`, `609` calendar days, `1,315` TLSH clusters incl. `662` post-training `2023–2026` clusters) scanned air-gapped in REMnux (`113/113` = `100%` [`93/93` TLSH] active triggers, `435/1,303 = 33.38%` overall & `289/655 = 44.12%` post-2022 vs `4.34%–7.50%` across external peer structural models, `ROC-AUC = 0.8060` overall / `0.8638` post-2022, `1,586/1,586` exact PyTorch–ONNX parity). Composing frozen Tier-1 with optional sandbox-free Tier-2 ONNX OCR + hosted LLM triage keeps `92.20%` of benign files zero-LLM (`8/3,127 = 0.26%` FPR / `6/1,228 = 0.49%` TLSH with `+0` added FPs) while lifting URI/QR lure recall `34.57% -> 79.84%` and overall wild recall `33.38% -> 68.38%` (`891/1,303`, `ROC-AUC 0.9126`, `PR-AUC 0.9267`).
- **Mobile-Safe iOS 15–18+ & Desktop Reader:** Natural mobile scrolling (zero clipped panels, zero horizontal overflow at `320px`), full-width `16:9` slide rendering, legacy-safe `PDF.js 3.11.174` UMD engine, 1-tap `PDF gốc` fallback, instant bilingual toggle (`Dịch`), and Web Speech API read-aloud (`Đọc EN` / `Đọc VI`).

## Print-Ready 2-Sided Color/B&W Kit (`v46_EN`, `97` pages = `50` sheets/copy)

- **Outer Cover (`1` page, 1-sided color cardstock, framed):** https://drstone113.github.io/thesis-b2205987/01_BiaNgoai_BiaCung_InMau_1Mat_1Trang_v46_EN.pdf
- **All A4 Color Pages in ONE 2-sided PDF (`36` pages = `18` sheets: borderless Inner Cover + blank back + 17 figure sheets carrying `25/25` figures):** https://drstone113.github.io/thesis-b2205987/02_GiayA4_InMau_2Mat_18To_BiaPhu_Va_25Hinh_v46_EN.pdf
- **All A4 B&W Pages (`61` pages = `31` sheets, `0` images):** https://drstone113.github.io/thesis-b2205987/03_GiayA4_InTrangDen_2Mat_31To_ChuVaBang_v46_EN.pdf
