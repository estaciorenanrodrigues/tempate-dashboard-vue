<template>
  <div>
    <VueApexCharts
      :options="chartOptions"
      :series="series"
      type="area"
      :height="190"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { products } from '@/shared/data/products'

const series = computed(() => 
  products.map((product) => ({
    name: product.name,
    data: product.monthlySales.map((sale) => sale.value),
  }))
)

const chartOptions = computed(() => ({
  chart: {
    type: 'area',
    height: 190,
    toolbar: {
      show: false,
    },
    zoom: {
      enabled: false,
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    curve: 'smooth',
    width: 1,
    fill: {
      opacity: 0.5,
    },
  },
  grid: {
    show: false,
  },
  yaxis: {
    labels: {
      show: true,
      formatter: function (value: number) {
        return 'R$ ' + value.toLocaleString('pt-BR')
      },
    },
  },
  xaxis: {
    labels: {
      show: true,
      rotateAlways: true,
      style: {
        fontSize: '12px',
        fontWeight: 'bold',
      },
    },
    type: 'category',
    categories: products[0].monthlySales.map((sale) => sale.month),
  },
  legend: {
    show: true,
    position: 'right',
    horizontalAlign: 'center',
  },
  tooltip: {
    shared: true,
  },
  responsive: [{
    breakpoint: 1024,
      options: {
        chart: {
          width: "100%",
          height: 250,
        },
        legend: {
          position: "bottom",
        },
      },
    },
  ],
}))
</script>
