# ECharts 动态仪表盘 - 可导出 PPT

一个基于 Vue 3 + ECharts 的现代化动态仪表盘，支持将图表导出为 PPT 演示文稿。

## ✨ 功能特性

### 📊 图表类型
- **折线图**：年度销售额趋势分析
- **柱状图**：产品销量对比
- **饼图**：访问来源分布统计
- **仪表盘**：目标完成率展示
- **雷达图**：部门绩效评估
- **散点图**：数据分布分析

### 🎯 核心功能
1. **网格布局**：2×3 网格布局，共 6 个图表卡片
2. **刷新功能**：
   - 每个图表卡片顶部有独立刷新按钮
   - 点击后重新拉取模拟数据（随机延迟 0.5-1.5 秒）
3. **PPT 导出**：
   - 右下角"导出 PPT"按钮
   - 将 6 张图表分别截取为 PNG 图片
   - 自动创建 PPT 幻灯片，每张幻灯片包含图表标题和图片
4. **全屏模式**：
   - 点击图表卡片右下角全屏图标
   - 该图表将全屏展示
5. **自动刷新**：
   - 每 30 秒所有图表依次自动刷新
   - 刷新时显示 loading 动画
   - 显示下次刷新倒计时
6. **响应式设计**：
   - 移动端：1 列布局
   - 平板：2 列布局
   - 桌面：3 列布局

## 🛠️ 技术栈

- **前端框架**：Vue 3.4+ (Composition API)
- **图表库**：ECharts 5
- **PPT 导出**：pptxgenjs
- **样式框架**：Tailwind CSS 3
- **构建工具**：Vite 5

## 📦 安装依赖

```bash
npm install
```

## 🚀 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:3000` 启动

## 🏗️ 构建生产版本

```bash
npm run build
```

## 📁 项目结构

```
ECharts-dynamic-dashboard-exportable-to-PPT/
├─ src/
│  ├─ components/
│  │  └─ ChartCard.vue          # 图表卡片组件
│  ├─ utils/
│  │  ├─ chartUtils.js         # 图表数据和配置工具
│  │  └─ pptExporter.js        # PPT 导出工具
│  ├─ App.vue                  # 主应用组件
│  ├─ main.js                  # 应用入口
│  └─ style.css                # 全局样式
├─ index.html                  # HTML 模板
├─ vite.config.js              # Vite 配置
├─ tailwind.config.js          # Tailwind CSS 配置
├─ postcss.config.js           # PostCSS 配置
└─ package.json                # 项目配置
```

## 🎨 设计特点

- **现代化 UI**：采用卡片式设计，带有阴影和渐变背景
- **流畅动画**：图表切换、加载状态都有平滑过渡
- **用户友好**：清晰的视觉层次和操作反馈
- **专业配色**：使用蓝色系主题，符合数据可视化最佳实践

## 📝 使用说明

### 刷新图表
- 点击每个图表卡片右上角的刷新图标
- 图表将显示加载动画，0.5-1.5 秒后更新数据

### 全屏查看
- 点击图表卡片右上角的全屏图标
- 图表将占满整个屏幕
- 按 `Esc` 键退出全屏

### 导出 PPT
- 点击页面顶部右侧的"导出 PPT"按钮
- 系统将自动生成包含所有图表的 PPT 文件
- PPT 文件名将包含当前日期

### 自动刷新
- 系统每 30 秒自动刷新所有图表
- 顶部显示下次刷新倒计时
- 刷新时图表依次更新，避免资源占用过高

## 🔧 自定义配置

### 修改刷新间隔
在 `src/App.vue` 中修改：
```javascript
const REFRESH_INTERVAL = 30000 // 30 秒
```

### 修改图表高度
在 `src/components/ChartCard.vue` 中修改：
```vue
<ChartCard :height="'400px'" />
```

### 自定义图表样式
在 `src/utils/chartUtils.js` 中修改对应图表的配置选项

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
