<template>
  <BaseChart
    title="价格与销量关系"
    :chart-option="chartOption"
    :on-data-refresh="loadData"
    @chart-ready="handleChartReady"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseChart from './BaseChart.vue'
import * as echarts from 'echarts'
import { generateScatterData } from '../utils/mockData'

const chartData = ref([])
const chartInstance = ref(null)

const chartOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    }
  },
  legend: {
    data: ['产品数据'],
    top: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'value',
      scale: true,
      name: '价格',
      max: 100,
      min: 0,
      axisLabel: {
        formatter: '{value} 元'
      }
    }
  ],
  yAxis: [
    {
      type: 'value',
      scale: true,
      name: '销量',
      max: 100,
      min: 0,
      axisLabel: {
        formatter: '{value} 件'
      }
    }
  ],
  series: [
    {
      name: '产品数据',
      type: 'scatter',
      data: chartData.value,
      symbolSize: function (data) {
        return Math.sqrt(data[2]) * 5
      },
      label: {
        show: false,
        formatter: function (params) {
          return params.value[3]
        }
      },
      itemStyle: {
        color: new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
          { offset: 0, color: 'rgb(251, 114, 153)' },
          { offset: 1, color: 'rgb(204, 43, 94)' }
        ])
      }
    }
  ]
}))

const loadData = async () => {
  const data = await generateScatterData()
  chartData.value = data
}

const handleChartReady = (chart) => {
  chartInstance.value = chart
}

// 暴露获取图表实例的方法
defineExpose({
  getChartInstance: () => chartInstance.value
})
</script>
