import type { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";
export type BookingStatus = "PENDING_PAYMENT" | "CONFIRMED" | "PAID_UNCONFIRMED"

export interface Ticket {
  passengerName: string
}
export interface Booking {
  _id: ObjectId
  userId: string                 // session থেকে, string
  trainId: string              // ObjectId, string না
  providerTransactionId: string  // booking তৈরির সময় server বানায়, unique
  status: BookingStatus
  quantity: number               // 1..100, tickets.length এর সমান
  tickets: Ticket[]              // প্রতি seat-এ একটা { passengerName }
  totalPaid: number | null       // payment সফল হলে set হবে
  bookingReference: string | null // শুধু CONFIRMED হলে
  paymentSucceededAt: Date | null
  confirmedAt: Date | null
  refundNotice: { code: "REFUND_48H"; shownAt: Date } | null
  createdAt: Date
  updatedAt: Date,
  idempotencyKey: string // idempotency key for booking creation
}

export const bookingCollection = db.collection<Booking>("bookings");