"use client"

import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface InstallPrompt extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function PwaSupport() {
  const [installPrompt, setInstallPrompt] = useState<InstallPrompt | null>(null)
  const [ios, setIos] = useState(false)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return

    const standalone = window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone
    setIos(!standalone && /iPad|iPhone|iPod/.test(navigator.userAgent))

    const onPrompt = (event: Event) => {
      event.preventDefault()
      if (!standalone) setInstallPrompt(event as InstallPrompt)
    }
    const onInstalled = () => { setInstallPrompt(null); setIos(false) }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function install() {
    if (!installPrompt) return
    try {
      await installPrompt.prompt()
      await installPrompt.userChoice
    } catch (error) {
      console.error('App installation failed:', error)
    } finally {
      setInstallPrompt(null)
    }
  }

  if (ios) return (
    <details className="text-sm max-w-48">
      <summary className="cursor-pointer">Install app</summary>
      <p>In Safari, tap Share, then Add to Home Screen.</p>
    </details>
  )

  if (!installPrompt) return null
  return (
    <Button variant="outline" size="sm" onClick={install}>
      <Download className="mr-2 h-4 w-4" aria-hidden="true" />Install app
    </Button>
  )
}
