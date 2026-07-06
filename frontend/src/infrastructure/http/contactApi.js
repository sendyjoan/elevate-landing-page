import axios from 'axios'

export const contactApi = {
  submit:   (data) => axios.post('/api/contact', data).then(r => r.data),
  listAll:  ()     => axios.get('/api/admin/contacts').then(r => r.data),
  markRead: (id)   => axios.patch(`/api/admin/contacts/${id}/read`).then(r => r.data),
  remove:   (id)   => axios.delete(`/api/admin/contacts/${id}`).then(r => r.data),
}
