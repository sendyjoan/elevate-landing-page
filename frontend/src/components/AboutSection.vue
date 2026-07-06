<template>
  <section id="about" class="section-padding bg-white">
    <div class="container-max">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Left: Visual -->
        <div class="relative">
          <div class="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl p-10 relative overflow-hidden">
            <!-- Decorative circles -->
            <div class="absolute top-0 right-0 w-48 h-48 bg-primary-200/40 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div class="absolute bottom-0 left-0 w-32 h-32 bg-primary-300/30 rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <!-- Brand logo large -->
            <div class="relative z-10 text-center mb-8">
              <div class="w-24 h-24 bg-primary-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl mb-4">
                <span class="text-white font-black text-4xl">E</span>
              </div>
              <div class="text-primary-800 font-black text-2xl">Evaluate</div>
              <div class="text-primary-500 text-sm font-medium">powered by SchoolTech</div>
            </div>

            <!-- Mission pills -->
            <div class="relative z-10 space-y-3">
              <div v-for="value in coreValues" :key="value.title" class="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                <div :class="`w-10 h-10 ${value.color} rounded-xl flex items-center justify-center flex-shrink-0`">
                  <component :is="'span'" class="text-lg">{{ value.icon }}</component>
                </div>
                <div>
                  <div class="font-semibold text-gray-800 text-sm">{{ value.title }}</div>
                  <div class="text-gray-400 text-xs">{{ value.desc }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Content -->
        <div class="space-y-6">
          <div>
            <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-widest mb-3">Tentang Kami</span>
            <h2 class="section-title">
              Kami Hadir untuk
              <span class="text-primary-600"> Mencetak Talenta</span> Digital Indonesia
            </h2>
            <p class="text-gray-500 leading-relaxed mt-4">
              <strong>Evaluate</strong> adalah anak perusahaan dari
              <a href="https://schooltechindonesia.com" target="_blank" class="text-primary-600 font-semibold hover:underline">SchoolTech Indonesia</a>
              yang bergerak di bidang pengembangan skill profesional. Kami percaya bahwa setiap individu memiliki potensi luar biasa yang perlu dikembangkan dengan pendekatan yang tepat.
            </p>
            <p class="text-gray-500 leading-relaxed mt-3">
              Melalui program bootcamp intensif dan online course yang terstruktur, kami membantu ribuan peserta untuk meningkatkan kompetensi digital mereka dan meraih karir impian di industri teknologi.
            </p>
          </div>

          <!-- Stats row -->
          <div class="grid grid-cols-2 gap-4">
            <div v-for="stat in stats" :key="stat.label" class="bg-primary-50 rounded-2xl p-5 text-center">
              <div class="text-3xl font-black text-primary-700">{{ stat.value }}</div>
              <div class="text-sm text-gray-500 mt-1">{{ stat.label }}</div>
            </div>
          </div>

          <!-- Parent company badge -->
          <div class="flex items-center gap-4 bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg class="w-7 h-7 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <div class="font-semibold text-gray-800 text-sm">Bagian dari SchoolTech Indonesia</div>
              <a href="https://schooltechindonesia.com" target="_blank" class="text-primary-500 text-xs hover:underline">schooltechindonesia.com →</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const coreValues = [
  { icon: '🎯', color: 'bg-blue-100', title: 'Kurikulum Industri', desc: 'Dirancang bersama praktisi berpengalaman' },
  { icon: '🚀', color: 'bg-purple-100', title: 'Praktik Langsung', desc: 'Project nyata dari hari pertama' },
  { icon: '🤝', color: 'bg-green-100', title: 'Mentor Berpengalaman', desc: 'Dibimbing oleh profesional aktif' }
]

const stats = [
  { value: '2019', label: 'Tahun Berdiri' },
  { value: '500+', label: 'Alumni Berhasil' },
  { value: '20+', label: 'Program Aktif' },
  { value: '95%', label: 'Job Placement Rate' }
]
</script>
