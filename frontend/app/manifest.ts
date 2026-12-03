import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Banknote Collection Manager',
    short_name: 'Banknote Manager',
    description: 'Manage your banknote collection with ease',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#0f172a',
    icons: [
      { src: '/icons/mca-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/mca-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/mca-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
