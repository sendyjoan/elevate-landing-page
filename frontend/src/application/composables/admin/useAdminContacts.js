import { ref, computed } from 'vue'
import { contactApi } from '../../../infrastructure/http/contactApi.js'

export function useAdminContacts() {
  const contacts = ref([])
  const loading = ref(true)
  const deleting = ref(false)
  const search = ref('')
  const filterRead = ref('')

  const unreadCount = computed(() => contacts.value.filter(c => !c.read).length)

  const filtered = computed(() => {
    let list = contacts.value
    if (search.value) list = list.filter(c =>
      c.name.toLowerCase().includes(search.value.toLowerCase()) ||
      c.email.toLowerCase().includes(search.value.toLowerCase())
    )
    if (filterRead.value === 'unread') list = list.filter(c => !c.read)
    if (filterRead.value === 'read') list = list.filter(c => c.read)
    return list
  })

  async function fetch() {
    loading.value = true
    try {
      contacts.value = await contactApi.listAll()
    } finally {
      loading.value = false
    }
  }

  async function markRead(contact) {
    await contactApi.markRead(contact.id)
    contact.read = true
  }

  async function remove(id) {
    deleting.value = true
    try {
      await contactApi.remove(id)
      contacts.value = contacts.value.filter(c => c.id !== id)
    } finally {
      deleting.value = false
    }
  }

  return { contacts, loading, deleting, search, filterRead, unreadCount, filtered, fetch, markRead, remove }
}
