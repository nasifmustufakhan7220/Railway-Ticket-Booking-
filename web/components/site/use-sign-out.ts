"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { signOut as authSignOut } from "@/lib/auth-client"

export function useSignOut() {
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function signOut() {
    if (isSigningOut) {
      return
    }

    setIsSigningOut(true)

    try {
      const { error } = await authSignOut()

      if (error) {
        setIsSigningOut(false)
        return
      }

      router.replace("/")
      router.refresh()
    } catch {
      setIsSigningOut(false)
    }
  }

  return { isSigningOut, signOut }
}
