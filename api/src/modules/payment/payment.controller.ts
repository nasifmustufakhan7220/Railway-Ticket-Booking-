import type { Request, Response } from "express";
import paymentService from "./payment.service.ts";

import 'dotenv/config';

const getAllPayments = async (req:Request, res:Response) => {
    const payments = await paymentService.loadAllPayments();
    res.send({data: payments})
}

const sslCommerzPayment = async (req:Request, res:Response) => {
    const GatewayPageURL = await paymentService.initPayment();
    if (!GatewayPageURL) {
        return res.status(502).json({ error: { code: "PAYMENT_PROVIDER_ERROR" } });
    }
    res.send({status: true, url: GatewayPageURL });
}

export default {
    getAllPayments,
    sslCommerzPayment
}