import { ref, computed } from 'vue'
import { bootcampApi } from '../../../infrastructure/http/bootcampApi.js'

export function useAdminBootcamps() {
  const bootcamps = ref([])
  const loading = ref(true)
  const saving = ref(false)
  const deleting = ref(false)

  const search = ref('')
  const filterType = ref('')

  const filtered = computed(() => {
    let list = bootcamps.value
    if (search.value) list = list.filter(b => b.title.toLowerCase().includes(search.value.toLowerCase()))
    if (filterType.value) list = list.filter(b => b.type === filterType.value)
    return list
  })

  async function fetch() {
    loading.value = true
    try {
      bootcamps.value = await bootcampApi.listAll()
    } finally {
      loading.value = false
    }
  }

  async function create(data) {
    saving.value = true
    try {
      const created = await bootcampApi.create(data)
      bootcamps.value.unshift(created)
      return created
    } finally {
      saving.value = false
    }
  }

  async function update(id, data) {
    saving.value = true
    try {
      const updated = await bootcampApi.update(id, data)
      const idx = bootcamps.value.findIndex(b => b.id === id)
      if (idx > -1) bootcamps.value[idx] = updated
      return updated
    } finally {
      saving.value = false
    }
  }

  async function toggleStatus(bootcamp) {
    const newStatus = bootcamp.status === 'active' ? 'draft' : 'active'
    await bootcampApi.update(bootcamp.id, { ...bootcamp, status: newStatus })
    bootcamp.status = newStatus
  }

  async function remove(id) {
    deleting.value = true
    try {
      await bootcampApi.remove(id)
      bootcamps.value = bootcamps.value.filter(b => b.id !== id)
    } finally {
      deleting.value = false
    }
  }

  return { bootcamps, loading, saving, deleting, search, filterType, filtered, fetch, create, update, toggleStatus, remove }
}
