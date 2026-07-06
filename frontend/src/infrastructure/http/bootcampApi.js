import axios from 'axios'

export const bootcampApi = {
  getActive:  ()         => axios.get('/api/bootcamps').then(r => r.data),
  listAll:    ()         => axios.get('/api/admin/bootcamps').then(r => r.data),
  create:     (data)     => axios.post('/api/admin/bootcamps', data).then(r => r.data),
  update:     (id, data) => axios.put(`/api/admin/bootcamps/${id}`, data).then(r => r.data),
  remove:     (id)       => axios.delete(`/api/admin/bootcamps/${id}`).then(r => r.data),
}
