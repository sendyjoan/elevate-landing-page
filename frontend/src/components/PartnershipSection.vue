<template>
  <section id="partnership" class="section-padding bg-gray-50">
    <div class="container-max">
      <!-- Header -->
      <div class="text-center mb-14">
        <span class="inline-block text-primary-600 font-semibold text-sm uppercase tracking-widest mb-3">Kemitraan</span>
        <h2 class="section-title">Ekosistem Mitra Strategis Kami</h2>
        <p class="section-subtitle">
          Berkolaborasi dengan institusi pendidikan, perusahaan teknologi, dan lembaga pemerintah untuk menciptakan dampak nyata.
        </p>
      </div>

      <!-- Partnership types -->
      <div class="grid md:grid-cols-3 gap-6 mb-14">
        <div
          v-for="type in partnershipTypes"
          :key="type.title"
          class="card text-center hover:-translate-y-1 transition-all duration-300"
        >
          <div :class="`w-16 h-16 ${type.iconBg} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4`">
            {{ type.icon }}
          </div>
          <h3 class="font-bold text-gray-900 mb-2">{{ type.title }}</h3>
          <p class="text-gray-500 text-sm leading-relaxed">{{ type.desc }}</p>
        </div>
      </div>

      <!-- Partner logos -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-14">
        <div
          v-for="partner in partners"
          :key="partner.name"
          class="bg-white border border-gray-100 hover:border-primary-200 hover:shadow-md rounded-2xl p-5 flex flex-col items-center gap-2 transition-all duration-300 cursor-pointer group"
        >
          <div :class="`w-12 h-12 ${partner.color} rounded-xl flex items-center justify-center text-xl`">
            {{ partner.logo }}
          </div>
          <span class="text-xs font-medium text-gray-500 group-hover:text-primary-600 text-center transition-colors">
            {{ partner.name }}
          </span>
          <span class="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">{{ partner.type }}</span>
        </div>
      </div>

      <!-- Partnership CTA -->
      <div class="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div class="text-white text-center sm:text-left">
          <h3 class="text-2xl font-bold mb-2">Ingin Bermitra dengan Kami?</h3>
          <p class="text-primary-100 text-sm max-w-lg">
            Kami terbuka untuk kolaborasi dengan perusahaan, institusi pendidikan, dan organisasi yang memiliki visi yang sama dalam mencetak talenta digital Indonesia.
          </p>
        </div>
        <a
          href="#contact"
          class="flex-shrink-0 bg-white text-primary-700 font-bold py-4 px-8 rounded-full hover:bg-primary-50 transition-all duration-300 shadow-lg whitespace-nowrap"
        >
          Hubungi Kami
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const partnershipTypes = [
  {
    icon: '🏛️', iconBg: 'bg-blue-100',
    title: 'Institusi Pendidikan',
    desc: 'Berkolaborasi dengan universitas dan sekolah untuk mengintegrasikan kurikulum industri ke dalam pendidikan formal.'
  },
  {
    icon: '🏢', iconBg: 'bg-purple-100',
    title: 'Perusahaan Teknologi',
    desc: 'Bermitra dengan perusahaan teknologi untuk penyaluran talenta, magang, dan pengembangan kurikulum berbasis kebutuhan industri.'
  },
  {
    icon: '🤝', iconBg: 'bg-green-100',
    title: 'Lembaga Pemerintah',
    desc: 'Mendukung program pemerintah dalam digital upskilling dan pengembangan SDM untuk meningkatkan daya saing nasional.'
  }
]

const partners = [
  { name: 'Universitas Indonesia', logo: '🎓', color: 'bg-yellow-100', type: 'Akademik' },
  { name: 'ITB', logo: '🎓', color: 'bg-blue-100', type: 'Akademik' },
  { name: 'Prasmul', logo: '🎓', color: 'bg-red-100', type: 'Akademik' },
  { name: 'Kemenkominfo', logo: '🏛️', color: 'bg-green-100', type: 'Pemerintah' },
  { name: 'Kominfo RI', logo: '📡', color: 'bg-green-100', type: 'Pemerintah' },
  { name: 'Google for EDU', logo: '🔵', color: 'bg-blue-100', type: 'Teknologi' },
  { name: 'Microsoft LEAP', logo: '🪟', color: 'bg-sky-100', type: 'Teknologi' },
  { name: 'AWS Educate', logo: '☁️', color: 'bg-orange-100', type: 'Teknologi' },
  { name: 'Digital Talent', logo: '💡', color: 'bg-yellow-100', type: 'Program' },
  { name: 'BPJS Ketenagakerjaan', logo: '🛡️', color: 'bg-green-100', type: 'Pemerintah' }
]
</script>
