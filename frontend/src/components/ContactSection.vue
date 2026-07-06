<template>
  <section id="contact" class="section-padding bg-white">
    <div class="container-max">
      <div class="grid lg:grid-cols-2 gap-16 items-start">
        <!-- Left: Info -->
        <div>
          <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-widest mb-3">Kontak Kami</span>
          <h2 class="section-title">Mari Mulai Perjalananmu</h2>
          <p class="text-gray-500 leading-relaxed mb-8">
            Punya pertanyaan tentang program kami? Tim kami siap membantu kamu menemukan program yang paling sesuai dengan tujuan karirmu.
          </p>

          <div class="space-y-5 mb-10">
            <div v-for="info in contactInfo" :key="info.label" class="flex items-start gap-4">
              <div :class="`w-12 h-12 ${info.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0`">
                <span class="text-xl">{{ info.icon }}</span>
              </div>
              <div>
                <div class="font-semibold text-gray-800 text-sm">{{ info.label }}</div>
                <div class="text-gray-500 text-sm mt-0.5">{{ info.value }}</div>
              </div>
            </div>
          </div>

          <div>
            <div class="text-sm font-semibold text-gray-600 mb-3">Ikuti Kami</div>
            <div class="flex gap-3">
              <a v-for="social in socials" :key="social.name" :href="social.href"
                :class="`w-10 h-10 ${social.color} rounded-xl flex items-center justify-center text-white hover:opacity-90 transition-opacity`">
                <span class="text-sm font-bold">{{ social.initial }}</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Right: Form -->
        <div class="bg-gray-50 rounded-3xl p-8 border border-gray-100">
          <h3 class="text-xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>

          <form @submit.prevent="submit" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap *</label>
                <input v-model="form.name" type="text" placeholder="John Doe" required class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-sm transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                <input v-model="form.email" type="email" placeholder="john@email.com" required class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-sm transition-all" />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Nomor WhatsApp</label>
              <input v-model="form.phone" type="tel" placeholder="+62 812 3456 7890" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-sm transition-all" />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Program yang Diminati</label>
              <select v-model="form.program" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-sm text-gray-600 transition-all">
                <option value="">Pilih program...</option>
                <option v-for="b in bootcamps" :key="b.id" :value="b.title">{{ b.title }}</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Pesan *</label>
              <textarea v-model="form.message" rows="4" placeholder="Ceritakan tujuan karirmu atau pertanyaanmu..." required class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-sm resize-none transition-all"></textarea>
            </div>

            <button type="submit" :disabled="loading" class="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
              <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              {{ loading ? 'Mengirim...' : 'Kirim Pesan' }}
            </button>

            <transition name="fade">
              <div v-if="submitted" class="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center gap-3">
                <svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <p class="text-green-700 text-sm font-medium">Pesan berhasil dikirim! Tim kami akan menghubungi kamu segera.</p>
              </div>
            </transition>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useContactForm } from '../application/composables/useContactForm.js'
import { useBootcamps }   from '../application/composables/useBootcamps.js'

const { form, loading, submitted, submit } = useContactForm()
const { bootcamps } = useBootcamps()

const contactInfo = [
  { icon: '📍', iconBg: 'bg-blue-100',   label: 'Alamat',           value: 'Jl. Sudirman No. 12, Jakarta Pusat, DKI Jakarta 10220' },
  { icon: '📧', iconBg: 'bg-purple-100', label: 'Email',            value: 'hello@evaluate.schooltech.id' },
  { icon: '📱', iconBg: 'bg-green-100',  label: 'WhatsApp',         value: '+62 812 3456 7890' },
  { icon: '🕒', iconBg: 'bg-yellow-100', label: 'Jam Operasional',  value: 'Senin – Jumat, 09:00 – 18:00 WIB' },
]

const socials = [
  { name: 'Instagram', initial: 'IG', href: '#', color: 'bg-gradient-to-br from-pink-500 to-purple-600' },
  { name: 'LinkedIn',  initial: 'in', href: '#', color: 'bg-blue-600' },
  { name: 'YouTube',   initial: 'YT', href: '#', color: 'bg-red-600' },
  { name: 'TikTok',    initial: 'TK', href: '#', color: 'bg-gray-900' },
]
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
