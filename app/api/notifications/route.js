import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../lib/auth";
import { listNotifications } from "../../../lib/notifications";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    if (!["admin", "client"].includes(user.role)) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
    return NextResponse.json(await listNotifications(user));
  } catch (error) {
    console.error("Could not load notifications:", error);
    return NextResponse.json({ error: "Could not load notifications." }, { status: 500 });
  }
}
