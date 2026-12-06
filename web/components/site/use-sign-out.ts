"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import {
  signOut as authSignOut,
  useSession as sessionStore,
} from "@/lib/auth-client"

const SIGN_OUT_TIMEOUT_MS = 2000

/**
 * Better Auth clears the cookie on the server, then refreshes its client
 * session store on a short delay. If that refresh is missed, the header
 * keeps showing the old user until the page is reloaded. Wait for the
 * store to be empty so the header is correct before we navigate.
 */
async function waitForSignedOutSession() {
  if (!sessionStore.get().data) {
    return true
  }

  return new Promise<boolean>((resolve) => {
    let settled = false
    let unsubscribe = () => {}

    const finish = (signedOut: boolean) => {
      if (settled) {
        return
      }

      settled = true
      clearTimeout(timeout)
      unsubscribe()
      resolve(signedOut)
    }

    const timeout = setTimeout(() => finish(false), SIGN_OUT_TIMEOUT_MS)

    unsubscribe = sessionStore.listen((value) => {
      if (!value.data) {
        finish(true)
      }
    })

    // Ask for a fresh session now instead of relying on Better Auth's delay.
    void sessionStore.get().refetch()
  })
}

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
        return
      }

      const signedOut = await waitForSignedOutSession()

      if (signedOut) {
        router.replace("/")
        router.refresh()
      } else {
        // The client store did not clear in time, so a full navigation
        // guarantees the header cannot keep a stale signed-in user.
        window.location.replace("/")
      }
    } catch {
      // Leave the user signed in when the request itself fails.
    } finally {
      setIsSigningOut(false)
    }
  }

  return { isSigningOut, signOut }
}
