import { NextResponse } from "next/server";
import { createBooking, listBookings } from "../../../lib/bookings";
import { getCurrentUser } from "../../../lib/auth";
import { estimateRepair } from "../../../lib/pricing";
import { resolvePickupLocation } from "../../../lib/locations";
import { addNotification } from "../../../lib/notifications";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Please sign in to view bookings." }, { status: 401 });
    return NextResponse.json(await listBookings(user));
  } catch (error) {
    console.error("Could not load bookings:", error);
    return NextResponse.json({ error: "Could not load bookings. Check MongoDB settings." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Please sign in before booking a repair." }, { status: 401 });
    if (user.role !== "client") return NextResponse.json({ error: "Only client accounts can create bookings." }, { status: 403 });
    const body = await request.json();
    const required = ["device", "deviceModel", "issue", "date"];
    if (required.some((field) => !String(body[field] || "").trim())) {
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    }
    const pickupLocation = resolvePickupLocation(body);
    if (!pickupLocation) return NextResponse.json({ error: "Please select or enter a valid phone pickup location." }, { status: 400 });
    const booking = await createBooking({ user, device: String(body.device), deviceModel: String(body.deviceModel), issue: String(body.issue), repairType: String(body.repairType || "other"), estimatedAmount: estimateRepair(String(body.repairType || "other")), paymentMethod: "COD", paymentStatus: "Due on completion", pickupLocation, date: String(body.date), time: String(body.time || "Flexible") });
    await addNotification({ recipient: "admin", type: "booking", bookingId: booking._id, message: `${user.name} booked a repair for ${booking.device}.` });
    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error("Could not create booking:", error);
    return NextResponse.json({ error: "Could not save booking. Check MongoDB settings." }, { status: 500 });
  }
}
