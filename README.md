# 99基金定投APP - Fund Cast Surely

## 📝 项目简介

本项目是**99基金定投APP**的产品原型，最初创建于 **2017年12月**，是一个基于 Axure RP 生成的 HTML 交互原型。

### ✨ 原始项目信息
- **创建时间**: 2017年12月
- **原始工具**: Axure RP 8.0
- **技术栈**: HTML + CSS + JavaScript (jQuery)
- **文件大小**: 4.6MB
- **页面数量**: 7个主要页面

### 🎯 核心功能模块

1. **首页** - 基金定投入口，展示核心数据
2. **定投专区** - 定投产品列表，筛选和推荐
3. **定投流程** - 完整的定投购买流程
4. **盈利测算** - 收益计算器，预测定投收益
5. **场景页面** - 不同定投场景展示

### 🏦 业务背景

99基金是**天弘基金**旗下的互联网基金销售平台，主打**智能定投**服务。本项目原型用于：
- 产品需求评审
- 交互流程确认
- 视觉设计参考
- 开发实现依据

---

## 🚀 现代化重构版本

### 重构时间
**2026年2月** - 使用现代前端技术栈进行全面重构

### 新技术栈
- **框架**: React 18 + TypeScript 5
- **样式**: Tailwind CSS 3.4 + shadcn/ui
- **状态管理**: Zustand
- **路由**: React Router v6
- **构建**: Vite 5
- **动画**: Framer Motion

### 重构内容

1. **视觉升级**
   - 采用 2026 年最新设计语言
   - 深色/浅色主题切换
   - 流畅的过渡动画
   - 响应式布局支持

2. **交互优化**
   - 丝滑的页面切换
   - 智能加载状态
   - 手势操作支持
   - 无障碍访问

3. **功能增强**
   - 新旧样式一键切换
   - 原型标注功能
   - 开发模式切换
   - 历史版本对比

4. **工程化改进**
   - 完整的 TypeScript 类型
   - 组件化架构
   - 单元测试覆盖
   - CI/CD 自动化

---

## 📁 项目结构

```
fund-cast-surely-refactored/
├── 📁 legacy/                    # 原始 2017 版本
│   ├── index.html               # 原始首页
│   ├── 定投专区.html
│   ├── 定投流程.html
│   ├── 盈利测算.html
│   └── ...
│
├── 📁 src/                       # 重构后的源代码
│   ├── 📁 components/           # 组件
│   │   ├── common/             # 通用组件
│   │   ├── layout/             # 布局组件
│   │   └── business/           # 业务组件
│   │
│   ├── 📁 pages/                # 页面
│   │   ├── Home/               # 首页
│   │   ├── InvestZone/         # 定投专区
│   │   ├── InvestFlow/         # 定投流程
│   │   ├── ProfitCalc/         # 盈利测算
│   │   └── ...
│   │
│   ├── 📁 hooks/                # 自定义 Hooks
│   ├── 📁 stores/               # 状态管理
│   ├── 📁 utils/                # 工具函数
│   ├── 📁 styles/               # 全局样式
│   ├── 📁 types/                # TypeScript 类型
│   │
│   ├── App.tsx                  # 根组件
│   ├── main.tsx                 # 入口文件
│   └── router.tsx               # 路由配置
│
├── 📁 public/                    # 静态资源
├── 📁 docs/                      # 文档
├── 📁 tests/                     # 测试
├── 📄 README.md                  # 项目说明
├── 📄 package.json               # 依赖配置
├── 📄 tsconfig.json              # TS 配置
├── 📄 vite.config.ts             # Vite 配置
├── 📄 tailwind.config.js         # Tailwind 配置
└── 📄 .eslintrc.json            # ESLint 配置
```

---

## 🚀 快速开始

### 环境要求
- Node.js >= 18.0.0
- npm >= 9.0.0 或 yarn >= 1.22.0

### 安装依赖

```bash
# 进入项目目录
cd fund-cast-surely-refactored

# 安装依赖
npm install

# 或者使用 yarn
yarn install
```

### 启动开发服务器

```bash
# 启动开发模式
npm run dev

# 或者
yarn dev
```

默认访问地址：http://localhost:5173

### 构建生产版本

```bash
# 构建生产环境
npm run build

# 预览生产构建
npm run preview
```

### 运行测试

```bash
# 运行单元测试
npm run test

# 运行测试并生成覆盖率报告
npm run test:coverage
```

---

## 📱 功能特性

### 🎨 新旧样式切换

应用内置了 **一键切换** 功能，可以在：
- **2017 原版设计** - 还原最初的 Axure 原型风格
- **2026 现代化设计** - 全新的 Material You 设计语言

切换方式：点击右上角的「🔄 切换版本」按钮

### 🌓 深色/浅色主题

支持系统自动主题切换，也可手动选择：
- ☀️ 浅色模式
- 🌙 深色模式
- 🔄 跟随系统

### 📱 响应式布局

完美适配各种设备：
- 💻 桌面端（> 1024px）
- 📱 平板端（768px - 1024px）
- 📲 移动端（< 768px）

### ♿ 无障碍支持

- 支持屏幕阅读器
- 键盘导航支持
- 高对比度模式
- 字体大小调节

---

## 📚 项目背景

### 2017 年原版

这是我在 **2017年12月** 为 **99基金**（天弘基金旗下互联网平台）设计的**基金定投APP**产品原型。

当时使用 **Axure RP 8.0** 制作，主要用于：
- 产品需求评审会议
- 与业务方确认交互流程
- 为UI设计师提供设计参考
- 为开发团队提供实现依据

### 2026 年重构

时隔 **8年** 后，我决定使用 **2026年最新的前端技术栈** 对这个原型进行全面重构。

重构目的：
1. **技术展示** - 展示从 2017 到 2026 前端技术的演进
2. **学习实践** - 使用最新技术栈进行实战练习
3. **设计对比** - 对比 8 年间设计语言的变迁
4. **开源分享** - 作为完整案例开源分享

---

## 🤝 参与贡献

欢迎提交 Issue 和 Pull Request！

### 贡献步骤

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的改动 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

### 贡献规范

- 代码风格遵循 ESLint 配置
- 提交信息使用中文或英文
- 重大改动请先开 Issue 讨论

---

## 📄 开源协议

本项目采用 [MIT 许可证](LICENSE) 开源。

这意味着你可以：
- ✅ 自由使用、复制、修改
- ✅ 用于商业目的
- ✅ 重新分发
- ✅ 私有化修改

只需保留原始版权声明即可。

---

## 📞 联系作者

如果你有任何问题或建议，欢迎通过以下方式联系我：

- 📧 邮箱：your.email@example.com
- 💬 微信：your_wechat_id
- 🐙 GitHub：[@cyhzzz](https://github.com/cyhzzz)

---

## 🙏 致谢

感谢以下开源项目和工具：

- [React](https://react.dev/) - 用户界面构建库
- [TypeScript](https://www.typescriptlang.org/) - 类型安全的 JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [shadcn/ui](https://ui.shadcn.com/) - 可复用的组件库
- [Framer Motion](https://www.framer.com/motion/) - 动画库
- [Axure RP](https://www.axure.com/) - 原始原型设计工具

以及所有为开源社区做出贡献的开发者们！

---

<p align="center">
  <strong>从 2017 到 2026，见证前端技术的演进 🚀</strong>
</p>

<p align="center">
  Made with ❤️ by <a href="https://github.com/cyhzzz">cyhzzz</a>
</p>
