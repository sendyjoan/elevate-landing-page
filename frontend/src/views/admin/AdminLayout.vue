<template>
  <div class="flex h-screen bg-gray-100 overflow-hidden">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-50 flex flex-col bg-primary-950 text-white transition-all duration-300 lg:relative lg:translate-x-0',
        sidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:w-64 lg:translate-x-0'
      ]"
    >
      <!-- Logo -->
      <div class="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div class="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
          <span class="text-white font-black text-lg">E</span>
        </div>
        <div>
          <div class="font-black text-sm leading-tight">Evaluate Admin</div>
          <div class="text-primary-400 text-xs">powered by SchoolTech</div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="sidebarOpen = false"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
          :class="isActive(item.to)
            ? 'bg-primary-600 text-white shadow-lg'
            : 'text-primary-300 hover:bg-white/10 hover:text-white'"
        >
          <component :is="'span'" class="text-lg leading-none w-5 text-center flex-shrink-0">{{ item.icon }}</component>
          {{ item.label }}
          <span
            v-if="item.badge && item.badge > 0"
            class="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full"
          >{{ item.badge }}</span>
        </RouterLink>
      </nav>

      <!-- Bottom: user + logout -->
      <div class="px-3 py-4 border-t border-white/10 space-y-2">
        <div class="flex items-center gap-3 px-3 py-2">
          <div class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span class="text-white font-bold text-xs">A</span>
          </div>
          <div>
            <div class="text-white text-sm font-semibold">Administrator</div>
            <div class="text-primary-400 text-xs">admin@evaluate.id</div>
          </div>
        </div>
        <button
          @click="handleLogout"
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-primary-300 hover:bg-red-500/20 hover:text-red-400 transition-all"
        >
          <span class="text-lg leading-none w-5 text-center">🚪</span>
          Keluar
        </button>
        <a
          href="/"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-primary-300 hover:bg-white/10 hover:text-white transition-all"
        >
          <span class="text-lg leading-none w-5 text-center">🌐</span>
          Lihat Landing Page
        </a>
      </div>
    </aside>

    <!-- Overlay (mobile) -->
    <div
      v-if="sidebarOpen"
      @click="sidebarOpen = false"
      class="fixed inset-0 bg-black/50 z-40 lg:hidden"
    ></div>

    <!-- Main content -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <!-- Topbar -->
      <header class="flex items-center gap-4 bg-white border-b border-gray-200 px-4 sm:px-6 h-16 flex-shrink-0">
        <button
          @click="sidebarOpen = !sidebarOpen"
          class="lg:hidden p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div class="flex-1">
          <h1 class="font-bold text-gray-800 text-base">{{ currentPageTitle }}</h1>
        </div>

        <!-- Unread badge -->
        <div v-if="unreadContacts > 0" class="flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-semibold">
          <span class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          {{ unreadContacts }} pesan belum dibaca
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 overflow-y-auto">
        <RouterView @stats-updated="fetchStats" />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '../../composables/useAuth'
import axios from 'axios'

const route = useRoute()
const router = useRouter()
const { logout } = useAuth()

const sidebarOpen = ref(false)
const unreadContacts = ref(0)

const navItems = computed(() => [
  { to: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/admin/bootcamps', icon: '🎓', label: 'Bootcamp & Kelas' },
  { to: '/admin/enrollments', icon: '📋', label: 'Pendaftar' },
  { to: '/admin/contacts', icon: '💬', label: 'Pesan Masuk', badge: unreadContacts.value },
  { to: '/admin/newsletter', icon: '📧', label: 'Newsletter' }
])

const pageTitles = {
  '/admin/dashboard': 'Dashboard',
  '/admin/bootcamps': 'Manajemen Bootcamp & Kelas',
  '/admin/enrollments': 'Pendaftar Program',
  '/admin/contacts': 'Pesan Masuk',
  '/admin/newsletter': 'Subscriber Newsletter'
}
const currentPageTitle = computed(() => pageTitles[route.path] || 'Admin Panel')

function isActive(path) {
  return route.path === path
}

async function fetchStats() {
  try {
    const { data } = await axios.get('/api/admin/stats')
    unreadContacts.value = data.unreadContacts
  } catch { /* ignore */ }
}

function handleLogout() {
  logout()
  router.push('/admin/login')
}

onMounted(fetchStats)
</script>
