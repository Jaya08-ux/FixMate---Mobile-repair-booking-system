"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BookingCard from "../../components/BookingCard";

export default function TrackPage() {
  const [state, setState] = useState("loading");
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const sessionResponse = await fetch("/api/auth/me");
        if (!sessionResponse.ok) { if (active) setState("signed-out"); return; }
        const session = await sessionResponse.json();
        if (session.user.role !== "client") { if (active) setState("admin"); return; }
        const response = await fetch("/api/bookings");
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load bookings.");
        if (active) { setBookings(data); setState("ready"); }
      } catch (err) { if (active) { setError(err.message); setState("error"); } }
    }
    load();
    return () => { active = false; };
  }, []);

  return <div className="track-page wrap"><div className="track-hero"><div><span className="eyebrow">YOUR FIXMATE REPAIR JOURNEY</span><h1>Track your<br/><em>repair.</em></h1><p>Sign in to see booking details and every update from the repair team.</p></div><div className="track-hero-art"><img src="https://images.unsplash.com/photo-1746005718007-2cc042848478?auto=format&fit=crop&w=1000&q=85" alt="Phone being carefully repaired"/><span>YOUR DEVICE<br/>IS IN GOOD HANDS</span></div></div>
    {state === "loading" && <section className="track-state"><span className="loader"/><p>Checking your account…</p></section>}
    {state === "signed-out" && <section className="track-state"><div className="track-state-icon">↗</div><h2>Sign in to see your repairs</h2><p>Your bookings are private. Sign in with the customer account used to book your repair.</p><Link className="button button-primary" href="/login?next=%2Ftrack">Sign in to FixMate <span>↗</span></Link><small>New to FixMate? <Link href="/login?next=%2Ftrack&mode=register">Create an account</Link></small></section>}
    {state === "admin" && <section className="track-state"><h2>This is the customer tracking page</h2><p>Sign in with a customer account to view repair bookings.</p><Link className="button button-primary" href="/admin/dashboard">Go to admin dashboard <span>↗</span></Link></section>}
    {state === "error" && <section className="track-state"><h2>We couldn’t load your bookings</h2><p>{error}</p><button className="button button-primary" onClick={() => window.location.reload()}>Try again <span>↻</span></button></section>}
    {state === "ready" && <section className="panel track-bookings"><div className="panel-heading"><div><span className="eyebrow">PRIVATE CUSTOMER VIEW</span><h2>Your repair bookings</h2></div><Link className="button button-primary" href="/client/book">+ Book a repair</Link></div>{bookings.length ? <div className="booking-list">{bookings.map((booking) => <BookingCard key={booking._id} booking={booking}/>)}</div> : <div className="track-state track-empty"><div className="track-state-icon">✳</div><h2>No bookings yet</h2><p>There isn’t a repair booking on this account. When you book one, its status and updates will appear here.</p><Link className="button button-primary" href="/client/book">Book your first repair <span>↗</span></Link></div>}</section>}
  </div>;
}
