import { getClientPromise } from "./mongodb";

export async function ensureIndexes() {
  const client = await getClientPromise();
  const db = client.db("wad-01");

  const userCollection = db.collection("user");

  await userCollection.createIndex({ email: 1 }, { unique: true });
}
