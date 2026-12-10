import { NextResponse } from "next/server";
import { changeBookingStatus, listBookings } from "../../../../lib/bookings";
import { getCurrentUser } from "../../../../lib/auth";
import { addNotification } from "../../../../lib/notifications";

const allowedStatuses = ["Pending", "Confirmed", "In Progress", "Ready for Pickup", "Completed", "Cancelled"];

export async function PATCH(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Please sign in to update bookings." }, { status: 401 });
    if (user.role !== "admin") return NextResponse.json({ error: "Only admins can update booking status." }, { status: 403 });
    const { id } = await params;
    const { status } = await request.json();
    if (!allowedStatuses.includes(status)) return NextResponse.json({ error: "Invalid booking status." }, { status: 400 });
    const allBookings = await listBookings({ role: "admin" });
    const booking = allBookings.find((item) => item._id === id);
    const found = await changeBookingStatus(id, status);
    if (!found) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    if (booking && booking.status !== status) await addNotification({ recipient: booking.email, bookingId: id, message: `Your repair status is now ${status}.` });
    return NextResponse.json({ success: true, status });
  } catch (error) {
    console.error("Could not update booking:", error);
    return NextResponse.json({ error: "Could not update booking. Check MongoDB settings." }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "client") return NextResponse.json({ error: "Client sign-in required." }, { status: 403 });
    const { id } = await params;
    const { rating, review = "" } = await request.json();
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return NextResponse.json({ error: "Choose a rating from 1 to 5." }, { status: 400 });
    const { ObjectId } = await import("mongodb");
    if (!ObjectId.isValid(id)) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    const { getBookingsCollection } = await import("../../../../lib/db");
    const col = await getBookingsCollection();
    const result = await col.updateOne({ _id: new ObjectId(id), email: user.email, status: "Completed" }, { $set: { rating, review: String(review).slice(0, 500), ratedAt: new Date() } });
    if (!result.matchedCount) return NextResponse.json({ error: "Only your completed bookings can be rated." }, { status: 400 });
    await addNotification({ recipient: "admin", bookingId: id, message: `${user.name} rated a repair ${rating}/5.` });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not save rating:", error);
    return NextResponse.json({ error: "Could not save rating." }, { status: 500 });
  }
}
