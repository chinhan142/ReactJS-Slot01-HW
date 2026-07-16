# KIẾN TRÚC HỆ THỐNG - FAQ ACCORDION (LIFTING STATE UP)

Học phần: ReactJS Fundamentals
Bài tập: Hệ thống Câu hỏi thường gặp - FAQ Accordion

---

## 1. Lý do phải đưa State `activeIndex` lên Component Cha (`FaqList`)

Theo yêu cầu nghiệp vụ:
- Tại một thời điểm, chỉ cho phép duy nhất một câu hỏi được mở ra.
- Nếu mở câu hỏi A, câu hỏi B đang mở trước đó phải tự động đóng lại.
- Nếu click vào chính câu hỏi đang mở, nó phải tự đóng lại.

### Vấn đề nếu để State ở Component Con (`FaqItem`):
- Nếu mỗi `FaqItem` tự giữ state `isOpen` riêng của mình, nó sẽ không biết được trạng thái đóng/mở của các component `FaqItem` anh em khác.
- Không có cơ chế trực tiếp nào để một `FaqItem` có thể trực tiếp thay đổi state của `FaqItem` bên cạnh.
- Điều này dẫn đến việc người dùng có thể mở nhiều FAQ cùng một lúc, vi phạm yêu cầu nghiệp vụ.

### Giải pháp "Lifting State Up" (Nâng trạng thái lên):
- Di chuyển state lưu trữ mục đang được mở (ở đây là index/id của item) lên Component cha chung gần nhất, đó là `FaqList`.
- Component cha `FaqList` sẽ quản lý state `activeIndex` (kiểu dữ liệu: `number | null`).
  - Nếu `activeIndex` là `null`, không có câu hỏi nào đang mở.
  - Nếu `activeIndex` là một số nguyên `i`, câu hỏi thứ `i` đang được mở.
- Từ `FaqList`, chúng ta truyền dữ liệu xuống từng `FaqItem` dưới dạng props:
  - `isOpen`: Giá trị boolean xác định xem item này có được hiển thị câu trả lời hay không (`isOpen = activeIndex === index`).
  - `onToggle`: Một hàm callback được gọi khi người dùng bấm vào tiêu đề của `FaqItem`.
- Khi người dùng click vào `FaqItem`, component con sẽ kích hoạt hàm callback `onToggle` được truyền từ cha. Cha nhận tín hiệu này, xử lý cập nhật lại `activeIndex` trong state của mình, làm cho toàn bộ `FaqList` re-render và cập nhật trạng thái đóng/mở đồng bộ của tất cả các `FaqItem` con.

---

## 2. Sơ đồ Luồng dữ liệu (Data & Event Flow)

Dưới đây là sơ đồ luồng dữ liệu (Props down, Events up) giữa Component Cha (`FaqList`) và các Component Con (`FaqItem`):

```
                       +---------------------------------------+
                       |               FaqList                 |
                       |  - State: activeIndex (number|null)   |
                       |  - Handler: handleToggle(index)       |
                       +---------------------------------------+
                                      /          \
                       Props (isOpen) /            \ Props (isOpen)
                    onToggle Callback/              \ onToggle Callback
                                    v                v
            +------------------------+      +------------------------+
            |      FaqItem (1)       |      |      FaqItem (2)       |
            | - Nhận isOpen          |      | - Nhận isOpen          |
            | - Click -> onToggle()  |      | - Click -> onToggle()  |
            +------------------------+      +------------------------+
```

### Luồng tương tác chi tiết:
1. Ban đầu, `activeIndex = null`. Cả `FaqItem (1)` và `FaqItem (2)` đều nhận `isOpen = false`. Giao diện ẩn tất cả các câu trả lời.
2. Người dùng click vào `FaqItem (1)`:
   - `FaqItem (1)` gọi hàm callback `onToggle()`.
   - Hàm `handleToggle(0)` ở `FaqList` được thực thi.
   - `FaqList` cập nhật state `activeIndex` thành `0`.
   - React thực hiện re-render `FaqList`:
     - `FaqItem (1)` nhận `isOpen = (activeIndex === 0)` -> `true` -> Hiển thị câu trả lời.
     - `FaqItem (2)` nhận `isOpen = (activeIndex === 1)` -> `false` -> Ẩn câu trả lời.
3. Tiếp theo, người dùng click vào `FaqItem (2)`:
   - `FaqItem (2)` gọi `onToggle()`.
   - Hàm `handleToggle(1)` ở `FaqList` được thực thi.
   - `FaqList` cập nhật state `activeIndex` thành `1`.
   - React re-render:
     - `FaqItem (1)` nhận `isOpen = false` -> Tự động đóng lại.
     - `FaqItem (2)` nhận `isOpen = true` -> Mở ra.
4. Nếu người dùng click vào chính `FaqItem (2)` đang mở:
   - Hàm `handleToggle(1)` thấy `activeIndex` hiện tại trùng với index click vào (đều là `1`).
   - `FaqList` cập nhật state `activeIndex` thành `null`.
   - React re-render: cả 2 items đều nhận `isOpen = false` -> Tất cả đóng lại.
