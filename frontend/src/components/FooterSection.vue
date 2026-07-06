<template>
  <footer class="bg-gray-950 text-gray-400">
    <!-- Main footer -->
    <div class="container-max px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <!-- Brand column -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg">
              <span class="text-white font-black text-lg">E</span>
            </div>
            <div>
              <div class="text-white font-black text-lg leading-tight">Evaluate</div>
              <div class="text-primary-400 text-xs font-medium leading-tight">powered by SchoolTech</div>
            </div>
          </div>

          <p class="text-sm leading-relaxed mb-6 max-w-xs">
            Platform pengembangan skill terdepan di Indonesia. Kami membantu ribuan individu meraih karir impian di era digital melalui bootcamp dan online course berkualitas tinggi.
          </p>

          <!-- Social links -->
          <div class="flex gap-3">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.href"
              class="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors duration-300 group"
              :title="social.name"
            >
              <span class="text-xs font-bold text-gray-400 group-hover:text-white">{{ social.initial }}</span>
            </a>
          </div>
        </div>

        <!-- Links columns -->
        <div v-for="col in footerLinks" :key="col.title">
          <h4 class="text-white font-semibold mb-4 text-sm">{{ col.title }}</h4>
          <ul class="space-y-2.5">
            <li v-for="link in col.links" :key="link.label">
              <a :href="link.href" class="text-sm hover:text-primary-400 transition-colors duration-200">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-gray-800">
      <div class="container-max px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-xs text-gray-500">
          © {{ currentYear }} Evaluate. Anak perusahaan dari
          <a href="https://schooltechindonesia.com" target="_blank" class="text-primary-400 hover:text-primary-300">SchoolTech Indonesia</a>.
          Seluruh hak dilindungi.
        </p>
        <div class="flex items-center gap-4 text-xs text-gray-500">
          <a href="#" class="hover:text-primary-400 transition-colors">Kebijakan Privasi</a>
          <span>·</span>
          <a href="#" class="hover:text-primary-400 transition-colors">Syarat & Ketentuan</a>
          <span>·</span>
          <a href="#" class="hover:text-primary-400 transition-colors">Cookie</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()

const socials = [
  { name: 'Instagram', initial: 'IG', href: '#' },
  { name: 'LinkedIn', initial: 'in', href: '#' },
  { name: 'YouTube', initial: 'YT', href: '#' },
  { name: 'TikTok', initial: 'TK', href: '#' },
  { name: 'Twitter/X', initial: 'X', href: '#' }
]

const footerLinks = [
  {
    title: 'Program',
    links: [
      { label: 'Full Stack Web Dev', href: '#programs' },
      { label: 'Mobile App Dev', href: '#programs' },
      { label: 'Data Science & AI', href: '#programs' },
      { label: 'UI/UX Design', href: '#programs' },
      { label: 'Cloud Computing', href: '#programs' }
    ]
  },
  {
    title: 'Perusahaan',
    links: [
      { label: 'Tentang Evaluate', href: '#about' },
      { label: 'Klien Kami', href: '#clients' },
      { label: 'Partnership', href: '#partnership' },
      { label: 'Blog & Artikel', href: '#' },
      { label: 'Karir', href: '#' }
    ]
  },
  {
    title: 'Dukungan',
    links: [
      { label: 'FAQ', href: '#' },
      { label: 'Hubungi Kami', href: '#contact' },
      { label: 'Newsletter', href: '#' },
      { label: 'SchoolTech Indonesia', href: 'https://schooltechindonesia.com' }
    ]
  }
]
</script>
