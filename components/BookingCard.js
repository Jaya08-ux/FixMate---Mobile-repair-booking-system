"use client";
import { useState } from "react";
import StatusBadge from "./StatusBadge";

export default function BookingCard({ booking, admin = false, onStatusChange }) {
  const [rating, setRating] = useState(booking.rating || 0);
  const [ratingMessage, setRatingMessage] = useState(booking.rating ? "Thanks for your rating!" : "");
  async function saveRating(value) {
    setRating(value);
    const response = await fetch(`/api/bookings/${booking._id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rating: value }) });
    const data = await response.json();
    setRatingMessage(response.ok ? "Thanks for your rating!" : data.error || "Could not save rating.");
  }
  const date = booking.date ? new Date(`${booking.date}T12:00:00`).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" }) : "Date not set";
  return (
    <article className="booking-card">
      <div className="booking-device-icon">▯</div>
      <div className="booking-main"><div className="booking-title-row"><h3>{booking.device}</h3><StatusBadge status={booking.status} /></div><p>{booking.issue}</p><div className="booking-meta"><span>▦ {date}</span><span>◷ {booking.time || "Time flexible"}</span>{admin && <span>✉ {booking.email}</span>}</div></div>
      {admin && <label className="status-select-label">Update status<select value={booking.status} onChange={(event) => onStatusChange(booking._id, event.target.value)}><option>Pending</option><option>Confirmed</option><option>In Progress</option><option>Ready for Pickup</option><option>Completed</option><option>Cancelled</option></select></label>}
      {!admin && booking.status === "Completed" && <div className="booking-rating"><span>Rate service</span><div>{[1,2,3,4,5].map((star) => <button key={star} type="button" aria-label={`${star} stars`} onClick={() => saveRating(star)} className={star <= rating ? "star-selected" : ""}>★</button>)}</div><small>{ratingMessage}</small></div>}
    </article>
  );
}
