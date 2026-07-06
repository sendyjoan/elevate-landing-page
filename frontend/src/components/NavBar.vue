<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'"
  >
    <div class="container-max flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Logo -->
      <a href="#home" class="flex items-center gap-3 group">
        <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-primary-700 transition-colors">
          <span class="text-white font-black text-lg">E</span>
        </div>
        <div>
          <div :class="['font-black text-lg leading-tight', scrolled ? 'text-primary-800' : 'text-white']">
            Evaluate
          </div>
          <div :class="['text-xs font-medium leading-tight', scrolled ? 'text-gray-400' : 'text-primary-200']">
            powered by SchoolTech
          </div>
        </div>
      </a>

      <!-- Desktop Nav -->
      <ul class="hidden lg:flex items-center gap-8">
        <li v-for="item in navItems" :key="item.href">
          <a
            :href="item.href"
            :class="['text-sm font-medium transition-colors hover:text-primary-400', scrolled ? 'text-gray-600' : 'text-white/90']"
          >{{ item.label }}</a>
        </li>
      </ul>

      <!-- CTA -->
      <div class="hidden lg:flex items-center gap-3">
        <a
          href="#contact"
          :class="['text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300', scrolled ? 'btn-primary' : 'bg-white text-primary-700 hover:bg-primary-50']"
        >
          Mulai Belajar
        </a>
      </div>

      <!-- Hamburger -->
      <button
        @click="menuOpen = !menuOpen"
        class="lg:hidden p-2 rounded-lg"
        :class="scrolled ? 'text-gray-700' : 'text-white'"
      >
        <svg v-if="!menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-down">
      <div v-if="menuOpen" class="lg:hidden bg-white border-t border-gray-100 shadow-xl">
        <ul class="px-4 py-4 space-y-1">
          <li v-for="item in navItems" :key="item.href">
            <a
              :href="item.href"
              @click="menuOpen = false"
              class="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors"
            >{{ item.label }}</a>
          </li>
          <li class="pt-2">
            <a href="#contact" @click="menuOpen = false" class="btn-primary block text-center">
              Mulai Belajar
            </a>
          </li>
        </ul>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const menuOpen = ref(false)

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#programs', label: 'Program' },
  { href: '#clients', label: 'Klien' },
  { href: '#partnership', label: 'Partnership' },
  { href: '#contact', label: 'Kontak' }
]

function handleScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
