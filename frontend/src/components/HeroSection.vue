<template>
  <section
    id="home"
    class="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-950 via-primary-800 to-primary-600"
  >
    <!-- Background decoration -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 -left-40 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-700/20 rounded-full blur-3xl"></div>
      <!-- Grid pattern -->
      <div class="absolute inset-0 opacity-10" style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"></div>
    </div>

    <div class="container-max section-padding relative z-10 pt-32">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left content -->
        <div class="text-white space-y-8">
          <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2 text-sm font-medium text-primary-100">
            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Anak perusahaan SchoolTech Indonesia
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
            Tingkatkan Skillmu
            <span class="block text-transparent bg-clip-text bg-gradient-to-r from-primary-200 to-blue-300">
              Bersama Evaluate
            </span>
          </h1>

          <p class="text-lg text-primary-100 leading-relaxed max-w-lg">
            Platform pengembangan skill terdepan di Indonesia. Kami hadir dengan bootcamp intensif dan online course berkualitas tinggi untuk mempersiapkan karir impianmu di era digital.
          </p>

          <div class="flex flex-wrap gap-4">
            <a href="#programs" class="bg-white text-primary-700 font-bold py-4 px-8 rounded-full hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Lihat Program
            </a>
            <a href="#about" class="border-2 border-white/50 text-white font-bold py-4 px-8 rounded-full hover:bg-white/10 transition-all duration-300">
              Tentang Kami
            </a>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-6 pt-4 border-t border-white/10">
            <div v-for="stat in stats" :key="stat.label" class="text-center">
              <div class="text-2xl sm:text-3xl font-black text-white">{{ stat.value }}</div>
              <div class="text-xs text-primary-200 mt-1">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <!-- Right visual -->
        <div class="hidden lg:flex justify-center relative">
          <div class="relative">
            <!-- Main card -->
            <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 w-96 shadow-2xl">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-12 h-12 bg-primary-500 rounded-2xl flex items-center justify-center">
                  <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <div class="text-white font-bold">Bootcamp Web Dev</div>
                  <div class="text-primary-200 text-sm">3 Bulan Intensif</div>
                </div>
              </div>
              <div class="space-y-3">
                <div v-for="module in modules" :key="module" class="flex items-center gap-3 text-primary-100">
                  <svg class="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <span class="text-sm">{{ module }}</span>
                </div>
              </div>
              <div class="mt-6 pt-6 border-t border-white/20 flex items-center justify-between">
                <div>
                  <div class="text-primary-200 text-xs">Mulai dari</div>
                  <div class="text-white font-bold text-lg">Rp 500.000</div>
                </div>
                <a href="#contact" class="bg-primary-500 hover:bg-primary-400 text-white text-sm font-bold py-2 px-5 rounded-full transition-colors">
                  Daftar
                </a>
              </div>
            </div>

            <!-- Floating badges -->
            <div class="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div class="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <div>
                <div class="font-bold text-gray-900 text-sm">4.9/5.0</div>
                <div class="text-gray-400 text-xs">Rating Peserta</div>
              </div>
            </div>

            <div class="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4">
              <div class="flex items-center gap-2">
                <div class="flex -space-x-2">
                  <div v-for="i in 4" :key="i" :class="`w-8 h-8 rounded-full border-2 border-white bg-primary-${(i*100) + 300} flex items-center justify-center text-white text-xs font-bold`">
                    {{ String.fromCharCode(64 + i) }}
                  </div>
                </div>
                <div class="text-xs text-gray-500 font-medium">+500 alumni</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Wave bottom -->
    <div class="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 80L1440 80L1440 40C1440 40 1080 0 720 0C360 0 0 40 0 40L0 80Z" fill="white"/>
      </svg>
    </div>
  </section>
</template>

<script setup>
const stats = [
  { value: '500+', label: 'Alumni' },
  { value: '20+', label: 'Program' },
  { value: '95%', label: 'Job Placement' }
]

const modules = [
  'HTML, CSS & JavaScript',
  'Vue.js & React',
  'Node.js & Database',
  'Deployment & Portfolio',
  'Career Mentoring'
]
</script>
