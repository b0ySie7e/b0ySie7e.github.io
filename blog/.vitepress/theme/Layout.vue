<script setup>
import DefaultTheme from 'vitepress/theme'
import { ref, onMounted, watch } from 'vue'
import PagefindSearch from '../components/PagefindSearch.vue'

const { Layout } = DefaultTheme

const sidebarCollapsed = ref(false)

onMounted(() => {
  sidebarCollapsed.value = localStorage.getItem('vp-sidebar-collapsed') === '1'
  document.documentElement.classList.toggle('sidebar-collapsed', sidebarCollapsed.value)
})

watch(sidebarCollapsed, (value) => {
  document.documentElement.classList.toggle('sidebar-collapsed', value)
  localStorage.setItem('vp-sidebar-collapsed', value ? '1' : '0')
})

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}
</script>

<template>
  <button
    class="sidebar-toggle-btn"
    type="button"
    @click="toggleSidebar"
    :title="sidebarCollapsed ? 'Mostrar barra lateral' : 'Ocultar barra lateral'"
  >
    <svg v-if="sidebarCollapsed" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="M14 9l3 3-3 3"/></svg>
    <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="M17 9l-3 3 3 3"/></svg>
  </button>
  <Layout>
    <template #nav-bar-content-before>
      <div style="flex: 1" />
      <div style="position: relative;">
        <PagefindSearch />
      </div>
    </template>
  </Layout>
</template>
