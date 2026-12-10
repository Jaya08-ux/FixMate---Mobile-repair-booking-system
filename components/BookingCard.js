"use client";

import { useState } from "react";
import StatusBadge from "./StatusBadge";

export default function BookingCard({ booking, admin = false, onStatusChange }) {
  const [rating, setRating] = useState(booking.rating || 0);
  const [review, setReview] = useState(booking.review || "");
  const [ratingMessage, setRatingMessage] = useState(booking.rating ? "Thanks for sharing your feedback." : "");
  const [ratingError, setRatingError] = useState("");
  const [savingRating, setSavingRating] = useState(false);
  const date = booking.date ? new Date(`${booking.date}T12:00:00`).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" }) : "Date not set";

  async function submitRating(event) {
    event.preventDefault();
    if (!rating) { setRatingError("Choose a star rating first."); return; }
    setSavingRating(true); setRatingError(""); setRatingMessage("");
    try {
      const response = await fetch(`/api/bookings/${booking._id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rating, review }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save your rating.");
      setRatingMessage("Thanks for sharing your feedback.");
    } catch (error) { setRatingError(error.message); }
    finally { setSavingRating(false); }
  }

  return (
    <article className="booking-card">
      <div className="booking-device-icon">▯</div>
      <div className="booking-main"><div className="booking-title-row"><h3>{booking.deviceModel || booking.device}</h3><StatusBadge status={booking.status} /></div><p>{booking.deviceModel ? `${booking.device} · ` : ""}{booking.issue}</p><div className="booking-meta"><span>▦ {date}</span><span>◷ {booking.time || "Time flexible"}</span>{booking.pickupLocation && <span>⌖ Pickup: {booking.pickupLocation}</span>}{admin && <span>✉ {booking.email}</span>}</div><div className="booking-payment"><strong>{booking.estimatedAmount == null ? "No estimate saved" : `Approx. ₹${Number(booking.estimatedAmount).toLocaleString("en-IN")}`}</strong><span>{booking.paymentMethod || "Payment not selected"} · {booking.paymentStatus || "Pending"}</span>{admin && booking.razorpayOrderId && <span>Order {booking.razorpayOrderId}</span>}{admin && booking.razorpayPaymentId && <span>Payment {booking.razorpayPaymentId}</span>}</div>
        {admin && booking.rating && <div className="saved-rating"><span aria-label={`${booking.rating} out of 5 stars`}>{"★".repeat(booking.rating)}{"☆".repeat(5 - booking.rating)}</span>{booking.review && <p>{booking.review}</p>}</div>}
        {!admin && booking.status === "Completed" && <form className="rating-form" onSubmit={submitRating}><label>Rate your repair service</label><div className="rating-stars" role="radiogroup" aria-label="Service rating">{[1, 2, 3, 4, 5].map((star) => <button key={star} type="button" role="radio" aria-checked={rating === star} aria-label={`${star} star${star === 1 ? "" : "s"}`} className={star <= rating ? "selected" : ""} onClick={() => { setRating(star); setRatingError(""); }}>★</button>)}</div><textarea value={review} onChange={(event) => setReview(event.target.value)} maxLength={500} rows={2} placeholder="Optional feedback about your repair" /><button className="button button-primary rating-submit" type="submit" disabled={savingRating}>{savingRating ? "Saving…" : booking.rating ? "Update rating" : "Submit rating"}</button>{ratingError && <small className="rating-error">{ratingError}</small>}{ratingMessage && <small className="rating-success" role="status">{ratingMessage}</small>}</form>}
      </div>
      {admin && <label className="status-select-label">Update status<select value={booking.status} onChange={(event) => onStatusChange(booking._id, event.target.value)}><option>Pending</option><option>Confirmed</option><option>In Progress</option><option>Ready for Pickup</option><option>Completed</option><option>Cancelled</option></select></label>}
    </article>
  );
}
