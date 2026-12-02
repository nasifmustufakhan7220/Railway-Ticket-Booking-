import type { Request, Response } from "express";
import bookingService from "./booking.service.ts";

const getAllBookings = async(req:Request, res:Response)=>{
    const booking = await bookingService.loadAllBookings();
    res.send({data: booking});
}

export default{
    getAllBookings
}