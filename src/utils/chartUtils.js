// 生成随机数
export const getRandomValue = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// 生成折线图数据
export const generateLineData = () => {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  return {
    labels: months,
    data: months.map(() => getRandomValue(100, 500))
  }
}

// 生成柱状图数据
export const generateBarData = () => {
  const categories = ['产品A', '产品B', '产品C', '产品D', '产品E']
  return {
    labels: categories,
    data: categories.map(() => getRandomValue(50, 300))
  }
}

// 生成饼图数据
export const generatePieData = () => {
  const items = ['直接访问', '邮件营销', '联盟广告', '视频广告', '搜索引擎']
  return items.map(item => ({
    value: getRandomValue(50, 200),
    name: item
  }))
}

// 生成仪表盘数据
export const generateGaugeData = () => {
  return getRandomValue(30, 95)
}

// 生成雷达图数据
export const generateRadarData = () => {
  const indicators = [
    { name: '销售', max: 100 },
    { name: '管理', max: 100 },
    { name: '技术', max: 100 },
    { name: '客服', max: 100 },
    { name: '研发', max: 100 },
    { name: '市场', max: 100 }
  ]
  return {
    indicators,
    data: indicators.map(() => getRandomValue(40, 90))
  }
}

// 生成散点图数据
export const generateScatterData = () => {
  return Array.from({ length: 50 }, () => [
    getRandomValue(10, 90),
    getRandomValue(10, 90),
    getRandomValue(10, 50)
  ])
}

// 折线图配置
export const getLineChartOption = (data) => {
  return {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.labels
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '销售额',
        type: 'line',
        smooth: true,
        data: data.data,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(54, 162, 235, 0.5)' },
              { offset: 1, color: 'rgba(54, 162, 235, 0.1)' }
            ]
          }
        }
      }
    ]
  }
}

// 柱状图配置
export const getBarChartOption = (data) => {
  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: data.labels
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '销量',
        type: 'bar',
        data: data.data,
        itemStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(255, 99, 132, 0.8)' },
              { offset: 1, color: 'rgba(255, 99, 132, 0.4)' }
            ]
          }
        }
      }
    ]
  }
}

// 饼图配置
export const getPieChartOption = (data) => {
  return {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      top: '5%',
      left: 'center'
    },
    series: [
      {
        name: '访问来源',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: data
      }
    ]
  }
}

// 仪表盘配置
export const getGaugeChartOption = (value) => {
  return {
    series: [
      {
        name: '完成率',
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 100,
        splitNumber: 5,
        axisLine: {
          lineStyle: {
            width: 15,
            color: [
              [0.3, '#67e0e3'],
              [0.7, '#37a2da'],
              [1, '#fd666d']
            ]
          }
        },
        pointer: {
          width: 5
        },
        axisTick: {
          show: false
        },
        splitLine: {
          length: 15,
          lineStyle: {
            width: 2,
            color: '#fff'
          }
        },
        axisLabel: {
          color: '#464646',
          fontSize: 12
        },
        detail: {
          fontSize: 24,
          offsetCenter: [0, '30%'],
          valueAnimation: true,
          formatter: '{value}%',
          color: 'inherit'
        },
        data: [
          {
            value: value
          }
        ]
      }
    ]
  }
}

// 雷达图配置
export const getRadarChartOption = (data) => {
  return {
    tooltip: {},
    radar: {
      indicator: data.indicators
    },
    series: [
      {
        name: '部门绩效',
        type: 'radar',
        data: [
          {
            value: data.data,
            name: '2024年'
          }
        ]
      }
    ]
  }
}

// 散点图配置
export const getScatterChartOption = (data) => {
  return {
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        const value = params.value
        return `
          <div>X: ${value[0]}</div>
          <div>Y: ${value[1]}</div>
          <div>大小: ${value[2]}</div>
        `
      }
    },
    xAxis: {
      type: 'value',
      name: 'X轴',
      splitLine: {
        lineStyle: {
          type: 'dashed'
        }
      }
    },
    yAxis: {
      type: 'value',
      name: 'Y轴',
      splitLine: {
        lineStyle: {
          type: 'dashed'
        }
      }
    },
    series: [
      {
        name: '数据分布',
        type: 'scatter',
        data: data,
        itemStyle: {
          color: (params) => {
            const value = Array.isArray(params.value) ? params.value[2] : params.value
            if (value < 20) return '#67e0e3'
            if (value < 35) return '#37a2da'
            return '#fd666d'
          }
        },
        symbolSize: (params) => {
          const value = Array.isArray(params.value) ? params.value[2] : params.value
          return Math.max(10, Math.min(value, 50))
        }
      }
    ]
  }
}
