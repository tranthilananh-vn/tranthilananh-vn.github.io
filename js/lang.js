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
    'home.hl2.t': 'Học bổng KKHT loại giỏi 2025',
    'home.hl2.d': 'Trường Đại học Thương Mại',
    'home.hl3.t': 'Đại sứ Trải nghiệm Học tập Xuất sắc',
    'home.hl3.d': 'Top 10% trên tổng số 2.414 học viên được chấm điểm, Đại học Thanh Hoa',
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
    'about.ex4.w': '13–22/7/2026',
    'about.ex4.o': 'Đại học Giao thông Tây An',
    'about.ex4.t': 'Trại hè trực tuyến Văn hóa âm nhạc Trung Hoa và truyền thông toàn cầu',
    'about.ex5.w': '6–17/7/2026',
    'about.ex5.o': 'Đại học Hồ Bắc, Trung Quốc',
    'about.ex5.t': 'Trại hè trực tuyến Đại học Hồ Bắc',
    'about.ex6.w': '10/2023 – 12/2023',
    'about.ex6.o': 'Câu lạc bộ Kinh tế và Kinh doanh Quốc tế, Trường Đại học Thương Mại',
    'about.ex6.t': 'Thành viên nhóm Nội dung'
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
