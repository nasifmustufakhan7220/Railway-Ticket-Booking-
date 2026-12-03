export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Train Routes", href: "/routes" },
  { label: "My Bookings", href: "/bookings" },
] as const

export function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`)
}
