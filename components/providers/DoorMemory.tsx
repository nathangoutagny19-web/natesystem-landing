'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { rememberDoor, rememberRef } from '@/lib/doors'

/** Retient la dernière porte vue (lib/doors.ts), pour le suivi des rendez-vous Calendly. */
export default function DoorMemory() {
  const pathname = usePathname()
  useEffect(() => {
    if (pathname) rememberDoor(pathname)
    rememberRef(window.location.search)
  }, [pathname])
  return null
}
