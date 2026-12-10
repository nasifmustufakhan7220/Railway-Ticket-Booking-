import { Router } from "express";

import { requireRole } from "../../middleware/require-role.ts";
import trainController from "./train.controller.ts";

export const trainRouter = Router();

trainRouter.get("/", trainController.getAllTrains);
trainRouter.get("/single/:trainId", trainController.getTrainById)

// Only an Operator may create a train; the guard derives the role from the
// server-owned session, so a client cannot claim a role in the body.
trainRouter.post("/", requireRole("OPERATOR"), trainController.createTrain);

// Only an Admin may accept a pending train.
trainRouter.patch(
  "/:trainId/accept",
  requireRole("ADMIN"),
  trainController.acceptTrain,
);
