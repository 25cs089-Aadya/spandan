import { defineConfig } from '@playwright/test'
const port = process.env.PLAYWRIGHT_PORT ?? '3100'
const baseURL = 'http://127.0.0.1:' + port
const serverCommand = 'node node_modules/next/dist/bin/next ' + (process.env.PLAYWRIGHT_DEV ? 'dev' : 'start')
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: false,
  workers: 1,
  timeout: 60000,
  use: {
    baseURL,
    viewport: { width: 360, height: 800 },
    actionTimeout: 12000,
    trace: 'retain-on-failure',
    channel: process.env.PLAYWRIGHT_CHANNEL,
  },
  webServer: {
    command: serverCommand + ' --hostname 127.0.0.1 --port ' + port,
    url: baseURL,
    timeout: 120000,
    reuseExistingServer: process.env.PLAYWRIGHT_REUSE_SERVER === '1',
  },
})
