<template>
  <section id="programs" class="section-padding bg-gray-50">
    <div class="container-max">
      <div class="text-center mb-14">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-widest mb-3">Program Unggulan</span>
        <h2 class="section-title">Pilih Jalur Karirmu</h2>
        <p class="section-subtitle">
          Program dirancang khusus untuk mempersiapkan kamu menghadapi dunia kerja digital yang kompetitif.
        </p>
      </div>

      <div class="flex justify-center gap-3 mb-10 flex-wrap">
        <button
          v-for="tab in availableTabs"
          :key="tab"
          @click="activeTab = tab"
          :class="['px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300', activeTab === tab ? 'bg-primary-600 text-white shadow-lg' : 'bg-white text-gray-500 hover:text-primary-600 border border-gray-200']"
        >{{ tab }}</button>
      </div>

      <div v-if="loading" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="i in 6" :key="i" class="bg-white rounded-2xl p-6 animate-pulse">
          <div class="flex items-start justify-between mb-4">
            <div class="w-12 h-12 bg-gray-200 rounded-2xl"></div>
            <div class="w-20 h-6 bg-gray-200 rounded-full"></div>
          </div>
          <div class="h-5 bg-gray-200 rounded mb-2 w-3/4"></div>
          <div class="h-4 bg-gray-100 rounded mb-1"></div>
          <div class="h-4 bg-gray-100 rounded w-5/6"></div>
        </div>
      </div>

      <div v-else-if="filteredPrograms.length === 0" class="text-center py-16 text-gray-400">
        <div class="text-5xl mb-4">🎓</div>
        <p class="text-lg font-medium">Belum ada program tersedia.</p>
      </div>

      <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="program in filteredPrograms"
          :key="program.id"
          class="card group cursor-pointer hover:-translate-y-1 transition-all duration-300"
        >
          <div class="flex items-start justify-between mb-4">
            <div :class="`w-12 h-12 ${program.type === 'Bootcamp' ? 'bg-blue-100' : 'bg-green-100'} rounded-2xl flex items-center justify-center text-2xl`">
              {{ program.type === 'Bootcamp' ? '💻' : '🎓' }}
            </div>
            <span :class="`text-xs font-bold px-3 py-1 rounded-full ${program.type === 'Bootcamp' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`">
              {{ program.type }}
            </span>
          </div>

          <h3 class="text-lg font-bold text-gray-900 mb-2">{{ program.title }}</h3>
          <p v-if="program.description" class="text-gray-500 text-sm mb-4 leading-relaxed">{{ program.description }}</p>

          <div class="space-y-2 mb-5">
            <div v-if="program.duration" class="flex items-center gap-2 text-sm text-gray-500">
              <svg class="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ program.duration }}
            </div>
            <div v-if="program.level" class="flex items-center gap-2 text-sm text-gray-500">
              <svg class="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {{ program.level }}
            </div>
            <div v-if="program.start_date" class="flex items-center gap-2 text-sm text-gray-500">
              <svg class="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {{ formatDate(program.start_date) }} – {{ formatDate(program.end_date) }}
            </div>
          </div>

          <div class="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <div class="text-xs text-gray-400">Mulai dari</div>
              <div class="text-primary-700 font-bold">{{ formatPrice(program.price) }}</div>
            </div>
            <button @click="$emit('enroll', program)" class="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">
              Daftar →
            </button>
          </div>
        </div>
      </div>

      <div class="text-center mt-10">
        <a href="#contact" class="btn-primary inline-block">Konsultasi Program Gratis</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useBootcamps } from '../application/composables/useBootcamps.js'
import { formatPrice, formatDate } from '../domain/models/bootcamp.js'

defineEmits(['enroll'])

const { bootcamps: programs, loading } = useBootcamps()
const activeTab = ref('Semua')

const availableTabs = computed(() => {
  const types = [...new Set(programs.value.map(p => p.type))]
  return ['Semua', ...types]
})

const filteredPrograms = computed(() => {
  if (activeTab.value === 'Semua') return programs.value
  return programs.value.filter(p => p.type === activeTab.value)
})
</script>
