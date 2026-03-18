import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      "1a04-2401-4900-8fe9-be23-7094-15de-2df8-887d.ngrok-free.app"
    ]
  }
})
