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
    'nav.about': 'Giới thiệu',
    'nav.research': 'Nghiên cứu &amp; Dự án',
    'nav.achievements': 'Thành tích &amp; Chứng chỉ',

    'home.alt': 'Ảnh chân dung của Trần Thị Lan Anh',
    'home.kicker': 'Sinh viên Quản lý Kinh tế tại Đại học Thương mại',
    'home.statement': 'Sinh viên năm cuối ngành Kinh tế, quan tâm đến nghiên cứu học thuật, kinh doanh quốc tế và chuyển đổi số. Tôi vận dụng tư duy nghiên cứu và phân tích vào <strong>các vấn đề kinh doanh và kinh tế - xã hội.</strong>',
    'home.cv': 'Tải CV',
    'home.highlights': 'Điểm nổi bật',
    'home.hl1': 'Quản lý Kinh tế, Đại học Thương mại',
    'home.hl2.t': 'Học bổng Học tập xuất sắc 2025',
    'home.hl2.d': 'Đại học Thương mại',
    'home.hl3.t': 'Đại sứ Trải nghiệm học tập xuất sắc',
    'home.hl3.d': 'Top 10% trong 2.414 thí sinh có điểm, Đại học Thanh Hoa',
    'home.all': 'Tất cả thành tích →',
    'home.contact': 'Liên hệ',
    'home.contact.p': 'Sẵn sàng hợp tác nghiên cứu, thực tập và các cơ hội học thuật. Cách liên hệ tốt nhất là qua email.'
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
