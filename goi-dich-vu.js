/* =====================================================================
   NỘI DUNG CHI TIẾT CỦA 4 GÓI (lấy từ các file SOW).
   Mỗi dòng có hai câu: ["tiếng Việt", "tiếng Anh"].
   Các khối dùng chung (ví dụ TRONG_LE) chỉ cần sửa một lần,
   gói gia tiên và gói trọn ngày sẽ cùng đổi theo.
   ===================================================================== */

/* ---------- Khối dùng chung ---------- */
const HOP = [
  ["Họp tổng hợp sau khi ký hợp đồng: thu thập thông tin hai gia đình, chương trình, địa điểm, người tham gia và rà lại danh sách đơn vị dịch vụ", "Kick-off meeting after signing: details of both families, programme, venues, people involved, and a review of your vendor list"],
  ["Họp xác nhận 3–5 ngày trước: hai bên gia đình, dâu rể và Kin rà lại toàn bộ thông tin lần cuối", "Confirmation meeting 3–5 days before: both families, the couple and the team go through everything one last time"],
];
const HUONG_DAN = ["Hướng dẫn trước cho dâu rể các bước trong nghi lễ", "Walk the couple through each step of the rites in advance"];
const RA_SOAT = ["Rà soát timeline và kịch bản dâu rể đã có", "Review any timeline and script you already have"];

const TRUOC_LE = { ten: ["Trước giờ làm lễ", "Before the rites"], viec: [
  ["Có mặt sớm để kiểm tra không gian", "Arrive early to check the space"],
  ["Hỗ trợ bày lễ vật, bánh trái, trà rượu, mâm quả và sắp xếp bàn gia tiên", "Help set out offerings, fruit, tea, wine and gift trays, and arrange the ancestral altar table"],
  ["Sắp xếp đội bê tráp nam, nữ và phổ biến trình tự di chuyển", "Line up the tray bearers and brief them on the order of movement"],
] };
const TRONG_LE = { ten: ["Trong lễ gia tiên", "During the rites"], viec: [
  ["Sắp xếp vị trí hai họ, người đại diện, người lớn và người tham gia nghi lễ", "Seat both families, their representatives, elders and participants"],
  ["Nhắc dâu rể từng nghi thức, phối hợp với MC gia tiên và đội quay chụp", "Cue the couple for each rite, together with the MC and photo team"],
  ["Hướng dẫn đội bê tráp nữ thực hiện nghi thức lại quả", "Guide the bridesmaids through returning part of the gifts"],
  ["Điều phối chụp hình cùng gia đình, họ hàng và đội bê tráp", "Organise photos with family, relatives and tray bearers"],
  ["Hỗ trợ bắn pháo kim tuyến do gia đình chuẩn bị, nếu địa điểm cho phép", "Set off confetti supplied by the family, where the venue allows it"],
  ["Theo sát dâu rể: trang phục, phụ kiện, lịch trình", "Stay with the couple for outfits, accessories and schedule"],
  ["Bác chủ hôn hoặc người đại diện hai nhà vẫn là người chủ trì và phát biểu chính", "The family representatives still lead the ceremony and give the main speeches"],
] };
const phatSinh = (xe) => ({ ten: ["Di chuyển và phát sinh", "Travel and surprises"], viec: [
  xe,
  ["Điều phối phương án xử lý khi xe trễ, thiếu ghế, thiếu lễ vật, đổi giờ hoặc thời tiết xấu", "Coordinate a solution when a car is late, chairs or offerings are missing, times change or the weather turns"],
] });
const TRUOC_TIEC = { ten: ["Trước giờ đón khách", "Before guests arrive"], viec: [
  ["Có mặt sớm để kiểm tra sân khấu, âm thanh, ánh sáng, bàn lễ tân, backdrop", "Arrive early to check stage, sound, lighting, reception desk and backdrop"],
  ["Tổng duyệt ngắn trong ngày với dâu rể, MC, nhà hàng và các đơn vị dịch vụ", "Run a short same-day rehearsal with the couple, MC, venue and vendors"],
] };
const TRONG_TIEC = { ten: ["Trong lễ cưới và tiệc", "Ceremony and reception"], viec: [
  ["Phối hợp MC và nhà hàng theo kịch bản: đón khách, khai tiệc, rót rượu, cắt bánh, phát biểu, trò chơi", "Run the script with the MC and venue: welcome, opening, champagne, cake, speeches, games"],
  ["Hướng dẫn phù dâu, phù rể và người tham gia nghi thức vào đúng vị trí", "Guide bridesmaids, groomsmen and participants into place"],
  ["Giữ timeline tổng thể và nhắc giờ đội quay chụp", "Keep the overall timeline and cue the photo team"],
  ["Theo sát dâu rể: thay trang phục, chỉnh váy, cầm hoa, di chuyển", "Stay with the couple for outfit changes, dress, bouquet and movement"],
  ["Điều phối phương án xử lý khi có sự cố", "Coordinate a solution when something goes wrong"],
  ["Ghi nhận chi phí phát sinh từ nhà hàng và báo gia đình xác nhận", "Record extra venue costs and ask the family to confirm them"],
] };
const SAU_TIEC = { ten: ["Sau tiệc", "After the reception"], viec: [
  ["Kiểm tra, thu gom đạo cụ, quà tặng và đồ trang trí riêng, bàn giao lại cho gia đình", "Collect props, gifts and personal decor and hand them back to the family"],
  ["Hỗ trợ gia đình rà các khoản còn lại với nhà hàng và ekip", "Help the family review outstanding payments with the venue and crew"],
  ["Gửi hình ảnh hậu trường và nhận góp ý của dâu rể", "Send behind-the-scenes photos and ask for your feedback"],
] };

/* ---------- 4 gói ---------- */
const GOI = {
  "gia-tien": {
    link: "goi-gia-tien.html",
    ten: ["Lễ gia tiên", "Family rites"],
    moDau: ["Kin giữ cho lễ gia tiên diễn ra đúng trình tự của hai gia đình và là đầu mối với các đơn vị dịch vụ trong buổi lễ. Dành cho cặp đôi đã chọn phần lớn các đơn vị cung cấp.", "We keep the rites in the order both families follow and act as the contact point for your vendors. For couples who have already chosen most of them."],
    tongQuan: [
      [["Phạm vi", "Scope"], ["Lễ gia tiên và phần di chuyển giữa các nghi thức", "The family rites and travel between them"]],
      [["Nhân sự", "Team"], ["Dự kiến 4 người", "4 people (estimate)"]],
      [["Số buổi họp", "Meetings"], ["2 buổi", "2"]],
      [["Kết thúc khi", "Ends when"], ["Nghi lễ hoàn tất và đồ đạc được bàn giao cho gia đình, không giới hạn số giờ", "The rites are complete and belongings are back with the family, with no hour limit"]],
    ],
    noiDung: [
      { ten: ["Trước ngày lễ", "Before the day"], viec: [
        ...HOP,
        ["Lập timeline buổi lễ: trang điểm, đón khách, làm lễ, chụp hình, di chuyển", "Write the timeline: makeup, welcoming guests, rites, photos, travel"],
        ["Gửi timeline và xác nhận giờ với MC gia tiên, quay chụp, trang điểm, trang trí, xe hoa, xe đưa đón", "Send it out and confirm times with the MC, photo, makeup, decor and cars"],
        HUONG_DAN,
      ] },
      TRUOC_LE,
      TRONG_LE,
      phatSinh(["Nhắc giờ xe hoa, xe đưa đón và các đơn vị liên quan", "Cue the wedding car, shuttles and other vendors"]),
      { ten: ["Sau lễ", "After the rites"], viec: [
        ["Kiểm tra đồ để quên và bàn giao lại cho gia đình", "Check for anything left behind and return it to the family"],
        ["Gửi hình ảnh hậu trường và nhận góp ý của dâu rể", "Send behind-the-scenes photos and ask for your feedback"],
      ] },
    ],
  },

  "tiec-chinh": {
    link: "goi-tiec-chinh.html",
    ten: ["Tiệc chính", "Reception"],
    moDau: ["Kin là đầu mối giữa gia đình, nhà hàng và các đơn vị dịch vụ, giữ cho tiệc cưới diễn ra đúng kịch bản đã thống nhất. Dành cho cặp đôi đã chọn phần lớn các đơn vị cung cấp.", "We are the contact point between your family, the venue and your vendors, keeping the reception to the agreed script. For couples who have already chosen most vendors."],
    tongQuan: [
      [["Phạm vi", "Scope"], ["Lễ cưới hoặc Vows tại nơi đãi tiệc và tiệc cưới", "The ceremony or vows at the venue, and the reception"]],
      [["Nhân sự", "Team"], ["Dự kiến 5–6 người, chốt theo số khách, địa điểm và các tiết mục", "5–6 people (estimate), depending on guests, venue and programme"]],
      [["Số buổi họp", "Meetings"], ["2 buổi", "2"]],
      [["Kết thúc khi", "Ends when"], ["Tiệc kết thúc và đồ đạc được bàn giao cho gia đình, không giới hạn số giờ", "The party is over and belongings are back with the family, with no hour limit"]],
    ],
    noiDung: [
      { ten: ["Trước ngày tiệc", "Before the day"], viec: [
        ...HOP,
        ["Lập timeline chi tiết: trang điểm, tổng duyệt, chụp hình, đón khách, làm lễ, đãi tiệc", "Write the detailed timeline: makeup, rehearsal, photos, welcome, ceremony, dinner"],
        RA_SOAT,
        ["Gửi timeline và xác nhận giờ với nhà hàng, trang trí, âm thanh ánh sáng, MC, ban nhạc, quay chụp, trang điểm", "Send it out and confirm times with the venue, decor, sound and light, MC, band, photo and makeup"],
      ] },
      TRUOC_TIEC, TRONG_TIEC, SAU_TIEC,
    ],
  },

  "tron-ngay": {
    link: "goi-tron-ngay.html",
    ten: ["Trọn ngày", "Full day"],
    moDau: ["Kin là đầu mối xuyên suốt ngày cưới, từ lễ gia tiên đến khi tiệc kết thúc. Dành cho cặp đôi đã chọn phần lớn các đơn vị cung cấp.", "One contact point for the whole day, from the family rites to the end of the reception. For couples who have already chosen most vendors."],
    tongQuan: [
      [["Phạm vi", "Scope"], ["Lễ gia tiên, di chuyển đến nơi đãi tiệc, lễ cưới hoặc Vows và tiệc cưới", "Family rites, travel to the venue, ceremony or vows, and the reception"]],
      [["Nhân sự", "Team"], ["Dự kiến 6 người: 4 người từ lễ gia tiên, thêm 2 người cho phần tiệc", "6 people (estimate): 4 from the family rites, 2 more for the reception"]],
      [["Số buổi họp", "Meetings"], ["2 buổi cho cả ngày cưới", "2, covering the whole day"]],
      [["Kết thúc khi", "Ends when"], ["Tiệc kết thúc và đồ đạc được bàn giao cho gia đình, không giới hạn số giờ", "The party is over and belongings are back with the family, with no hour limit"]],
    ],
    noiDung: [
      { ten: ["Trước ngày cưới", "Before the day"], viec: [
        ...HOP,
        ["Lập timeline chi tiết: trang điểm, đón dâu, làm lễ, chụp hình, đãi tiệc", "Write the detailed timeline: makeup, procession, rites, photos, dinner"],
        RA_SOAT,
        ["Gửi timeline và xác nhận giờ với trang trí, âm thanh ánh sáng, MC, ban nhạc, quay chụp, trang điểm, xe hoa", "Send it out and confirm times with decor, sound and light, MC, band, photo, makeup and cars"],
        HUONG_DAN,
      ] },
      TRUOC_LE,
      TRONG_LE,
      phatSinh(["Nhắc giờ xe hoa, xe đưa đón và điều phối di chuyển đến nơi đãi tiệc", "Cue the wedding car and shuttles, and coordinate travel to the venue"]),
      TRUOC_TIEC, TRONG_TIEC, SAU_TIEC,
    ],
  },

  "planning": {
    link: "goi-planning.html",
    ten: ["Full Wedding Planning", "Full Wedding Planning"],
    moDau: ["Kin đồng hành cùng cô dâu chú rể từ lúc lên ý tưởng đến hết ngày tiệc. Dành cho cặp đôi muốn có người cùng lo đám cưới ngay từ đầu.", "We work with you from the first idea to the end of the reception. For couples who want someone alongside them from the start."],
    tongQuan: [
      [["Phạm vi", "Scope"], ["Ý tưởng, đơn vị dịch vụ, ngân sách, kịch bản và điều phối ngày tiệc", "Concept, vendors, budget, script and reception-day coordination"]],
      [["Nhân sự", "Team"], ["Chốt sau buổi tư vấn", "Set after the consultation"]],
      [["Số buổi họp", "Meetings"], ["Thống nhất trong buổi tư vấn", "Agreed during the consultation"]],
      [["Lễ gia tiên", "Family rites"], ["Tính riêng, có ưu đãi khi đặt kèm", "Booked separately, at a reduced fee when added"]],
    ],
    noiDung: [
      { ten: ["Ý tưởng và concept", "Ideas and concept"], viec: [
        ["Tư vấn và xây dựng ý tưởng tổng thể, đảm bảo tính thẩm mỹ, cá nhân hóa và nhất quán concept", "Develop an overall concept that is beautiful, personal and consistent"],
        ["Đồng hành cùng cặp đôi chọn váy cưới, vest hài hòa với concept", "Help you choose a dress and suit that fit the concept"],
      ] },
      { ten: ["Đơn vị dịch vụ và hợp đồng", "Vendors and contracts"], viec: [
        ["Tìm kiếm, sàng lọc và đề xuất đơn vị phù hợp với phong cách và ngân sách", "Find, shortlist and suggest vendors that suit your style and budget"],
        ["Kết nối, trao đổi với các đối tác trước và trong ngày tiệc", "Liaise with vendors before and on the day"],
        ["Cùng cô dâu chú rể rà soát, tư vấn và kiểm tra hợp đồng của các hạng mục", "Review vendor contracts with you"],
      ] },
      { ten: ["Ngân sách", "Budget"], viec: [
        ["Lập dự toán chi phí, kiểm soát và quản lý ngân sách tổng thể một cách minh bạch", "Prepare the estimate and manage the overall budget transparently"],
      ] },
      { ten: ["Kịch bản và timeline", "Script and timeline"], viec: [
        ["Xây dựng kịch bản chương trình chi tiết kèm file kỹ thuật", "Write the detailed programme script with technical files"],
        ["Thiết lập, quản lý và kiểm soát timeline chi tiết trong ngày cưới", "Build and manage the detailed wedding day timeline"],
      ] },
      { ten: ["Ngày tiệc", "Reception day"], viec: [
        ["Điều phối và giám sát các đơn vị dịch vụ đã được gia đình chốt, đảm bảo chương trình đúng agenda", "Coordinate and oversee the vendors you confirmed, keeping to the agenda"],
        ["Chăm sóc và theo sát cặp đôi trong quá trình chuẩn bị và trong ngày tiệc", "Look after the couple throughout the preparation and on the day"],
      ] },
    ],
  },
};
