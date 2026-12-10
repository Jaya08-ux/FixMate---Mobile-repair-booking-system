import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";
import { answerQuestion } from "../../../../lib/faqs";
import { addNotification } from "../../../../lib/notifications";

export async function PATCH(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") return NextResponse.json({ error: "Only admins can answer questions." }, { status: 403 });
    const { id } = await params;
    const { answer: rawAnswer } = await request.json();
    const answer = String(rawAnswer || "").trim();
    if (answer.length < 2 || answer.length > 2000) return NextResponse.json({ error: "Enter an answer between 2 and 2,000 characters." }, { status: 400 });
    const question = await answerQuestion(id, answer);
    if (!question) return NextResponse.json({ error: "Question not found." }, { status: 404 });
    await addNotification({ recipient: question.email, faqId: id, type: "answer", message: "FixMate admin answered your question." });
    return NextResponse.json({ success: true, question });
  } catch (error) {
    console.error("Could not answer customer question:", error);
    return NextResponse.json({ error: "Could not save the answer." }, { status: 500 });
  }
}
