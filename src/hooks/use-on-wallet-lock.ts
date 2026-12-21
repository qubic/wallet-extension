import { useEffect, useRef } from 'react'
import { isWalletLocked } from '@/lib/lock'

/**
 * Runs `onLock` whenever the wallet becomes locked, so pages can drop
 * sensitive state (seeds, passphrases) before the router leaves them.
 */
export const useOnWalletLock = (onLock: () => void) => {
  const onLockRef = useRef(onLock)

  useEffect(() => {
    onLockRef.current = onLock
  })

  useEffect(() => {
    const handleLockUpdate = () => {
      if (!isWalletLocked()) return
      onLockRef.current()
    }
    window.addEventListener('wallet-lock-updated', handleLockUpdate)
    return () => {
      window.removeEventListener('wallet-lock-updated', handleLockUpdate)
    }
  }, [])
}
