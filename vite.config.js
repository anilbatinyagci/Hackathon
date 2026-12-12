import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  // 3D kütüphanesi (three.js) ayrı bir parçada, sadece teşhis sonucunda yüklenir; boyutu bilinçli
  build: { chunkSizeWarningLimit: 700 },
})
