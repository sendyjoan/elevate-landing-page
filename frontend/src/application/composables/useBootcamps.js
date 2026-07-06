import { ref, onMounted } from 'vue'
import { bootcampApi } from '../../infrastructure/http/bootcampApi.js'

export function useBootcamps() {
  const bootcamps = ref([])
  const loading = ref(true)

  async function fetch() {
    loading.value = true
    try {
      bootcamps.value = await bootcampApi.getActive()
    } catch {
      bootcamps.value = []
    } finally {
      loading.value = false
    }
  }

  onMounted(fetch)

  return { bootcamps, loading }
}
