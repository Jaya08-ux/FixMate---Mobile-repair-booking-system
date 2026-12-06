import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";
import { markNotificationRead } from "../../../../lib/notifications";

export async function PATCH(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const { id } = await params;
    const found = await markNotificationRead(id, user);
    if (!found) return NextResponse.json({ error: "Notification not found." }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not update notification:", error);
    return NextResponse.json({ error: "Could not update notification." }, { status: 500 });
  }
}
