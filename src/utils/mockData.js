// 模拟数据生成工具

// 随机延迟函数
function randomDelay() {
  return Math.random() * 1000 + 500; // 0.5-1.5秒
}

// 生成随机数据点
function generateRandomValue(min = 0, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 折线图数据
function generateLineChartData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const categories = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
      const data = categories.map(() => generateRandomValue(20, 80));

      resolve({
        xAxis: {
          type: 'category',
          data: categories
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            data: data,
            type: 'line',
            smooth: true,
            itemStyle: {
              color: '#5470c6'
            },
            areaStyle: {
              color: 'rgba(84, 112, 198, 0.2)'
            }
          }
        ]
      });
    }, randomDelay());
  });
}

// 饼图数据
function generatePieChartData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = [
        { value: generateRandomValue(10, 40), name: '产品A' },
        { value: generateRandomValue(10, 40), name: '产品B' },
        { value: generateRandomValue(10, 40), name: '产品C' },
        { value: generateRandomValue(10, 40), name: '产品D' },
        { value: generateRandomValue(10, 40), name: '产品E' }
      ];

      resolve({
        series: [
          {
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
                fontSize: 20,
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: data
          }
        ]
      });
    }, randomDelay());
  });
}

// 柱状图数据
function generateBarChartData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const categories = ['一月', '二月', '三月', '四月', '五月', '六月'];
      const data = categories.map(() => generateRandomValue(30, 90));

      resolve({
        xAxis: {
          type: 'category',
          data: categories
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            data: data,
            type: 'bar',
            itemStyle: {
              color: '#667eea'
            }
          }
        ]
      });
    }, randomDelay());
  });
}

// 仪表盘数据
function generateGaugeChartData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const value = generateRandomValue(50, 95);

      resolve({
        series: [
          {
            type: 'gauge',
            startAngle: 180,
            endAngle: 0,
            min: 0,
            max: 100,
            splitNumber: 10,
            itemStyle: {
              color: '#5470c6'
            },
            progress: {
              show: true,
              width: 18
            },
            pointer: {
              show: false
            },
            axisLine: {
              lineStyle: {
                width: 18
              }
            },
            axisTick: {
              distance: -28,
              splitNumber: 5,
              lineStyle: {
                width: 2,
                color: '#999'
              }
            },
            splitLine: {
              distance: -35,
              length: 14,
              lineStyle: {
                width: 3,
                color: '#999'
              }
            },
            axisLabel: {
              distance: -20,
              color: '#999',
              fontSize: 12
            },
            anchor: {
              show: false
            },
            title: {
              show: false
            },
            detail: {
              valueAnimation: true,
              width: '60%',
              lineHeight: 40,
              borderRadius: 8,
              offsetCenter: [0, '-15%'],
              fontSize: 32,
              fontWeight: 'bolder',
              formatter: '{value}%',
              color: 'inherit'
            },
            data: [
              {
                value: value,
                name: '完成率'
              }
            ]
          }
        ]
      });
    }, randomDelay());
  });
}

// 散点图数据
function generateScatterChartData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = [];
      for (let i = 0; i < 50; i++) {
        data.push([
          Math.random() * 100,
          Math.random() * 100,
          Math.random() * 50 + 10
        ]);
      }

      resolve({
        xAxis: {
          type: 'value',
          min: 0,
          max: 100
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: 100
        },
        series: [
          {
            type: 'scatter',
            data: data,
            symbolSize: function (val) {
              return val[2];
            },
            itemStyle: {
              color: 'rgba(255, 111, 97, 0.8)'
            }
          }
        ]
      });
    }, randomDelay());
  });
}

// 雷达图数据
function generateRadarChartData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const indicators = [
        { name: '销售', max: 100 },
        { name: '市场', max: 100 },
        { name: '运营', max: 100 },
        { name: '财务', max: 100 },
        { name: '技术', max: 100 },
        { name: '产品', max: 100 }
      ];

      resolve({
        radar: {
          indicator: indicators,
          radius: '70%'
        },
        series: [
          {
            name: '部门绩效',
            type: 'radar',
            data: [
              {
                value: indicators.map(() => generateRandomValue(60, 95)),
                name: '2024年'
              }
            ],
            areaStyle: {
              color: 'rgba(84, 112, 198, 0.3)'
            },
            itemStyle: {
              color: '#5470c6'
            },
            lineStyle: {
              color: '#5470c6'
            }
          }
        ]
      });
    }, randomDelay());
  });
}

export {
  generateLineChartData,
  generatePieChartData,
  generateBarChartData,
  generateGaugeChartData,
  generateScatterChartData,
  generateRadarChartData
};
