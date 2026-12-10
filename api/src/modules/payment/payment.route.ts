import { Router } from "express";
import paymentController from "./payment.controller.ts";

export const paymentRouter = Router();

paymentRouter.get("/", paymentController.getAllPayments)
paymentRouter.get("/init", paymentController.sslCommerzPayment)