import { ObjectId } from "mongodb";
import connectToMongo from "./mongodb";

async function collection() {
  const client = await connectToMongo();
  return client.db(process.env.MONGODB_DB || "fixmate").collection("notifications");
}

export async function addNotification(notification) {
  const col = await collection();
  await col.insertOne({ ...notification, read: false, createdAt: new Date() });
}

export async function listNotifications(user) {
  const col = await collection();
  return (await col.find({ recipient: user.role === "admin" ? "admin" : user.email }).sort({ createdAt: -1 }).limit(30).toArray())
    .map(({ _id, ...item }) => ({ ...item, _id: _id.toString() }));
}

export async function markNotificationRead(id, user) {
  if (!ObjectId.isValid(id)) return false;
  const col = await collection();
  return (await col.updateOne({ _id: new ObjectId(id), recipient: user.role === "admin" ? "admin" : user.email }, { $set: { read: true } })).matchedCount > 0;
}
