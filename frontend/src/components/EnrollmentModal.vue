<template>
  <transition name="modal">
    <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="close"></div>

      <div class="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div class="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-5">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold text-white">Daftar Program</h3>
              <p class="text-primary-200 text-sm mt-0.5">Isi data diri kamu untuk mendaftar</p>
            </div>
            <button @click="close" class="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <form @submit.prevent="submit" class="p-6 space-y-4">
          <div v-if="selectedBootcamp" class="bg-primary-50 border border-primary-100 rounded-2xl px-4 py-3 flex items-center gap-3">
            <div class="w-9 h-9 bg-primary-100 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
              {{ selectedBootcamp.type === 'Bootcamp' ? '💻' : '🎓' }}
            </div>
            <div class="min-w-0">
              <div class="text-sm font-bold text-primary-800 truncate">{{ selectedBootcamp.title }}</div>
              <div class="text-xs text-primary-500 mt-0.5">{{ selectedBootcamp.type }} · {{ selectedBootcamp.duration }}</div>
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nama Lengkap *</label>
            <input v-model="form.name" type="text" placeholder="John Doe" required class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm transition-all" />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Email Aktif *</label>
            <input v-model="form.email" type="email" placeholder="john@email.com" required class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm transition-all" />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nomor Telepon *</label>
            <input v-model="form.phone" type="tel" placeholder="+62 812 3456 7890" required class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm transition-all" />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Program yang Dipilih *</label>
            <select v-model="form.bootcamp_id" required class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-sm text-gray-700 transition-all">
              <option value="">Pilih program...</option>
              <option v-for="b in bootcamps" :key="b.id" :value="b.id">{{ b.title }}</option>
            </select>
          </div>

          <div class="flex gap-3 pt-1">
            <button type="button" @click="close" class="flex-1 px-4 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm">
              Batal
            </button>
            <button type="submit" :disabled="loading" class="flex-1 btn-primary text-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
              <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              {{ loading ? 'Mendaftarkan...' : 'Daftar Sekarang' }}
            </button>
          </div>

          <transition name="fade">
            <div v-if="submitted" class="bg-green-50 border border-green-200 rounded-2xl px-4 py-4 flex items-start gap-3">
              <svg class="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <div>
                <p class="text-green-800 font-semibold text-sm">Pendaftaran Berhasil!</p>
                <p class="text-green-600 text-xs mt-0.5">Tim kami akan menghubungi kamu via email atau telepon.</p>
              </div>
            </div>
          </transition>
        </form>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useEnrollmentForm } from '../application/composables/useEnrollmentForm.js'

const props = defineProps({
  modelValue:    { type: Boolean, default: false },
  bootcamps:     { type: Array,   default: () => [] },
  preselectedId: { type: Number,  default: null },
})

const emit = defineEmits(['update:modelValue'])

const preselectedRef = computed(() => props.preselectedId)

const { form, loading, submitted, submit, reset } = useEnrollmentForm({
  preselectedId: preselectedRef,
  onSuccess: close,
})

const selectedBootcamp = computed(() => {
  if (!form.bootcamp_id) return null
  return props.bootcamps.find(b => b.id === Number(form.bootcamp_id)) || null
})

watch(() => props.modelValue, (open) => {
  if (!open) reset()
})

function close() {
  emit('update:modelValue', false)
}
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.25s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
