"use client";

import { useEffect, useState } from "react";

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch("/api/notifications");
        if (!response.ok) throw new Error("Could not load notifications.");
        const data = await response.json();
        if (active) { setItems(data); setError(""); }
      } catch (err) { if (active) setError(err.message); }
    }
    load();
    const timer = window.setInterval(load, 12000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  async function markRead(item) {
    if (item.read) return;
    const response = await fetch(`/api/notifications/${item._id}`, { method: "PATCH" });
    if (response.ok) setItems((current) => current.map((entry) => entry._id === item._id ? { ...entry, read: true } : entry));
  }

  const unread = items.filter((item) => !item.read).length;
  return (
    <div className="notification-wrap">
      <button className="notification-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <span aria-hidden="true">♢</span> Notifications {unread > 0 && <b>{unread}</b>}
      </button>
      {open && <div className="notification-popover"><div className="notification-heading"><strong>Notifications</strong>{unread > 0 && <small>{unread} unread</small>}</div>
        {error ? <p className="notification-empty">{error}</p> : items.length ? items.map((item) => <button key={item._id} type="button" className={`notification-item ${item.read ? "" : "unread"}`} onClick={() => markRead(item)}><span>{item.message}</span><small>{new Date(item.createdAt).toLocaleString()}</small></button>) : <p className="notification-empty">You’re all caught up.</p>}
      </div>}
    </div>
  );
}
