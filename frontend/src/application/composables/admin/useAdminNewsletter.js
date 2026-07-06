import { ref, computed } from 'vue'
import { subscriberApi } from '../../../infrastructure/http/subscriberApi.js'

export function useAdminNewsletter() {
  const subscribers = ref([])
  const loading = ref(true)
  const deleting = ref(false)
  const search = ref('')
  const filterActive = ref('')

  const activeCount = computed(() => subscribers.value.filter(s => s.active).length)
  const inactiveCount = computed(() => subscribers.value.filter(s => !s.active).length)

  const filtered = computed(() => {
    let list = subscribers.value
    if (search.value) list = list.filter(s => s.email.toLowerCase().includes(search.value.toLowerCase()))
    if (filterActive.value === 'active') list = list.filter(s => s.active)
    if (filterActive.value === 'inactive') list = list.filter(s => !s.active)
    return list
  })

  async function fetch() {
    loading.value = true
    try {
      subscribers.value = await subscriberApi.listAll()
    } finally {
      loading.value = false
    }
  }

  async function toggle(subscriber) {
    await subscriberApi.toggle(subscriber.id)
    subscriber.active = !subscriber.active
  }

  async function remove(id) {
    deleting.value = true
    try {
      await subscriberApi.remove(id)
      subscribers.value = subscribers.value.filter(s => s.id !== id)
    } finally {
      deleting.value = false
    }
  }

  return { subscribers, loading, deleting, search, filterActive, activeCount, inactiveCount, filtered, fetch, toggle, remove }
}
