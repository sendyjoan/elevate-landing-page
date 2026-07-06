<template>
  <div>
    <NavBar />
    <HeroSection />
    <AboutSection />
    <ProgramsSection @enroll="openEnrollment" />
    <ClientsSection />
    <PartnershipSection />
    <ContactSection />
    <NewsletterSection />
    <FooterSection />

    <EnrollmentModal
      v-model="showEnrollment"
      :bootcamps="bootcamps"
      :preselected-id="enrollBootcampId"
    />

    <transition name="fade">
      <button
        v-if="showScrollTop"
        @click="scrollToTop"
        class="fixed bottom-8 right-8 w-12 h-12 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-40 hover:-translate-y-0.5"
        aria-label="Scroll to top"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar           from '../components/NavBar.vue'
import HeroSection      from '../components/HeroSection.vue'
import AboutSection     from '../components/AboutSection.vue'
import ProgramsSection  from '../components/ProgramsSection.vue'
import ClientsSection   from '../components/ClientsSection.vue'
import PartnershipSection from '../components/PartnershipSection.vue'
import ContactSection   from '../components/ContactSection.vue'
import NewsletterSection from '../components/NewsletterSection.vue'
import FooterSection    from '../components/FooterSection.vue'
import EnrollmentModal  from '../components/EnrollmentModal.vue'
import { useBootcamps } from '../application/composables/useBootcamps.js'

const { bootcamps } = useBootcamps()
const showScrollTop = ref(false)
const showEnrollment = ref(false)
const enrollBootcampId = ref(null)

function openEnrollment(bootcamp) {
  enrollBootcampId.value = bootcamp?.id ?? null
  showEnrollment.value = true
}

function handleScroll() { showScrollTop.value = window.scrollY > 500 }
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
