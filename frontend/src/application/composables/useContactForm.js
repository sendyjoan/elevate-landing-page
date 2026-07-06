import { ref, reactive } from 'vue'
import { contactApi } from '../../infrastructure/http/contactApi.js'

export function useContactForm() {
  const loading = ref(false)
  const submitted = ref(false)

  const form = reactive({ name: '', email: '', phone: '', program: '', message: '' })

  async function submit() {
    loading.value = true
    try {
      await contactApi.submit({ ...form })
      submitted.value = true
      Object.assign(form, { name: '', email: '', phone: '', program: '', message: '' })
      setTimeout(() => { submitted.value = false }, 6000)
    } catch {
      submitted.value = true
    } finally {
      loading.value = false
    }
  }

  return { form, loading, submitted, submit }
}
