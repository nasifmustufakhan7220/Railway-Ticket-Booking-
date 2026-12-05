import { UserRound } from "lucide-react"

import { cn } from "@/lib/utils"

export type SessionUser = {
  name?: string | null
  email: string
  image?: string | null
}

export function getDisplayName(user: Pick<SessionUser, "name" | "email">) {
  return user.name?.trim() || user.email
}

function getInitials(user: SessionUser) {
  const source = getDisplayName(user)
  const parts = source.trim().split(/\s+/).filter(Boolean)
  console.log(parts);

  if (parts.length === 0) {
    return ""
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function UserAvatar({
  user,
  className,
}: {
  user: SessionUser
  className?: string
}) {
  const initials = getInitials(user)

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-rail-forest/10 font-ui text-[0.6875rem] font-semibold tracking-wide text-rail-forest ring-1 ring-rail-forest/15",
        className
      )}
    >
      {user.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- profile images come from the auth provider and can use any host.
        <img
          src={user.image}
          alt=""
          referrerPolicy="no-referrer"
          loading="lazy"
          className="size-full object-cover"
        />
      ) : initials ? (
        initials
      ) : (
        <UserRound className="size-4.5" strokeWidth={1.75} />
      )}
    </span>
  )
}
