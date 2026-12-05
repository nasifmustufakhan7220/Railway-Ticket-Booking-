import { betterAuth } from "better-auth"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"

const client = new MongoClient(
  `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.vwk5wcf.mongodb.net/`
)
const db = client.db("railwayDB")

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: ["passanger", "operator", "admin"],
        input: false,
        defaultValue: "passanger",
      },
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
})
