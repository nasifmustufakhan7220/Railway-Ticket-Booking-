import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export interface Train {
  _id?: ObjectId;

  trainName: string;

  origin: string;
  destination: string;

  departureTime: string;
  arrivalTime: string;
  timezone: "Asia/Dhaka";

  fare: number;

  capacity: 100;
  confirmedCount: number;

  operatorId: string;
  operatorName: string;
  operatorEmail: string;

  status: "PENDING" | "ACCEPTED";

  createdAt: string;
  updatedAt: string;
}

export const trainCollection = db.collection<Train>("trains");
