import PomodoroTimer from './PomodoroTimer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Tiêu đề trang */}
      <header className="app-header">
        <h1>Bài 9: Máy Đếm Ngược Pomodoro</h1>
        <p className="subtitle">
          Mini Product - Giải quyết vòng đời ứng dụng với React Class Component Lifecycle
        </p>
      </header>

      {/* Nội dung chính chia làm 2 cột */}
      <main className="main-content">
        {/* Cột trái: Giao diện chạy thử ứng dụng */}
        <section className="left-panel">
          <PomodoroTimer />
        </section>

        {/* Cột phải: Tài liệu Thiết kế Kiến trúc theo yêu cầu đề bài */}
        <section className="right-panel">
          <div className="panel-card doc-card">
            <h2>📘 Bản Thiết Kế Kiến Trúc</h2>
            <hr className="divider" />
            
            <div className="doc-section">
              <h3>1. Xác định Input/Output</h3>
              <ul>
                <li><strong>Input:</strong> Thời gian khởi tạo mặc định là 25 phút (1500 giây). Tương tác từ phía người dùng qua các sự kiện click nút bấm Bắt đầu (Play), Tạm dừng (Pause), Đặt lại (Reset).</li>
                <li><strong>Output:</strong> Giao diện đếm ngược thời gian dạng định dạng chuẩn <code>MM:SS</code>. Thông báo bằng văn bản khi đang đếm ngược ("Đang tập trung..."), tạm dừng ("Đang tạm dừng") và khi kết thúc ("Hết giờ!").</li>
              </ul>
            </div>

            <div className="doc-section">
              <h3>2. Xác định các State cần thiết</h3>
              <ul>
                <li><code>secondsRemaining</code> (number): Quản lý số giây còn lại cần đếm ngược (ban đầu là 1500).</li>
                <li><code>isRunning</code> (boolean): Quản lý trạng thái timer đang chạy (true) hay tạm dừng (false).</li>
                <li><code>isFinished</code> (boolean): Quản lý trạng thái hoàn thành phiên đếm ngược (true khi chạm 00:00).</li>
              </ul>
            </div>

            <div className="doc-section">
              <h3>3. Luồng chạy khi đổi trạng thái (Lifecycle)</h3>
              <ul>
                <li>
                  <strong>Khởi động đếm ngược:</strong> Khi bấm <em>Bắt đầu</em>, <code>isRunning</code> chuyển thành <code>true</code>.
                  Phương thức lifecycle <code>componentDidUpdate</code> phát hiện sự thay đổi này và gọi <code>setInterval</code> để kích hoạt bộ đếm chạy mỗi 1 giây.
                </li>
                <li>
                  <strong>Tạm dừng đếm ngược:</strong> Khi bấm <em>Tạm dừng</em>, <code>isRunning</code> chuyển thành <code>false</code>.
                  <code>componentDidUpdate</code> phát hiện thay đổi và thực hiện <code>clearInterval</code> để ngừng bộ đếm.
                </li>
                <li>
                  <strong>Hủy Component:</strong> Khi component unmount, <code>componentWillUnmount</code> sẽ dọn dẹp timer bằng <code>clearInterval</code> để tránh lỗi rò rỉ bộ nhớ (memory leaks).
                </li>
                <li>
                  <strong>Bẫy lỗi (Xử lý mốc 00:00):</strong> Khi bộ đếm lùi chạm mức <code>secondsRemaining &lt;= 1</code>, hàm tick sẽ tự động gọi <code>clearInterval</code> dọn dẹp timer, cập nhật trạng thái kết thúc để hiển thị thông báo "Hết giờ!" thay vì đếm tiếp xuống các số âm.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer chân trang */}
      <footer className="app-footer">
        <p>Báo cáo bài tập môn ReactJS Fundamentals - Slot 01</p>
      </footer>
    </div>
  );
}

export default App;
