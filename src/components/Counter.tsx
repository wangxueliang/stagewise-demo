import { useState } from 'react'
import './Counter.css'

function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  const increment = () => setCount(count + step)
  const decrement = () => setCount(count - step)
  const reset = () => setCount(0)

  return (
    <div className="counter-container">
      <h2>🔢 计数器组件</h2>
      <p>这是一个简单的计数器，你可以用 stagewise 来修改它的样式或功能</p>
      
      <div className="counter-display">
        <span className="count-value">{count}</span>
      </div>
      
      <div className="counter-controls">
        <button onClick={decrement} className="counter-btn decrement">
          - {step}
        </button>
        <button onClick={increment} className="counter-btn increment">
          + {step}
        </button>
        <button onClick={reset} className="counter-btn reset">
          重置
        </button>
      </div>
      
      <div className="step-control">
        <label htmlFor="step">步长: </label>
        <input
          id="step"
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value) || 1)}
          min="1"
          max="10"
          className="step-input"
        />
      </div>
      
      <div className="counter-info">
        <p>当前计数: <strong>{count}</strong></p>
        <p>步长: <strong>{step}</strong></p>
        <p className="hint">💡 尝试让 stagewise 修改按钮颜色或添加新功能！</p>
      </div>
    </div>
  )
}

export default Counter
