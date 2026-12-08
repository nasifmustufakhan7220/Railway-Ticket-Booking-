import "dotenv/config";

import { client, db } from "../config/db.ts";
import { trainCollection, type Train } from "../modules/train/train.model.ts";

type SeedTrain = Omit<
  Train,
  | "timezone"
  | "capacity"
  | "confirmedCount"
  | "status"
  | "createdAt"
  | "updatedAt"
  | "operatorId"
  | "operatorName"
  | "operatorEmail"
>;

const SEED_TRAINS: SeedTrain[] = [
  { trainName: "Suborno Express 701", origin: "Dhaka", destination: "Chattogram", departureTime: "2026-12-10T06:30", arrivalTime: "2026-12-10T11:30", fare: 850 },
  { trainName: "Suborno Express 702", origin: "Chattogram", destination: "Dhaka", departureTime: "2026-12-10T15:30", arrivalTime: "2026-12-10T20:30", fare: 850 },
  { trainName: "Parjatak Express 803", origin: "Dhaka", destination: "Sylhet", departureTime: "2026-12-11T07:00", arrivalTime: "2026-12-11T13:00", fare: 700 },
  { trainName: "Parjatak Express 804", origin: "Sylhet", destination: "Dhaka", departureTime: "2026-12-11T14:30", arrivalTime: "2026-12-11T20:30", fare: 700 },
  { trainName: "Sundarban Express 725", origin: "Dhaka", destination: "Khulna", departureTime: "2026-12-12T08:00", arrivalTime: "2026-12-12T14:00", fare: 900 },
  { trainName: "Sundarban Express 726", origin: "Khulna", destination: "Dhaka", departureTime: "2026-12-12T15:00", arrivalTime: "2026-12-12T21:00", fare: 900 },
  { trainName: "Ekota Express 705", origin: "Dhaka", destination: "Dinajpur", departureTime: "2026-12-13T09:00", arrivalTime: "2026-12-13T18:00", fare: 780 },
  { trainName: "Ekota Express 706", origin: "Dinajpur", destination: "Dhaka", departureTime: "2026-12-13T20:00", arrivalTime: "2026-12-14T05:00", fare: 780 },
  { trainName: "Padma Express 717", origin: "Dhaka", destination: "Rajshahi", departureTime: "2026-12-14T10:15", arrivalTime: "2026-12-14T16:30", fare: 750 },
  { trainName: "Padma Express 718", origin: "Rajshahi", destination: "Dhaka", departureTime: "2026-12-14T17:00", arrivalTime: "2026-12-14T23:15", fare: 750 },
  { trainName: "Silk City Express 753", origin: "Dhaka", destination: "Rajshahi", departureTime: "2026-12-15T14:40", arrivalTime: "2026-12-15T21:00", fare: 800 },
  { trainName: "Silk City Express 754", origin: "Rajshahi", destination: "Dhaka", departureTime: "2026-12-16T06:00", arrivalTime: "2026-12-16T12:20", fare: 800 },
  { trainName: "Mohanagar Express 721", origin: "Dhaka", destination: "Sylhet", departureTime: "2026-12-16T21:30", arrivalTime: "2026-12-17T04:30", fare: 720 },
  { trainName: "Mohanagar Express 722", origin: "Sylhet", destination: "Dhaka", departureTime: "2026-12-17T22:00", arrivalTime: "2026-12-18T05:00", fare: 720 },
  { trainName: "Tista Express 727", origin: "Dhaka", destination: "Dewanganj", departureTime: "2026-12-18T07:45", arrivalTime: "2026-12-18T13:45", fare: 640 },
  { trainName: "Tista Express 728", origin: "Dewanganj", destination: "Dhaka", departureTime: "2026-12-18T15:00", arrivalTime: "2026-12-18T21:00", fare: 640 },
  { trainName: "Rangpur Express 771", origin: "Dhaka", destination: "Rangpur", departureTime: "2026-12-19T08:30", arrivalTime: "2026-12-19T18:00", fare: 820 },
  { trainName: "Rangpur Express 772", origin: "Rangpur", destination: "Dhaka", departureTime: "2026-12-19T19:30", arrivalTime: "2026-12-20T05:00", fare: 820 },
  { trainName: "Cox's Bazar Express 811", origin: "Dhaka", destination: "Cox's Bazar", departureTime: "2026-12-20T06:00", arrivalTime: "2026-12-20T14:30", fare: 1100 },
  { trainName: "Cox's Bazar Express 812", origin: "Cox's Bazar", destination: "Dhaka", departureTime: "2026-12-20T15:30", arrivalTime: "2026-12-21T00:00", fare: 1100 },
];

type OperatorRow = {
  _id: { toString(): string };
  name?: string;
  email: string;
};

async function main() {
  await client.connect();

  const operator = (await db.collection("user").findOne({ role: "OPERATOR" })) as
    | OperatorRow
    | null;

  if (!operator) {
    console.error(
      "No OPERATOR user found. Create or promote an Operator, then run the seed again.",
    );
    process.exitCode = 1;
    return;
  }

  const operatorFields = {
    operatorId: operator._id.toString(),
    operatorName: operator.name?.trim() || operator.email,
    operatorEmail: operator.email,
  };

  const now = new Date().toISOString();
  let inserted = 0;
  let skipped = 0;

  for (const seed of SEED_TRAINS) {
    const train: Train = {
      ...seed,
      timezone: "Asia/Dhaka",
      capacity: 100,
      confirmedCount: 0,
      ...operatorFields,
      status: "PENDING",
      createdAt: now,
      updatedAt: now,
    };

    // Keyed by train name so re-running the seed never duplicates rows.
    const result = await trainCollection.updateOne(
      { trainName: train.trainName },
      { $setOnInsert: train },
      { upsert: true },
    );

    if (result.upsertedCount > 0) {
      inserted += 1;
    } else {
      skipped += 1;
    }
  }

  const total = await trainCollection.countDocuments();

  console.log(`Operator: ${operatorFields.operatorName} <${operatorFields.operatorEmail}>`);
  console.log(`Inserted: ${inserted}`);
  console.log(`Already existed (skipped): ${skipped}`);
  console.log(`Total trains in railwayDB.trains: ${total}`);
}

try {
  await main();
} catch (error) {
  console.error("Failed to seed trains:", error);
  process.exitCode = 1;
} finally {
  await client.close();
}
