import { ObjectId } from "mongodb";

import { isRole, type Role } from "../../lib/roles.ts";
import {
  userCollection,
  type AdminUser,
  type UserDocument,
} from "./user.model.ts";

function normalizeUser(doc: UserDocument): AdminUser | null {
  if (!doc._id || typeof doc.email !== "string") {
    return null;
  }

  return {
    id: doc._id.toHexString(),
    name: typeof doc.name === "string" && doc.name.trim() ? doc.name : doc.email,
    email: doc.email,
    role: isRole(doc.role) ? doc.role : "PASSENGER",
  };
}

const loadAllUsers = async (): Promise<AdminUser[]> => {
  const docs = await userCollection
    .find(
      {},
      { projection: { name: 1, email: 1, role: 1, createdAt: 1 } },
    )
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray();

  return docs
    .map(normalizeUser)
    .filter((user): user is AdminUser => user !== null);
};

const changeUserRole = async (
  userId: string,
  role: Role,
): Promise<AdminUser | null> => {
  if (!ObjectId.isValid(userId)) {
    return null;
  }

  const updated = await userCollection.findOneAndUpdate(
    { _id: new ObjectId(userId) },
    { $set: { role, updatedAt: new Date() } },
    { returnDocument: "after" },
  );

  return updated ? normalizeUser(updated) : null;
};

export default {
  loadAllUsers,
  changeUserRole,
};
