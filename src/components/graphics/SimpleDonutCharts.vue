<template>
  <div>
    <VueApexCharts
      :options="chartOptions"
      :series="series"
      type="pie"
      :height="212"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import VueApexCharts from "vue3-apexcharts";
import { products } from "@/shared/data/products";

const series = computed(() => products.map((product) => product.totalSales));

const chartOptions = computed(() => ({
  chart: {
    height: 212,
    type: "pie",
  },
  labels: products.map((product) => product.category),
  dataLabels: {
    enabled: true,
  },
  legend: {
    show: true,
    position: "right",
  },
  responsive: [
    {
      breakpoint: 1024,
      options: {
        chart: {
          width: "100%",
        },
        legend: {
          position: "bottom",
        },
      },
    },
  ],
}));
</script>
