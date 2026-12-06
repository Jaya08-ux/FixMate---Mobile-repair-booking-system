import { NextResponse } from "next/server";
import { changeBookingStatus, getBookingById, rateCompletedBooking } from "../../../../lib/bookings";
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
    const booking = await getBookingById(id);
    const found = await changeBookingStatus(id, status);
    if (!found) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    if (booking && booking.status !== status) {
      const decision = status === "Confirmed" ? "approved" : status === "Cancelled" && booking.status === "Pending" ? "not approved" : status === "Cancelled" ? "cancelled" : `updated to ${status}`;
      await addNotification({ recipient: booking.email, type: "booking-status", bookingId: id, message: `Your repair request was ${decision}.` });
    }
    return NextResponse.json({ success: true, status });
  } catch (error) {
    console.error("Could not update booking:", error);
    return NextResponse.json({ error: "Could not update booking. Check MongoDB settings." }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "client") return NextResponse.json({ error: "Please sign in with a client account." }, { status: 403 });
    const { id } = await params;
    const { rating, review = "" } = await request.json();
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return NextResponse.json({ error: "Choose a rating from 1 to 5 stars." }, { status: 400 });
    const cleanReview = String(review).trim().slice(0, 500);
    const saved = await rateCompletedBooking({ id, user, rating, review: cleanReview });
    if (!saved) return NextResponse.json({ error: "Only your completed repairs can be rated." }, { status: 400 });
    await addNotification({ recipient: "admin", type: "rating", bookingId: id, message: `${user.name} rated a completed repair ${rating}/5.` });
    return NextResponse.json({ success: true, rating, review: cleanReview });
  } catch (error) {
    console.error("Could not save repair rating:", error);
    return NextResponse.json({ error: "Could not save your rating." }, { status: 500 });
  }
}
