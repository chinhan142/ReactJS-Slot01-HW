import { Component } from 'react';

interface PomodoroState {
  secondsRemaining: number; // Thời gian còn lại tính bằng giây
  isRunning: boolean;       // Trạng thái bộ đếm ngược đang chạy hay dừng
  isFinished: boolean;      // Đã hoàn thành 25 phút đếm ngược chưa
}

export class PomodoroTimer extends Component<{}, PomodoroState> {
  private timerId: number | null = null;
  private readonly DEFAULT_TIME = 25 * 60; // 25 phút = 1500 giây

  constructor(props: {}) {
    super(props);
    // Khởi tạo state ban đầu hiển thị 25 phút
    this.state = {
      secondsRemaining: this.DEFAULT_TIME,
      isRunning: false,
      isFinished: false,
    };
  }

  componentDidUpdate(_prevProps: {}, prevState: PomodoroState) {
    // Quản lý vòng đời bộ đếm thông qua so sánh trạng thái isRunning trước và sau
    if (prevState.isRunning !== this.state.isRunning) {
      if (this.state.isRunning) {
        this.startTimer();
      } else {
        this.clearTimer();
      }
    }
  }

  componentWillUnmount() {
    // Dọn dẹp timer khi component unmount để tránh rò rỉ bộ nhớ
    this.clearTimer();
  }

  // Khởi tạo bộ đếm ngược
  startTimer = () => {
    this.clearTimer(); // Dọn dẹp timer cũ trước khi gán mới
    this.timerId = window.setInterval(() => {
      this.tick();
    }, 1000);
  };

  // Dọn dẹp bộ đếm ngược
  clearTimer = () => {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  };

  // Hàm chạy sau mỗi chu kỳ 1 giây
  tick = () => {
    this.setState((prevState) => {
      // Xử lý bẫy lỗi: Khi đếm lùi về 00:00, tự động dừng lại, không đếm số âm
      if (prevState.secondsRemaining <= 1) {
        this.clearTimer();
        return {
          secondsRemaining: 0,
          isRunning: false,
          isFinished: true,
        };
      }
      return {
        secondsRemaining: prevState.secondsRemaining - 1,
        isRunning: prevState.isRunning,
        isFinished: prevState.isFinished,
      };
    });
  };

  // Xử lý nút bấm Play/Pause
  handleTogglePlay = () => {
    if (this.state.isFinished) return; // Nếu đã kết thúc thì không bấm chạy tiếp được
    this.setState((prevState) => ({
      isRunning: !prevState.isRunning,
    }));
  };

  // Xử lý nút Đặt lại (Reset)
  handleReset = () => {
    this.clearTimer();
    this.setState({
      secondsRemaining: this.DEFAULT_TIME,
      isRunning: false,
      isFinished: false,
    });
  };

  // Định dạng giây thành chuỗi MM:SS để hiển thị
  formatTime = (totalSeconds: number): string => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    const formattedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${formattedMinutes}:${formattedSeconds}`;
  };

  render() {
    const { secondsRemaining, isRunning, isFinished } = this.state;

    return (
      <div className="pomodoro-card">
        <h2 className="timer-title">🍅 Pomodoro Timer</h2>
        
        {/* Đồng hồ đếm ngược */}
        <div className={`timer-display ${isFinished ? 'finished' : ''} ${isRunning ? 'running' : ''}`}>
          {isFinished ? (
            <span className="time-text text-danger">Hết giờ!</span>
          ) : (
            <span className="time-text">{this.formatTime(secondsRemaining)}</span>
          )}
        </div>

        {/* Trạng thái hiện tại của phiên đếm */}
        <div className="status-message">
          {isFinished && <p className="msg-alert">🔔 Hết giờ! Bạn đã hoàn thành 25 phút tập trung.</p>}
          {isRunning && !isFinished && <p className="msg-focus">✍️ Đang tập trung học tập/làm việc...</p>}
          {!isRunning && !isFinished && secondsRemaining === this.DEFAULT_TIME && (
            <p className="msg-ready">Sẵn sàng để bắt đầu tập trung?</p>
          )}
          {!isRunning && !isFinished && secondsRemaining < this.DEFAULT_TIME && (
            <p className="msg-pause">⏸️ Đang tạm dừng</p>
          )}
        </div>

        {/* Nút điều khiển */}
        <div className="timer-controls">
          <button
            type="button"
            className={`btn-timer ${isRunning ? 'btn-pause' : 'btn-play'}`}
            onClick={this.handleTogglePlay}
            disabled={isFinished}
          >
            {isRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu'}
          </button>
          
          <button
            type="button"
            className="btn-timer btn-reset"
            onClick={this.handleReset}
          >
            🔄 Đặt lại
          </button>
        </div>
      </div>
    );
  }
}

export default PomodoroTimer;
