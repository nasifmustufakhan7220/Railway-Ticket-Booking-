import SSLCommerzPayment from 'sslcommerz-lts';
import type { Request, Response } from "express";
import paymentService from "./payment.service.ts";

import 'dotenv/config';

const getAllPayments = async (req:Request, res:Response) => {
    const payments = await paymentService.loadAllPayments();
    res.send({data: payments})
}

const sslCommerzPayment = async (req: Request, res: Response) => {
    const docs = req.body;
    console.log("Received payment init request:", docs.passengersName.split(",")[0]);
  try {
    const data = {
      total_amount: docs.totalPrice,
      currency: "BDT",
      tran_id: `REF_${Date.now()}`, // unique
      success_url: "http://localhost:5000/api/v1/payment/success",
      fail_url: "http://localhost:5000/api/v1/payment/fail",
      cancel_url: "http://localhost:5000/api/v1/payment/cancel",
      ipn_url: "http://localhost:5000/api/v1/payment/ipn",
      shipping_method: "NO",
      product_name: "Ticket",
      product_category: "Ticket",
      product_profile: "general",
      cus_name: docs.passengersName.split(",")[0],
      cus_email: docs.passengerEmail,
      cus_add1: "Dhaka",
      cus_add2: "Dhaka",
      cus_city: "Dhaka",
      cus_state: "Dhaka",
      cus_postcode: "1000",
      cus_country: "Bangladesh",
      cus_phone: "01711111111",
      cus_fax: "01711111111",
      ship_name: docs.passengersName.split(",")[0],
      ship_add1: "Dhaka",
      ship_add2: "Dhaka",
      ship_city: "Dhaka",
      ship_state: "Dhaka",
      ship_postcode: 1000,
      ship_country: "Bangladesh",
    };

    const storeId = process.env.SSLCOMMERCE_STORE_ID;
    const storePass = process.env.SSLCOMMERCE_STORE_PASS;
    const isLive = process.env.SSLCOMMERCE_STORE_IS_LIVE === "true";

    if (!storeId || !storePass) {
      return res.status(500).send({
        success: false,
        message: "Missing SSLCommerz store credentials",
      });
    }

    const sslcz = new SSLCommerzPayment(storeId, storePass, isLive);
    const apiResponse = await sslcz.init(data);

    console.log("SSLCommerz init response:", JSON.stringify(apiResponse, null, 2));

    const gatewayPageURL = apiResponse?.GatewayPageURL;
    if (!gatewayPageURL) {
      return res.status(502).send({
        success: false,
        message: "GatewayPageURL not returned by SSLCommerz",
        apiResponse,
      });
    }

    return res.send({ success: true, url: gatewayPageURL });
  } catch (error) {
    console.error("SSLCommerz init failed:", error);
    return res.status(502).send({
      success: false,
      message: "SSLCommerz init failed",
      error: error instanceof Error ? error.message : String(error),
    });
  }
};

export default {
    getAllPayments,
    sslCommerzPayment
}