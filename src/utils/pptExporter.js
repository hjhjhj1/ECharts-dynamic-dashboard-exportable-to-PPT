import pptxgen from 'pptxgenjs'

// 将 HTML 元素转换为 Base64 图片
export const elementToBase64 = async (element, width = 800, height = 450) => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    canvas.width = width
    canvas.height = height

    // 创建临时元素用于克隆和样式处理
    const tempElement = element.cloneNode(true)
    tempElement.style.position = 'fixed'
    tempElement.style.top = '-10000px'
    tempElement.style.left = '-10000px'
    tempElement.style.width = `${width}px`
    tempElement.style.height = `${height}px`
    document.body.appendChild(tempElement)

    // 使用 html2canvas 类似的逻辑，这里简化处理
    // 注意：实际生产环境建议使用 html2canvas 库
    setTimeout(() => {
      // 简单的截图模拟，实际项目中需要使用 html2canvas
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height)
        const dataUrl = canvas.toDataURL('image/png')
        document.body.removeChild(tempElement)
        resolve(dataUrl)
      }
      img.onerror = () => {
        document.body.removeChild(tempElement)
        reject(new Error('Failed to convert element to image'))
      }

      // 这里使用占位图，实际项目中需要集成 html2canvas
      img.src = 'data:image/svg+xml;base64,' + btoa(`
        <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
          <rect width="${width}" height="${height}" fill="#f5f7fa"/>
          <text x="${width/2}" y="${height/2}" font-size="24" fill="#999" text-anchor="middle">图表截图</text>
        </svg>
      `)
    }, 100)
  })
}

// 导出 PPT
export const exportToPPT = async (chartElements, titles) => {
  const pptx = new pptxgen()

  for (let i = 0; i < chartElements.length; i++) {
    const element = chartElements[i]
    const title = titles[i]

    try {
      // 转换图表为图片
      const imageData = await elementToBase64(element, 960, 540)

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
        color: '333333',
        valign: 'middle',
        align: 'center'
      })

      // 添加图表图片
      slide.addImage({
        data: imageData,
        x: 0.5,
        y: 1.5,
        w: 9,
        h: 5
      })

    } catch (error) {
      console.error(`Failed to process chart ${i + 1}:`, error)
    }
  }

  // 保存 PPT
  pptx.writeFile({ fileName: `ECharts仪表盘_${new Date().toISOString().slice(0, 10)}.pptx` })
}

// 改进的导出函数，使用 canvas 直接渲染 ECharts
export const exportChartsToPPT = async (chartInstances, titles) => {
  const pptx = new pptxgen()

  for (let i = 0; i < chartInstances.length; i++) {
    const chart = chartInstances[i]
    const title = titles[i] || `图表 ${i + 1}`

    console.log(`正在处理图表: ${title}`)

    // 使用 ECharts 的 getDataURL 方法直接获取图表图片
    const imageData = await new Promise((resolve, reject) => {
      chart.getDataURL({
        pixelRatio: 2,
        backgroundColor: '#fff',
        excludeComponents: ['toolbox']
      }, (base64) => {
        if (base64) {
          console.log(`成功获取图表 ${title} 的图片数据`)
          resolve(base64)
        } else {
          reject(new Error(`获取图表 ${title} 图片失败`))
        }
      })
    })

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
      color: '333333',
      valign: 'middle',
      align: 'center'
    })

    // 添加图表图片
    slide.addImage({
      data: base64Data,
      x: 0.5,
      y: 1.5,
      w: 9,
      h: 5
    })

    console.log(`图表 ${title} 已添加到幻灯片`)
  }

  console.log('开始导出 PPT 文件...')
  // 保存 PPT
  await pptx.writeFile({ fileName: `ECharts仪表盘_${new Date().toISOString().slice(0, 10)}.pptx` })
  console.log('PPT 导出完成')
}
