[Bài 5 - Khá] Tái sử dụng Component Bảng Giá (Pricing Table)


[Bài tập] Tái sử dụng Component Bảng Giá (Pricing Table)

1. Mục tiêu: 

Xây dựng tư duy phân tách Component và khả năng tái sử dụng (Reusability) thông qua linh hoạt truyền Props.

2. Mô tả:

Bối cảnh & Nghiệp vụ: Trang Landing Page của công ty SaaS có 3 gói dịch vụ: Basic, Pro, Enterprise. Giao diện của 3 thẻ này giống hệt nhau, chỉ khác về: Tên gói, Giá tiền, và Màu sắc viền nổi bật.
Yêu cầu nghiệp vụ: Chỉ được viết duy nhất 1 Component PricingCard. Tại Component cha App, gọi PricingCard 3 lần và truyền Props xuống để định hình giao diện từng thẻ.
Bẫy dữ liệu: Đối với gói Enterprise, khách hàng không có giá cố định mà cần "Liên hệ". Nếu Props giá tiền được truyền vào là số 0 hoặc null, Component con phải tự động hiển thị chữ "Liên hệ" thay vì in ra "0 VND".
3. Đánh giá:

Để hoàn thành bài thực hành, học viên cần:

Phân tích (I/O): Liệt kê các Props cần thiết.
Triển khai code: Đảm bảo đúng kiến trúc tái sử dụng, bẫy dữ liệu hoạt động chính xác bằng toán tử điều kiện trong JSX.
Đưa mã nguồn lên GitHub và dán link của repository lên phần nộp bài trên hệ thống.