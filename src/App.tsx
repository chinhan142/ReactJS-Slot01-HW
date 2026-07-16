import { useState } from 'react';
import { FaqList } from './components/FaqList';
import './App.css';

function App() {
  const [showArch, setShowArch] = useState(true);

  return (
    <div className="app-container">
      {/* Header Homework */}
      <header className="homework-header">
        <div className="header-badge">Bài tập 10 - Xuất sắc</div>
        <h1>FAQ Accordion System</h1>
        <p className="subtitle">Ứng dụng cơ chế Lifting State Up trong React</p>
        <div className="student-info">
          <span><strong>Môn học:</strong> Lập trình ReactJS</span>
          <span className="divider">|</span>
          <span><strong>Yêu cầu:</strong> Đóng/mở đồng bộ (Accordion) & giải thích kiến trúc</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-layout">
          {/* FAQ Accordion Section */}
          <section className="faq-section">
            <FaqList />
          </section>

          {/* Architecture Report Section */}
          <section className="architecture-section">
            <div className="section-card">
              <div className="card-header">
                <h3>Báo Cáo Thiết Kế Kiến Trúc</h3>
                <button
                  type="button"
                  className="toggle-arch-btn"
                  onClick={() => setShowArch(!showArch)}
                >
                  {showArch ? 'Ẩn báo cáo' : 'Xem báo cáo'}
                </button>
              </div>

              {showArch && (
                <div className="architecture-content">
                  <h4>Tại sao phải dùng Lifting State Up?</h4>
                  <p>
                    Giao diện Accordion yêu cầu <strong>tối đa duy nhất một mục được mở</strong> tại một thời điểm.
                    Nếu lưu giữ trạng thái <code>isOpen</code> riêng biệt tại từng <code>FaqItem</code> (Component Con),
                    các con sẽ hoàn toàn độc lập và không thể gửi tín hiệu để tự đóng các mục con khác khi một mục mới được mở.
                  </p>
                  <p>
                    Do đó, chúng ta cần <strong>nâng trạng thái (Lifting State Up)</strong> lên component cha chung là <code>FaqList</code>.
                    Cha sẽ nắm giữ state <code>activeIndex</code>. Khi render danh sách, cha sẽ tính toán thuộc tính <code>isOpen</code> (bằng cách kiểm tra <code>activeIndex === index</code>)
                    và truyền xuống con kèm theo một callback <code>onToggle</code> để cập nhật lại state ở cha khi con được click.
                  </p>

                  <h4>Sơ đồ kiến trúc truyền dữ liệu & sự kiện:</h4>
                  <div className="diagram-box">
                    <pre>{`
  +-------------------------------------------------+
  |                  FaqList (Cha)                  |
  |  - State: activeIndex (number | null)           |
  |  - Hàm cập nhật: handleToggle(index)            |
  +-------------------------------------------------+
         /                                   \\
    Props: isOpen={activeIndex===0}     Props: isOpen={activeIndex===1}
    onToggle={() => handleToggle(0)}    onToggle={() => handleToggle(1)}
       /                                       \\
      v                                         v
  +-----------------------+               +-----------------------+
  |    FaqItem 1 (Con)    |               |    FaqItem 2 (Con)    |
  | - Click -> onToggle() |               | - Click -> onToggle() |
  +-----------------------+               +-----------------------+
                    `}</pre>
                  </div>

                  <h4>Cơ chế xử lý bẫy ngoại lệ:</h4>
                  <ul>
                    <li>Khi click vào câu hỏi đang đóng: Cập nhật <code>activeIndex = index</code> (mở câu hỏi đó, đóng câu cũ).</li>
                    <li>Khi click vào câu hỏi <strong>đang mở</strong>: Cập nhật <code>activeIndex = null</code> (ẩn toàn bộ các câu hỏi).</li>
                  </ul>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="homework-footer">
        <p>© 2026 - Bài tập thực hành ReactJS Fundamentals - Module 03</p>
      </footer>
    </div>
  );
}

export default App;
