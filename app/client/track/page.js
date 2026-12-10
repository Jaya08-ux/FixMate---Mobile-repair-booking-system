"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const stages = ["Pending", "Confirmed", "In Progress", "Ready for Pickup", "Completed"];
const labels = ["Request received", "Booking confirmed", "Repair in progress", "Ready for pickup", "Repair complete"];

function BookingTimeline({ booking }) {
  const cancelled = booking.status === "Cancelled";
  const currentIndex = stages.indexOf(booking.status);
  const date = booking.date ? new Date(`${booking.date}T12:00:00`).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" }) : "Date pending";
  return <article className="tracking-card"><div className="tracking-card-top"><div className="tracking-device-mark">▯</div><div className="tracking-device-info"><span>REPAIR BOOKING</span><h2>{booking.deviceModel || booking.device}</h2><p>{booking.deviceModel ? `${booking.device} · ` : ""}{booking.issue}</p></div><div className={`tracking-status-chip ${cancelled ? "is-cancelled" : ""}`}>{cancelled ? "Cancelled" : booking.status}</div></div>
    <div className={`repair-timeline ${cancelled ? "timeline-cancelled" : ""}`} aria-label={`Repair status: ${booking.status}`}>
      {stages.map((stage, index) => {
        const done = !cancelled && currentIndex >= index;
        const current = !cancelled && currentIndex === index;
        return <div className={`timeline-step ${done ? "is-done" : ""} ${current ? "is-current" : ""}`} key={stage}><span className="timeline-dot">{done ? "✓" : String(index + 1).padStart(2,"0")}</span><div><strong>{labels[index]}</strong>{current && <small>Current status</small>}</div></div>;
      })}
    </div>
    <div className="tracking-meta"><span>Appointment: <b>{date}</b></span><span>Drop-off: <b>{booking.time || "Flexible"}</b></span>{booking.pickupLocation && <span>Pickup: <b>{booking.pickupLocation}</b></span>}</div>
  </article>;
}

export default function TrackRepairsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("/api/bookings").then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load your repairs.");
      setBookings(data);
    }).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);
  const activeBookings = bookings.filter((booking) => booking.status !== "Cancelled");
  return <div className="dashboard-page wrap tracking-page"><Link className="back-link" href="/client/dashboard">← Back to dashboard</Link><div className="tracking-heading"><div><span className="eyebrow">YOUR REPAIR JOURNEY</span><h1>Track your <em>repair.</em></h1><p>See each step from the moment we receive your request to pickup.</p></div><div className="tracking-heading-art"><img src="https://images.unsplash.com/photo-1746005718007-2cc042848478?auto=format&fit=crop&w=800&q=85" alt="Phone repair in progress"/></div></div>
    {loading ? <section className="panel empty-state"><span className="loader"/>Loading your bookings…</section> : error ? <div className="notice notice-error">{error}</div> : bookings.length ? <><div className="tracking-summary"><b>{activeBookings.length.toString().padStart(2,"0")}</b><span>repairs being tracked</span><Link href="/client/book">+ Book another repair</Link></div><div className="tracking-list">{bookings.map((booking) => <BookingTimeline booking={booking} key={booking._id}/>)}</div></> : <section className="tracking-empty"><span>✳</span><h2>No bookings to track yet</h2><p>Once you book a repair, its progress will appear here at every step.</p><Link className="button button-primary" href="/client/book">Book your first repair <span>↗</span></Link></section>}
  </div>;
}
