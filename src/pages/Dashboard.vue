<template>
  <div>
    <div class="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-1 sm:grid-cols-1 gap-6 mb-6">
      <Card
        title="Resumo de Vendas"
        :subtitle="formatCurrency(salesSummary.totalSales)"
        color="bg-green-500"
        class-title="text-white"
        class-subtitle="text-white"
      />
      <Card
        title="Produtos Mais Vendidos"
        :subtitle="salesSummary.bestSellingProduct.name"
        color="bg-orange-500"
        class-title="text-white"
        class-subtitle="text-white"
      />
      <Card
        title="Mês com Maior Vendas"
        :subtitle="monthlySalesData.months[monthlySalesData.months.length - 1]"
        color="bg-yellow-500"
        class-title="text-white"
        class-subtitle="text-white"
      />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
      <div class="md:col-span-5">
        <Card title="Vendas por categoria">
          <SimpleDonutCharts />
        </Card>
      </div>
      <div class="md:col-span-7">
        <Card title="Período de vendas por categoria">
          <ColumnCharts />
        </Card>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-6">
      <Card title="Período de vendas por categoria">
        <LineCharts />
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">

import { computed } from 'vue'
import Card from '@/components/card/Card.vue'
import SimpleDonutCharts from '@/components/graphics/SimpleDonutCharts.vue'
import ColumnCharts from '@/components/graphics/ColumnCharts.vue'
import LineCharts from '@/components/graphics/LineCharts.vue'
import { getSalesSummary, getMonthlySalesData } from '@/shared/data/products'
import { formatCurrency } from '@/shared/utils'

const salesSummary = computed(() => getSalesSummary())
const monthlySalesData = computed(() => getMonthlySalesData())

</script>
