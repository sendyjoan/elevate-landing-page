import { ref, onMounted } from 'vue'
import { adminApi } from '../../../infrastructure/http/adminApi.js'
import { contactApi } from '../../../infrastructure/http/contactApi.js'
import { bootcampApi } from '../../../infrastructure/http/bootcampApi.js'

export function useAdminStats() {
  const stats = ref({})
  const recentContacts = ref([])
  const topBootcamps = ref([])
  const loading = ref(true)

  async function fetch() {
    loading.value = true
    try {
      const [s, c, b] = await Promise.all([
        adminApi.getStats(),
        contactApi.listAll(),
        bootcampApi.listAll(),
      ])
      stats.value = s
      recentContacts.value = c.slice(0, 5)
      topBootcamps.value = [...b].sort((a, z) => z.enrollments - a.enrollments).slice(0, 5)
    } finally {
      loading.value = false
    }
  }

  onMounted(fetch)

  return { stats, recentContacts, topBootcamps, loading, fetch }
}
