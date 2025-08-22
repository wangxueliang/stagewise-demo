# 🪄 Stagewise Demo Project

这是一个专门用于测试 [stagewise](https://github.com/stagewise-io/stagewise) 框架的React演示项目。stagewise 是第一个用于现有生产级Web应用的前端编码代理工具。

## 📋 项目特性

- ⚡ 基于 React 18 + TypeScript + Vite 构建
- 🎨 现代化的UI设计，包含多个可交互组件
- 📱 完全响应式设计，支持移动端
- 🧩 模块化组件结构，便于 stagewise 进行修改
- 🎯 专门设计用于测试 stagewise 的各种功能

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
# 或者使用 pnpm
pnpm install
```

### 2. 启动开发服务器

```bash
npm run dev
# 或者使用 pnpm
pnpm dev
```

项目将在 `http://localhost:3000` 启动。

### 3. 启动 Stagewise

在项目根目录下打开另一个终端窗口，运行：

```bash
npx stagewise@latest
```

或者使用 pnpm：

```bash
pnpm dlx stagewise@latest
```

按照 CLI 应用的指引完成 stagewise 账户设置。

## 🎯 测试 Stagewise 的建议

### 可以尝试的修改：

#### 🎨 样式修改
- 改变主题颜色（目前使用紫色渐变）
- 修改按钮样式和悬停效果
- 调整卡片阴影和圆角
- 更改字体大小和间距

#### 🧩 组件功能
- 在计数器组件中添加新按钮（如 +5, +10）
- 为待办事项添加截止日期功能
- 在用户资料中添加社交媒体链接
- 添加暗黑模式切换

#### 📱 布局调整
- 修改导航栏布局
- 调整响应式断点
- 改变网格布局
- 添加侧边栏

#### ✨ 新功能
- 添加搜索功能
- 实现数据持久化
- 添加动画效果
- 集成图标库

## 📁 项目结构

```
stagewise-demo/
├── src/
│   ├── components/          # React 组件
│   │   ├── Counter.tsx      # 计数器组件
│   │   ├── Counter.css      # 计数器样式
│   │   ├── TodoList.tsx     # 待办事项组件
│   │   ├── TodoList.css     # 待办事项样式
│   │   ├── UserProfile.tsx  # 用户资料组件
│   │   └── UserProfile.css  # 用户资料样式
│   ├── App.tsx              # 主应用组件
│   ├── App.css              # 主应用样式
│   ├── main.tsx             # 应用入口点
│   └── index.css            # 全局样式
├── index.html               # HTML 模板
├── package.json             # 项目配置
├── vite.config.ts           # Vite 配置
└── tsconfig.json            # TypeScript 配置
```

## 🧪 包含的组件

### 🏠 首页 (Home)
- 欢迎信息和功能介绍
- 特性展示卡片
- 交互式按钮

### 🔢 计数器 (Counter)
- 基础的增减功能
- 可调节步长
- 重置功能
- 实时状态显示

### 📝 待办事项 (TodoList)
- 添加/删除待办事项
- 优先级设置（高/中/低）
- 完成状态切换
- 筛选功能（全部/未完成/已完成）
- 统计信息

### 👤 用户资料 (UserProfile)
- 用户信息展示
- 编辑功能
- 技能标签
- 项目展示
- 响应式布局

## 🛠️ 技术栈

- **React 18** - 用户界面库
- **TypeScript** - 类型安全的JavaScript
- **Vite** - 快速的构建工具
- **React Router** - 客户端路由
- **CSS3** - 现代样式（Flexbox, Grid, 渐变等）

## 💡 Stagewise 使用提示

1. **选择元素**: 在浏览器中点击你想要修改的元素
2. **描述需求**: 告诉 stagewise 你想要什么样的改变
3. **查看结果**: stagewise 会自动修改代码并实时更新

### 示例指令：
- "把这个按钮改成绿色"
- "在这里添加一个新的输入框"
- "让这个卡片有更大的阴影"
- "把字体改大一些"

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**开始使用 stagewise 来修改这个项目吧！** 🚀
