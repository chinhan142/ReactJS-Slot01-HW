import { Component, createRef } from 'react'

interface ScoreBoardProps {
  score: number;
}

export class ScoreBoardOptimized extends Component<ScoreBoardProps> {
  private renderCount = 0;
  private containerRef = createRef<HTMLDivElement>();

  shouldComponentUpdate(nextProps: ScoreBoardProps) {
    // Chỉ cho phép render lại nếu score thay đổi
    return nextProps.score !== this.props.score;
  }

  componentDidUpdate() {
    const element = this.containerRef.current;
    if (element) {
      element.classList.remove('flash-optimized');
      // Trigger reflow to restart the CSS animation
      void element.offsetWidth;
      element.classList.add('flash-optimized');
    }
  }

  render() {
    this.renderCount++;
    const { score } = this.props;

    return (
      <div ref={this.containerRef} className="score-card optimized-card">
        <div className="card-header">
          <h3>ScoreBoard (Đã Tối Ưu)</h3>
          <span className="badge badge-success">With shouldComponentUpdate</span>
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
            Nhờ shouldComponentUpdate, component này chỉ re-render khi giá trị điểm thực sự thay đổi.
          </p>
        </div>
      </div>
    );
  }
}
export default ScoreBoardOptimized;
