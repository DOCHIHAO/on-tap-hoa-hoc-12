/* ==========================================================================
   ĐỀ CƯƠNG ÔN TẬP CUỐI HỌC KÌ I — HÓA HỌC 12 (Năm học 2026 – 2027)
   Dữ liệu khung chương trình, bảng tra cứu NTK & Thế điện cực chuẩn E°
   ========================================================================== */

window.HOA12_CURRICULUM = {
  meta: {
    title: "Đề cương ôn tập Cuối học kì I — Hóa học 12",
    schoolYear: "Năm học 2026 – 2027",
    referenceCode: "krdclf",
    totalQuestions: 112,
    parts: {
      1: {
        id: 1,
        code: "PHẦN I",
        name: "Trắc nghiệm nhiều phương án lựa chọn",
        shortName: "Nhiều lựa chọn",
        count: 72,
        description: "Mỗi câu hỏi chỉ chọn 1 phương án đúng nhất (A, B, C hoặc D)."
      },
      2: {
        id: 2,
        code: "PHẦN II",
        name: "Trắc nghiệm đúng sai",
        shortName: "Đúng / Sai",
        count: 16,
        description:
          "Trong mỗi ý a), b), c), d) ở mỗi câu, chọn Đúng hoặc Sai. Thang điểm chuẩn Bộ GD: đúng 1 ý = 10%, 2 ý = 25%, 3 ý = 50%, 4 ý = 100% số điểm câu."
      },
      3: {
        id: 3,
        code: "PHẦN III",
        name: "Trắc nghiệm trả lời ngắn",
        shortName: "Trả lời ngắn",
        count: 24,
        description:
          "Điền kết quả số (hỗ trợ cả dấu phẩy ',' và dấu chấm '.', ví dụ 10,2 hoặc 10.2)."
      }
    }
  },

  topics: [
    {
      id: 1,
      shortName: "Ester – Lipid",
      title: "Chủ đề 1. Ester – Lipid",
      accent: "#2563eb",
      icon: "flask",
      requirements:
        "Nêu khái niệm, đặc điểm cấu tạo, cách gọi tên ester; tính chất vật lí, tính chất hóa học (thủy phân trong acid, xà phòng hóa); khái niệm chất béo, acid béo, tính chất và ứng dụng của chất béo; thành phần, tác dụng của xà phòng và chất giặt rửa tổng hợp; tính toán theo phương trình phản ứng.",
      keyNotes: [
        "Ester no, đơn chức, mạch hở: C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub> (n ≥ 2).",
        "Thủy phân ester trong môi trường acid là thuận nghịch; xà phòng hóa (NaOH/KOH) là một chiều.",
        "Chất béo = triester của glycerol với acid béo: (RCOO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.",
        "Acid béo no: Palmitic (C<sub>15</sub>H<sub>31</sub>COOH, M=256), Stearic (C<sub>17</sub>H<sub>35</sub>COOH, M=284). Không no: Oleic (C<sub>17</sub>H<sub>33</sub>COOH, 1 C=C), Linoleic (C<sub>17</sub>H<sub>31</sub>COOH, 2 C=C).",
        "Tristearin (M = 890), Triolein (M = 884), Sodium stearate (M = 306), Ethyl acetate (M = 88)."
      ]
    },
    {
      id: 2,
      shortName: "Carbohydrate",
      title: "Chủ đề 2. Carbohydrate",
      accent: "#0d9488",
      icon: "hexagon",
      requirements:
        "Phân loại carbohydrate; đặc điểm cấu tạo, tính chất của glucose, fructose, saccharose, maltose, tinh bột, cellulose (phản ứng với Cu(OH)₂, tráng bạc, thủy phân, phản ứng màu với iodine, lên men); ứng dụng; tính toán có hiệu suất.",
      keyNotes: [
        "Monosaccharide (không thủy phân): Glucose & Fructose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, M = 180).",
        "Disaccharide: Saccharose (không tráng bạc) & Maltose (có tráng bạc), C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> (M = 342).",
        "Polysaccharide: Tinh bột (α-glucose: amylose + amylopectin, xanh tím với I<sub>2</sub>) & Cellulose (β-glucose), (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> (mắt xích M = 162).",
        "Tráng bạc: 1 mol glucose → 2 mol Ag (216 g). Lên men: 1 mol glucose → 2 mol C<sub>2</sub>H<sub>5</sub>OH (92 g) + 2 CO<sub>2</sub>."
      ]
    },
    {
      id: 3,
      shortName: "Hợp chất chứa N",
      title: "Chủ đề 3. Hợp chất chứa nitrogen",
      accent: "#7c3aed",
      icon: "atom",
      requirements:
        "Khái niệm, bậc, danh pháp, tính chất của amine (tính base, aniline); amino acid (tính lưỡng tính); peptide, liên kết peptide; protein và enzyme; phản ứng màu biuret; tính toán liên quan.",
      keyNotes: [
        "Amine no, đơn chức, mạch hở: C<sub>n</sub>H<sub>2n+3</sub>N. Lực base: C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> < NH<sub>3</sub> < CH<sub>3</sub>NH<sub>2</sub> < (CH<sub>3</sub>)<sub>2</sub>NH.",
        "Aniline (C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>, M = 93) không đổi màu quỳ tím, tạo kết tủa trắng 2,4,6-tribromoaniline (M = 330) với nước Br<sub>2</sub>.",
        "Glycine (H<sub>2</sub>NCH<sub>2</sub>COOH, M = 75), Alanine (M = 89). Tồn tại dạng ion lưỡng cực → chất rắn, t°<sub>nc</sub> cao, tan tốt.",
        "k-peptide mạch hở có (k − 1) liên kết peptide; từ tripeptide trở lên có phản ứng màu biuret (tím) với Cu(OH)<sub>2</sub>/OH<sup>−</sup>."
      ]
    },
    {
      id: 4,
      shortName: "Polymer",
      title: "Chủ đề 4. Polymer",
      accent: "#d97706",
      icon: "link",
      requirements:
        "Khái niệm, phân loại polymer; phản ứng trùng hợp, trùng ngưng; chất dẻo, tơ, cao su, keo dán; hệ số polymer hóa; ảnh hưởng của vật liệu polymer đến môi trường, tái chế; tính toán.",
      keyNotes: [
        "Trùng hợp: PE (M mắt xích = 28), PVC (62,5), PS (104), PMMA (thủy tinh hữu cơ), Cao su buna, Cao su isoprene.",
        "Trùng ngưng: Nylon-6,6 (mắt xích C<sub>12</sub>H<sub>22</sub>N<sub>2</sub>O<sub>2</sub>, M = 226 từ HMD M = 116 và adipic acid M = 146), PET, PPF.",
        "Phân loại tơ: Thiên nhiên (tơ tằm, bông), Bán tổng hợp (visco, cellulose acetate), Tổng hợp (nylon-6,6, capron, nitron).",
        "Hệ số polymer hóa n = M<sub>polymer</sub> / M<sub>mắt xích</sub>. Lưu hóa cao su tạo cầu nối –S–S–."
      ]
    },
    {
      id: 5,
      shortName: "Pin điện hóa",
      title: "Chủ đề 5. Pin điện hóa",
      accent: "#e11d48",
      icon: "battery",
      requirements:
        "Thế điện cực chuẩn, điện cực hydrogen chuẩn; cấu tạo và nguyên tắc hoạt động của pin Galvani; sức điện động chuẩn; dự đoán chiều phản ứng oxi hóa – khử và chiều dòng electron; tính toán liên quan.",
      keyNotes: [
        "E° càng âm → tính khử kim loại càng mạnh, càng dễ bị oxi hóa (làm Anode −).",
        "Anode (−): xảy ra quá trình oxi hóa (M → M<sup>n+</sup> + ne). Cathode (+): xảy ra quá trình khử (M<sup>m+</sup> + me → M).",
        "Mạch ngoài: electron đi từ Anode → Cathode. Cầu muối: trung hòa điện tích, khép kín mạch.",
        "Sức điện động chuẩn: E°<sub>pin</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> (luôn > 0)."
      ]
    }
  ],

  atomicMasses: [
    { symbol: "H", mass: "1" },
    { symbol: "C", mass: "12" },
    { symbol: "N", mass: "14" },
    { symbol: "O", mass: "16" },
    { symbol: "Na", mass: "23" },
    { symbol: "Cl", mass: "35,5" },
    { symbol: "Br", mass: "80" },
    { symbol: "Ca", mass: "40" },
    { symbol: "Zn", mass: "65" },
    { symbol: "Cu", mass: "64" },
    { symbol: "Ag", mass: "108" }
  ],

  standardCondition: "Ở điều kiện chuẩn (25 °C, 1 bar), 1 mol khí chiếm 24,79 L.",

  electrodePotentials: [
    { pair: "Mg<sup>2+</sup>/Mg", value: "−2,356 V" },
    { pair: "Zn<sup>2+</sup>/Zn", value: "−0,762 V" },
    { pair: "Fe<sup>2+</sup>/Fe", value: "−0,440 V" },
    { pair: "Ni<sup>2+</sup>/Ni", value: "−0,257 V" },
    { pair: "2H<sup>+</sup>/H<sub>2</sub>", value: "0,000 V" },
    { pair: "Cu<sup>2+</sup>/Cu", value: "+0,340 V" },
    { pair: "Ag<sup>+</sup>/Ag", value: "+0,799 V" }
  ],

  presets: [
    {
      id: "quick-check",
      badge: "Kiểm tra bài cũ",
      title: "Kiểm tra bài cũ nhanh (15 phút)",
      subtitle: "15 câu tổng hợp 3 phần (10 NB/TH/VD + 2 Đúng/Sai + 3 Trả lời ngắn)",
      durationMin: 15,
      counts: { 1: 10, 2: 2, 3: 3 },
      typeLabel: "Tổng hợp 3 phần",
      mode: "exam",
      shuffleQuestions: true,
      shuffleOptions: true
    },
    {
      id: "azota-40",
      badge: "Giống mẫu Azota krdclf",
      title: "Đề ôn tập Trắc nghiệm (40 phút)",
      subtitle: "40 câu Trắc nghiệm nhiều lựa chọn trải đều 5 chủ đề — cấu trúc 40 phút / 40 câu như mẫu Azota",
      durationMin: 40,
      counts: { 1: 40, 2: 0, 3: 0 },
      typeLabel: "Trắc nghiệm (40 câu)",
      mode: "exam",
      shuffleQuestions: true,
      shuffleOptions: true
    },
    {
      id: "standard-hk1",
      badge: "Chuẩn Bộ GD 2025–2026",
      title: "Đề thi thử Cuối học kì I (45 phút)",
      subtitle: "28 câu chuẩn cấu trúc (18 Phần I + 4 Phần II + 6 Phần III — thang điểm 10,0 chuẩn)",
      durationMin: 45,
      counts: { 1: 18, 2: 4, 3: 6 },
      typeLabel: "Chuẩn Bộ GD (3 phần)",
      mode: "exam",
      shuffleQuestions: true,
      shuffleOptions: true
    },
    {
      id: "full-bank",
      badge: "Toàn bộ đề cương",
      title: "Luyện trọn bộ 112 câu Đề cương",
      subtitle: "Đầy đủ 72 câu Phần I + 16 câu Phần II + 24 câu Phần III, xem đáp án và lời giải ngay từng câu",
      durationMin: 0,
      counts: { 1: 72, 2: 16, 3: 24 },
      typeLabel: "Luyện tập (112 câu)",
      mode: "practice",
      shuffleQuestions: false,
      shuffleOptions: false
    }
  ]
};
