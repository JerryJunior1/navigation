<script setup>
import AppHeader from './components/AppHeader.vue';
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/components/DefaultLayout.vue'
import AuthLayout from '@/components/AuthLayout.vue'

const route = useRoute()

const layout = computed(() => {
  return route.meta.layout === 'auth' ? AuthLayout : DefaultLayout
})


</script>

<template>
  <div class="container">
    <AppHeader></AppHeader>
    <component :is="layout">
    <RouterView v-slot="{ Component }"  :key="$route.fullPath">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </RouterView>
    </component>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.container {
  font-family: 'Arial', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* justify-content: center; */
  height: 100vh;
  background-color: #f4f4f9;
}




router-view {
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 80%;
  max-width: 800px;
}
</style>
