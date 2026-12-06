"use server"

import { revalidatePath } from "next/cache"

import { isRole } from "@/lib/roles"
import { getSessionUser } from "@/lib/server/session"
import { setUserRole } from "@/lib/server/users"

export type RoleActionState = {
  status: "idle" | "success" | "error"
  message: string
}

export async function updateUserRoleAction(
  _prevState: RoleActionState,
  formData: FormData
): Promise<RoleActionState> {
  const sessionUser = await getSessionUser()

  if (!sessionUser || sessionUser.role !== "ADMIN") {
    return { status: "error", message: "Only Admins can change roles." }
  }

  const userId = formData.get("userId")
  const role = formData.get("role")

  if (typeof userId !== "string" || !userId.trim()) {
    return { status: "error", message: "Missing user." }
  }

  if (!isRole(role)) {
    return { status: "error", message: "Invalid role." }
  }

  const updated = await setUserRole(userId, role)

  if (!updated) {
    return { status: "error", message: "Could not update this user." }
  }

  revalidatePath("/dashboard/users")
  return { status: "success", message: "Role updated." }
}
