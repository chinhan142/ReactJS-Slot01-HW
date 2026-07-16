import { useState, useEffect, useRef } from 'react'
import ScoreBoardUnoptimized from './ScoreBoardUnoptimized'
import ScoreBoardOptimized from './ScoreBoardOptimized'
import './App.css'

interface LogEntry {
  id: number;
  time: string;
  type: 'parent' | 'change' | 'no-change' | 'reset';
  message: string;
}

function App() {
  const [score, setScore] = useState<number>(100)
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(false)
  const [parentTick, setParentTick] = useState<number>(0)
  const [logs, setLogs] = useState<LogEntry[]>([])
  
  const parentRenderCountRef = useRef<number>(0)
  const logIdRef = useRef<number>(0)

  // Increment parent render counter on every render cycle
  parentRenderCountRef.current++;

  // Add log helper
  const addLog = (type: LogEntry['type'], message: string) => {
    const time = new Date().toLocaleTimeString('vi-VN', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    logIdRef.current++;
    setLogs((prev) => [
      { id: logIdRef.current, time, type, message },
      ...prev.slice(0, 19) // Keep last 20 logs
    ])
  }

  // Handle auto-update interval
  useEffect(() => {
    if (!isAutoPlay) return;

    addLog('parent', 'Bắt đầu chế độ tự động cập nhật (mỗi 1 giây)')

    const timer = setInterval(() => {
      // 50% chance to change score, 50% chance to keep same
      const shouldChange = Math.random() > 0.5;
      
      setParentTick(t => t + 1); // Force Parent re-render

      if (shouldChange) {
        setScore((prev) => {
          const delta = Math.floor(Math.random() * 15) + 5; // Increase by 5 to 20
          const nextScore = prev + delta;
          addLog('change', `Cập nhật: Điểm số thay đổi ${prev} -> ${nextScore}.`);
          return nextScore;
        });
      } else {
        addLog('no-change', `Cập nhật: Điểm số giữ nguyên (${score}).`);
      }
    }, 1000);

    return () => {
      clearInterval(timer);
      addLog('parent', 'Đã dừng chế độ tự động cập nhật')
    };
  }, [isAutoPlay, score]);

  // Initial log
  useEffect(() => {
    addLog('parent', 'Ứng dụng đã khởi tạo thành công.')
  }, [])

  // Manual actions
  const handleIncreaseScore = () => {
    setParentTick(t => t + 1)
    setScore(prev => {
      const nextScore = prev + 10;
      addLog('change', `Thao tác tay: Tăng điểm số từ ${prev} -> ${nextScore}.`)
      return nextScore;
    })
  }

  const handleForceRender = () => {
    setParentTick(t => t + 1)
    addLog('no-change', `Thao tác tay: Gửi lại cùng giá trị điểm số (${score}).`)
  }

  const handleReset = () => {
    // We reload or reset counts. Since child render counts are local instance variables on the class components,
    // the easiest way to reset them is to remount them by updating a key, or we can just reload the page/reset state.
    // Let's force a reload or just let them reset by updating key.
    // Remounting by changing a key is clean and resets their internal renderCount class property.
    window.location.reload();
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1>Bài 8: Tối ưu hiệu năng Lifecycle</h1>
        <p className="subtitle">
          Sử dụng <code>shouldComponentUpdate</code> để chặn các lần render vô ích
        </p>
      </header>

      {/* Main Grid */}
      <main className="main-content">
        {/* Left Side: Controls & Info */}
        <section className="left-panel">
          {/* Controls Card */}
          <div className="panel-card control-card">
            <h2>Bộ Điều Khiển (Parent App)</h2>
            <div className="stats-box">
              <div className="stat-row">
                <span>Số lần Parent Component Render:</span>
                <strong className="parent-counter">{parentRenderCountRef.current}</strong>
              </div>
              <div className="stat-row">
                <span>Số chu kỳ cập nhật (Ticks):</span>
                <strong>{parentTick}</strong>
              </div>
              <div className="stat-row">
                <span>Điểm số hiện tại (Props):</span>
                <strong className="current-score">{score}</strong>
              </div>
            </div>

            <div className="btn-group">
              <button 
                type="button" 
                className={`btn btn-primary ${isAutoPlay ? 'btn-danger' : 'btn-success'}`}
                onClick={() => setIsAutoPlay(!isAutoPlay)}
              >
                {isAutoPlay ? '⏹ Dừng tự động' : '▶ Tự động cập nhật (1s)'}
              </button>

              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={handleIncreaseScore}
                disabled={isAutoPlay}
              >
                ➕ Tăng điểm (+10)
              </button>

              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={handleForceRender}
                disabled={isAutoPlay}
              >
                🔄 Gửi cùng điểm số (Force Render)
              </button>

              <button 
                type="button" 
                className="btn btn-outline" 
                onClick={handleReset}
              >
                🧹 Reset toàn bộ
              </button>
            </div>
          </div>

          {/* Theory Card */}
          <div className="panel-card theory-card">
            <h2>Phân Tích Đa Giải Pháp</h2>
            <div className="theory-table-wrapper">
              <table className="theory-table">
                <thead>
                  <tr>
                    <th>Tiêu chí</th>
                    <th>Giải pháp 1: Mặc định</th>
                    <th>Giải pháp 2: Tối ưu hoá</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Cách hoạt động</strong></td>
                    <td>Bất kỳ khi nào Parent render, Child tự động re-render theo.</td>
                    <td>Can thiệp vào <code>shouldComponentUpdate</code> để so sánh Props mới và cũ.</td>
                  </tr>
                  <tr>
                    <td><strong>Hiệu năng</strong></td>
                    <td>Lãng phí tài nguyên CPU khi render lại giao diện giống hệt nhau.</td>
                    <td>Tối ưu vượt trội. Chỉ vẽ lại khi dữ liệu thực sự có sự thay đổi.</td>
                  </tr>
                  <tr>
                    <td><strong>Độ phức tạp</strong></td>
                    <td>Đơn giản nhất, không cần viết thêm code tối ưu.</td>
                    <td>Cần viết Class Component hoặc dùng <code>React.memo</code> cho Functional Component.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="code-snippet-box">
              <h3>Mã nguồn tối ưu:</h3>
              <pre>
                <code>{`shouldComponentUpdate(nextProps) {
  // Chỉ render lại khi score thay đổi
  return nextProps.score !== this.props.score;
}`}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Right Side: Demo Comparison & Real-time logs */}
        <section className="right-panel">
          {/* Comparison Cards */}
          <div className="comparison-row">
            {/* We key the child components by nothing to let them live, 
                or if we wanted to reset them we re-render or reload. */}
            <ScoreBoardUnoptimized score={score} />
            <ScoreBoardOptimized score={score} />
          </div>

          {/* Real-time Logs */}
          <div className="panel-card logs-card">
            <h2>Lịch Sử Nhật Ký Hệ Thống</h2>
            <div className="logs-list">
              {logs.length === 0 ? (
                <div className="no-logs">Chưa có nhật ký hoạt động.</div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className={`log-item log-${log.type}`}>
                    <span className="log-time">[{log.time}]</span>
                    <span className="log-msg">{log.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
