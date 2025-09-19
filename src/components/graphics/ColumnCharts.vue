<template>
  <div>
    <VueApexCharts
      :options="chartOptions"
      :series="series"
      type="bar"
      :height="200"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { products } from '@/shared/data/products'

const series = computed(() => 
  products.map((product) => ({
    name: product.category,
    data: product.monthlySales.map((sale) => sale.value),
  }))
)

const chartOptions = computed(() => ({
  chart: {
    type: 'bar',
    height: 200,
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: '55%',
      borderRadius: 5,
      borderRadiusApplication: 'end',
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    show: true,
    width: 2,
    colors: ['transparent'],
  },
  xaxis: {
    categories: products[0].monthlySales.map((sale) => sale.month),
  },
  yaxis: {
    title: {},
  },
  fill: {
    opacity: 1,
  },
  legend: {
    show: true,
    position: 'right',
    horizontalAlign: 'center',
  },
  responsive: [{
    breakpoint: 1024,
    options: {
      chart: {
        width: "100%"
      },
      legend: {
        position: 'bottom'
      }
    }
  }]
}))
</script>
