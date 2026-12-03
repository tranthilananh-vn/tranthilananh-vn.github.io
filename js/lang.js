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
    'home.statement': 'Sinh viên năm cuối ngành Kinh tế, quan tâm đến nghiên cứu học thuật, phân tích kinh doanh, kinh doanh quốc tế và chuyển đổi số. Tôi vận dụng tư duy nghiên cứu, dữ liệu và phân tích vào <strong>các vấn đề kinh doanh và kinh tế - xã hội.</strong>',
    'home.cv': 'Yêu cầu CV',
    'home.highlights': 'Điểm nổi bật',
    'home.hl1.t': 'GPA hiện tại <span data-count="3.46" data-dec="2">3.46</span>/4.0',
    'home.hl1': 'Quản lý Kinh tế, Trường Đại học Thương Mại',
    'home.hl2.t': '<span data-count="8">8</span> giải thưởng',
    'home.hl2.d': 'Các cuộc thi và hội nghị nghiên cứu, 2024–2026',
    'home.hl3.t': '<span data-count="6">6</span> dự án',
    'home.hl3.d': 'Nghiên cứu, cuộc thi tình huống, đổi mới sáng tạo và phân tích dữ liệu, 4 dự án với vai trò trưởng nhóm',
    'home.hl4.t': '<span data-count="5">5</span> chương trình quốc tế',
    'home.hl4.d': 'Khóa hè và khóa học tại Trung Quốc, cùng 2 chứng chỉ Google',
    'home.all': 'Tất cả thành tích →',
    'home.contact': 'Liên hệ',
    'home.contact.p': 'Tôi luôn trân trọng mỗi cơ hội được học hỏi, đóng góp và trưởng thành qua những trải nghiệm mới. Rất vui được kết nối và cùng tìm hiểu các cơ hội hợp tác. Hãy liên hệ với tôi qua email nhé!',

    'about.title': 'Về tôi · Trần Thị Lan Anh',
    'about.h1': 'Về tôi',
    'about.cert': 'Xem giấy chứng nhận →',
    'about.me': 'Sinh viên năm cuối ngành Kinh tế tại Trường Đại học Thương Mại, quan tâm đến nghiên cứu học thuật, kinh doanh quốc tế, phân tích kinh doanh, phát triển kinh doanh và chuyển đổi số. Có kinh nghiệm điều phối dự án nghiên cứu, tổng quan tài liệu, thiết kế khảo sát, phân tích dữ liệu bằng Excel và Power BI, tư vấn khách hàng viễn thông và tìm hiểu các ứng dụng AI. Mong muốn vận dụng tư duy nghiên cứu, phân tích và hiểu biết khách hàng để hỗ trợ các quyết định kinh doanh và giải quyết các vấn đề kinh tế - xã hội.',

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
    'about.ct.b1': 'Tư vấn khoảng 25–30 khách hàng mỗi ca về SIM, gói cước di động và các dịch vụ viễn thông, xác định nhu cầu sử dụng để đề xuất lựa chọn phù hợp.',
    'about.ct.b2': 'Giải đáp thắc mắc của khách hàng, chia sẻ thông tin khuyến mại và cập nhật nội dung dịch vụ qua trang Facebook của công ty, Zalo và LINE để duy trì tương tác với khách hàng.',
    'about.ez.when': '5/2025 – 9/2025',
    'about.ez.org': 'Công ty Cổ phần Đầu tư và Phát triển Giáo dục EZ',
    'about.ez.role': 'Thực tập sinh Marketing bán thời gian',
    'about.ez.b1': 'Làm quản trị viên (Admin) của 8 nhóm Facebook, mỗi nhóm có khoảng 3.000–50.000+ thành viên, phụ trách nội dung và hoạt động hằng ngày của nhóm.',
    'about.ez.b2': 'Hỗ trợ triển khai 2 chiến dịch marketing, kiểm duyệt nội dung do người dùng đăng và duy trì tương tác trong cộng đồng.',
    'about.ez.b3': 'Xây dựng và tối ưu nội dung hướng tới từng nhóm đối tượng, trong đó có một bài đăng đạt trên 10.000 lượt tiếp cận.',

    'about.sk.h': 'Kỹ năng',
    'about.sk1.t': 'Phân tích kinh doanh',
    'about.sk1.d': 'Làm sạch dữ liệu, công thức và PivotTable trên Excel và Google Sheets; xây dựng dashboard bằng Power BI; có kinh nghiệm thực hành cơ bản với SPSS, Stata và EViews.',
    'about.sk2.t': 'Nghiên cứu và phân tích vấn đề',
    'about.sk2.d': 'Nghiên cứu thị trường, phân tích khách hàng, tổng quan tài liệu, thiết kế nghiên cứu, xây dựng khảo sát, diễn giải dữ liệu và giải quyết vấn đề.',
    'about.sk3.t': 'Công cụ số và AI',
    'about.sk3.d': 'Microsoft Office và Canva, cùng các công cụ AI hỗ trợ nghiên cứu và nâng cao năng suất.',
    'about.sk4.t': 'Giao tiếp và hợp tác',
    'about.sk4.d': 'Giao tiếp với khách hàng, thuyết trình, làm việc nhóm và dẫn dắt nhóm.',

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
    'res.award': "Xem giải thưởng →",
    'res.viewdet': "Xem chi tiết ▾",
    'res.hidedet': "Ẩn chi tiết ▴",
    'res.expand': "Mở tất cả",
    'res.collapse': "Thu tất cả",
    'res.g0.h': "Dự án phân tích dữ liệu",
    'res.g1.h': "Nghiên cứu học thuật",
    'res.g2.h': "Cuộc thi tình huống quốc tế",
    'res.g3.h': "Dự án đổi mới sáng tạo",
    'res.p6.when': "11/2026",
    'res.p6.t': "Phân tích hiệu quả bán lẻ và hành vi khách hàng",
    'res.p6.role': "Dự án cá nhân",
    'res.p6.sum': "Phân tích 1.000 giao dịch; Electronics đóng góp 34,4% doanh thu.",
    'res.p6.alt': "Retail Performance and Customer Behavior Analysis",
    'res.p6.host': "Phân tích dữ liệu · Excel, Power BI",
    'res.p6.b1': "Làm sạch và rà soát 1.000 bản ghi giao dịch bán lẻ trên Excel bằng các công thức và hàm xử lý chuỗi để phát hiện giá trị thiếu, dữ liệu trùng lặp và định dạng không nhất quán.",
    'res.p6.b2': "Xây dựng các bảng phân tích và PivotTable bằng SUMIFS và COUNTIFS để tính doanh thu, số giao dịch, sản lượng bán, AOV và ASP theo ngành hàng, giới tính, nhóm tuổi và tháng. Thiết kế Power BI dashboard gồm 5 KPI card, 5 biểu đồ và slicer tương tác.",
    'res.p6.b3': "Kết quả chính: tổng doanh thu đạt 456.000, trong đó Electronics chiếm 34,4% tổng doanh thu, khách hàng nữ đóng góp 51,06%, cho thấy cơ cấu khách hàng theo giới tính tương đối cân bằng. Đề xuất ưu tiên theo dõi hiệu quả ngành hàng Electronics, xây dựng hoạt động tiếp thị phù hợp với từng phân khúc khách hàng và theo dõi xu hướng doanh thu theo tháng.",
    'res.act.report': "Xem báo cáo",
    'res.menu.pdf.open': "Mở PDF",
    'res.menu.pdf.dl': "Tải PDF",
    'res.act.dash': "Xem dashboard",
    'res.menu.dash.view': "Xem ảnh dashboard",
    'res.menu.dash.dl': "Tải file Power BI (.pbix)",
    'res.act.data': "Xem bảng tính",
    'res.menu.xls.open': "Mở bằng Excel Online",
    'res.menu.xls.dl': "Tải file Excel (.xlsx)",
    'res.p1.when': "9/2026 – 11/2026",
    'res.p1.t': "Phân tích thực trạng xuất khẩu tôm chế biến Việt Nam sang thị trường EU trong bối cảnh thực thi Hiệp định EVFTA giai đoạn 2018–08/2026",
    'res.p1.role': "Trưởng nhóm · Nhóm 4 thành viên",
    'res.p1.sum': "Dữ liệu Eurostat 2018–2026: thị phần của Việt Nam trong nhập khẩu của EU tăng từ 24,37% lên 30,41%, không tìm thấy tác động riêng biệt của EVFTA.",
    'res.p1.alt': "An Analysis of Vietnam’s Processed Shrimp Exports to the EU under the EVFTA (2018–August 2026)",
    'res.p1.host': "Đề tài nghiên cứu học thuật",
    'res.p1.b1': "Thu thập và phân tích dữ liệu thương mại hằng tháng của Eurostat (2018–08/2026) để xem xét xu hướng xuất khẩu và thị phần của Việt Nam trong nhập khẩu tôm chế biến của EU.",
    'res.p1.b2': "Dẫn dắt nhóm nghiên cứu và điều phối tiến độ; xây dựng khung nghiên cứu, phương pháp và hàm ý chính sách, đồng thời chủ trì biên tập và hoàn thiện bài nghiên cứu.",
    'res.p1.b3': "Kết quả chính: thị phần của Việt Nam trong nhập khẩu tôm chế biến của EU tăng từ 24,37% lên 30,41% giai đoạn 2018–2025, nhưng tăng trưởng sản lượng xuất khẩu (29,72%) vượt xa tăng trưởng giá trị xuất khẩu (4,30%). Phân tích DID bằng Stata không tìm thấy bằng chứng có ý nghĩa thống kê về tác động riêng biệt của EVFTA.",
    'res.p2.when': "9/2024 – 3/2025",
    'res.p2.t': "Nghiên cứu các nhân tố ảnh hưởng đến chuyển đổi số của người dân khu vực nông thôn trên địa bàn thành phố Hà Nội",
    'res.p2.role': "Trưởng nhóm · Nhóm 5 thành viên",
    'res.p2.ach': "Giải Ba – Top 4 Chung kết",
    'res.p2.sum': "225 phiếu khảo sát hợp lệ; mô hình hồi quy giải thích 61,3% sự biến thiên.",
    'res.p2.alt': "Factors Influencing Digital Transformation among Rural Residents in Hanoi",
    'res.p2.host': "Hội nghị Nghiên cứu Khoa học Sinh viên cấp Khoa Kinh tế, do Trường Đại học Thương Mại (TMU) tổ chức",
    'res.p2.b1': "Thực hiện tổng quan tài liệu, xây dựng khung lý thuyết và thiết kế bảng hỏi.",
    'res.p2.b2': "Điều phối việc triển khai khảo sát, thu được 225 phiếu trả lời hợp lệ.",
    'res.p2.b3': "Hỗ trợ diễn giải kết quả SPSS và đóng góp xây dựng các khuyến nghị nhằm thúc đẩy chuyển đổi số của người dân nông thôn.",
    'res.p2.b4': "Kết quả chính: mô hình hồi quy giải thích 61,3% sự biến thiên của chuyển đổi số. Công nghệ, sự hỗ trợ của chính quyền địa phương và nhận thức là ba nhân tố có ảnh hưởng mạnh nhất.",
    'res.p3.when': "6/2026 – 9/2026",
    'res.p3.t': "Bắt buộc hay Tự nguyện? Thế lưỡng nan trong quản trị việc triển khai chính sách phân loại rác thải sinh hoạt tại Hà Nội, Việt Nam",
    'res.p3.role': "Nghiên cứu độc lập",
    'res.p3.ach': "Lọt vào Vòng Bán kết",
    'res.p3.sum': "Phân tích các khoảng trống chính sách trong phân loại rác thải sinh hoạt tại Hà Nội.",
    'res.p3.alt': "Mandatory or Voluntary? The Governance Dilemma of Household Waste Sorting Policy Implementation in Hanoi, Vietnam",
    'res.p3.host': "Cuộc thi Giải quyết Tình huống Kinh doanh Toàn cầu về Mục tiêu Phát triển Bền vững (SDGs) Đại học Thanh Hoa 2026, do Đại học Thanh Hoa (THU) tổ chức",
    'res.p3.b1': "Rà soát các văn bản chính sách và nguồn tài liệu thứ cấp để so sánh mục tiêu chính sách với thực tiễn triển khai, xác định các khoảng trống trong triển khai tại địa phương, công tác quản lý và nhận thức của người dân.",
    'res.p3.b2': "Xây dựng các khuyến nghị dựa trên bằng chứng nhằm cải thiện việc triển khai chính sách, phù hợp với các Mục tiêu Phát triển Bền vững (SDGs).",
    'res.p4.when': "7/2026 – 8/2026",
    'res.p4.t': "Cùng phát triển: Chiến lược ESG cộng sinh của ENGMA tại châu Âu – Lộ trình ESG toàn cầu nhằm tạo ra giá trị chung cho doanh nghiệp, xã hội và môi trường",
    'res.p4.role': "Trưởng nhóm · Nhóm 3 thành viên",
    'res.p4.ach': "Giải Danh dự (Bằng khen Ghi nhận)",
    'res.p4.sum': "Chiến lược ESG và lộ trình triển khai cho thị trường châu Âu.",
    'res.p4.alt': "Growing Together: ENGMA’s Symbiotic ESG Strategy for Europe – A Global ESG Roadmap to Create Shared Value Across Business, Society, and the Environment",
    'res.p4.host': "Cuộc thi Giải quyết Tình huống Kinh doanh Cầu nối Đông – Tây 2026, do Trường Kinh doanh Quốc tế Tô Châu thuộc Đại học Giao thông Tây An - Liverpool (IBSS – XJTLU) tổ chức",
    'res.p4.b1': "Nghiên cứu xu hướng thị trường châu Âu và thực tiễn ESG để nhận diện cơ hội và thách thức kinh doanh.",
    'res.p4.b2': "Xây dựng chiến lược và lộ trình triển khai, cân bằng giữa hiệu quả kinh doanh với giá trị xã hội và môi trường.",
    'res.p5.when': "7/2026 – 11/2026",
    'res.p5.t': "Hệ thống ứng dụng AI nhằm hỗ trợ đánh giá chất lượng và tối ưu hóa quyết định chế biến sắn sau thu hoạch",
    'res.p5.role': "Trưởng nhóm · Nhóm 2 thành viên",
    'res.p5.ach': "Lọt vào Vòng Bán kết, Cuộc thi Đổi mới và Phát triển Thực phẩm 2026 (FID 2026)",
    'res.p5.sum': "Mô hình YOLO11n phân loại sự suy giảm chất lượng sắn thành bốn mức, tích hợp vào nguyên mẫu Streamlit.",
    'res.p5.alt': "AI-Powered Cassava Value Optimization System (ACVS)",
    'res.p5.host': "Cuộc thi Đổi mới và Phát triển Thực phẩm 2026 (FID 2026), do Trường Đại học Công Thương Thành phố Hồ Chí Minh (HUIT) tổ chức",
    'res.p5.b1': "Nghiên cứu sự suy giảm chất lượng sắn sau thu hoạch và phát triển mô hình phân loại ảnh YOLO11n, sử dụng bộ dữ liệu ban đầu khoảng 300 ảnh để nhận diện bốn mức độ suy giảm.",
    'res.p5.b2': "Ghi nhận độ tin cậy dự đoán khoảng 70–100% trên các nhóm ảnh. Tích hợp mô hình qua ONNX Runtime vào nguyên mẫu ứng dụng Streamlit.",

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
