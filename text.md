[Bài 6 - Khá] Component Form Đăng Nhập (Controlled Form)


[Bài tập] Component Form Đăng Nhập (Controlled Form)

1. Mục tiêu: 

Kiểm soát dữ liệu nhập liệu của người dùng bằng State theo thời gian thực.

2. Mô tả:

Bối cảnh & Nghiệp vụ: Ứng dụng yêu cầu một form Đăng nhập cơ bản gồm Username và Password. Mọi ký tự người dùng gõ vào phải được lưu ngay lập tức vào State nội bộ của Component. Khi bấm Submit, in thông tin State ra Console.
Bẫy dữ liệu: Nếu người dùng nhấn nút Submit mà để trống bất kỳ ô nào, hoặc Username chứa khoảng trắng, hệ thống phải chặn lại, không in ra Console và hiển thị dòng chữ báo lỗi "Vui lòng kiểm tra lại thông tin" màu đỏ.
3. Đánh giá:

Để hoàn thành bài thực hành, học viên cần:

Phân tích (I/O): Xác định các State cần lưu trữ (username, password, errorMessage).
Triển khai code: Form được kiểm soát (Controlled Component) thông qua thuộc tính value và sự kiện onChange. Xử lý chặt bẫy lỗi ở sự kiện onClick.
Đưa mã nguồn lên GitHub và dán link của repository lên phần nộp bài trên hệ thống.