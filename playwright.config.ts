import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 55_000,
  use: {
    baseURL: 'http://127.0.0.1:3198',
    timezoneId: 'Asia/Tokyo',
    contextOptions: { reducedMotion: 'reduce' }
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3198',
    url: 'http://127.0.0.1:3198',
    env: { SOCADO_PRUEBAS: '1' },
    reuseExistingServer: false
  }
})
