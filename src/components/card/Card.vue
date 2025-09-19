<template>
  <div :class="[ 'rounded-lg shadow-md p-6 w-full', color || 'bg-white' ]">
    <h3 
      :class="[
        'text-md  text-left py-1 px-1',
        classTitle || 'text-black'
      ]"
    >
      {{ props?.title }}
    </h3>
    <p 
      v-if="subtitle"
      :class="[
        'text-2xl font-bold text-left py-1 px-1',
        classSubtitle || 'text-black'
      ]"
    >{{ props?.subtitle}}
    </p>
    <div v-if="$slots.default" class="mt-4">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { CardInterface } from '@/shared/types'

const props = defineProps<CardInterface>()

</script>
