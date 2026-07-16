import { Component, createRef } from 'react'

interface ScoreBoardProps {
  score: number;
}

export class ScoreBoardUnoptimized extends Component<ScoreBoardProps> {
  private renderCount = 0;
  private containerRef = createRef<HTMLDivElement>();

  componentDidUpdate() {
    const element = this.containerRef.current;
    if (element) {
      element.classList.remove('flash-unoptimized');
      // Trigger reflow to restart the CSS animation
      void element.offsetWidth;
      element.classList.add('flash-unoptimized');
    }
  }

  render() {
    this.renderCount++;
    const { score } = this.props;

    return (
      <div ref={this.containerRef} className="score-card unoptimized-card">
        <div className="card-header">
          <h3>ScoreBoard (Chưa Tối Ưu)</h3>
          <span className="badge badge-danger">No shouldComponentUpdate</span>
        </div>
        
        <div className="score-display">
          <span className="score-value">{score}</span>
          <span className="score-label">Điểm số</span>
        </div>

        <div className="stats-footer">
          <div className="stat-item">
            <span className="stat-label">Số lần render:</span>
            <span className="stat-value render-counter">{this.renderCount}</span>
          </div>
          <p className="status-desc">
            Component này luôn re-render mỗi khi Component cha truyền dữ liệu xuống, ngay cả khi điểm số không đổi.
          </p>
        </div>
      </div>
    );
  }
}
export default ScoreBoardUnoptimized;
