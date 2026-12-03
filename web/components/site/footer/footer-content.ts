export type FooterItem = {
  label: string
  href?: string
}

export type FooterSectionData = {
  title: string
  items: FooterItem[]
}

export const FOOTER_SECTIONS: FooterSectionData[] = [
  {
    title: "Quick Links",
    items: [
      { label: "Home", href: "/" },
      { label: "Train Routes", href: "/routes" },
      { label: "Search Trains", href: "/#hero-heading" },
      { label: "My Bookings", href: "/bookings" },
    ],
  },
  {
    title: "Passenger Support",
    items: [
      { label: "Help Center" },
      { label: "Frequently Asked Questions" },
      { label: "Booking Guide" },
      { label: "Contact Us" },
    ],
  },
  {
    title: "Important Information",
    items: [
      { label: "Terms and Conditions" },
      { label: "Privacy Policy" },
      { label: "Refund Policy" },
      { label: "Travel Guidelines" },
    ],
  },
]
