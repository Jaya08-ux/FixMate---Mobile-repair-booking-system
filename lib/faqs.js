import { ObjectId } from "mongodb";
import connectToMongo from "./mongodb";

async function getCollection() {
  const client = await connectToMongo();
  return client.db(process.env.MONGODB_DB || "fixmate").collection("questions");
}

export async function listQuestions(user) {
  const collection = await getCollection();
  const filter = user.role === "admin" ? {} : { email: user.email };
  const questions = await collection.find(filter).sort({ createdAt: -1 }).limit(100).toArray();
  return questions.map(({ _id, ...question }) => ({ ...question, _id: _id.toString() }));
}

export async function createQuestion(user, question) {
  const collection = await getCollection();
  const item = { name: user.name, email: user.email, question, answer: "", createdAt: new Date(), answeredAt: null };
  const result = await collection.insertOne(item);
  return { ...item, _id: result.insertedId.toString() };
}

export async function answerQuestion(id, answer) {
  if (!ObjectId.isValid(id)) return null;
  const collection = await getCollection();
  const question = await collection.findOne({ _id: new ObjectId(id) });
  if (!question) return null;
  const answeredAt = new Date();
  await collection.updateOne({ _id: question._id }, { $set: { answer, answeredAt } });
  return { ...question, _id: question._id.toString(), answer, answeredAt };
}
