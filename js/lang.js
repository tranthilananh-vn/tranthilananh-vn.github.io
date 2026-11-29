/* EN | VI switch.
   English is the text already written in each HTML file.
   Vietnamese lives in the `vi` dictionary below, keyed by data-i18n.
   The choice is remembered in localStorage. */
(function () {
  var KEY = 'lang';

  var vi = {
    'name': 'Trần Thị Lan Anh',
    'meta.home': 'Trần Thị Lan Anh · Sinh viên Quản lý Kinh tế',

    'nav.home': 'Trang chủ',
    'nav.about': 'Về tôi',
    'nav.research': 'Nghiên cứu &amp; Dự án',
    'nav.achievements': 'Thành tích &amp; Chứng chỉ',

    'home.alt': 'Ảnh chân dung của Trần Thị Lan Anh',
    'home.kicker': 'Sinh viên Quản lý Kinh tế tại Trường Đại học Thương Mại',
    'home.statement': 'Sinh viên năm cuối ngành Kinh tế, quan tâm đến nghiên cứu học thuật, kinh doanh quốc tế và chuyển đổi số. Tôi vận dụng tư duy nghiên cứu và phân tích vào <strong>các vấn đề kinh doanh và kinh tế - xã hội.</strong>',
    'home.cv': 'Tải CV',
    'home.highlights': 'Điểm nổi bật',
    'home.hl1.t': 'GPA hiện tại 3.46/4.0',
    'home.hl1': 'Quản lý Kinh tế, Trường Đại học Thương Mại',
    'home.hl2.t': '8 giải thưởng',
    'home.hl2.d': 'Các cuộc thi và hội nghị nghiên cứu, 2024–2026',
    'home.hl3.t': '5 dự án',
    'home.hl3.d': 'Nghiên cứu, cuộc thi tình huống và đổi mới sáng tạo, 4 dự án với vai trò trưởng nhóm',
    'home.hl4.t': '5 chương trình quốc tế',
    'home.hl4.d': 'Khóa hè và khóa học tại Trung Quốc, cùng 2 chứng chỉ Google',
    'home.all': 'Tất cả thành tích →',
    'home.contact': 'Liên hệ',
    'home.contact.p': 'Sẵn sàng hợp tác nghiên cứu, thực tập và các cơ hội học thuật. Cách liên hệ tốt nhất là qua email.',

    'about.title': 'Về tôi · Trần Thị Lan Anh',
    'about.h1': 'Về tôi',
    'about.cert': 'Xem giấy chứng nhận →',
    'about.me': 'Sinh viên năm cuối ngành Kinh tế tại Trường Đại học Thương Mại, quan tâm đến nghiên cứu học thuật, kinh doanh quốc tế, phân tích kinh doanh và chuyển đổi số. Có kinh nghiệm điều phối dự án nghiên cứu, tổng quan tài liệu, thiết kế khảo sát, phân tích dữ liệu và tìm hiểu các ứng dụng AI. Mong muốn vận dụng tư duy nghiên cứu và phân tích để giải quyết các vấn đề kinh doanh và kinh tế - xã hội.',

    'about.edu.h': 'Học vấn',
    'about.edu.school': 'Trường Đại học Thương Mại (TMU)',
    'about.edu.when': '8/2023 – 6/2027 (dự kiến)',
    'about.edu.prog': 'Quản lý Kinh tế, Khoa Kinh tế',
    'about.edu.gpa': 'GPA hiện tại: 3.46/4.0',
    'about.edu.s1': 'Nhận Học bổng KKHT loại giỏi 2025 (xếp trong top 10% của khoa).',
    'about.edu.s2': 'Nhận Học bổng Tập đoàn Hương Sen 2025 (được chọn là 1 trong 15 đại diện của các khoa).',

    'about.work.h': 'Kinh nghiệm làm việc',
    'about.ct.when': '4/2026 – 8/2026',
    'about.ct.org': 'Công ty TNHH Chunghwa Telecom Việt Nam',
    'about.ct.role': 'Nhân viên chăm sóc khách hàng bán thời gian',
    'about.ct.b1': 'Tư vấn cho khách hàng về sản phẩm SIM, các gói dịch vụ và dịch vụ viễn thông liên quan.',
    'about.ct.b2': 'Giải đáp thắc mắc của khách hàng và hỗ trợ xử lý các vấn đề liên quan đến dịch vụ.',
    'about.ct.b3': 'Rèn luyện kỹ năng giao tiếp với khách hàng, lắng nghe chủ động và giải quyết vấn đề thông qua tiếp xúc trực tiếp.',
    'about.ez.when': '5/2025 – 9/2025',
    'about.ez.org': 'Công ty Cổ phần Đầu tư và Phát triển Giáo dục EZ',
    'about.ez.role': 'Thực tập sinh Marketing',
    'about.ez.b1': 'Quản lý và khai thác 8 nhóm Facebook (từ 3.000 đến hơn 50.000 thành viên) để tìm kiếm và tiếp cận khách hàng tiềm năng.',
    'about.ez.b2': 'Hỗ trợ triển khai 2 chiến dịch marketing nhằm thu hút khách hàng và tăng nhận diện thương hiệu.',
    'about.ez.b3': 'Kiểm duyệt, rà soát và phê duyệt nội dung do người dùng đăng để đảm bảo chất lượng và tuân thủ quy định.',
    'about.ez.b4': 'Xây dựng và tối ưu nội dung phù hợp với từng nhóm đối tượng, có bài đăng đạt trên 10.000 lượt tiếp cận.',

    'about.sk.h': 'Kỹ năng',
    'about.sk1.t': 'Nghiên cứu và phân tích',
    'about.sk1.d': 'Nghiên cứu thị trường, tổng quan tài liệu và phân tích dữ liệu. Đang phát triển kỹ năng Excel, Power BI và SQL.',
    'about.sk2.t': 'Kỹ năng dữ liệu và số',
    'about.sk2.d': 'Có kinh nghiệm thực hành với EViews, làm quen cơ bản với Stata và SPSS. Sử dụng Microsoft Office và các công cụ AI tạo sinh phục vụ nghiên cứu và công việc.',
    'about.sk3.t': 'Quản lý dự án và làm việc nhóm',
    'about.sk3.d': 'Lập kế hoạch dự án, làm việc nhóm và lãnh đạo.',
    'about.sk4.t': 'Kinh doanh và giao tiếp',
    'about.sk4.d': 'Giao tiếp, lắng nghe chủ động và giải quyết vấn đề.',

    'about.lang.h': 'Ngoại ngữ',
    'about.lang.vi': 'Tiếng Việt',
    'about.lang.vi.d': 'Bản ngữ',
    'about.lang.en': 'Tiếng Anh',
    'about.lang.zh': 'Tiếng Trung',
    'about.lang.zh.d': 'Đang học HSK 2',

    'about.ex.h': 'Hoạt động ngoại khóa',
    'about.ex1.w': '24–28/8/2026',
    'about.ex1.o': 'Khoa Kỹ thuật Thông tin, Đại học Kinh tế và Luật Trung Nam, Trung Quốc',
    'about.ex1.t': 'Khóa học hè quốc tế',
    'about.ex2.w': '24/8 – 4/9/2026',
    'about.ex2.o': 'Đại học Bách khoa Ninh Ba, Trung Quốc',
    'about.ex2.t': 'Khóa học tiếng Trung trực tuyến',
    'about.ex3.w': '15–18/7/2026',
    'about.ex3.o': 'Học viện Kỹ thuật Nghề nghiệp Kinh tế Chiết Giang',
    'about.ex3.t': 'Chương trình Công nghệ xe năng lượng mới thông minh',
    'about.ex4.w': '1/7 – 1/9/2026',
    'about.ex4.o': 'Đại học Giao thông Tây An',
    'about.ex4.t': 'Trại hè trực tuyến Văn hóa âm nhạc Trung Hoa và truyền thông toàn cầu',
    'about.ex5.w': '6–17/7/2026',
    'about.ex5.o': 'Đại học Hồ Bắc, Trung Quốc',
    'about.ex5.t': 'Trại hè trực tuyến Đại học Hồ Bắc',
    'about.ex6.w': '10/2023 – 12/2023',
    'about.ex6.o': 'Câu lạc bộ Kinh tế và Kinh doanh Quốc tế, Trường Đại học Thương Mại',
    'about.ex6.t': 'Thành viên Ban Nội dung',

    // research page
    'res.title': "Nghiên cứu &amp; Dự án · Trần Thị Lan Anh",
    'res.h1': "Nghiên cứu &amp; Dự án",
    'res.ach': "Thành tích:",
    'res.award': "Xem giải thưởng →",
    'res.g3.h': "Dự án đổi mới sáng tạo",
    'res.g1.h': "Nghiên cứu học thuật",
    'res.g2.h': "Cuộc thi tình huống quốc tế",
    'res.p5.when': "7/2026 – 11/2026",
    'res.p5.t': "Hệ thống ứng dụng AI nhằm hỗ trợ đánh giá chất lượng và tối ưu hóa quyết định chế biến sắn sau thu hoạch",
    'res.p5.alt': "AI-Powered Cassava Value Optimization System (ACVS)",
    'res.p5.role': "Trưởng nhóm · Nhóm 2 thành viên",
    'res.p5.host': "Cuộc thi Đổi mới và Phát triển Thực phẩm 2026 (FID 2026), do Trường Đại học Công Thương Thành phố Hồ Chí Minh (HUIT) tổ chức",
    'res.p5.b1': "Dẫn dắt dự án từ nghiên cứu sơ bộ và đánh giá tính khả thi đến thiết kế và triển khai nguyên mẫu.",
    'res.p5.b2': "Tích hợp mô hình phân loại ảnh dựa trên YOLO11n, được huấn luyện và kiểm thử trên Google Colab, triển khai bằng ONNX Runtime, để phân loại ảnh sắn thành bốn mức độ nghiêm trọng của PPD.",
    'res.p5.b3': "Phát triển nguyên mẫu web bằng Streamlit, sử dụng Claude Code hỗ trợ lập trình, gồm bốn mô-đun chính: AI Scanner, Quản lý lô sắn, Theo dõi PPD và Báo cáo &amp; Thống kê.",
    'res.p5.ach': "Lọt vào Vòng Bán kết, Cuộc thi Đổi mới và Phát triển Thực phẩm 2026 (FID 2026)",
    'res.p1.when': "9/2026 – 11/2026",
    'res.p1.t': "Phân tích thực trạng xuất khẩu tôm chế biến Việt Nam sang thị trường EU trong bối cảnh thực thi Hiệp định EVFTA giai đoạn 2018–08/2026",
    'res.p1.alt': "An Analysis of Vietnam’s Processed Shrimp Exports to the EU under the EVFTA (2018–August 2026)",
    'res.p1.role': "Trưởng nhóm · Nhóm 4 thành viên",
    'res.p1.host': "Đề tài nghiên cứu học thuật",
    'res.p1.b1': "Dẫn dắt nhóm nghiên cứu, xây dựng đề cương, phân công nhiệm vụ và điều phối toàn bộ quá trình nghiên cứu và viết bài.",
    'res.p1.b2': "Thiết kế khung nghiên cứu, phương pháp nghiên cứu và thu thập dữ liệu thương mại quốc tế.",
    'res.p1.b3': "Viết các phần chính gồm phần mở đầu, khung nghiên cứu, phương pháp, kết luận và hàm ý chính sách; viết tóm tắt và từ khóa, quản lý tài liệu tham khảo, và chủ trì biên tập, hoàn thiện bài nghiên cứu.",
    'res.p2.when': "9/2024 – 3/2025",
    'res.p2.t': "Nghiên cứu các nhân tố ảnh hưởng đến chuyển đổi số của người dân khu vực nông thôn trên địa bàn thành phố Hà Nội",
    'res.p2.alt': "Factors Influencing Digital Transformation among Rural Residents in Hanoi",
    'res.p2.role': "Trưởng nhóm · Nhóm 5 thành viên",
    'res.p2.host': "Hội nghị Nghiên cứu Khoa học Sinh viên cấp Khoa Kinh tế, do Trường Đại học Thương Mại (TMU) tổ chức",
    'res.p2.b1': "Điều phối việc tổng quan tài liệu, xây dựng khung lý thuyết, thiết kế nghiên cứu và xây dựng bảng hỏi.",
    'res.p2.b2': "Tổng hợp kết quả nghiên cứu và đóng góp xây dựng các khuyến nghị nhằm thúc đẩy chuyển đổi số của người dân nông thôn.",
    'res.p2.ach': "Giải Ba – Top 4 Chung kết",
    'res.p3.when': "6/2026 – 9/2026",
    'res.p3.t': "Bắt buộc hay Tự nguyện? Thế lưỡng nan trong quản trị việc triển khai chính sách phân loại rác thải sinh hoạt tại Hà Nội, Việt Nam",
    'res.p3.alt': "Mandatory or Voluntary? The Governance Dilemma of Household Waste Sorting Policy Implementation in Hanoi, Vietnam",
    'res.p3.role': "Nghiên cứu độc lập",
    'res.p3.host': "Cuộc thi Giải quyết Tình huống Kinh doanh Toàn cầu về Mục tiêu Phát triển Bền vững (SDGs) Đại học Thanh Hoa 2026, do Đại học Thanh Hoa (THU) tổ chức",
    'res.p3.b1': "Độc lập thực hiện tổng quan tài liệu và nghiên cứu chính sách về việc triển khai phân loại rác thải sinh hoạt tại Hà Nội.",
    'res.p3.b2': "Phân tích các thách thức về quản trị của hai cách tiếp cận bắt buộc và tự nguyện, đồng thời đề xuất các khuyến nghị chính sách phù hợp với các mục tiêu phát triển bền vững.",
    'res.p3.ach': "Lọt vào Vòng Bán kết",
    'res.p4.when': "6/2026 – 7/2026",
    'res.p4.t': "Cùng phát triển: Chiến lược ESG cộng sinh của ENGMA tại châu Âu – Lộ trình ESG toàn cầu nhằm tạo ra giá trị chung cho doanh nghiệp, xã hội và môi trường",
    'res.p4.alt': "Growing Together: ENGMA’s Symbiotic ESG Strategy for Europe – A Global ESG Roadmap to Create Shared Value Across Business, Society, and the Environment",
    'res.p4.role': "Trưởng nhóm · Nhóm 3 thành viên",
    'res.p4.host': "Cuộc thi Giải quyết Tình huống Kinh doanh Cầu nối Đông – Tây 2026, do Trường Kinh doanh Quốc tế Tô Châu thuộc Đại học Giao thông Tây An - Liverpool (IBSS – XJTLU) tổ chức",
    'res.p4.b1': "Điều phối hoạt động nghiên cứu của nhóm, rà soát tài liệu và thông tin ngành liên quan, và phân tích các thách thức về ESG tại thị trường châu Âu.",
    'res.p4.b2': "Xây dựng các khuyến nghị chiến lược cho lộ trình ESG toàn cầu, cân bằng giữa hiệu quả kinh doanh với giá trị xã hội và môi trường.",
    'res.p4.ach': "Giải Danh dự (Bằng khen Ghi nhận)",

    // achievements page
    'ach.title': "Thành tích &amp; Chứng chỉ · Trần Thị Lan Anh",
    'ach.h1': "Thành tích &amp; Chứng chỉ",
    'ach.awards.h': "Giải thưởng",
    'ach.certs.h': "Chứng chỉ",
    'ach.prog.h': "Chương trình quốc tế",
    'ach.moments.h': "Khoảnh khắc",
    'ach.g.org': "Do Google cấp qua Coursera",
    'ach.g.link': "Xem chứng chỉ trên Coursera →",
    'ach.a1.when': "Tháng 9 – Tháng 10/2026",
    'ach.a1.t': "Đại sứ Trải nghiệm Học tập Xuất sắc – Top 10% trên tổng số 2.414 học viên được chấm điểm",
    'ach.a1.d': "Chương trình Trải nghiệm Đổi mới Học tập trong Kỷ nguyên AI, Khoa Giáo dục, Đại học Thanh Hoa",
    'ach.a2.when': "Tháng 6 – Tháng 9/2026",
    'ach.a2.t': "Lọt vào Vòng Bán kết",
    'ach.a2.d': "Cuộc thi Giải quyết Tình huống Kinh doanh Toàn cầu về Mục tiêu Phát triển Bền vững (SDGs) Đại học Thanh Hoa 2026",
    'ach.a3.when': "Tháng 7 – Tháng 11/2026",
    'ach.a3.t': "Lọt vào Vòng Bán kết",
    'ach.a3.d': "Cuộc thi Đổi mới và Phát triển Thực phẩm 2026 (FID 2026)",
    'ach.a4.when': "Tháng 7 – Tháng 8/2026",
    'ach.a4.t': "Giải Danh dự (Bằng khen Ghi nhận)",
    'ach.a4.d': "Cuộc thi Giải quyết Tình huống Kinh doanh Cầu nối Đông – Tây 2026",
    'ach.a5.when': "Tháng 2 – Tháng 5/2026",
    'ach.a5.t': "Lọt vào Vòng Bán kết – Top 75 trên tổng số 468 đội/bài dự thi",
    'ach.a5.d': "Cuộc thi Đổi mới Sáng tạo APEC 2025–2026, Mùa 2",
    'ach.a6.when': "Tháng 10 – Tháng 11/2025",
    'ach.a6.t': "Giải Nhất",
    'ach.a6.d': "Cuộc thi Law Star Trường Đại học Thương Mại (TMU) 2025",
    'ach.a7.when': "Tháng 3 – Tháng 10/2025",
    'ach.a7.t': "Giải Khuyến khích – Top 10 Chung kết",
    'ach.a7.d': "Cuộc thi Khởi nghiệp cùng sinh viên Trường Đại học Thương Mại (TMU) 2025",
    'ach.a8.when': "Tháng 9/2024 – Tháng 3/2025",
    'ach.a8.t': "Giải Ba – Top 4 Chung kết",
    'ach.a8.d': "Hội nghị Nghiên cứu Khoa học Sinh viên cấp Khoa Kinh tế",
    'ach.g1.t': "Chứng chỉ Google AI Professional",
    'ach.g1.when': "Tháng 4/2026",
    'ach.g2.t': "Chứng chỉ Google Data Analytics Professional",
    'ach.g2.when': "Tháng 11/2026"
  };

  function getLang() {
    try { return localStorage.getItem(KEY) === 'vi' ? 'vi' : 'en'; }
    catch (e) { return 'en'; }
  }

  function setLang(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  }

  function apply(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      var key = el.getAttribute('data-i18n');
      el.innerHTML = (lang === 'vi' && vi[key]) ? vi[key] : el.dataset.en;
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      if (el.dataset.enAlt === undefined) el.dataset.enAlt = el.getAttribute('alt') || '';
      var key = el.getAttribute('data-i18n-alt');
      el.setAttribute('alt', (lang === 'vi' && vi[key]) ? vi[key] : el.dataset.enAlt);
    });

    document.querySelectorAll('[data-lang]').forEach(function (s) {
      s.classList.toggle('is-active', s.getAttribute('data-lang') === lang);
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-lang-toggle]');
    if (!btn) return;
    setLang(getLang() === 'vi' ? 'en' : 'vi');
  });

  apply(getLang());
})();
