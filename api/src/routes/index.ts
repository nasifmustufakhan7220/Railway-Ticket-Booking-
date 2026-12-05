import { Router } from "express";
import { trainRouter } from "../modules/train/train.route.ts";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import { bookingRouter } from "../modules/booking/booking.route.ts";
import { paymentRouter } from "../modules/payment/payment.route.ts";
import { adminUserRouter } from "../modules/identity/user.routes.ts";

const router = Router();

router.use("/admin/users", adminUserRouter);

router.use("/trains", trainRouter);

router.use("/availability", availabilityRouter);

router.use("/booking", bookingRouter);

router.use("/payment", paymentRouter);


export default router;