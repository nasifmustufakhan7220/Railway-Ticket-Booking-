import { ObjectId } from "mongodb"
import type { CreateBooking } from "./booking.controller.ts";
import { trainCollection } from "../train/train.model.ts";
import { randomUUID } from "node:crypto";
import { bookingCollection } from "./booking.model.ts";

type CreateBookingInput = {
  userId: string
  trainId: string
  quantity: number
  passengerNames: string[];
}

export const createBooking = async (input: CreateBookingInput) => {
    if (!ObjectId.isValid(input.trainId)) throw new Error("Invalid train id.");

    const train = await trainCollection.findOne({_id: new ObjectId(input.trainId)});


    if (!train || train.status !== "ACCEPTED") throw new Error("Train not available.");

    const remainingSeats = train.capacity - input.quantity;
    if(remainingSeats < 0) throw new Error("Not enough seats available.");

    const amount = train.fare * input.quantity;

    const providerTransactionId = `txn_${randomUUID()}`;

    const now = new Date();

    const {insertedId} = await bookingCollection.insertOne({
        _id: new ObjectId(),
        userId: input.userId,
        trainId: input.trainId,
        providerTransactionId,
        status: "PENDING_PAYMENT",
        quantity: input.quantity,
        tickets: input.passengerNames.map((name)=> ({passengerName: name.trim()})),
        totalPaid: null,
        bookingReference: null,
        paymentSucceededAt: null,
        confirmedAt: null,
        refundNotice: null,
        createdAt: now,
        updatedAt: now
    });

    return {bookingId: insertedId.toString(), amount}
}