<template>
  <div id="app">
    <Navbar @toggle-drawer="handleDrawerToggle" />
    
    <div class="flex mt-16">
      <aside 
        :class="[
          'transition-all duration-300 ease-in-out',
          open && !isMobile ? 'w-60' : 'w-0',
          'flex-shrink-0 relative z-10'
        ]"
      >
        <Sidebar
          :open="open"
          :is-mobile="isMobile"
          @toggle-drawer="handleDrawerToggle"
          @navigate="handleNavigation"
        />
      </aside>
      
      <main class="flex-grow p-6 w-full">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Navbar from './components/navbar/Navbar.vue'
import Sidebar from './components/sidebar/Sidebar.vue'

const router = useRouter()
const route = useRoute()

const open = ref(true)
const isMobile = ref(false)

const handleDrawerToggle = () => {
  open.value = !open.value
}

const handleNavigation = (path: string) => {
  router.push(path)
  if (isMobile.value) {
    open.value = false
  }
}

const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
  if (isMobile.value) {
    open.value = false
  } else {
    open.value = true
  }
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})
</script>
