import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export type BookingStatus =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "PAID_UNCONFIRMED";

export interface Ticket {
  passengerName: string;
}

export interface Money {
  amountMinor: number;
  currency: "BDT";
}

export interface RefundNotice {
  code: "REFUND_48H";
  shownAt: Date | null | string;
}

export interface Booking {
  _id: string;

  userId: string;
  trainId: string;

  providerTransactionId: string;

  status: BookingStatus;

  quantity: number;
  tickets: Ticket[];

  totalPaid?: Money | null;

  bookingReference?: string | null;

  paymentSucceededAt?: Date | null | string;
  confirmedAt?: Date | null | string;

  refundNotice?: RefundNotice | null;

  createdAt: string;
  updatedAt: string;
}

export const bookingCollection = db.collection<Booking>("bookings");