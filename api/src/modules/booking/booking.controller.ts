import type { Request, Response } from "express";
import { auth } from "../../lib/auth.ts";
import { fromNodeHeaders } from "better-auth/node";
import { createBooking } from "./booking.service.ts";
export interface CreateBooking {
  trainId: string;
  passengerNames: string[];
  passengers: number;
}

export const bookingHandler = async (req: Request, res: Response) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  if (!session) {
    return res.status(401).json({ error: { code: "UNAUTHENTICATED" } });
  }

  const userId = session.user.id;
  const idempotencyKey = req.headers["idempotency-key"] as string | undefined;

  if (!idempotencyKey) {
    return res.status(400).json({ error: { code: "MISSING_IDEMPOTENCY_KEY" } });
  }

  const body = req.body;

  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: { code: "INVALID_REQUEST_BODY" } });
  }

  const { trainId, passengerNames, passengers } = body as CreateBooking;
  if (
    typeof trainId !== "string" ||
    !Number.isInteger(passengers) ||
    passengers < 1 ||
    passengers > 100 ||
    !Array.isArray(passengerNames) ||
    passengerNames.length !== passengers ||
    passengerNames.some((n) => typeof n !== "string" || !n.trim())
  ) {
    return res.status(400).json({ error: { code: "VALIDATION_ERROR" } });
  }

  try{
    const result = await createBooking({
      userId: userId,
      trainId,
      quantity: passengers,
      passengerNames,
    });
    return res.status(201).json({data: result});
  }catch (err) {
    return res.status(400).json({ error: { message: (err as Error).message } })
  }
};
