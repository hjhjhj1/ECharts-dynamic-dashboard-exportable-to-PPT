# ECharts-dynamic-dashboard-exportable-to-PPT
实现“可导出 PPT 的 ECharts 动态仪表盘”
技术
Vue 3.4+ + Composition API
ECharts 5 
PPT 导出用 pptxgenjs
样式 Tailwind CSS
功能
网格布局：2×3 共 6 个图表（折线、饼图、柱状、仪表盘等）
每个图表卡片顶部有刷新按钮，点击重新拉取数据（mock 随机延迟 0.5-1.5 s）
右下角“导出 PPT”按钮，把 6 张图截成 PNG 并插入 PPT 幻灯片
全屏模式：点击卡片右下角图标，该图表全屏展示
自动刷新：每 30 秒所有图表依次刷新，带 loading 动画
响应式：移动端 1 列，平板 2 列，桌面 3 列
