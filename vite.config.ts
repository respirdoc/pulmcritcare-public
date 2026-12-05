import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Use base: '/' for custom domain (www.pulmcritcare.com)
// Use base: '/pulmcritcare/' for GitHub project pages (username.github.io/pulmcritcare)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.GITHUB_PAGES === 'true' ? '/pulmcritcare/' : '/',
})