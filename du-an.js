/* =====================================================================
   DỰ ÁN NỔI BẬT: mỗi đám một trang.
   Mỗi câu có hai bản: ["tiếng Việt", "tiếng Anh"].

   daXacNhan: false  -> trang hiện nhãn "Bản nháp" và nhắc chỗ còn thiếu.
              true   -> bỏ nhãn, chỗ nào để null sẽ tự ẩn.
   Đổi sang true khi bạn đã kiểm tra đúng quy mô, vai trò và phần việc.

   viec:   để [] thì phần "Team đã làm gì" tự ẩn. Ví dụ: [["Việc bằng tiếng Việt", "In English"]]
   vaiTro: ghi đúng vai trò của bạn, ví dụ ["Lead Coordinator", "Lead Coordinator"].
   anh:    ảnh đầu tiên là ảnh bìa.
   mau:    bảng màu của tiệc. nhan là màu nhấn của trang dự án (nút, dấu đầu dòng).
           bang gồm 5 màu: ["#mã màu", "Tên tiếng Việt", "English name"]. Lấy màu từ chính ảnh tiệc.
   ===================================================================== */
const DU_AN = {
  "do-nhung": {
    link: "du-an-do-nhung.html",
    mau: { nhan: "#6b0d14", bang: [["#6b0d14", "Đỏ nhung", "Velvet red"], ["#0e0a09", "Đen tuxedo", "Tuxedo black"], ["#ebe3d6", "Ngà lụa", "Silk ivory"], ["#9b1747", "Hồng phong lan", "Orchid"], ["#a8865a", "Vàng đèn chụp", "Lamplight"]] },
    daXacNhan: true,
    ten: ["Tiệc cưới đỏ nhung", "A wedding in red velvet"],
    loai: "Planning",
    goi: "planning",
    moDau: ["Rèm nhung, hoa lan đỏ, đèn chụp tua rua. Một ngày cưới như bước ra từ sân khấu cổ điển.", "Velvet drapes, red orchids and fringed lamps. A wedding day that felt like a classic stage."],
    quyMo: ["Khoảng 350 khách", "About 350 guests"],
    diaDiem: ["White Palace Hoàng Văn Thụ", "White Palace Hoàng Văn Thụ"],
    vaiTro: ["Wedding Planning", "Wedding Planning"],
    viec: [],
    chuyen: [
      { ten: ["Cặp đôi muốn gì", "What they wanted"], mo: ["Một ngày cưới mang chất sân khấu cổ điển: lụa, hoa đỏ và ánh đèn ấm, từ lễ gia tiên đến tiệc tối trong cùng một ngày.", "A day with a classic-theatre mood: silk, red flowers and warm lamplight, from the morning rites to dinner."] },
      { ten: ["Tám tháng chuẩn bị", "Eight months of planning"], mo: ["Từ tháng 4 đến tháng 12, Kin chia việc thành 10 chặng với 73 đầu việc, mỗi việc có người phụ trách và hạn rõ ràng.", "From April to December: 73 tasks across 10 stages, each with an owner and a date."] },
      { ten: ["Một đầu mối cho mọi bên", "One point of contact"], mo: ["Kin theo dõi ngân sách và 18 hợp đồng: sảnh tiệc, trang trí, quay chụp, MC, makeup, thiệp, ban nhạc, photobooth, trang phục.", "We tracked the budget and 18 contracts: venue, décor, photo, MC, make-up, stationery, band, photobooth and outfits."] },
      { ten: ["Trong ngày cưới", "On the day"], mo: ["Chụp first look, tổng duyệt, đón khách, nghi thức cắt bánh và rót rượu, ban nhạc, trò chơi và tung hoa. Hai bạn chỉ việc tận hưởng.", "First look, rehearsal, welcome, cake and champagne, live band, games and the bouquet toss. The couple just had to enjoy it."] },
    ],
    anh: ["anh/du-an/do-nhung-1.jpg", "anh/du-an/do-nhung-2.jpg", "anh/du-an/do-nhung-3.jpg", "anh/du-an/do-nhung-4.jpg", "anh/du-an/do-nhung-5.jpg", "anh/du-an/do-nhung-6.jpg", "anh/du-an/do-nhung-7.jpg", "anh/du-an/do-nhung-8.jpg", "anh/du-an/do-nhung-9.jpg", "anh/du-an/do-nhung-10.jpg"],
  },

  "vuon-toi": {
    link: "du-an-vuon-toi.html",
    mau: { nhan: "#a3202b", bang: [["#12363a", "Xanh đêm", "Midnight teal"], ["#a3202b", "Đỏ ghế nhung", "Crimson"], ["#e0a040", "Vàng nến", "Candlelight"], ["#1f7a8c", "Xanh mặt hồ", "Pool blue"], ["#ecebe7", "Trắng voan", "Veil white"]] },
    daXacNhan: true,
    ten: ["Đêm tiệc trong vườn", "A garden dinner at night"],
    loai: "Planning",
    goi: "planning",
    moDau: ["Hoa đỏ thẫm, nến vàng, và hai người đọc cho nhau nghe lời hẹn ước giữa khu vườn tối.", "Deep red flowers, golden candles, and two people reading their vows in a garden after dark."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/vuon-toi-1.jpg", "anh/du-an/vuon-toi-2.jpg", "anh/du-an/vuon-toi-3.jpg", "anh/du-an/vuon-toi-4.jpg", "anh/du-an/vuon-toi-5.jpg", "anh/du-an/vuon-toi-6.jpg", "anh/du-an/vuon-toi-7.jpg", "anh/du-an/vuon-toi-8.jpg", "anh/du-an/vuon-toi-9.jpg", "anh/du-an/vuon-toi-10.jpg", "anh/du-an/vuon-toi-11.jpg", "anh/du-an/vuon-toi-12.jpg", "anh/du-an/vuon-toi-13.jpg", "anh/du-an/vuon-toi-14.jpg", "anh/du-an/vuon-toi-15.jpg", "anh/du-an/vuon-toi-16.jpg", "anh/du-an/vuon-toi-17.jpg", "anh/du-an/vuon-toi-18.jpg", "anh/du-an/vuon-toi-19.jpg", "anh/du-an/vuon-toi-20.jpg"],
  },

  "viet-han": {
    link: "du-an-viet-han.html",
    mau: { nhan: "#5a2340", bang: [["#f1eee8", "Trắng rèm voan", "Drape white"], ["#5a2340", "Tím loa kèn", "Calla plum"], ["#8e1b2a", "Đỏ hoa", "Bloom red"], ["#9fc8bf", "Xanh bạc hà", "Mint"], ["#3d4c78", "Xanh áo dài", "Áo dài blue"]] },
    daXacNhan: true,
    ten: ["Đám cưới Việt - Hàn", "A Vietnamese-Korean wedding"],
    loai: "Coordination",
    goi: "tron-ngay",
    moDau: ["Buổi sáng chú rể mặc áo dài đi rước dâu, buổi tối hai bạn nắm tay nhau bước vào tiệc.", "In the morning the groom came in áo dài to welcome his bride. In the evening they walked into dinner hand in hand."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/viet-han-1.jpg", "anh/du-an/viet-han-2.jpg", "anh/du-an/viet-han-3.jpg", "anh/du-an/viet-han-4.jpg", "anh/du-an/viet-han-5.jpg", "anh/du-an/viet-han-6.jpg", "anh/du-an/viet-han-7.jpg", "anh/du-an/viet-han-8.jpg", "anh/du-an/viet-han-9.jpg", "anh/du-an/viet-han-10.jpg", "anh/du-an/viet-han-11.jpg", "anh/du-an/viet-han-12.jpg", "anh/du-an/viet-han-13.jpg", "anh/du-an/viet-han-14.jpg", "anh/du-an/viet-han-15.jpg", "anh/du-an/viet-han-16.jpg", "anh/du-an/viet-han-17.jpg", "anh/du-an/viet-han-18.jpg", "anh/du-an/viet-han-19.jpg", "anh/du-an/viet-han-20.jpg"],
  },

  "hen-uoc": {
    link: "du-an-hen-uoc.html",
    mau: { nhan: "#94585d", bang: [["#4f5a32", "Xanh vườn", "Garden green"], ["#b47a7f", "Hồng phấn", "Dusty rose"], ["#e8bcc6", "Hồng mẫu đơn", "Peony"], ["#ece5da", "Ren ngà", "Ivory lace"], ["#7a5a3c", "Nâu gỗ ấm", "Warm wood"]] },
    daXacNhan: true,
    ten: ["Lời hẹn ước giữa vườn", "Vows in the garden"],
    loai: null,
    goi: "tiec-chinh",
    moDau: ["Ba dắt con gái đi hết lối vào, rồi ôm con rể thật lâu.", "Her father walked her down the aisle, then held his new son-in-law for a long while."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/hen-uoc-1.jpg", "anh/du-an/hen-uoc-2.jpg", "anh/du-an/hen-uoc-3.jpg", "anh/du-an/hen-uoc-4.jpg", "anh/du-an/hen-uoc-5.jpg", "anh/du-an/hen-uoc-6.jpg", "anh/du-an/hen-uoc-7.jpg", "anh/du-an/hen-uoc-8.jpg", "anh/du-an/hen-uoc-9.jpg", "anh/du-an/hen-uoc-10.jpg", "anh/du-an/hen-uoc-11.jpg", "anh/du-an/hen-uoc-12.jpg", "anh/du-an/hen-uoc-13.jpg", "anh/du-an/hen-uoc-14.jpg", "anh/du-an/hen-uoc-15.jpg"],
  },

  "nikko": {
    link: "du-an-nikko.html",
    mau: { nhan: "#b0281f", bang: [["#d0372b", "Đỏ hộp nhẫn", "Ring-box red"], ["#f4f2ed", "Trắng loa kèn", "Lily white"], ["#15120d", "Đen đêm", "Night black"], ["#8a6a45", "Đồng ấm", "Warm bronze"], ["#c9c5c2", "Bạc champagne", "Champagne silver"]] },
    daXacNhan: true,
    ten: ["Tiệc tối ở Nikko", "An evening at Nikko"],
    loai: "Coordination",
    goi: "tiec-chinh",
    moDau: ["Hoa loa kèn trắng, hộp nhẫn đỏ, và ánh mắt cô dâu lúc chú rể đứng ngay trước mặt.", "White calla lilies, a red ring box, and the look on her face when he stood right in front of her."],
    quyMo: null,
    diaDiem: ["Khách sạn Nikko", "Hotel Nikko"],
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/nikko-1.jpg", "anh/du-an/nikko-2.jpg", "anh/du-an/nikko-3.jpg", "anh/du-an/nikko-4.jpg", "anh/du-an/nikko-5.jpg", "anh/du-an/nikko-6.jpg", "anh/du-an/nikko-7.jpg", "anh/du-an/nikko-8.jpg", "anh/du-an/nikko-9.jpg", "anh/du-an/nikko-10.jpg", "anh/du-an/nikko-11.jpg", "anh/du-an/nikko-12.jpg", "anh/du-an/nikko-13.jpg", "anh/du-an/nikko-14.jpg", "anh/du-an/nikko-15.jpg", "anh/du-an/nikko-16.jpg", "anh/du-an/nikko-17.jpg", "anh/du-an/nikko-18.jpg", "anh/du-an/nikko-19.jpg", "anh/du-an/nikko-20.jpg"],
  },

  "hoa-trang": {
    link: "du-an-hoa-trang.html",
    mau: { nhan: "#3b403f", bang: [["#f3f3f1", "Trắng tuyn", "Tulle white"], ["#b7b9b5", "Khói bạc", "Silver mist"], ["#8a7f72", "Nâu khói", "Smoked taupe"], ["#3b403f", "Xám than", "Graphite"], ["#0a0d0d", "Đen nhung", "Velvet black"]] },
    daXacNhan: true,
    ten: ["Hoa trắng và bánh cưới", "White flowers and wedding cake"],
    loai: "Coordination",
    goi: "tiec-chinh",
    moDau: ["Lúc đầu trang trọng, lúc sau cả nhà cùng nhảy. Hai bạn cười từ đầu đến cuối.", "It began in elegance and ended with everyone dancing. They smiled the whole way through."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/hoa-trang-1.jpg", "anh/du-an/hoa-trang-2.jpg", "anh/du-an/hoa-trang-3.jpg", "anh/du-an/hoa-trang-4.jpg", "anh/du-an/hoa-trang-5.jpg", "anh/du-an/hoa-trang-6.jpg", "anh/du-an/hoa-trang-7.jpg", "anh/du-an/hoa-trang-8.jpg", "anh/du-an/hoa-trang-9.jpg", "anh/du-an/hoa-trang-10.jpg", "anh/du-an/hoa-trang-11.jpg", "anh/du-an/hoa-trang-12.jpg", "anh/du-an/hoa-trang-13.jpg", "anh/du-an/hoa-trang-14.jpg", "anh/du-an/hoa-trang-15.jpg"],
  },

  "tim-man": {
    link: "du-an-tim-man.html",
    mau: { nhan: "#5b2a44", bang: [["#5b2a44", "Tím mận", "Plum"], ["#b06a80", "Hồng khói", "Smoked rose"], ["#8a1c2b", "Đỏ rượu", "Wine"], ["#ece7e2", "Trắng khói", "Mist white"], ["#c7a46a", "Vàng đèn chùm", "Chandelier gold"]] },
    daXacNhan: true,
    ten: ["Đêm tiệc tím mận", "An evening in plum"],
    loai: "Planning",
    goi: "tiec-chinh",
    moDau: ["Rèm tím mận, đèn chùm pha lê, và làn khói trắng quanh bước chân cô dâu.", "Plum drapes, crystal chandeliers, and white mist around the bride."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/tim-man-1.jpg","anh/du-an/tim-man-2.jpg","anh/du-an/tim-man-3.jpg","anh/du-an/tim-man-4.jpg","anh/du-an/tim-man-5.jpg","anh/du-an/tim-man-6.jpg","anh/du-an/tim-man-7.jpg","anh/du-an/tim-man-8.jpg","anh/du-an/tim-man-9.jpg","anh/du-an/tim-man-10.jpg","anh/du-an/tim-man-11.jpg","anh/du-an/tim-man-12.jpg","anh/du-an/tim-man-13.jpg","anh/du-an/tim-man-14.jpg","anh/du-an/tim-man-15.jpg"],
  },

  "vuon-trang-vang": {
    link: "du-an-vuon-trang-vang.html",
    mau: { nhan: "#8a7a2e", bang: [["#f4f1e8", "Trắng ngà", "Ivory"], ["#e6cf6a", "Vàng bơ", "Butter yellow"], ["#8f9a6b", "Xanh lá non", "Young leaf"], ["#c9a66b", "Vàng ánh đèn", "Warm gold"], ["#14110f", "Đen tuxedo", "Tuxedo black"]] },
    daXacNhan: true,
    ten: ["Vườn hoa trắng vàng", "A garden in white and gold"],
    loai: "Coordination",
    goi: "tiec-chinh",
    moDau: ["Cả sảnh tiệc hoá thành một khu vườn, hai bạn đứng giữa hoa trắng và nắng vàng.", "The ballroom turned into a garden, the two of them among white flowers and golden light."],
    quyMo: null,
    diaDiem: ["Caravelle Sài Gòn", "Caravelle Sài Gòn"],
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/vuon-trang-vang-1.jpg","anh/du-an/vuon-trang-vang-2.jpg","anh/du-an/vuon-trang-vang-3.jpg","anh/du-an/vuon-trang-vang-4.jpg","anh/du-an/vuon-trang-vang-5.jpg","anh/du-an/vuon-trang-vang-6.jpg","anh/du-an/vuon-trang-vang-7.jpg","anh/du-an/vuon-trang-vang-8.jpg","anh/du-an/vuon-trang-vang-9.jpg","anh/du-an/vuon-trang-vang-10.jpg","anh/du-an/vuon-trang-vang-11.jpg","anh/du-an/vuon-trang-vang-12.jpg","anh/du-an/vuon-trang-vang-13.jpg","anh/du-an/vuon-trang-vang-14.jpg","anh/du-an/vuon-trang-vang-15.jpg"],
  },

  "man-voan": {
    link: "du-an-man-voan.html",
    mau: { nhan: "#3a3a3a", bang: [["#f5f4f0", "Trắng voan", "Voile white"], ["#0f0e0e", "Đen nhung", "Velvet black"], ["#c3a86f", "Vàng đồng", "Brass"], ["#a3353d", "Đỏ áo dài", "Áo dài red"], ["#6d7a5c", "Xanh lá trầm", "Deep leaf"]] },
    daXacNhan: true,
    ten: ["Sau màn voan trắng", "Behind the white veil"],
    loai: null,
    goi: "tiec-chinh",
    moDau: ["Voan trắng buông mềm trên nền đêm, mọi thứ còn lại chỉ để làm nền cho hai người.", "Soft white drapes against the dark, everything else a quiet backdrop for two."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/man-voan-1.jpg","anh/du-an/man-voan-2.jpg","anh/du-an/man-voan-3.jpg","anh/du-an/man-voan-4.jpg","anh/du-an/man-voan-5.jpg","anh/du-an/man-voan-6.jpg","anh/du-an/man-voan-7.jpg","anh/du-an/man-voan-8.jpg","anh/du-an/man-voan-9.jpg","anh/du-an/man-voan-10.jpg","anh/du-an/man-voan-11.jpg","anh/du-an/man-voan-12.jpg","anh/du-an/man-voan-13.jpg","anh/du-an/man-voan-14.jpg","anh/du-an/man-voan-15.jpg"],
  },

  "viet-an": {
    link: "du-an-viet-an.html",
    mau: { nhan: "#a3355a", bang: [["#c2446e", "Hồng cánh sen", "Lotus pink"], ["#e3b93f", "Vàng nghệ", "Turmeric"], ["#c4372c", "Đỏ son", "Vermilion"], ["#6f8f5a", "Xanh lá", "Leaf green"], ["#f3efe6", "Trắng ngà", "Ivory"]] },
    daXacNhan: true,
    ten: ["Đám cưới Việt - Ấn", "A Vietnamese-Indian wedding"],
    loai: null,
    goi: "tiec-chinh",
    moDau: ["Hai nền văn hoá, hai truyền thống, một lời hứa giữa rực rỡ sắc hoa.", "Two cultures, two traditions, one promise among bright blooms."],
    quyMo: null,
    diaDiem: ["Holiday Inn & Suites Saigon Airport", "Holiday Inn & Suites Saigon Airport"],
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/viet-an-1.jpg","anh/du-an/viet-an-2.jpg","anh/du-an/viet-an-3.jpg","anh/du-an/viet-an-4.jpg","anh/du-an/viet-an-5.jpg","anh/du-an/viet-an-6.jpg","anh/du-an/viet-an-7.jpg","anh/du-an/viet-an-8.jpg","anh/du-an/viet-an-9.jpg","anh/du-an/viet-an-10.jpg","anh/du-an/viet-an-11.jpg","anh/du-an/viet-an-12.jpg","anh/du-an/viet-an-13.jpg","anh/du-an/viet-an-14.jpg","anh/du-an/viet-an-15.jpg"],
  },

  "viet-sing": {
    link: "du-an-viet-sing.html",
    mau: { nhan: "#8f5a4a", bang: [["#e9c9b8", "Hồng đào", "Peach blush"], ["#f4efe7", "Trắng kem", "Cream"], ["#b7643e", "Cam đất", "Terracotta"], ["#56603f", "Xanh ô liu", "Olive"], ["#1b1715", "Đen tuxedo", "Tuxedo black"]] },
    daXacNhan: true,
    ten: ["Từ Việt Nam đến Singapore", "From Vietnam to Singapore"],
    loai: null,
    goi: "tiec-chinh",
    moDau: ["Hai quê nhà, hai nền văn hoá, một hành trình dài cả đời.", "Two hometowns, two cultures, one lifetime journey."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/viet-sing-1.jpg","anh/du-an/viet-sing-2.jpg","anh/du-an/viet-sing-3.jpg","anh/du-an/viet-sing-4.jpg","anh/du-an/viet-sing-5.jpg","anh/du-an/viet-sing-6.jpg","anh/du-an/viet-sing-7.jpg","anh/du-an/viet-sing-8.jpg","anh/du-an/viet-sing-9.jpg","anh/du-an/viet-sing-10.jpg","anh/du-an/viet-sing-11.jpg","anh/du-an/viet-sing-12.jpg","anh/du-an/viet-sing-13.jpg","anh/du-an/viet-sing-14.jpg","anh/du-an/viet-sing-15.jpg"],
  },

  "den-giang": {
    link: "du-an-den-giang.html",
    mau: { nhan: "#6b4a1f", bang: [["#11100e", "Đen đêm", "Night"], ["#d9a94a", "Vàng đèn giăng", "String-light gold"], ["#f2eee6", "Trắng váy cưới", "Gown white"], ["#3f5a35", "Xanh lá vườn", "Garden green"], ["#7a2230", "Đỏ rượu", "Wine"]] },
    daXacNhan: true,
    ten: ["Đêm đèn giăng trong vườn", "A night of string lights"],
    loai: "Planning",
    goi: "tiec-chinh",
    moDau: ["Dây đèn giăng ngang trời, người thân quây quần, và một nụ hôn dưới ánh vàng.", "Lights strung across the sky, family close by, and a kiss in the golden glow."],
    quyMo: null,
    diaDiem: ["Lan Anh Garden", "Lan Anh Garden"],
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/den-giang-1.jpg","anh/du-an/den-giang-2.jpg","anh/du-an/den-giang-3.jpg","anh/du-an/den-giang-4.jpg","anh/du-an/den-giang-5.jpg","anh/du-an/den-giang-6.jpg","anh/du-an/den-giang-7.jpg","anh/du-an/den-giang-8.jpg","anh/du-an/den-giang-9.jpg","anh/du-an/den-giang-10.jpg","anh/du-an/den-giang-11.jpg","anh/du-an/den-giang-12.jpg","anh/du-an/den-giang-13.jpg","anh/du-an/den-giang-14.jpg","anh/du-an/den-giang-15.jpg"],
  },

  "kem-hong": {
    link: "du-an-kem-hong.html",
    mau: { nhan: "#8a5f52", bang: [["#e9dccb", "Kem lụa", "Silk cream"], ["#dba3ab", "Hồng phấn", "Blush"], ["#a8324e", "Hồng đậm", "Rose"], ["#6f7d5e", "Xanh lá bạc", "Sage"], ["#f7f5f0", "Trắng tuyn", "Tulle white"]] },
    daXacNhan: true,
    ten: ["Sắc kem và hồng phấn", "Cream and blush"],
    loai: null,
    goi: "tiec-chinh",
    moDau: ["Lụa kem, hoa hồng phấn, và chiếc váy phồng như bước ra từ truyện cổ.", "Cream silk, blush flowers, and a ball gown out of a storybook."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/kem-hong-1.jpg","anh/du-an/kem-hong-2.jpg","anh/du-an/kem-hong-3.jpg","anh/du-an/kem-hong-4.jpg","anh/du-an/kem-hong-5.jpg","anh/du-an/kem-hong-6.jpg","anh/du-an/kem-hong-7.jpg","anh/du-an/kem-hong-8.jpg","anh/du-an/kem-hong-9.jpg","anh/du-an/kem-hong-10.jpg","anh/du-an/kem-hong-11.jpg","anh/du-an/kem-hong-12.jpg","anh/du-an/kem-hong-13.jpg","anh/du-an/kem-hong-14.jpg","anh/du-an/kem-hong-15.jpg"],
  },

  "do-ruou-trang-kem": {
    link: "du-an-do-ruou-trang-kem.html",
    mau: { nhan: "#6e1522", bang: [["#6e1522", "Đỏ rượu", "Wine red"], ["#f3ead9", "Trắng kem", "Cream"], ["#c8a15c", "Vàng đèn", "Lamp gold"], ["#3f5137", "Xanh lá tùng", "Pine"], ["#4a2f22", "Nâu gỗ", "Walnut"]] },
    daXacNhan: true,
    ten: ["Lễ đỏ rượu, tiệc trắng kem", "Wine-red rites, cream reception"],
    loai: null,
    goi: "tron-ngay",
    moDau: ["Buổi sáng đỏ ấm bên gia đình, buổi tối trắng kem giữa bạn bè.", "A warm red morning with family, a cream-white evening with friends."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/do-ruou-trang-kem-1.jpg","anh/du-an/do-ruou-trang-kem-2.jpg","anh/du-an/do-ruou-trang-kem-3.jpg","anh/du-an/do-ruou-trang-kem-4.jpg","anh/du-an/do-ruou-trang-kem-5.jpg","anh/du-an/do-ruou-trang-kem-6.jpg","anh/du-an/do-ruou-trang-kem-7.jpg","anh/du-an/do-ruou-trang-kem-8.jpg","anh/du-an/do-ruou-trang-kem-9.jpg","anh/du-an/do-ruou-trang-kem-10.jpg","anh/du-an/do-ruou-trang-kem-11.jpg","anh/du-an/do-ruou-trang-kem-12.jpg","anh/du-an/do-ruou-trang-kem-13.jpg","anh/du-an/do-ruou-trang-kem-14.jpg","anh/du-an/do-ruou-trang-kem-15.jpg","anh/du-an/do-ruou-trang-kem-16.jpg","anh/du-an/do-ruou-trang-kem-17.jpg","anh/du-an/do-ruou-trang-kem-18.jpg","anh/du-an/do-ruou-trang-kem-19.jpg","anh/du-an/do-ruou-trang-kem-20.jpg","anh/du-an/do-ruou-trang-kem-21.jpg","anh/du-an/do-ruou-trang-kem-22.jpg","anh/du-an/do-ruou-trang-kem-23.jpg","anh/du-an/do-ruou-trang-kem-24.jpg","anh/du-an/do-ruou-trang-kem-25.jpg"],
  },

  "rem-do": {
    link: "du-an-rem-do.html",
    mau: { nhan: "#8b0f16", bang: [["#8b0f16", "Đỏ thắm", "Deep red"], ["#d6a52f", "Vàng kim", "Gold"], ["#f4f1ea", "Trắng áo dài", "Áo dài white"], ["#3d5233", "Xanh lá", "Leaf"], ["#120e0d", "Đen đêm", "Night"]] },
    daXacNhan: true,
    ten: ["Đỏ thắm từ nhà đến tiệc", "Red from home to hall"],
    loai: "Planning",
    goi: "tron-ngay",
    moDau: ["Cổng hoa đỏ vàng buổi sáng, màn nhung đỏ buổi tối, một ngày trọn một màu.", "A red and gold floral gate by day, red velvet by night, one colour all day."],
    quyMo: null,
    diaDiem: ["Bảo Lộc, Lâm Đồng", "Bảo Lộc, Lâm Đồng"],
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/rem-do-1.jpg","anh/du-an/rem-do-2.jpg","anh/du-an/rem-do-3.jpg","anh/du-an/rem-do-4.jpg","anh/du-an/rem-do-5.jpg","anh/du-an/rem-do-6.jpg","anh/du-an/rem-do-7.jpg","anh/du-an/rem-do-8.jpg","anh/du-an/rem-do-9.jpg","anh/du-an/rem-do-10.jpg","anh/du-an/rem-do-11.jpg","anh/du-an/rem-do-12.jpg","anh/du-an/rem-do-13.jpg","anh/du-an/rem-do-14.jpg","anh/du-an/rem-do-15.jpg","anh/du-an/rem-do-16.jpg"],
  },

  "giao-duong": {
    link: "du-an-giao-duong.html",
    mau: { nhan: "#4a5568", bang: [["#f6f5f1", "Trắng loa kèn", "Lily white"], ["#9fb6cf", "Xanh trời", "Sky"], ["#c8b9a0", "Be đá", "Stone"], ["#2a2a2e", "Than chì", "Graphite"], ["#a4573f", "Gạch nung", "Brick"]] },
    daXacNhan: true,
    ten: ["Lời thề nơi giáo đường", "Vows in the chapel"],
    loai: null,
    goi: "gia-tien",
    moDau: ["Hai người nắm tay nhau trước gia đình, giữa ánh sáng trong trẻo của thánh đường.", "Hand in hand before their families, in the clear light of the chapel."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/giao-duong-1.jpg","anh/du-an/giao-duong-2.jpg","anh/du-an/giao-duong-3.jpg","anh/du-an/giao-duong-4.jpg","anh/du-an/giao-duong-5.jpg","anh/du-an/giao-duong-6.jpg","anh/du-an/giao-duong-7.jpg","anh/du-an/giao-duong-8.jpg","anh/du-an/giao-duong-9.jpg","anh/du-an/giao-duong-10.jpg","anh/du-an/giao-duong-11.jpg","anh/du-an/giao-duong-12.jpg","anh/du-an/giao-duong-13.jpg","anh/du-an/giao-duong-14.jpg"],
  },

  "gia-tien-do": {
    link: "du-an-gia-tien-do.html",
    mau: { nhan: "#8e1424", bang: [["#8e1424", "Đỏ vu quy", "Ceremony red"], ["#f5f2ec", "Trắng áo dài", "Áo dài white"], ["#e3cbb6", "Be hồng", "Rose beige"], ["#c99a45", "Vàng cưới", "Bridal gold"], ["#2f4a3a", "Xanh ngọc trầm", "Deep jade"]] },
    daXacNhan: true,
    ten: ["Lễ vu quy sắc đỏ", "A crimson farewell ceremony"],
    loai: "Planning",
    goi: "gia-tien",
    moDau: ["Áo dài trắng giữa hoa đỏ, mâm quả trao tay, ba mẹ cười thật hiền.", "A white áo dài among red flowers, gifts passed hand to hand, parents smiling."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/gia-tien-do-1.jpg","anh/du-an/gia-tien-do-2.jpg","anh/du-an/gia-tien-do-3.jpg","anh/du-an/gia-tien-do-4.jpg","anh/du-an/gia-tien-do-5.jpg","anh/du-an/gia-tien-do-6.jpg","anh/du-an/gia-tien-do-7.jpg","anh/du-an/gia-tien-do-8.jpg","anh/du-an/gia-tien-do-9.jpg","anh/du-an/gia-tien-do-10.jpg","anh/du-an/gia-tien-do-11.jpg","anh/du-an/gia-tien-do-12.jpg","anh/du-an/gia-tien-do-13.jpg","anh/du-an/gia-tien-do-14.jpg","anh/du-an/gia-tien-do-15.jpg"],
  },

  "gia-tien-hong": {
    link: "du-an-gia-tien-hong.html",
    mau: { nhan: "#a3325a", bang: [["#f4ede4", "Kem sữa", "Milk cream"], ["#e6b3bf", "Hồng phấn", "Blush"], ["#b8285a", "Đỏ sen", "Lotus red"], ["#7f9566", "Xanh lá non", "Young leaf"], ["#c9a66b", "Vàng đồng", "Brass"]] },
    daXacNhan: true,
    ten: ["Gia tiên hồng phấn", "A blush family ceremony"],
    loai: null,
    goi: "gia-tien",
    moDau: ["Voan trắng kem, hoa hồng pastel và tà áo dài đỏ sen.", "Cream voile, pastel roses and a lotus-red áo dài."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/gia-tien-hong-1.jpg","anh/du-an/gia-tien-hong-2.jpg","anh/du-an/gia-tien-hong-3.jpg","anh/du-an/gia-tien-hong-4.jpg","anh/du-an/gia-tien-hong-5.jpg","anh/du-an/gia-tien-hong-6.jpg","anh/du-an/gia-tien-hong-7.jpg","anh/du-an/gia-tien-hong-8.jpg","anh/du-an/gia-tien-hong-9.jpg","anh/du-an/gia-tien-hong-10.jpg","anh/du-an/gia-tien-hong-11.jpg","anh/du-an/gia-tien-hong-12.jpg","anh/du-an/gia-tien-hong-13.jpg","anh/du-an/gia-tien-hong-14.jpg","anh/du-an/gia-tien-hong-15.jpg"],
  },

  "tra-le-xanh": {
    link: "du-an-tra-le-xanh.html",
    mau: { nhan: "#2f5a43", bang: [["#1f4a34", "Xanh rêu", "Moss"], ["#f6f4ee", "Trắng nhài", "Jasmine"], ["#c8472c", "Cam đỏ", "Vermilion"], ["#d8b25a", "Vàng nhạt", "Pale gold"], ["#8aa06c", "Xanh lá mạ", "Spring green"]] },
    daXacNhan: true,
    ten: ["Trà lễ giữa sắc xanh", "A tea ceremony in green"],
    loai: "Planning",
    goi: "gia-tien",
    moDau: ["Gọn gàng, ấm áp, trọn vẹn giữa hoa trắng và lá xanh.", "Simple, warm and complete among white flowers and green leaves."],
    quyMo: null,
    diaDiem: null,
    vaiTro: null,
    viec: [],
    anh: ["anh/du-an/tra-le-xanh-1.jpg","anh/du-an/tra-le-xanh-2.jpg","anh/du-an/tra-le-xanh-3.jpg","anh/du-an/tra-le-xanh-4.jpg","anh/du-an/tra-le-xanh-5.jpg","anh/du-an/tra-le-xanh-6.jpg","anh/du-an/tra-le-xanh-7.jpg","anh/du-an/tra-le-xanh-8.jpg","anh/du-an/tra-le-xanh-9.jpg","anh/du-an/tra-le-xanh-10.jpg"],
  },

};

/* =====================================================================
   ĐIỂM NHẤN CỦA TỪNG TIỆC (hiện ngay dưới phần mở đầu của trang tiệc)
   doi: tên cặp đôi · cau: điều đáng nhớ nhất · loi: lời trích · ekip: các bên cùng làm
   Muốn bỏ điểm nhấn của tiệc nào thì xoá khối của tiệc đó.
   ===================================================================== */
const DIEM_NHAN = {
  "tim-man": {
    doi: "Lan Anh & Duy",
    cau: ["Ngày 25.07.2026. Một buổi tiệc mà cả hai họ và bạn bè cùng cháy hết mình, còn lại là thật nhiều ấm áp.", "25 July 2026. A night when family and friends gave it everything, and the warmth stayed long after."],
    loi: ["“Đám cưới đã khép lại, nhưng vẫn còn vẹn nguyên ở đó sự ấm áp, niềm vui và tình yêu thương của tất cả mọi người.”", "“The wedding is over, but everyone’s warmth, joy and love are still right there.”"],
    ai: ["Lời cô dâu Lan Anh", "Lan Anh, the bride"],
    ekip: "Thongte Wedding Decoration · HungHoang Production · Duyên Võ Makeup · Uni Bridal · Kim Bespoke",
  },
  "vuon-trang-vang": {
    doi: "Rex & Rachel",
    cau: ["Hai người từng nhiều lần lướt qua nhau ở tiệc cưới và nhà thờ, đến năm 2020 mới thật sự quen qua một nhóm bạn chung. Sáu năm sau, họ hẹn nhau trọn đời.", "They crossed paths many times at weddings and at church before truly meeting through friends in 2020. Six years later, they promised each other a lifetime."],
    diaDiem: "Caravelle Sài Gòn",
    ekip: "Hayes Studio · Phương Decor · Uni Bridal × VMan Tailor · Meo by An Tran · Thư Hoài Makeup · MC Huỳnh Minh",
  },
  "man-voan": {
    doi: "Phương & Sang",
    cau: ["Đủ đầy cảm xúc: lãng mạn, hạnh phúc, và cả những khoảnh khắc cháy hết mình.", "Every feeling at once: romance, joy, and moments of pure abandon."],
    diaDiem: "Vạn Lộc Phát Palace",
    ekip: "Dung Marry House · LV Team · Linh Nga Couture · Trịnh Hà My Makeup · MC Huỳnh Minh Sang",
  },
  "viet-an": {
    doi: "Tuyết & Rohit",
    cau: ["Hai nền văn hoá, hai truyền thống, một lời hẹn mãi mãi, được dẫn dắt bằng hai thứ tiếng.", "Two cultures, two traditions, one forever, hosted in two languages."],
    diaDiem: "Holiday Inn & Suites Saigon Airport",
    ekip: "Pliss Wedding Decor · GIA BAO Wedding · Lê Hoà Bridal · TIE Men · Hiền Hiền Makeup · MC song ngữ Xuân Mai",
  },
  "viet-sing": {
    doi: "Thu Anh & Mario",
    cau: ["Hai quê nhà, hai nền văn hoá, một tình yêu. Từ Việt Nam đến Singapore, bắt đầu bên bến sông Mỹ Tho.", "Two hometowns, two cultures, one love. From Vietnam to Singapore, starting by the river in My Tho."],
    diaDiem: "Cảng Du Thuyền Mỹ Tho",
    ekip: "Đông Phương Wedding · Zoan Studio · Em Mer Bridal · CIEL Bridal · Ha Ni MUA · MC song ngữ Xuân Mai",
  },
  "den-giang": {
    doi: "Xuân Mỹ & Tarkan",
    cau: ["Một đám cưới nhỏ, thân mật, như một chuyến đi xa cùng những người thương nhất.", "A small, intimate wedding that felt like a getaway with the people they love most."],
    diaDiem: "Lan Anh Garden",
    ekip: "Kiwi Wedding Film · Lâm Thùy Giang Makeup · 2Q Studio",
  },
  "rem-do": {
    doi: "Hương & Khôi",
    cau: ["Chiếc váy cô dâu được may lại theo đúng mẫu nàng mơ. Đến lúc ba nắm tay con gái trao đi, chú rể không kìm được nước mắt.", "Her gown was remade from the very design she dreamed of. When her father gave her away, the groom could not hold back his tears."],
    diaDiem: "Bảo Lộc, Lâm Đồng",
    ekip: "DUN Event Decoration · Toe Studio · Rum Makeup · QuynhRii Bridal",
  },
  "giao-duong": {
    doi: "Giang & Hiếu",
    cau: ["Khoảnh khắc thiêng liêng khi hai người nắm tay nhau, chọn ở bên nhau trước gia đình.", "The sacred moment of taking each other's hand and choosing one another before their families."],
    loi: ["“United in love, guided by God.”", "“United in love, guided by God.”"],
    ekip: "Norman Wed · Le Nhi Makeup · Em Mer Bridal · Elle Flora",
  },
  "gia-tien-do": {
    doi: "Trường Thịnh & Quỳnh Hương",
    cau: ["Lễ gia tiên ấm cúng, trọn vẹn từng nghi thức giữa hai gia đình.", "A warm family ceremony, every rite given its moment."],
    ekip: "HayDay Media",
  },
  "gia-tien-hong": {
    cau: ["Bàn gia tiên phủ trắng, điểm voan hồng và những chuỗi ngọc trai buông mềm: vẫn là nét truyền thống, theo một cách rất hiện đại.", "A white ancestral table with blush voile and loose strands of pearls: tradition, told in a modern way."],
    ekip: "Elle Flora Hoa Tươi Mãi Mãi",
  },
  "tra-le-xanh": {
    cau: ["Một buổi trà lễ gọn gàng, ấm áp, trọn vẹn. Không cần nhiều, chỉ cần đủ.", "A tea ceremony that was simple, warm and complete. Nothing extra, nothing missing."],
    ekip: "Phúc Vicky Đỗ Decor · Áo dài Ngô Mạnh Đông Đông · Zuy Nguyen Makeup · Thien Wu Kha Luong",
  },
  "hen-uoc": {
    doi: "Phước & Yến",
    cau: ["Một đám cưới thân mật, nơi phần được nhớ nhất là lời thề cô dâu tự viết.", "An intimate wedding, remembered most for the vows the bride wrote herself."],
    loi: ["“Biến hiện tại của em thành bình yên.”", "“You turned my present into peace.”"],
    ai: ["Trích lời thề của Yến", "From Yến's vows"],
    diaDiem: "An Lâm Retreats",
    ekip: "Elle Flora Hoa Tươi Mãi Mãi · HayDay Media · Lê Hoà Bridal · Kim Bespoke · Đinh Hương Make Up · MC Trúc Linh",
  },
  "hoa-trang": {
    doi: "Mai Uyên & Martin",
    cau: ["Tình yêu giúp ta trở thành con người mà ta vốn dĩ được sinh ra để trở thành.", "Love inspires us to become who we were always meant to be."],
    loi: ["“Cám ơn team Châu lần nữa vì đã đồng hành và giúp buổi tiệc hôm đó diễn ra suôn sẻ.”", "“Thank you again, Châu’s team, for staying beside us and helping the day run smoothly.”"],
    ai: ["Lời cô dâu Mai Uyên", "Mai Uyên, the bride"],
    ekip: "Nấm Florist · Paul Flower · The Noir Team · Brides by Olivia · Lecia Bridal · Đinh Hương Make Up · MC Hoàng Tuấn · Rainbow Booth",
  },
};
Object.entries(DIEM_NHAN).forEach(([k, v]) => {
  if (!DU_AN[k]) return;
  DU_AN[k].diemNhan = v;
  if (v.diaDiem) DU_AN[k].diaDiem = [v.diaDiem, v.diaDiem];
});
