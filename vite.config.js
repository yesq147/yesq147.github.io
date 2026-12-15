import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/', // 因为这个仓库是 yesq147.github.io，所以用根路径
})
