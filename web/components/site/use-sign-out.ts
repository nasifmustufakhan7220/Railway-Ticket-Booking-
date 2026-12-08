"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import {
  authClient,
} from "@/lib/auth-client"



export function useSignOut() {
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function signOutUser() {
    if (isSigningOut) {
      return
    }

    setIsSigningOut(true)

    try {
      const { error } = await authClient.signOut()

      if (error) {
        return
      }

      const signedOut = await authClient.signOut();

      if (signedOut) {
        router.replace("/login")
        router.refresh()
      } else {
        window.location.replace("/")
      }
    } catch {
      // Leave the user signed in when the request itself fails.
    } finally {
      setIsSigningOut(false)
    }
  }

  return { isSigningOut, signOutUser }
}
