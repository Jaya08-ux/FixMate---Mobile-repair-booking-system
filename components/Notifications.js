"use client";
import { useEffect, useState } from "react";

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = async () => { try { const r = await fetch("/api/notifications"); if (r.ok) { const data = await r.json(); if (alive) setItems(data); } } catch {} };
    load(); const timer = setInterval(load, 10000);
    return () => { alive = false; clearInterval(timer); };
  }, []);
  async function markRead(item) {
    if (item.read) return;
    await fetch(`/api/notifications/${item._id}`, { method: "PATCH" });
    setItems((current) => current.map((n) => n._id === item._id ? { ...n, read: true } : n));
  }
  return <div className="notification-wrap"><button className="notification-button" onClick={() => setOpen(!open)} aria-expanded={open}>Notifications {items.some((n) => !n.read) && <b>{items.filter((n) => !n.read).length}</b>}</button>{open && <div className="notification-popover"><strong>Notifications</strong>{items.length ? items.map((item) => <button key={item._id} className={`notification-item ${item.read ? "" : "unread"}`} onClick={() => markRead(item)}>{item.message}<small>{new Date(item.createdAt).toLocaleString()}</small></button>) : <p>You're all caught up.</p>}</div>}</div>;
}
