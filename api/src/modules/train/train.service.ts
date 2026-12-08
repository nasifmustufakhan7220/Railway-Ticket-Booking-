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

export default {
  loadAllTrains,
  createTrain,
};
