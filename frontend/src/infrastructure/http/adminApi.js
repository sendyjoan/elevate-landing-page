import axios from 'axios'

export const adminApi = {
  login:    (credentials) => axios.post('/api/admin/login', credentials).then(r => r.data),
  getStats: ()            => axios.get('/api/admin/stats').then(r => r.data),
}
