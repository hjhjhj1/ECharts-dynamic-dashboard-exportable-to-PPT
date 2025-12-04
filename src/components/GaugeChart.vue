<template>
  <BaseChart
    title="销售目标完成率"
    :chart-option="chartOption"
    :on-data-refresh="loadData"
    @chart-ready="handleChartReady"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseChart from './BaseChart.vue'
import { generateGaugeData } from '../utils/mockData'

const chartData = ref({
  value: 0,
  target: 90
})

const chartInstance = ref(null)

const chartOption = computed(() => ({
  tooltip: {
    formatter: '{a} <br/>{b} : {c}%'
  },
  series: [
    {
      name: '完成率',
      type: 'gauge',
      progress: {
        show: true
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
          value: chartData.value.value,
          name: '销售目标完成率'
        }
      ],
      axisLine: {
        lineStyle: {
          width: 30
        }
      },
      axisTick: {
        distance: -45,
        splitNumber: 10,
        lineStyle: {
          width: 2,
          color: '#999'
        }
      },
      splitLine: {
        distance: -52,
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
      pointer: {
        show: false
      }
    }
  ]
}))

const loadData = async () => {
  const data = await generateGaugeData()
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
