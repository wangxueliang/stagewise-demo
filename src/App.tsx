import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import UserProfile from './components/UserProfile'

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>🪄 Stagewise Demo Project</h1>
          <p>这是一个用于测试 <a href="https://github.com/stagewise-io/stagewise" target="_blank">stagewise</a> 框架的React演示项目</p>
          
          <nav className="nav-menu">
            <Link to="/" className="nav-link">首页</Link>
            <Link to="/counter" className="nav-link">计数器</Link>
            <Link to="/todos" className="nav-link">待办事项</Link>
            <Link to="/profile" className="nav-link">用户资料</Link>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/todos" element={<TodoList />} />
            <Route path="/profile" element={<UserProfile />} />
          </Routes>
        </main>

        <footer className="App-footer">
          <p>使用 stagewise 来修改这个应用！</p>
          <p>运行 <code>npx stagewise@latest</code> 开始体验</p>
        </footer>
      </div>
    </Router>
  )
}

function Home() {
  const [message, setMessage] = useState('欢迎使用 Stagewise!')

  return (
    <div className="home-section">
      <h2>欢迎来到 Stagewise 演示项目</h2>
      <p className="welcome-message">{message}</p>
      <button 
        onClick={() => setMessage('Stagewise 是一个强大的前端编码代理工具!')}
        className="welcome-button"
      >
        点击了解更多
      </button>
      
      <div className="features-grid">
        <div className="feature-card">
          <h3>🧠 智能编码</h3>
          <p>告诉代理你想要什么改变</p>
        </div>
        <div className="feature-card">
          <h3>🎯 精确定位</h3>
          <p>点击元素让代理知道在哪里修改</p>
        </div>
        <div className="feature-card">
          <h3>✨ 自动实现</h3>
          <p>让 stagewise 为你完成魔法般的修改</p>
        </div>
      </div>
    </div>
  )
}

export default App
