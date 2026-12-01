import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  if (mode === 'production') {
    const apiBaseUrl = env.VITE_API_BASE_URL?.trim()
    if (!apiBaseUrl) {
      throw new Error('VITE_API_BASE_URL must be set for production builds.')
    }

    let parsedApiUrl: URL
    try {
      parsedApiUrl = new URL(apiBaseUrl)
    } catch {
      throw new Error('VITE_API_BASE_URL must be a valid absolute URL.')
    }

    if (parsedApiUrl.protocol !== 'https:' || ['localhost', '127.0.0.1'].includes(parsedApiUrl.hostname)) {
      throw new Error('VITE_API_BASE_URL must use the public HTTPS backend URL in production.')
    }

    if (!parsedApiUrl.pathname.replace(/\/+$/, '').endsWith('/api/v1')) {
      throw new Error('VITE_API_BASE_URL must end with /api/v1.')
    }
  }

  return {
    plugins: [react()],
  }
})
