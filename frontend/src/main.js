import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import './style.css'

// Matikan semua console kecuali error jika production
if (import.meta.env.VITE_APP_ENV === 'production') {
  console.log = () => {}
  console.warn = () => {}
  console.debug = () => {}
  console.info = () => {}
}

// Banner inspeksi di development & staging
if (import.meta.env.VITE_APP_ENV !== 'production') {
  console.log(
    `%c[${import.meta.env.VITE_APP_ENV?.toUpperCase()}] ${import.meta.env.VITE_APP_NAME} — Mode Inspeksi Aktif`,
    'background:#1e40af;color:#fff;padding:4px 10px;border-radius:4px;font-weight:bold'
  )
}

createApp(App).use(router).mount('#app')
