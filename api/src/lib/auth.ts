import 'dotenv/config';
import { betterAuth } from 'better-auth';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { db, client } from '../config/db.ts';

export const trustedOrigins = (
  process.env.TRUSTED_ORIGINS ??
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL ??
  'http://localhost:3000'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const auth = betterAuth({
  appName: "Railway Express",
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:5000",
  trustedOrigins,
  database: mongodbAdapter(db,{client}),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: ["PASSENGER", "OPERATOR", "ADMIN"],
        required: true,
        input: false,
        defaultValue: "PASSENGER",
      },
    },
  },
})
