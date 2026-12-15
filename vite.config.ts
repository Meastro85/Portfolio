import { defineConfig, loadEnv } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'PORTFOLIO_')
  const availabilityKeys = [
    'PORTFOLIO_AVAILABILITY',
    'PORTFOLIO_AVAILABILITY_NL',
    'PORTFOLIO_AVAILABILITY_EN',
  ] as const

  for (const key of availabilityKeys) {
    if (process.env[key] === undefined && env[key] !== undefined) {
      process.env[key] = env[key]
    }
  }

  const availabilityDefines = Object.fromEntries(
    availabilityKeys.map((key) => [
      `import.meta.env.${key}`,
      JSON.stringify(process.env[key] ?? env[key] ?? ''),
    ]),
  )

  return {
    define: availabilityDefines,
    resolve: { tsconfigPaths: true },
    plugins: [
      devtools(),
      tailwindcss(),
      tanstackStart({
        pages: [
          { path: '/' },
          { path: '/over-mij' },
          { path: '/contact' },
          { path: '/en/' },
          { path: '/en/about' },
          { path: '/en/contact' },
          { path: '/about' },
          { path: '/projects/golem' },
          { path: '/projects/jump' },
          { path: '/projects/k10s' },
        ],
        prerender: { enabled: true },
      }),
      nitro(),
      viteReact(),
    ],
  }
})

export default config
