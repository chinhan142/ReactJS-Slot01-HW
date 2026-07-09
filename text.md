[Bài 7 - Giỏi] Phân tích Render có điều kiện (Conditional Rendering)


[Bài tập] Phân tích Render có điều kiện (Conditional Rendering)

1. Mục tiêu: 

Phân tích, so sánh các giải pháp nhúng logic JavaScript vào JSX để điều khiển luồng hiển thị giao diện.

2. Mô tả:

Bối cảnh: Hệ thống có Component WelcomeBanner. Nếu khách chưa đăng nhập (State isLoggedIn = false), hiển thị nút "Đăng nhập ngay". Nếu đã đăng nhập, hiển thị "Chào mừng trở lại".
Yêu cầu nghiệp vụ: Cần thực hiện thao tác ẩn/hiện giao diện dựa vào 1 State.
3. Đánh giá:

Để hoàn thành bài thực hành, học viên cần:

Phân tích (Đa giải pháp): Đưa ra tối thiểu 2 giải pháp có thể giải quyết (VD: Giải pháp 1 dùng lệnh if/else bên ngoài lệnh return; Giải pháp 2 dùng Toán tử ba ngôi ? : trực tiếp bên trong nội dung JSX return).
So sánh & Lựa chọn: So sánh ưu/nhược điểm (về tính ngắn gọn, khả năng đọc code). Chọn 1 giải pháp phù hợp nhất.
Thiết kế & Triển khai: Viết source code hoàn chỉnh theo giải pháp đã chọn.
Đưa mã nguồn lên GitHub và dán link của repository lên phần nộp bài trên hệ thống.