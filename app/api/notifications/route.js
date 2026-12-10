import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../lib/auth";
import { listNotifications } from "../../../lib/notifications";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  return NextResponse.json(await listNotifications(user));
}
