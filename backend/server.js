import { createApp } from './src/app.js'

const PORT = process.env.PORT || 5001
const APP_ENV = process.env.APP_ENV || 'development'

const app = createApp()

app.listen(PORT, () => {
  console.log(`[${APP_ENV.toUpperCase()}] Evaluate API running on http://localhost:${PORT}`)
})
