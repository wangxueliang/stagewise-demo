import { useState } from 'react'
import './UserProfile.css'

interface User {
  name: string
  email: string
  bio: string
  avatar: string
  location: string
  website: string
  joinDate: string
}

function UserProfile() {
  const [user, setUser] = useState<User>({
    name: '张三',
    email: 'zhangsan@example.com',
    bio: '我是一名前端开发者，热爱学习新技术。目前正在探索 stagewise 这个令人兴奋的工具！',
    avatar: '👨‍💻',
    location: '北京，中国',
    website: 'https://example.com',
    joinDate: '2023-01-15'
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState(user)

  const handleSave = () => {
    setUser(editForm)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm(user)
    setIsEditing(false)
  }

  const skills = ['React', 'TypeScript', 'JavaScript', 'CSS', 'Node.js', 'Git']
  const projects = [
    { name: 'Stagewise Demo', description: '用于测试 stagewise 的演示项目', status: '进行中' },
    { name: 'Todo App', description: '一个功能完整的待办事项应用', status: '已完成' },
    { name: 'Portfolio Website', description: '个人作品集网站', status: '计划中' }
  ]

  return (
    <div className="profile-container">
      <h2>👤 用户资料</h2>
      <p>这是一个用户资料页面，你可以用 stagewise 来修改布局、样式或添加新功能</p>
      
      <div className="profile-content">
        <div className="profile-header">
          <div className="avatar-section">
            <div className="avatar">{user.avatar}</div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="edit-btn"
            >
              {isEditing ? '取消' : '编辑资料'}
            </button>
          </div>
          
          <div className="user-info">
            {isEditing ? (
              <div className="edit-form">
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  placeholder="姓名"
                  className="form-input"
                />
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  placeholder="邮箱"
                  className="form-input"
                />
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                  placeholder="位置"
                  className="form-input"
                />
                <input
                  type="url"
                  value={editForm.website}
                  onChange={(e) => setEditForm({...editForm, website: e.target.value})}
                  placeholder="网站"
                  className="form-input"
                />
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                  placeholder="个人简介"
                  className="form-textarea"
                  rows={3}
                />
                <div className="form-actions">
                  <button onClick={handleSave} className="save-btn">保存</button>
                  <button onClick={handleCancel} className="cancel-btn">取消</button>
                </div>
              </div>
            ) : (
              <div className="user-details">
                <h3>{user.name}</h3>
                <p className="email">{user.email}</p>
                <p className="bio">{user.bio}</p>
                <div className="user-meta">
                  <div className="meta-item">
                    <span className="meta-label">📍 位置:</span>
                    <span>{user.location}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">🌐 网站:</span>
                    <a href={user.website} target="_blank" rel="noopener noreferrer">
                      {user.website}
                    </a>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">📅 加入时间:</span>
                    <span>{new Date(user.joinDate).toLocaleDateString('zh-CN')}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="profile-sections">
          <div className="skills-section">
            <h4>🛠️ 技能</h4>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="projects-section">
            <h4>🚀 项目</h4>
            <div className="projects-list">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  <div className="project-info">
                    <h5>{project.name}</h5>
                    <p>{project.description}</p>
                  </div>
                  <span className={`project-status ${project.status === '已完成' ? 'completed' : project.status === '进行中' ? 'in-progress' : 'planned'}`}>
                    {project.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="profile-hint">
          <p>💡 尝试让 stagewise 修改这个资料页面：</p>
          <ul>
            <li>改变配色方案</li>
            <li>添加新的技能标签</li>
            <li>修改项目卡片的布局</li>
            <li>添加社交媒体链接</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
