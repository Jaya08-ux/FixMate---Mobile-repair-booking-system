import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../lib/auth";
import { createQuestion, listQuestions } from "../../../lib/faqs";
import { addNotification } from "../../../lib/notifications";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    if (!["admin", "client"].includes(user.role)) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
    return NextResponse.json(await listQuestions(user));
  } catch (error) {
    console.error("Could not load customer questions:", error);
    return NextResponse.json({ error: "Could not load customer questions." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "client") return NextResponse.json({ error: "Please sign in with a client account." }, { status: 403 });
    const { question: rawQuestion } = await request.json();
    const question = String(rawQuestion || "").trim();
    if (question.length < 5 || question.length > 1000) return NextResponse.json({ error: "Enter a question between 5 and 1,000 characters." }, { status: 400 });
    const item = await createQuestion(user, question);
    await addNotification({ recipient: "admin", faqId: item._id, type: "question", message: `${user.name} asked a question.` });
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("Could not submit customer question:", error);
    return NextResponse.json({ error: "Could not submit your question." }, { status: 500 });
  }
}
