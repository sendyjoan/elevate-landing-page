import { ref, computed } from 'vue'
import { enrollmentApi } from '../../../infrastructure/http/enrollmentApi.js'
import { bootcampApi } from '../../../infrastructure/http/bootcampApi.js'

export function useAdminEnrollments() {
  const enrollments = ref([])
  const bootcamps = ref([])
  const loading = ref(true)
  const filterBootcampId = ref('')
  const search = ref('')

  const filtered = computed(() => {
    let list = enrollments.value
    if (filterBootcampId.value) list = list.filter(e => e.bootcamp_id === Number(filterBootcampId.value))
    if (search.value) {
      const q = search.value.toLowerCase()
      list = list.filter(e => e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q))
    }
    return list
  })

  async function fetch() {
    loading.value = true
    try {
      const [e, b] = await Promise.all([enrollmentApi.listAll(), bootcampApi.listAll()])
      enrollments.value = e
      bootcamps.value = b
    } finally {
      loading.value = false
    }
  }

  return { enrollments, bootcamps, loading, filterBootcampId, search, filtered, fetch }
}
