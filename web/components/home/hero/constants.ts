export const STATIONS = [
  "Dhaka",
  "Chattogram",
  "Cox's Bazar",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Rangpur",
  "Mymensingh",
  "Barishal",
] as const

export const POPULAR_ROUTES = [
  { from: "Dhaka", to: "Chattogram" },
  { from: "Dhaka", to: "Cox's Bazar" },
  { from: "Dhaka", to: "Sylhet" },
] as const

export const PASSENGER_COUNTS = Array.from(
  { length: 9 },
  (_, index) => index + 1
)

export type PopularRoute = (typeof POPULAR_ROUTES)[number]
