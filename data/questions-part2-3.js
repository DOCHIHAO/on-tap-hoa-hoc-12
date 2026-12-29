/* ==========================================================================
   PHẦN II. Câu trắc nghiệm đúng sai (Câu 1–16)
   PHẦN III. Câu trắc nghiệm trả lời ngắn (Câu 1–24)
   Đề cương ôn tập Cuối học kì I — Hóa học 12 (2026–2027)
   ========================================================================== */

window.HOA12_PART2 = [
  // ===================== CHỦ ĐỀ 1. ESTER – LIPID (Câu 1–2) =====================
  {
    id: "P2-01",
    part: 2,
    number: 1,
    topic: 1,
    level: "TH",
    prompt:
      "Ethyl acetate (CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>) là chất lỏng có mùi thơm, dùng làm dung môi. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Ethyl acetate là ester no, đơn chức, mạch hở.",
        answer: true,
        explanation: "Đúng — CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> có CTPT C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>, thỏa mãn C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub>."
      },
      {
        key: "b",
        text: "Phản ứng thủy phân ethyl acetate trong môi trường acid là phản ứng một chiều.",
        answer: false,
        explanation: "Sai — Thủy phân ester trong môi trường acid là <b>phản ứng thuận nghịch</b> (chỉ xà phòng hóa trong kiềm mới là một chiều)."
      },
      {
        key: "c",
        text: "Xà phòng hóa 8,8 gam ethyl acetate bằng dung dịch NaOH dư thu được 8,2 gam sodium acetate.",
        answer: true,
        explanation: "Đúng — n = 8,8/88 = 0,1 mol ⇒ m<sub>CH3COONa</sub> = 0,1 × 82 = 8,2 gam."
      },
      {
        key: "d",
        text: "Ethyl acetate có nhiệt độ sôi cao hơn acetic acid.",
        answer: false,
        explanation: "Sai — Ethyl acetate không có liên kết hydrogen liên phân tử nên nhiệt độ sôi (≈ 77 °C) <b>thấp hơn</b> acetic acid (≈ 118 °C)."
      }
    ]
  },
  {
    id: "P2-02",
    part: 2,
    number: 2,
    topic: 1,
    level: "TH",
    prompt:
      "Chất béo là nguồn cung cấp năng lượng quan trọng và là nguyên liệu sản xuất xà phòng. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Chất béo là trieste của glycerol với các acid béo.",
        answer: true,
        explanation: "Đúng — Định nghĩa chuẩn của chất béo (triglyceride)."
      },
      {
        key: "b",
        text: "Dầu thực vật có thể chuyển thành chất béo rắn bằng phản ứng cộng hydrogen.",
        answer: true,
        explanation: "Đúng — Hydrogen hóa (xúc tác Ni, t°) chuyển các gốc acid béo không no thành gốc no (bơ nhân tạo/margarine)."
      },
      {
        key: "c",
        text: "Xà phòng hóa chất béo luôn thu được glycerol và acid béo.",
        answer: false,
        explanation: "Sai — Xà phòng hóa thu được glycerol và <b>muối của acid béo</b> (xà phòng), không phải acid béo tự do."
      },
      {
        key: "d",
        text: "Xà phòng hóa hoàn toàn 89 gam tristearin bằng NaOH vừa đủ thu được 30,6 gam sodium stearate.",
        answer: false,
        explanation: "Sai — n<sub>tristearin</sub> = 89/890 = 0,1 mol ⇒ n<sub>muối</sub> = <b>3 × 0,1 = 0,3 mol</b> ⇒ m = 0,3 × 306 = <b>91,8 gam</b> (không phải 30,6 gam)."
      }
    ]
  },

  // ===================== CHỦ ĐỀ 2. CARBOHYDRATE (Câu 3–5) =====================
  {
    id: "P2-03",
    part: 2,
    number: 3,
    topic: 2,
    level: "TH",
    prompt: "Glucose là monosaccharide phổ biến trong tự nhiên. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Phân tử glucose dạng mạch hở có nhóm chức aldehyde.",
        answer: true,
        explanation: "Đúng — Công thức mạch hở CH<sub>2</sub>OH–(CHOH)<sub>4</sub>–CHO có 1 nhóm –CHO."
      },
      {
        key: "b",
        text: "Glucose bị thủy phân trong môi trường acid tạo thành fructose.",
        answer: false,
        explanation: "Sai — Glucose là monosaccharide nên <b>không bị thủy phân</b>."
      },
      {
        key: "c",
        text: "Glucose hòa tan Cu(OH)<sub>2</sub> ở nhiệt độ thường tạo dung dịch xanh lam vì phân tử có nhiều nhóm –OH liền kề.",
        answer: true,
        explanation: "Đúng — Tính chất của polyalcohol có các nhóm –OH kề nhau."
      },
      {
        key: "d",
        text: "Cho 18 gam glucose phản ứng tráng bạc hoàn toàn thu được 10,8 gam Ag.",
        answer: false,
        explanation: "Sai — n<sub>glucose</sub> = 18/180 = 0,1 mol ⇒ n<sub>Ag</sub> = 2 × 0,1 = 0,2 mol ⇒ m<sub>Ag</sub> = 0,2 × 108 = <b>21,6 gam</b>."
      }
    ]
  },
  {
    id: "P2-04",
    part: 2,
    number: 4,
    topic: 2,
    level: "TH",
    prompt: "Saccharose và maltose là các disaccharide. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Saccharose là disaccharide được cấu tạo từ một gốc glucose và một gốc fructose.",
        answer: true,
        explanation: "Đúng — Gồm 1 đơn vị α-glucose và 1 đơn vị β-fructose nối qua liên kết α-1,2-glycoside."
      },
      {
        key: "b",
        text: "Saccharose có phản ứng tráng bạc.",
        answer: false,
        explanation: "Sai — Saccharose không mở vòng tạo nhóm –CHO nên không có phản ứng tráng bạc."
      },
      {
        key: "c",
        text: "Thủy phân hoàn toàn maltose chỉ thu được glucose.",
        answer: true,
        explanation: "Đúng — Maltose cấu tạo từ 2 đơn vị α-glucose nên thủy phân chỉ cho glucose."
      },
      {
        key: "d",
        text: "Thủy phân hoàn toàn 3,42 gam saccharose (hiệu suất 100%) thu được 1,8 gam glucose và 1,8 gam fructose.",
        answer: true,
        explanation: "Đúng — n<sub>saccharose</sub> = 3,42/342 = 0,01 mol ⇒ thu 0,01 mol glucose (1,8 g) và 0,01 mol fructose (1,8 g)."
      }
    ]
  },
  {
    id: "P2-05",
    part: 2,
    number: 5,
    topic: 2,
    level: "TH",
    prompt: "Tinh bột và cellulose là các polysaccharide. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Tinh bột tạo màu xanh tím với dung dịch iodine.",
        answer: true,
        explanation: "Đúng — Do mạch xoắn amylose hấp phụ phân tử I<sub>2</sub> tạo màu xanh tím."
      },
      {
        key: "b",
        text: "Cellulose tan tốt trong nước nóng.",
        answer: false,
        explanation: "Sai — Cellulose không tan trong nước (kể cả nước nóng) và các dung môi hữu cơ thông thường."
      },
      {
        key: "c",
        text: "Tinh bột và cellulose là đồng phân của nhau vì cùng có công thức (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub>.",
        answer: false,
        explanation: "Sai — Giá trị hệ số n của tinh bột và cellulose khác nhau nên chúng không cùng công thức phân tử, không phải đồng phân."
      },
      {
        key: "d",
        text: "Thủy phân hoàn toàn 324 gam tinh bột thu được 360 gam glucose.",
        answer: true,
        explanation: "Đúng — n<sub>mắt xích</sub> = 324/162 = 2 mol ⇒ m<sub>glucose</sub> = 2 × 180 = 360 gam."
      }
    ]
  },

  // ===================== CHỦ ĐỀ 3. HỢP CHẤT CHỨA NITROGEN (Câu 6–9) =====================
  {
    id: "P2-06",
    part: 2,
    number: 6,
    topic: 3,
    level: "TH",
    prompt: "Methylamine và ethylamine là các amine no, đơn chức, mạch hở. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Methylamine là chất khí ở điều kiện thường, mùi khai, tan nhiều trong nước.",
        answer: true,
        explanation: "Đúng — Các amine nhỏ (CH<sub>3</sub>NH<sub>2</sub>, (CH<sub>3</sub>)<sub>2</sub>NH, (CH<sub>3</sub>)<sub>3</sub>N, C<sub>2</sub>H<sub>5</sub>NH<sub>2</sub>) là chất khí mùi khai, tan nhiều trong nước."
      },
      {
        key: "b",
        text: "Dung dịch methylamine làm quỳ tím chuyển sang màu xanh.",
        answer: true,
        explanation: "Đúng — CH<sub>3</sub>NH<sub>2</sub> có tính base mạnh hơn NH<sub>3</sub>, tạo ion OH<sup>−</sup> trong nước làm quỳ tím hóa xanh."
      },
      {
        key: "c",
        text: "Aniline có tính base mạnh hơn methylamine.",
        answer: false,
        explanation: "Sai — Aniline có tính base yếu hơn cả NH<sub>3</sub>, yếu hơn rất nhiều so với methylamine."
      },
      {
        key: "d",
        text: "Cho 4,5 gam ethylamine tác dụng vừa đủ với dung dịch HCl thu được 8,15 gam muối.",
        answer: true,
        explanation: "Đúng — n<sub>C2H5NH2</sub> = 4,5/45 = 0,1 mol ⇒ m<sub>muối</sub> = 4,5 + 0,1 × 36,5 = 8,15 gam."
      }
    ]
  },
  {
    id: "P2-07",
    part: 2,
    number: 7,
    topic: 3,
    level: "TH",
    prompt: "Glycine (H<sub>2</sub>NCH<sub>2</sub>COOH) là amino acid đơn giản nhất. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Phân tử glycine có nhóm amino và nhóm carboxyl.",
        answer: true,
        explanation: "Đúng — Gồm 1 nhóm –NH<sub>2</sub> (amino) và 1 nhóm –COOH (carboxyl)."
      },
      {
        key: "b",
        text: "Dung dịch glycine làm quỳ tím chuyển sang màu đỏ.",
        answer: false,
        explanation: "Sai — Số nhóm –NH<sub>2</sub> bằng số nhóm –COOH (1 = 1) nên dung dịch glycine có môi trường gần trung tính, không đổi màu quỳ tím."
      },
      {
        key: "c",
        text: "Glycine tác dụng được với cả dung dịch HCl và dung dịch NaOH.",
        answer: true,
        explanation: "Đúng — Glycine có tính lưỡng tính."
      },
      {
        key: "d",
        text: "0,1 mol glycine tác dụng vừa đủ với 100 mL dung dịch NaOH 2M.",
        answer: false,
        explanation: "Sai — 0,1 mol glycine chỉ cần 0,1 mol NaOH, trong khi 100 mL NaOH 2M chứa tới 0,2 mol NaOH."
      }
    ]
  },
  {
    id: "P2-08",
    part: 2,
    number: 8,
    topic: 3,
    level: "TH",
    prompt: "Peptide được tạo thành từ các đơn vị α-amino acid. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Dipeptide có một liên kết peptide.",
        answer: true,
        explanation: "Đúng — Phân tử k-peptide mạch hở có (k − 1) liên kết peptide ⇒ dipeptide (k = 2) có 1 liên kết."
      },
      {
        key: "b",
        text: "Gly-Ala và Ala-Gly là cùng một chất.",
        answer: false,
        explanation: "Sai — Hai phân tử này khác nhau về thứ tự amino acid đầu N và đầu C nên là 2 đồng phân khác nhau."
      },
      {
        key: "c",
        text: "Tripeptide hòa tan được Cu(OH)<sub>2</sub> trong môi trường kiềm tạo phức màu tím.",
        answer: true,
        explanation: "Đúng — Tripeptide có 2 liên kết peptide nên cho phản ứng màu biuret tạo phức màu tím."
      },
      {
        key: "d",
        text: "Thủy phân hoàn toàn 0,1 mol Gly-Ala bằng dung dịch NaOH dư cần 0,2 mol NaOH.",
        answer: true,
        explanation: "Đúng — Gly-Ala + 2NaOH → Gly-Na + Ala-Na + H<sub>2</sub>O ⇒ n<sub>NaOH</sub> = 2 × 0,1 = 0,2 mol."
      }
    ]
  },
  {
    id: "P2-09",
    part: 2,
    number: 9,
    topic: 3,
    level: "TH",
    prompt: "Protein và enzyme có vai trò quan trọng trong cơ thể sống. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Protein là polypeptide có phân tử khối lớn.",
        answer: true,
        explanation: "Đúng — Protein là hợp chất cao phân tử được cấu tạo từ một hay nhiều chuỗi polypeptide có phân tử khối lớn."
      },
      {
        key: "b",
        text: "Mọi protein đều tan được trong nước.",
        answer: false,
        explanation: "Sai — Protein dạng hình sợi (keratin ở tóc, móng, tơ tằm, collagen...) không tan trong nước."
      },
      {
        key: "c",
        text: "Enzyme là chất xúc tác sinh học và hoạt động tốt ở mọi nhiệt độ.",
        answer: false,
        explanation: "Sai — Enzyme chỉ hoạt động tối ưu trong khoảng nhiệt độ, pH nhất định; ở nhiệt độ cao enzyme bị biến tính và mất hoạt tính."
      },
      {
        key: "d",
        text: "Mỗi enzyme thường chỉ xúc tác cho một hoặc một số phản ứng nhất định.",
        answer: true,
        explanation: "Đúng — Enzyme có tính chọn lọc (đặc hiệu) rất cao."
      }
    ]
  },

  // ===================== CHỦ ĐỀ 4. POLYMER (Câu 10–12) =====================
  {
    id: "P2-10",
    part: 2,
    number: 10,
    topic: 4,
    level: "TH",
    prompt: "Polyethylene (PE) và PVC là các chất dẻo thông dụng. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Polyethylene được điều chế bằng phản ứng trùng hợp ethylene.",
        answer: true,
        explanation: "Đúng — nCH<sub>2</sub>=CH<sub>2</sub> → (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub>."
      },
      {
        key: "b",
        text: "PVC được tạo thành từ monomer CH<sub>2</sub>=CH<sub>2</sub>.",
        answer: false,
        explanation: "Sai — PVC được tạo thành từ monomer vinyl chloride <b>CH<sub>2</sub>=CHCl</b>."
      },
      {
        key: "c",
        text: "Một mẫu PVC có phân tử khối trung bình 62 500 thì hệ số polymer hóa là 1000.",
        answer: true,
        explanation: "Đúng — M<sub>mắt xích PVC</sub> = 62,5 ⇒ n = 62 500 / 62,5 = 1000."
      },
      {
        key: "d",
        text: "Trùng hợp 28 gam ethylene (hiệu suất 100%) thu được 14 gam polyethylene.",
        answer: false,
        explanation: "Sai — Bảo toàn khối lượng với H = 100% thu được <b>28 gam</b> polyethylene."
      }
    ]
  },
  {
    id: "P2-11",
    part: 2,
    number: 11,
    topic: 4,
    level: "TH",
    prompt: "Tơ và cao su là các vật liệu polymer quan trọng. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Tơ nylon-6,6 là tơ tổng hợp thuộc nhóm polyamide.",
        answer: true,
        explanation: "Đúng — Mạch chứa các nhóm amide –CO–NH– được tổng hợp từ hóa chất."
      },
      {
        key: "b",
        text: "Tơ visco thuộc loại tơ tổng hợp.",
        answer: false,
        explanation: "Sai — Tơ visco là <b>tơ bán tổng hợp</b> (chế hóa từ polymer thiên nhiên cellulose)."
      },
      {
        key: "c",
        text: "Cao su thiên nhiên là polymer của isoprene.",
        answer: true,
        explanation: "Đúng — Cao su thiên nhiên là cis-polyisoprene."
      },
      {
        key: "d",
        text: "Cao su lưu hóa có tính đàn hồi và độ bền cao hơn cao su thô.",
        answer: true,
        explanation: "Đúng — Nhờ các cầu nối –S–S– tạo cấu trúc mạng không gian."
      }
    ]
  },
  {
    id: "P2-12",
    part: 2,
    number: 12,
    topic: 4,
    level: "TH",
    prompt:
      "Vật liệu polymer cần được sử dụng và xử lí hợp lí để bảo vệ môi trường. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Chất dẻo là vật liệu polymer có tính dẻo; PE, PVC, polystyrene đều là chất dẻo.",
        answer: true,
        explanation: "Đúng — PE, PVC, PS đều là các loại chất dẻo thông dụng."
      },
      {
        key: "b",
        text: "Poly(phenol–formaldehyde) được điều chế bằng phản ứng trùng ngưng.",
        answer: true,
        explanation: "Đúng — Điều chế bằng trùng ngưng phenol với formaldehyde (tách H<sub>2</sub>O)."
      },
      {
        key: "c",
        text: "Nylon-6,6 được điều chế bằng phản ứng trùng hợp.",
        answer: false,
        explanation: "Sai — Nylon-6,6 được điều chế bằng phản ứng <b>trùng ngưng</b>."
      },
      {
        key: "d",
        text: "Đốt rác thải nhựa PVC ngoài trời là cách xử lí an toàn, không gây ô nhiễm không khí.",
        answer: false,
        explanation: "Sai — Đốt nhựa PVC giải phóng khí độc HCl, dioxin, furan... gây ô nhiễm không khí nghiêm trọng và ảnh hưởng sức khỏe."
      }
    ]
  },

  // ===================== CHỦ ĐỀ 5. PIN ĐIỆN HÓA (Câu 13–16) =====================
  {
    id: "P2-13",
    part: 2,
    number: 13,
    topic: 5,
    level: "TH",
    prompt:
      "Cho E°(Zn<sup>2+</sup>/Zn) = −0,762 V; E°(Cu<sup>2+</sup>/Cu) = +0,340 V; E°(2H<sup>+</sup>/H<sub>2</sub>) = 0,000 V. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Thế điện cực chuẩn của điện cực hydrogen chuẩn được quy ước bằng 0,00 V.",
        answer: true,
        explanation: "Đúng — Điện cực hydrogen chuẩn làm mốc quy ước 0,00 V."
      },
      {
        key: "b",
        text: "Vì E°(Cu<sup>2+</sup>/Cu) > 0 nên Cu khử được H<sup>+</sup> trong dung dịch HCl loãng giải phóng khí H<sub>2</sub>.",
        answer: false,
        explanation: "Sai — E°(Cu<sup>2+</sup>/Cu) > E°(2H<sup>+</sup>/H<sub>2</sub>) nên Cu <b>không</b> khử được H<sup>+</sup> trong HCl loãng."
      },
      {
        key: "c",
        text: "Kim loại có thế điện cực chuẩn càng âm thì càng dễ bị oxi hóa.",
        answer: true,
        explanation: "Đúng — E° càng âm thì tính khử càng mạnh, càng dễ nhường electron (bị oxi hóa)."
      },
      {
        key: "d",
        text: "Kim loại Cu khử được ion Zn<sup>2+</sup> thành Zn.",
        answer: false,
        explanation: "Sai — Vì E°(Zn<sup>2+</sup>/Zn) < E°(Cu<sup>2+</sup>/Cu) nên chỉ có Zn khử được Cu<sup>2+</sup>, chiều ngược lại không xảy ra."
      }
    ]
  },
  {
    id: "P2-14",
    part: 2,
    number: 14,
    topic: 5,
    level: "TH",
    prompt:
      "Pin Galvani Fe–Ag gồm điện cực Fe nhúng trong dung dịch FeSO<sub>4</sub> 1 M và điện cực Ag nhúng trong dung dịch AgNO<sub>3</sub> 1 M, nối bằng cầu muối, ở 25 °C. Biết E°(Fe<sup>2+</sup>/Fe) = −0,440 V; E°(Ag<sup>+</sup>/Ag) = +0,799 V. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Điện cực Fe là anode.",
        answer: true,
        explanation: "Đúng — E°(Fe<sup>2+</sup>/Fe) = −0,440 V < E°(Ag<sup>+</sup>/Ag) = +0,799 V nên Fe là anode."
      },
      {
        key: "b",
        text: "Sức điện động chuẩn của pin là 0,359 V.",
        answer: false,
        explanation: "Sai — E°<sub>pin</sub> = +0,799 − (−0,440) = <b>1,239 V</b> (chú ý dấu trừ của số âm!)."
      },
      {
        key: "c",
        text: "Ở cathode xảy ra quá trình Ag<sup>+</sup> + 1e → Ag.",
        answer: true,
        explanation: "Đúng — Tại cathode (cực dương) xảy ra quá trình khử ion Ag<sup>+</sup>."
      },
      {
        key: "d",
        text: "Phản ứng xảy ra khi pin hoạt động là Fe + 2Ag<sup>+</sup> → Fe<sup>2+</sup> + 2Ag.",
        answer: true,
        explanation: "Đúng — Kết hợp hai quá trình oxi hóa Fe và khử Ag<sup>+</sup> cân bằng electron."
      }
    ]
  },
  {
    id: "P2-15",
    part: 2,
    number: 15,
    topic: 5,
    level: "TH",
    prompt:
      "Cho E°(Mg<sup>2+</sup>/Mg) = −2,356 V; E°(Zn<sup>2+</sup>/Zn) = −0,762 V; E°(Cu<sup>2+</sup>/Cu) = +0,340 V. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Nếu bỏ cầu muối thì pin Zn–Cu chỉ hoạt động được trong thời gian rất ngắn.",
        answer: true,
        explanation: "Đúng — Không có cầu muối để trung hòa điện tích giữa hai dung dịch và khép kín mạch ổn định nên điện tích tích tụ ngay tức thì, pin chỉ thoáng qua trong thời gian cực ngắn rồi ngừng hẳn."
      },
      {
        key: "b",
        text: "Khi pin Zn–Cu hoạt động, khối lượng thanh Zn tăng.",
        answer: false,
        explanation: "Sai — Thanh Zn bị oxi hóa (Zn → Zn<sup>2+</sup> + 2e) tan dần nên khối lượng <b>giảm</b>."
      },
      {
        key: "c",
        text: "Sức điện động chuẩn của pin Mg–Cu là 2,696 V.",
        answer: true,
        explanation: "Đúng — E°<sub>pin</sub> = +0,340 − (−2,356) = <b>2,696 V</b>."
      },
      {
        key: "d",
        text: "Khi pin Zn–Cu hoạt động, ở mạch ngoài electron chuyển từ điện cực Cu sang điện cực Zn.",
        answer: false,
        explanation: "Sai — Ở mạch ngoài, electron chuyển từ anode (<b>Zn</b>) sang cathode (<b>Cu</b>)."
      }
    ]
  },
  {
    id: "P2-16",
    part: 2,
    number: 16,
    topic: 5,
    level: "VD",
    prompt:
      "Pin Galvani Zn–Ag gồm điện cực Zn nhúng trong dung dịch ZnSO<sub>4</sub> 1 M và điện cực Ag nhúng trong dung dịch AgNO<sub>3</sub> 1 M, ở 25 °C. Biết E°(Zn<sup>2+</sup>/Zn) = −0,762 V; E°(Ag<sup>+</sup>/Ag) = +0,799 V. Cho các nhận định:",
    statements: [
      {
        key: "a",
        text: "Điện cực Zn là cực âm (anode) của pin.",
        answer: true,
        explanation: "Đúng — Vì E°(Zn<sup>2+</sup>/Zn) < E°(Ag<sup>+</sup>/Ag)."
      },
      {
        key: "b",
        text: "Ở cathode xảy ra sự khử ion Ag<sup>+</sup> thành Ag.",
        answer: true,
        explanation: "Đúng — Tại cực dương (cathode) xảy ra sự khử: Ag<sup>+</sup> + 1e → Ag."
      },
      {
        key: "c",
        text: "Sức điện động chuẩn của pin là 1,561 V.",
        answer: true,
        explanation: "Đúng — E°<sub>pin</sub> = +0,799 − (−0,762) = 1,561 V."
      },
      {
        key: "d",
        text: "Khi khối lượng thanh Ag tăng 2,16 gam thì khối lượng thanh Zn giảm 1,30 gam.",
        answer: false,
        explanation: "Sai — n<sub>Ag</sub> = 2,16/108 = 0,02 mol ⇒ n<sub>Zn</sub> = 0,02/2 = 0,01 mol ⇒ m<sub>Zn giảm</sub> = 0,01 × 65 = <b>0,65 gam</b>."
      }
    ]
  }
];

window.HOA12_PART3 = [
  // ===================== CHỦ ĐỀ 1. ESTER – LIPID (Câu 1–4) =====================
  {
    id: "P3-01",
    part: 3,
    number: 1,
    topic: 1,
    level: "NB",
    prompt: "Có bao nhiêu đồng phân cấu tạo ester ứng với công thức phân tử C<sub>3</sub>H<sub>6</sub>O<sub>2</sub>?",
    answer: "2",
    accepted: ["2"],
    unit: "đồng phân",
    explanation: "Có <b>2</b> đồng phân cấu tạo ester: HCOOC<sub>2</sub>H<sub>5</sub> (ethyl formate) và CH<sub>3</sub>COOCH<sub>3</sub> (methyl acetate)."
  },
  {
    id: "P3-02",
    part: 3,
    number: 2,
    topic: 1,
    level: "VD",
    prompt:
      "Đun nóng 8,8 gam ethyl acetate với 100 mL dung dịch NaOH 1,5M đến khi phản ứng xảy ra hoàn toàn, cô cạn dung dịch thu được m gam chất rắn khan. Giá trị của m là bao nhiêu?",
    answer: "10,2",
    accepted: ["10,2", "10.2"],
    unit: "gam",
    explanation:
      "n<sub>CH3COOC2H5</sub> = 8,8/88 = 0,1 mol; n<sub>NaOH</sub> = 0,1 × 1,5 = 0,15 mol ⇒ NaOH dư 0,05 mol.<br>Chất rắn khan gồm 0,1 mol CH<sub>3</sub>COONa (82) và 0,05 mol NaOH dư (40):<br>m = 0,1 × 82 + 0,05 × 40 = 8,2 + 2,0 = <b>10,2 gam</b>."
  },
  {
    id: "P3-03",
    part: 3,
    number: 3,
    topic: 1,
    level: "NB",
    prompt:
      "Cho các chất: triolein, tripalmitin, ethyl acetate, glycerol, stearic acid, methyl formate. Có bao nhiêu chất bị thủy phân khi đun nóng với dung dịch NaOH?",
    answer: "4",
    accepted: ["4"],
    unit: "chất",
    explanation:
      "Có <b>4</b> chất bị thủy phân trong NaOH là các ester và chất béo: <b>triolein, tripalmitin, ethyl acetate, methyl formate</b>. (Glycerol không phản ứng; stearic acid tham gia phản ứng trung hòa, không phải thủy phân)."
  },
  {
    id: "P3-04",
    part: 3,
    number: 4,
    topic: 1,
    level: "TH",
    prompt:
      "Hydrogen hóa hoàn toàn 8,84 gam triolein (C<sub>57</sub>H<sub>104</sub>O<sub>6</sub>, M = 884) với xúc tác Ni, đun nóng. Tính thể tích khí H<sub>2</sub> đã phản ứng ở điều kiện chuẩn (đơn vị L, làm tròn đến hàng phần trăm).",
    answer: "0,74",
    accepted: ["0,74", "0.74"],
    unit: "L",
    explanation:
      "n<sub>triolein</sub> = 8,84 / 884 = 0,01 mol.<br>Triolein (C<sub>17</sub>H<sub>33</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> có 3 liên kết đôi C=C ⇒ n<sub>H2</sub> = 3 × 0,01 = 0,03 mol.<br>V<sub>H2</sub> = 0,03 × 24,79 = 0,7437 L ≈ <b>0,74 L</b>."
  },

  // ===================== CHỦ ĐỀ 2. CARBOHYDRATE (Câu 5–8) =====================
  {
    id: "P3-05",
    part: 3,
    number: 5,
    topic: 2,
    level: "NB",
    prompt:
      "Cho các chất: glucose, fructose, saccharose, maltose, tinh bột, cellulose. Có bao nhiêu chất thuộc loại disaccharide?",
    answer: "2",
    accepted: ["2"],
    unit: "chất",
    explanation: "Có <b>2</b> disaccharide là <b>saccharose</b> và <b>maltose</b>. (Glucose, fructose là monosaccharide; tinh bột, cellulose là polysaccharide)."
  },
  {
    id: "P3-06",
    part: 3,
    number: 6,
    topic: 2,
    level: "TH",
    prompt:
      "Lên men 180 gam glucose với hiệu suất 90%, thu được m gam ethanol. Giá trị của m là bao nhiêu (làm tròn đến hàng phần mười)?",
    answer: "82,8",
    accepted: ["82,8", "82.8"],
    unit: "gam",
    explanation:
      "n<sub>glucose</sub> = 180/180 = 1 mol.<br>n<sub>ethanol</sub> = 1 × 2 × 90% = 1,8 mol ⇒ m = 1,8 × 46 = <b>82,8 gam</b>."
  },
  {
    id: "P3-07",
    part: 3,
    number: 7,
    topic: 2,
    level: "VD",
    prompt:
      "Thủy phân hoàn toàn 324 gam tinh bột với hiệu suất 75%. Toàn bộ glucose tạo thành tham gia phản ứng tráng bạc hoàn toàn, thu được m gam Ag. Giá trị của m là bao nhiêu?",
    answer: "324",
    accepted: ["324", "324,0", "324.0"],
    unit: "gam",
    explanation:
      "n<sub>mắt xích tinh bột</sub> = 324/162 = 2 mol.<br>n<sub>glucose</sub> = 2 × 75% = 1,5 mol ⇒ n<sub>Ag</sub> = 2 × 1,5 = 3 mol.<br>⇒ m<sub>Ag</sub> = 3 × 108 = <b>324 gam</b>."
  },
  {
    id: "P3-08",
    part: 3,
    number: 8,
    topic: 2,
    level: "TH",
    prompt:
      "Cần thủy phân hoàn toàn bao nhiêu gam saccharose để thu được 36 gam glucose (làm tròn đến hàng phần mười)?",
    answer: "68,4",
    accepted: ["68,4", "68.4"],
    unit: "gam",
    explanation:
      "n<sub>glucose</sub> = 36/180 = 0,2 mol ⇒ n<sub>saccharose</sub> = 0,2 mol.<br>⇒ m<sub>saccharose</sub> = 0,2 × 342 = <b>68,4 gam</b>."
  },

  // ===================== CHỦ ĐỀ 3. HỢP CHẤT CHỨA NITROGEN (Câu 9–12) =====================
  {
    id: "P3-09",
    part: 3,
    number: 9,
    topic: 3,
    level: "TH",
    prompt: "Có bao nhiêu amine bậc một có công thức phân tử C<sub>3</sub>H<sub>9</sub>N?",
    answer: "2",
    accepted: ["2"],
    unit: "đồng phân",
    explanation:
      "Amine bậc một có dạng C<sub>3</sub>H<sub>7</sub>–NH<sub>2</sub>. Gốc propyl có 2 dạng cấu tạo là CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>NH<sub>2</sub> (propan-1-amine) và CH<sub>3</sub>CH(NH<sub>2</sub>)CH<sub>3</sub> (propan-2-amine) ⇒ <b>2</b> đồng phân."
  },
  {
    id: "P3-10",
    part: 3,
    number: 10,
    topic: 3,
    level: "VD",
    prompt:
      "Cho 0,1 mol α-amino acid X (phân tử có một nhóm –NH<sub>2</sub> và một nhóm –COOH) tác dụng vừa đủ với dung dịch HCl, thu được 11,15 gam muối. Phân tử khối của X là bao nhiêu?",
    answer: "75",
    accepted: ["75", "75,0", "75.0"],
    unit: "amu",
    explanation:
      "M<sub>muối</sub> = 11,15 / 0,1 = 111,5.<br>Vì X + HCl → muối ⇒ M<sub>X</sub> = 111,5 − 36,5 = <b>75</b> (glycine)."
  },
  {
    id: "P3-11",
    part: 3,
    number: 11,
    topic: 3,
    level: "NB",
    prompt: "Phân tử pentapeptide mạch hở có bao nhiêu liên kết peptide?",
    answer: "4",
    accepted: ["4"],
    unit: "liên kết",
    explanation: "Pentapeptide mạch hở cấu tạo từ 5 gốc α-amino acid nên có 5 − 1 = <b>4</b> liên kết peptide."
  },
  {
    id: "P3-12",
    part: 3,
    number: 12,
    topic: 3,
    level: "TH",
    prompt:
      "Đốt cháy hoàn toàn 0,1 mol amine no, đơn chức, mạch hở X thu được 0,3 mol CO<sub>2</sub>. Phân tử X có bao nhiêu nguyên tử hydrogen?",
    answer: "9",
    accepted: ["9"],
    unit: "nguyên tử",
    explanation:
      "Số C = n<sub>CO2</sub> / n<sub>X</sub> = 0,3 / 0,1 = 3. Công thức amine no, đơn chức, mạch hở là C<sub>n</sub>H<sub>2n+3</sub>N ⇒ C<sub>3</sub>H<sub>9</sub>N ⇒ có <b>9</b> nguyên tử hydrogen."
  },

  // ===================== CHỦ ĐỀ 4. POLYMER (Câu 13–16) =====================
  {
    id: "P3-13",
    part: 3,
    number: 13,
    topic: 4,
    level: "NB",
    prompt:
      "Một mẫu polyethylene (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub> có phân tử khối trung bình 84 000. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    answer: "3000",
    accepted: ["3000", "3 000", "3.000"],
    unit: "",
    explanation: "M<sub>mắt xích PE</sub> = 28 ⇒ n = 84 000 / 28 = <b>3000</b>."
  },
  {
    id: "P3-14",
    part: 3,
    number: 14,
    topic: 4,
    level: "NB",
    prompt:
      "Cho các polymer: polyethylene, PVC, polystyrene, nylon-6,6, poly(ethylene terephthalate), poly(methyl methacrylate). Có bao nhiêu polymer được điều chế bằng phản ứng trùng hợp?",
    answer: "4",
    accepted: ["4"],
    unit: "polymer",
    explanation:
      "Có <b>4</b> polymer trùng hợp: <b>polyethylene, PVC, polystyrene, poly(methyl methacrylate)</b>. (Nylon-6,6 và PET điều chế bằng phản ứng trùng ngưng)."
  },
  {
    id: "P3-15",
    part: 3,
    number: 15,
    topic: 4,
    level: "VD",
    prompt:
      "Để điều chế 1 tấn PVC với hiệu suất 80%, cần bao nhiêu tấn vinyl chloride (làm tròn đến hàng phần trăm)?",
    answer: "1,25",
    accepted: ["1,25", "1.25"],
    unit: "tấn",
    explanation:
      "Phản ứng trùng hợp bảo toàn khối lượng nên với H = 80%: m<sub>vinyl chloride</sub> = 1 / 0,8 = <b>1,25 tấn</b>."
  },
  {
    id: "P3-16",
    part: 3,
    number: 16,
    topic: 4,
    level: "TH",
    prompt:
      "Để điều chế 11,3 kg nylon-6,6 (mắt xích C<sub>12</sub>H<sub>22</sub>N<sub>2</sub>O<sub>2</sub>, M = 226) bằng phản ứng trùng ngưng với hiệu suất 100%, cần bao nhiêu kg hexamethylenediamine H<sub>2</sub>N[CH<sub>2</sub>]<sub>6</sub>NH<sub>2</sub> (M = 116)?",
    answer: "5,8",
    accepted: ["5,8", "5.8", "5,80", "5.80"],
    unit: "kg",
    explanation:
      "n<sub>mắt xích nylon-6,6</sub> = 11,3 / 226 = 0,05 kmol.<br>⇒ m<sub>HMD</sub> = 0,05 × 116 = <b>5,8 kg</b>."
  },

  // ===================== CHỦ ĐỀ 5. PIN ĐIỆN HÓA (Câu 17–24) =====================
  {
    id: "P3-17",
    part: 3,
    number: 17,
    topic: 5,
    level: "NB",
    prompt:
      "Cho từng kim loại trong dãy Mg, Zn, Fe, Ni, Cu, Ag vào dung dịch HCl loãng, dư. Có bao nhiêu kim loại phản ứng giải phóng khí H<sub>2</sub>?",
    answer: "4",
    accepted: ["4"],
    unit: "kim loại",
    explanation:
      "Các kim loại có E° < 0 (đứng trước H trong dãy điện hóa) phản ứng với HCl loãng sinh H<sub>2</sub> gồm <b>4</b> kim loại: <b>Mg, Zn, Fe, Ni</b>. (Cu, Ag đứng sau H nên không phản ứng)."
  },
  {
    id: "P3-18",
    part: 3,
    number: 18,
    topic: 5,
    level: "NB",
    prompt:
      "Tính sức điện động chuẩn của pin Galvani Zn–Cu (đơn vị V, làm tròn đến hàng phần trăm).",
    answer: "1,10",
    accepted: ["1,10", "1.10", "1,1", "1.1"],
    unit: "V",
    explanation:
      "E°<sub>pin</sub> = E°(Cu<sup>2+</sup>/Cu) − E°(Zn<sup>2+</sup>/Zn) = +0,340 − (−0,762) = 1,102 V ≈ <b>1,10 V</b> (hoặc 1,1 V)."
  },
  {
    id: "P3-19",
    part: 3,
    number: 19,
    topic: 5,
    level: "NB",
    prompt:
      "Tính sức điện động chuẩn của pin Galvani Mg–Cu (đơn vị V, làm tròn đến hàng phần trăm).",
    answer: "2,70",
    accepted: ["2,70", "2.70", "2,7", "2.7"],
    unit: "V",
    explanation:
      "E°<sub>pin</sub> = E°(Cu<sup>2+</sup>/Cu) − E°(Mg<sup>2+</sup>/Mg) = +0,340 − (−2,356) = 2,696 V ≈ <b>2,70 V</b> (hoặc 2,7 V)."
  },
  {
    id: "P3-20",
    part: 3,
    number: 20,
    topic: 5,
    level: "NB",
    prompt:
      "Tính sức điện động chuẩn của pin Galvani Ni–Ag (đơn vị V, làm tròn đến hàng phần trăm).",
    answer: "1,06",
    accepted: ["1,06", "1.06"],
    unit: "V",
    explanation:
      "Biết E°(Ni<sup>2+</sup>/Ni) = −0,257 V và E°(Ag<sup>+</sup>/Ag) = +0,799 V.<br>⇒ E°<sub>pin</sub> = +0,799 − (−0,257) = 1,056 V ≈ <b>1,06 V</b>."
  },
  {
    id: "P3-21",
    part: 3,
    number: 21,
    topic: 5,
    level: "TH",
    prompt:
      "Pin Galvani Zn–Cu hoạt động một thời gian, khối lượng thanh Zn giảm 0,65 gam. Khối lượng thanh Cu tăng bao nhiêu gam?",
    answer: "0,64",
    accepted: ["0,64", "0.64"],
    unit: "gam",
    explanation:
      "Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu.<br>n<sub>Zn</sub> = 0,65 / 65 = 0,01 mol ⇒ n<sub>Cu</sub> = 0,01 mol ⇒ m<sub>Cu tăng</sub> = 0,01 × 64 = <b>0,64 gam</b>."
  },
  {
    id: "P3-22",
    part: 3,
    number: 22,
    topic: 5,
    level: "NB",
    prompt:
      "Tính sức điện động chuẩn của pin Galvani Fe–Cu (đơn vị V, làm tròn đến hàng phần trăm).",
    answer: "0,78",
    accepted: ["0,78", "0.78"],
    unit: "V",
    explanation:
      "E°<sub>pin</sub> = E°(Cu<sup>2+</sup>/Cu) − E°(Fe<sup>2+</sup>/Fe) = +0,340 − (−0,440) = <b>0,78 V</b>."
  },
  {
    id: "P3-23",
    part: 3,
    number: 23,
    topic: 5,
    level: "TH",
    prompt:
      "Pin Galvani Zn–Ag hoạt động một thời gian, khối lượng thanh Zn giảm 1,95 gam. Khối lượng thanh Ag tăng bao nhiêu gam?",
    answer: "6,48",
    accepted: ["6,48", "6.48"],
    unit: "gam",
    explanation:
      "Zn + 2Ag<sup>+</sup> → Zn<sup>2+</sup> + 2Ag.<br>n<sub>Zn</sub> = 1,95 / 65 = 0,03 mol ⇒ n<sub>Ag</sub> = 2 × 0,03 = 0,06 mol.<br>⇒ m<sub>Ag tăng</sub> = 0,06 × 108 = <b>6,48 gam</b>."
  },
  {
    id: "P3-24",
    part: 3,
    number: 24,
    topic: 5,
    level: "NB",
    prompt:
      "Cho các phản ứng (giả thiết ở điều kiện chuẩn): (1) Fe + Cu<sup>2+</sup> → Fe<sup>2+</sup> + Cu; (2) Cu + Fe<sup>2+</sup> → Cu<sup>2+</sup> + Fe; (3) Zn + Fe<sup>2+</sup> → Zn<sup>2+</sup> + Fe; (4) Ag + Cu<sup>2+</sup> → Ag<sup>+</sup> + Cu; (5) Cu + 2Ag<sup>+</sup> → Cu<sup>2+</sup> + 2Ag. Có bao nhiêu phản ứng xảy ra được?",
    answer: "3",
    accepted: ["3"],
    unit: "phản ứng",
    explanation:
      "Thứ tự thế điện cực chuẩn: Zn<sup>2+</sup>/Zn (−0,762) < Fe<sup>2+</sup>/Fe (−0,440) < Cu<sup>2+</sup>/Cu (+0,340) < Ag<sup>+</sup>/Ag (+0,799).<br>⇒ Có <b>3</b> phản ứng xảy ra: <b>(1), (3), (5)</b>."
  }
];
