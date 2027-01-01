import { client, connectToMongoDB } from "../config/db.ts";
import { bookingCollection } from "../modules/booking/booking.model.ts";

async function main (){
    await connectToMongoDB();

    await bookingCollection.createIndex(
        {userId: 1, idempotencyKey: 1},
        {unique: true, name: "booking_user_idempotency_unique"}
    );

    await client.close();
}
main().catch((err) => {
  console.error(err)
  process.exit(1)
})