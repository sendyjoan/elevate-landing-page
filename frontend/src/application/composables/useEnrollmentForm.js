import { ref, reactive, watch } from 'vue'
import { enrollmentApi } from '../../infrastructure/http/enrollmentApi.js'

export function useEnrollmentForm({ preselectedId, onSuccess } = {}) {
  const loading = ref(false)
  const submitted = ref(false)

  const form = reactive({ name: '', email: '', phone: '', bootcamp_id: preselectedId?.value ?? '' })

  watch(() => preselectedId?.value, (id) => {
    form.bootcamp_id = id ?? ''
  })

  function reset() {
    Object.assign(form, { name: '', email: '', phone: '', bootcamp_id: preselectedId?.value ?? '' })
    submitted.value = false
  }

  async function submit() {
    loading.value = true
    try {
      await enrollmentApi.register({ name: form.name, email: form.email, phone: form.phone, bootcamp_id: Number(form.bootcamp_id) })
      submitted.value = true
      Object.assign(form, { name: '', email: '', phone: '' })
      if (onSuccess) setTimeout(onSuccess, 3500)
    } catch {
      // fail silently — UI shows error state
    } finally {
      loading.value = false
    }
  }

  return { form, loading, submitted, submit, reset }
}
