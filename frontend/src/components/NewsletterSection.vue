<template>
  <section class="py-20 bg-gradient-to-r from-primary-700 via-primary-600 to-primary-800 relative overflow-hidden">
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 left-1/4 w-48 h-48 bg-primary-400/10 rounded-full blur-3xl"></div>
    </div>

    <div class="container-max px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="max-w-2xl mx-auto text-center">
        <div class="w-16 h-16 bg-white/10 backdrop-blur border border-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <h2 class="text-3xl sm:text-4xl font-black text-white mb-3">Dapatkan Update Terbaru</h2>
        <p class="text-primary-100 mb-8 leading-relaxed">
          Daftarkan email kamu dan jadilah yang pertama mendapatkan informasi program baru, tips karir, dan penawaran eksklusif dari Evaluate.
        </p>

        <form @submit.prevent="submit" class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input v-model="email" type="email" placeholder="Masukkan email kamu..." required
            class="flex-1 px-5 py-4 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm" />
          <button type="submit" :disabled="loading"
            class="px-7 py-4 bg-white text-primary-700 font-bold rounded-full hover:bg-primary-50 transition-all duration-300 shadow-lg text-sm whitespace-nowrap disabled:opacity-70 flex items-center gap-2 justify-center">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
            {{ loading ? 'Mendaftarkan...' : 'Daftar Sekarang' }}
          </button>
        </form>

        <transition name="fade">
          <p v-if="subscribed" class="mt-4 text-green-300 font-medium text-sm flex items-center justify-center gap-2">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            Berhasil! Kamu sudah terdaftar dalam newsletter kami.
          </p>
        </transition>

        <p class="text-primary-300 text-xs mt-4">Kami menghormati privasimu. Kamu bisa berhenti berlangganan kapan saja.</p>

        <div class="flex items-center justify-center gap-2 mt-6 text-primary-200 text-sm">
          <div class="flex -space-x-2">
            <div v-for="i in 4" :key="i" :class="`w-7 h-7 rounded-full border-2 border-primary-600 bg-primary-${(i * 100) + 300} flex items-center justify-center text-white text-xs font-bold`">
              {{ String.fromCharCode(64 + i) }}
            </div>
          </div>
          <span>Bergabung dengan <strong class="text-white">2.000+</strong> subscriber</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useNewsletterForm } from '../application/composables/useNewsletterForm.js'

const { email, loading, subscribed, submit } = useNewsletterForm()
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
