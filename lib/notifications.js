import { ObjectId } from "mongodb";
import connectToMongo from "./mongodb";

async function getCollection() {
  const client = await connectToMongo();
  return client.db(process.env.MONGODB_DB || "fixmate").collection("notifications");
}

export async function addNotification({ recipient, message, bookingId, faqId, type }) {
  const collection = await getCollection();
  await collection.insertOne({ recipient, message, bookingId, faqId, type, read: false, createdAt: new Date() });
}

export async function listNotifications(user) {
  const collection = await getCollection();
  const recipient = user.role === "admin" ? "admin" : user.email;
  const items = await collection.find({ recipient }).sort({ createdAt: -1 }).limit(50).toArray();
  return items.map(({ _id, ...item }) => ({ ...item, _id: _id.toString() }));
}

export async function markNotificationRead(id, user) {
  if (!ObjectId.isValid(id)) return false;
  const collection = await getCollection();
  const recipient = user.role === "admin" ? "admin" : user.email;
  const result = await collection.updateOne({ _id: new ObjectId(id), recipient }, { $set: { read: true } });
  return result.matchedCount > 0;
}
