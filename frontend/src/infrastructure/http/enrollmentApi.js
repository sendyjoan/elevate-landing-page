import axios from 'axios'

export const enrollmentApi = {
  register: (data)          => axios.post('/api/enrollment', data).then(r => r.data),
  listAll:  (bootcamp_id)   => axios.get('/api/admin/enrollments', { params: bootcamp_id ? { bootcamp_id } : {} }).then(r => r.data),
}
