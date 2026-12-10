import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";
import { markNotificationRead } from "../../../../lib/notifications";

export async function PATCH(_request, { params }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const { id } = await params;
  if (!await markNotificationRead(id, user)) return NextResponse.json({ error: "Notification not found." }, { status: 404 });
  return NextResponse.json({ success: true });
}
