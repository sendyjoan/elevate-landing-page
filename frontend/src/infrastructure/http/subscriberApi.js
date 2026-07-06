import axios from 'axios'

export const subscriberApi = {
  subscribe: (email)  => axios.post('/api/newsletter', { email }).then(r => r.data),
  listAll:   ()       => axios.get('/api/admin/newsletter').then(r => r.data),
  toggle:    (id)     => axios.patch(`/api/admin/newsletter/${id}/toggle`).then(r => r.data),
  remove:    (id)     => axios.delete(`/api/admin/newsletter/${id}`).then(r => r.data),
}
