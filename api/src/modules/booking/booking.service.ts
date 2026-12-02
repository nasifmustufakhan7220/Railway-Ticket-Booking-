import { bookingCollection, type Booking } from "./booking.model.ts";

const loadAllBookings = async (): Promise<Booking[]> => {
  return bookingCollection.find().toArray();
}


export default {
  loadAllBookings
}

