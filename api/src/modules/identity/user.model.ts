import { ObjectId } from "mongodb";

import { db } from "../../config/db.ts";
import type { Role } from "../../lib/roles.ts";

/**
 * Better Auth owns the `user` collection. The dashboard only projects the
 * fields it needs, so any additional Better Auth columns are ignored here.
 */
export interface UserDocument {
  _id: ObjectId;
  name?: string;
  email: string;
  role?: Role;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export const userCollection = db.collection<UserDocument>("user");
