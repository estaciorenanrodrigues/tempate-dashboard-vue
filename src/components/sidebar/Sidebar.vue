<template>
  <div
    v-if="props?.open"
    :class="[
      'fixed top-16 left-0 h-[calc(100vh-4rem)] bg-white shadow-lg border-r border-gray-200 transition-all duration-300 ease-in-out',
      props?.isMobile ? 'w-64' : 'w-60',
    ]"
  >
    <div class="p-4">
      <nav>
        <ul class="space-y-2">
          <li v-for="item in menuItems" :key="item?.text">
            <button
              @click="handleNavigation(item?.path)"
              :class="[
                'w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors duration-200',
                isActive(item?.path)
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100',
              ]"
            >
              <component :is="item?.icon" class="w-5 h-5 mr-3" />
              <span>{{ item?.text }}</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { MenuItemInterface, SidebarPropsInterface } from "@/shared/types";

const route = useRoute();
const props = defineProps<SidebarPropsInterface>();

const emit = defineEmits<{
  "toggle-drawer": [];
  navigate: [path: string];
}>();

const menuItems: MenuItemInterface[] = [
  {
    text: "Dashboard",
    path: "/dashboard",
    icon: "svg",
  },
];

const isActive = (path: string) => {
  return route.path === path;
};

const handleNavigation = (path: string) => {
  emit("navigate", path);
};
</script>
