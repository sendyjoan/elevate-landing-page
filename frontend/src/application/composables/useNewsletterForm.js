import { ref } from 'vue'
import { subscriberApi } from '../../infrastructure/http/subscriberApi.js'

export function useNewsletterForm() {
  const email = ref('')
  const loading = ref(false)
  const subscribed = ref(false)

  async function submit() {
    loading.value = true
    try {
      await subscriberApi.subscribe(email.value)
      subscribed.value = true
      email.value = ''
      setTimeout(() => { subscribed.value = false }, 6000)
    } catch {
      subscribed.value = true
    } finally {
      loading.value = false
    }
  }

  return { email, loading, subscribed, submit }
}
