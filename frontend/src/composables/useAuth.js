import { ref, computed } from 'vue'
import axios from 'axios'

const token = ref(localStorage.getItem('admin_token') || '')
const expiresAt = ref(Number(localStorage.getItem('admin_expires') || 0))

export function useAuth() {
  const isLoggedIn = computed(() => {
    return token.value && Date.now() < expiresAt.value
  })

  async function login(username, password) {
    const { data } = await axios.post('/api/admin/login', { username, password })
    token.value = data.token
    expiresAt.value = Date.now() + data.expiresIn * 1000
    localStorage.setItem('admin_token', data.token)
    localStorage.setItem('admin_expires', String(expiresAt.value))
    setAxiosAuth(data.token)
  }

  function logout() {
    token.value = ''
    expiresAt.value = 0
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_expires')
    delete axios.defaults.headers.common['Authorization']
  }

  function setAxiosAuth(t) {
    if (t) axios.defaults.headers.common['Authorization'] = `Bearer ${t}`
  }

  // Restore token on composable init
  if (token.value && Date.now() < expiresAt.value) {
    setAxiosAuth(token.value)
  }

  return { isLoggedIn, token, login, logout }
}
