import { ObjectId } from "mongodb";

import { trainCollection, type Train } from "./train.model.ts";

export type CreateTrainInput = {
  trainName: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  fare: number;
};

export type TrainOperator = {
  operatorId: string;
  operatorName: string;
  operatorEmail: string;
};

export type AcceptTrainResult =
  | { ok: true; train: Train }
  | { ok: false; reason: "NOT_FOUND" | "NOT_PENDING" };

const loadAllTrains = async (): Promise<Train[]> => {
  return trainCollection.find().toArray();
};

/**
 * Saves a new train. Capacity, counter, status, timezone and timestamps are
 * server-owned and never come from the request body. The operator fields are
 * taken from the verified session, not from the client.
 */
const createTrain = async (input: CreateTrainInput,operator: TrainOperator,): Promise<Train> => {
  const now = new Date().toISOString();

  const train: Train = {
    trainName: input.trainName,
    origin: input.origin,
    destination: input.destination,
    departureTime: input.departureTime,
    arrivalTime: input.arrivalTime,
    timezone: "Asia/Dhaka",
    fare: input.fare,
    capacity: 100,
    confirmedCount: 0,
    operatorId: operator.operatorId,
    operatorName: operator.operatorName,
    operatorEmail: operator.operatorEmail,
    status: "PENDING",
    createdAt: now,
    updatedAt: now,
  };

  const result = await trainCollection.insertOne(train);

  return { ...train, _id: result.insertedId };
};

/**
 * Approves a pending train. The conditional filter makes the status change
 * atomic: only a train that is still PENDING can become ACCEPTED, so two
 * admins clicking at the same time cannot both approve it.
 */
const acceptTrain = async (trainId: string): Promise<AcceptTrainResult> => {
  if (!ObjectId.isValid(trainId)) {
    return { ok: false, reason: "NOT_FOUND" };
  }

  const objectId = new ObjectId(trainId);

  const train = await trainCollection.findOneAndUpdate(
    { _id: objectId, status: "PENDING" },
    {
      $set: {
        status: "ACCEPTED",
        updatedAt: new Date().toISOString(),
      },
    },
    { returnDocument: "after" },
  );

  if (train) {
    return { ok: true, train };
  }

  const exists = await trainCollection.findOne(
    { _id: objectId },
    { projection: { _id: 1 } },
  );

  return exists
    ? { ok: false, reason: "NOT_PENDING" }
    : { ok: false, reason: "NOT_FOUND" };
};

export default {
  loadAllTrains,
  createTrain,
  acceptTrain,
};
