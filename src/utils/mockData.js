// 模拟数据生成工具

// 随机延迟函数
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// 随机数生成
export const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

// 生成折线图数据
export const generateLineData = async () => {
  await delay(random(500, 1500))
  const categories = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  const data1 = categories.map(() => random(100, 500))
  const data2 = categories.map(() => random(80, 450))
  
  return {
    categories,
    series: [
      { name: '销售额', data: data1 },
      { name: '利润', data: data2 }
    ]
  }
}

// 生成饼图数据
export const generatePieData = async () => {
  await delay(random(500, 1500))
  const categories = ['产品A', '产品B', '产品C', '产品D', '产品E']
  
  return categories.map(name => ({
    name,
    value: random(1000, 5000)
  }))
}

// 生成柱状图数据
export const generateBarData = async () => {
  await delay(random(500, 1500))
  const categories = ['华东', '华南', '华北', '华西', '华中']
  const data = categories.map(() => random(200, 800))
  
  return {
    categories,
    data
  }
}

// 生成仪表盘数据
export const generateGaugeData = async () => {
  await delay(random(500, 1500))
  
  return {
    value: random(60, 95),
    target: 90
  }
}

// 生成散点图数据
export const generateScatterData = async () => {
  await delay(random(500, 1500))
  const data = Array.from({ length: 50 }, () => [
    random(10, 90),
    random(10, 90),
    random(10, 50)
  ])
  
  return data
}

// 生成雷达图数据
export const generateRadarData = async () => {
  await delay(random(500, 1500))
  const indicators = [
    { name: '市场', max: 100 },
    { name: '产品', max: 100 },
    { name: '价格', max: 100 },
    { name: '渠道', max: 100 },
    { name: '服务', max: 100 }
  ]
  
  return {
    indicators,
    data: [
      { name: '企业A', value: indicators.map(() => random(60, 95)) },
      { name: '企业B', value: indicators.map(() => random(50, 90)) }
    ]
  }
}
