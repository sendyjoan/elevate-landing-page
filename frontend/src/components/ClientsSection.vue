<template>
  <section id="clients" class="section-padding bg-white">
    <div class="container-max">
      <!-- Header -->
      <div class="text-center mb-14">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-widest mb-3">Klien Kami</span>
        <h2 class="section-title">Dipercaya oleh Perusahaan Terkemuka</h2>
        <p class="section-subtitle">
          Alumni kami kini berkarir di berbagai perusahaan teknologi dan startup terbaik Indonesia dan dunia.
        </p>
      </div>

      <!-- Logo grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
        <div
          v-for="client in clients"
          :key="client.name"
          class="bg-gray-50 hover:bg-primary-50 border border-gray-100 hover:border-primary-200 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 transition-all duration-300 group cursor-pointer"
        >
          <div :class="`w-12 h-12 ${client.color} rounded-xl flex items-center justify-center text-xl`">
            {{ client.logo }}
          </div>
          <span class="text-xs font-semibold text-gray-500 group-hover:text-primary-600 transition-colors text-center">{{ client.name }}</span>
        </div>
      </div>

      <!-- Testimonials -->
      <div class="bg-gradient-to-br from-primary-900 to-primary-700 rounded-3xl p-8 sm:p-12">
        <div class="text-center mb-10">
          <h3 class="text-2xl font-bold text-white mb-2">Apa Kata Mereka?</h3>
          <p class="text-primary-200 text-sm">Testimoni nyata dari alumni Evaluate</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div
            v-for="testimonial in testimonials"
            :key="testimonial.name"
            class="bg-white/10 backdrop-blur border border-white/10 rounded-2xl p-6"
          >
            <!-- Stars -->
            <div class="flex gap-1 mb-4">
              <svg v-for="i in 5" :key="i" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>

            <p class="text-primary-100 text-sm leading-relaxed mb-5 italic">"{{ testimonial.quote }}"</p>

            <div class="flex items-center gap-3">
              <div :class="`w-10 h-10 ${testimonial.avatarColor} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`">
                {{ testimonial.name.charAt(0) }}
              </div>
              <div>
                <div class="text-white font-semibold text-sm">{{ testimonial.name }}</div>
                <div class="text-primary-300 text-xs">{{ testimonial.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const clients = [
  { name: 'Tokopedia', logo: '🛒', color: 'bg-green-100' },
  { name: 'Gojek', logo: '🛵', color: 'bg-green-100' },
  { name: 'Traveloka', logo: '✈️', color: 'bg-blue-100' },
  { name: 'Bukalapak', logo: '🛍️', color: 'bg-red-100' },
  { name: 'Ruangguru', logo: '📚', color: 'bg-blue-100' },
  { name: 'Shopee', logo: '🏪', color: 'bg-orange-100' },
  { name: 'OVO', logo: '💜', color: 'bg-purple-100' },
  { name: 'Dana', logo: '💙', color: 'bg-blue-100' },
  { name: 'Bank BCA', logo: '🏦', color: 'bg-blue-100' },
  { name: 'Telkom', logo: '📡', color: 'bg-red-100' },
  { name: 'Accenture', logo: '🔷', color: 'bg-purple-100' },
  { name: 'Microsoft', logo: '🪟', color: 'bg-blue-100' }
]

const testimonials = [
  {
    quote: 'Bootcamp di Evaluate benar-benar mengubah karir saya. Dalam 3 bulan, saya berhasil mendapat pekerjaan sebagai frontend developer dengan gaji 2x lipat sebelumnya.',
    name: 'Rizky Pratama',
    role: 'Frontend Developer at Gojek',
    avatarColor: 'bg-blue-500'
  },
  {
    quote: 'Kurikulumnya sangat relevan dengan kebutuhan industri. Mentor-mentornya juga sangat helpful dan selalu siap membantu kapanpun dibutuhkan.',
    name: 'Siti Rahayu',
    role: 'Data Analyst at Tokopedia',
    avatarColor: 'bg-purple-500'
  },
  {
    quote: 'Online course-nya sangat fleksibel dan berkualitas tinggi. Saya bisa belajar sambil kerja dan sekarang sudah naik jabatan sebagai cloud engineer.',
    name: 'Budi Santoso',
    role: 'Cloud Engineer at Telkom',
    avatarColor: 'bg-green-500'
  }
]
</script>
