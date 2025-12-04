# ECharts-dynamic-dashboard-exportable-to-PPT
# 📊 ECharts 动态仪表盘（支持 PPT 导出）

一个功能强大的数据可视化仪表盘，基于 Vue 3 和 ECharts 5 构建，支持将图表导出为 PPT 文件。

## ✨ 技术栈

- **Vue 3.4+** - 使用 Composition API
- **ECharts 5** - 强大的数据可视化库
- **PptxGenJS** - PPT 文件导出
- **Tailwind CSS** - 现代化样式框架
- **Vite** - 快速的构建工具

## 🚀 功能特性

### 📈 图表类型
- **折线图** - 销售额趋势分析
- **饼图** - 产品销售占比
- **柱状图** - 地区销售对比
- **仪表盘** - 销售目标完成率
- **散点图** - 价格与销量关系
- **雷达图** - 企业竞争力分析

### 🔄 动态功能
- **手动刷新** - 每个图表卡片顶部的刷新按钮，点击重新拉取数据
- **自动刷新** - 每 30 秒自动刷新所有图表，可手动开启/关闭
- **Loading 动画** - 数据加载时显示优雅的加载动画
- **随机延迟** - Mock 数据模拟真实网络请求延迟（0.5-1.5 秒）

### 💾 导出功能
- **PPT 导出** - 一键将所有图表导出为精美的 PPT 演示文稿
- **高分辨率** - 图表导出为高分辨率图片（2倍像素比）
- **自动排版** - 每张图表自动生成独立幻灯片，包含标题和页码

### 🎮 交互功能
- **全屏模式** - 点击图表卡片右下角图标，全屏展示图表
- **响应式布局** - 移动端 1 列，平板 2 列，桌面 3 列
- **悬停效果** - 图表支持数据悬停查看详情
- **平滑动画** - 图表数据更新时的平滑过渡动画

## 📦 安装与运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:3000` 查看应用

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```
├── src/
│   ├── components/          # Vue 组件
│   │   ├── BaseChart.vue    # 图表基础组件
│   │   ├── LineChart.vue    # 折线图组件
│   │   ├── PieChart.vue     # 饼图组件
│   │   ├── BarChart.vue     # 柱状图组件
│   │   ├── GaugeChart.vue   # 仪表盘组件
│   │   ├── ScatterChart.vue # 散点图组件
│   │   └── RadarChart.vue   # 雷达图组件
│   ├── utils/               # 工具函数
│   │   ├── mockData.js      # Mock 数据生成
│   │   └── exportPPT.js     # PPT 导出工具
│   ├── App.vue              # 主应用组件
│   ├── main.js              # 应用入口
│   └── style.css            # 全局样式
├── index.html               # HTML 模板
├── vite.config.js           # Vite 配置
├── tailwind.config.js       # Tailwind 配置
├── postcss.config.js        # PostCSS 配置
└── package.json             # 项目配置
```

## 🎯 使用说明

### 手动刷新图表

点击每个图表卡片顶部的「刷新」按钮，图表将重新加载数据并显示加载动画。

### 自动刷新设置

- 页面顶部左侧的开关可以开启/关闭自动刷新功能
- 自动刷新间隔为 30 秒
- 开启后会显示下次刷新时间

### 全屏查看图表

点击图表卡片右下角的全屏图标（四个箭头向外的图标），图表将全屏显示。点击右上角的关闭按钮或点击空白区域可退出全屏。

### 导出 PPT

1. 点击页面右上角的「导出 PPT」按钮
2. 系统会将所有图表转换为图片并生成 PPT 文件
3. PPT 包含 6 张幻灯片，每张对应一个图表
4. 导出完成后会自动下载到本地

## 🎨 自定义配置

### 修改自动刷新间隔

在 `src/App.vue` 中修改 `refreshInterval` 常量：

```javascript
const refreshInterval = 30000 // 30秒，单位：毫秒
```

### 修改 Mock 数据延迟范围

在 `src/utils/mockData.js` 中修改 `delay` 函数的调用参数：

```javascript
await delay(random(500, 1500)) // 500-1500 毫秒
```

### 自定义图表样式

每个图表组件都有独立的配置选项，可以在各自的 `.vue` 文件中修改 `chartOption` 配置。

## 📝 注意事项

1. **浏览器兼容性**：建议使用现代浏览器（Chrome、Firefox、Edge）以获得最佳体验
2. **导出限制**：图表导出需要浏览器支持 Canvas API
3. **性能优化**：图表较多时，自动刷新可能会影响性能，可选择关闭
4. **Mock 数据**：当前使用模拟数据，实际使用时请替换为真实 API

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

