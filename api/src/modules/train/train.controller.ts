import type { Request, Response } from "express";
import { fromNodeHeaders } from "better-auth/node";

import { auth } from "../../lib/auth.ts";
import { sendError } from "../../lib/http-error.ts";
import { isRole } from "../../lib/roles.ts";
import trainService, { type CreateTrainInput } from "./train.service.ts";

type ValidationResult =
  | { ok: true; value: CreateTrainInput }
  | { ok: false; message: string };

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/** The form sends fare as a string; accept either a string or a number. */
function parseFare(value: unknown): number | null {
  if (typeof value !== "string" && typeof value !== "number") {
    return null;
  }

  const fare = typeof value === "string" ? Number(value) : value;

  if (!Number.isFinite(fare) || fare < 0) {
    return null;
  }

  return fare;
}

function validateCreateTrainBody(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, message: "Request body must be a JSON object." };
  }

  const record = body as Record<string, unknown>;

  if (!isNonEmptyString(record.trainName)) {
    return { ok: false, message: "Field 'trainName' is required." };
  }

  if (!isNonEmptyString(record.origin)) {
    return { ok: false, message: "Field 'origin' is required." };
  }

  if (!isNonEmptyString(record.destination)) {
    return { ok: false, message: "Field 'destination' is required." };
  }

  if (!isNonEmptyString(record.departureTime)) {
    return { ok: false, message: "Field 'departureTime' is required." };
  }

  if (!isNonEmptyString(record.arrivalTime)) {
    return { ok: false, message: "Field 'arrivalTime' is required." };
  }

  const fare = parseFare(record.fare);

  if (fare === null) {
    return {
      ok: false,
      message: "Field 'fare' must be a non-negative number.",
    };
  }

  return {
    ok: true,
    value: {
      trainName: record.trainName.trim(),
      origin: record.origin.trim(),
      destination: record.destination.trim(),
      departureTime: record.departureTime.trim(),
      arrivalTime: record.arrivalTime.trim(),
      fare,
    },
  };
}

function readQueryValue(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function readPassengerCount(value: unknown): number | undefined {
  const raw = readQueryValue(value);

  if (!raw) {
    return undefined;
  }

  const count = Number(raw);

  if (!Number.isInteger(count) || count < 1) {
    return undefined;
  }

  return count;
}

const getAllTrains = async (req: Request, res: Response) => {
  const origin =
    readQueryValue(req.query.origin) ?? readQueryValue(req.query.from);
  const destination =
    readQueryValue(req.query.destination) ?? readQueryValue(req.query.to);
  const departureDate =
    readQueryValue(req.query.departureDate) ?? readQueryValue(req.query.date);
  const view = readQueryValue(req.query.view);
  const passengerCount  = readPassengerCount(req.query.passengerCount );

  const hasAnySearchParam = Boolean(origin || destination || departureDate);
  const hasAllSearchParams = Boolean(origin && destination && departureDate);

  if (hasAnySearchParam && !hasAllSearchParams) {
    sendError(
      res,
      400,
      "VALIDATION_ERROR",
      "origin, destination, and departureDate are required for train search.",
    );
    return;
  }

  // Public search: only ACCEPTED (live) trains matching the criteria.
  if (hasAllSearchParams) {
    const trains = await trainService.searchTrains({
      origin: origin as string,
      destination: destination as string,
      departureDate: departureDate as string,
      passengerCount: passengerCount ,
    });

    res.send({ data: trains });
    return;
  }

  // Management view: Operator/Admin dashboard needs pending + accepted trains.
  // Role is derived from the server-owned session (never from the request).
  if (view === "manage") {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });
    const role = (session?.user as { role?: unknown } | undefined)?.role;

    if (!session?.user) {
      sendError(res, 401, "UNAUTHENTICATED", "Authentication required.");
      return;
    }

    if (!isRole(role) || (role !== "OPERATOR" && role !== "ADMIN")) {
      sendError(
        res,
        403,
        "FORBIDDEN",
        "You do not have permission to perform this action.",
      );
      return;
    }

    const trains = await trainService.loadAllTrains();
    res.send({ data: trains });
    return;
  }

  // Public default: list accepted trains only (pending trains are not public).
  const trains = await trainService.loadAcceptedTrains(passengerCount);
  res.send({ data: trains });
};

const getTrainById = async (req: Request, res: Response) => {
  const trainId = req.params.trainId;

  if (typeof trainId !== "string" || !trainId.trim()) {
    sendError(res, 400, "VALIDATION_ERROR", "Invalid train id.");
    return;
  }

  try {
    const train = await trainService.getTrainById(trainId);

    if (!train) {
      sendError(res, 404, "NOT_FOUND", "Train not found.");
      return;
    }

    res.send({ data: train });
  } catch (error) {
    console.error("Failed to get train by id:", error);
    sendError(res, 500, "INTERNAL_ERROR", "Unable to retrieve the train.");
  }
}

const createTrain = async (req: Request, res: Response) => {
  const validation = validateCreateTrainBody(req.body);

  if (!validation.ok) {
    sendError(res, 400, "VALIDATION_ERROR", validation.message);
    return;
  }

  const session = res.locals.session as
    | { user?: { id?: unknown; name?: unknown; email?: unknown } }
    | undefined;

  const user = session?.user;
  const operatorId = typeof user?.id === "string" ? user.id : null;

  if (!operatorId) {
    sendError(res, 401, "UNAUTHENTICATED", "Authentication required.");
    return;
  }

  const operatorEmail = typeof user?.email === "string" ? user.email : "";
  const operatorName =
    typeof user?.name === "string" && user.name.trim()
      ? user.name
      : operatorEmail;

  try {
    const train = await trainService.createTrain(validation.value, {
      operatorId,
      operatorName,
      operatorEmail,
    });

    res.status(201).send({ data: train });
  } catch (error) {
    console.error("Failed to create train:", error);
    sendError(res, 500, "INTERNAL_ERROR", "Unable to create the train.");
  }
};

const acceptTrain = async (req: Request, res: Response) => {
  const trainId = req.params.trainId;

  if (typeof trainId !== "string" || !trainId.trim()) {
    sendError(res, 400, "VALIDATION_ERROR", "Invalid train id.");
    return;
  }

  try {
    const result = await trainService.acceptTrain(trainId);

    if (!result.ok) {
      if (result.reason === "NOT_FOUND") {
        sendError(res, 404, "NOT_FOUND", "Train not found.");
        return;
      }

      sendError(
        res,
        409,
        "TRAIN_NOT_PENDING",
        "This train has already been accepted.",
      );
      return;
    }

    res.send({ data: result.train });
  } catch (error) {
    console.error("Failed to accept train:", error);
    sendError(res, 500, "INTERNAL_ERROR", "Unable to accept the train.");
  }
};

export default {
  getAllTrains,
  createTrain,
  acceptTrain,
  getTrainById
};
