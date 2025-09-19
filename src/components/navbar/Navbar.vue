<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-blue-600 shadow-lg">
    <div class="flex items-center justify-between px-4 py-3">
      <div class="flex items-center">
        <button
          @click="$emit('toggle-drawer')"
          class="text-white hover:bg-blue-700 p-2 rounded-md transition-colors duration-200 mr-2"
          aria-label="Abrir menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
        <h1 class="text-xl font-semibold text-white">
          Dashboard Vue
        </h1>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
defineEmits<{
  'toggle-drawer': []
}>()
</script>
