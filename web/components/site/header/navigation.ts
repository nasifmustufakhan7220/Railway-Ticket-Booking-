export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Find trains", href: "/routes" },
  { label: "Your route", href: "/bookings" },
] as const

export function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`)
}
