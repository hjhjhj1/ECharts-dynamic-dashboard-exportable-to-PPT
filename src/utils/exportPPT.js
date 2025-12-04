import PptxGenJS from 'pptxgenjs'

// 将图表转换为 Base64 图片
export const chartToBase64 = (chartInstance) => {
  if (!chartInstance) return null
  
  try {
    // 获取图表的 Base64 图片
    const base64 = chartInstance.getDataURL({
      pixelRatio: 2, // 提高分辨率
      backgroundColor: '#ffffff'
    })
    
    return base64
  } catch (error) {
    console.error('图表转图片失败:', error)
    return null
  }
}

// 导出 PPT
export const exportToPPT = async (charts, chartTitles) => {
  try {
    // 创建 PPT 实例
    const pptx = new PptxGenJS()
    
    // 设置演示文稿属性
    pptx.author = 'ECharts Dashboard'
    pptx.title = '数据仪表盘'
    pptx.subject = '动态数据可视化报告'
    
    // 为每个图表创建幻灯片
    for (let i = 0; i < charts.length; i++) {
      const chart = charts[i]
      const title = chartTitles[i] || `图表 ${i + 1}`
      
      if (!chart) continue
      
      // 获取图表图片
      const base64Image = chartToBase64(chart)
      
      if (!base64Image) {
        console.warn(`图表 ${title} 转换失败，跳过此幻灯片`)
        continue
      }
      
      // 创建幻灯片
      const slide = pptx.addSlide()
      
      // 添加标题
      slide.addText(title, {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 1,
        fontSize: 24,
        bold: true,
        color: '000000',
        align: 'center'
      })
      
      // 添加图表图片
      slide.addImage({
        data: base64Image,
        x: 0.5,
        y: 1.5,
        w: 9,
        h: 5.5
      })
      
      // 添加页码
      slide.addText(`第 ${i + 1} 页，共 ${charts.length} 页`, {
        x: 4.5,
        y: 7.2,
        w: 1,
        h: 0.5,
        fontSize: 12,
        color: '666666',
        align: 'center'
      })
    }
    
    // 保存 PPT 文件
    const fileName = `数据仪表盘_${new Date().getTime()}.pptx`
    await pptx.writeFile({ fileName })
    
    return true
  } catch (error) {
    console.error('导出 PPT 失败:', error)
    throw new Error('导出 PPT 失败，请稍后重试')
  }
}
