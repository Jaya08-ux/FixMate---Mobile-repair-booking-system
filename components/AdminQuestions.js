"use client";

import { useCallback, useEffect, useState } from "react";

export default function AdminQuestions() {
  const [questions, setQuestions] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState("");

  const loadQuestions = useCallback(async () => {
    try {
      const response = await fetch("/api/faqs");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load customer questions.");
      setQuestions(data);
      setDrafts((current) => Object.fromEntries(data.map((item) => [item._id, current[item._id] ?? item.answer ?? ""])));
      setError("");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { loadQuestions(); const timer = window.setInterval(loadQuestions, 12000); return () => window.clearInterval(timer); }, [loadQuestions]);

  async function reply(event, id) {
    event.preventDefault(); setSavingId(id); setError("");
    try {
      const response = await fetch(`/api/faqs/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answer: drafts[id] }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save the answer.");
      setQuestions((current) => current.map((item) => item._id === id ? data.question : item));
    } catch (err) { setError(err.message); }
    finally { setSavingId(""); }
  }

  const unanswered = questions.filter((item) => !item.answer).length;
  return <section className="panel faq-panel"><div className="panel-heading"><div><span className="eyebrow">CUSTOMER SUPPORT</span><h2>Customer questions</h2></div><span className="subtle-count">{unanswered} need a reply</span></div>
    {error && <div className="notice notice-error">{error}</div>}
    {loading ? <div className="empty-state"><span className="loader" />Loading questions…</div> : questions.length ? <div className="faq-list">{questions.map((item) => <article className="faq-item admin-faq-item" key={item._id}><div className="faq-customer"><strong>{item.name || "Customer"}</strong><small>{item.email} · {new Date(item.createdAt).toLocaleString()}</small></div><p className="faq-question"><strong>Question</strong>{item.question}</p>{item.answer && <p className="faq-answer answered"><strong>Current answer</strong>{item.answer}</p>}<form className="faq-form" onSubmit={(event) => reply(event, item._id)}><label htmlFor={`answer-${item._id}`}>{item.answer ? "Update answer" : "Write an answer"}</label><textarea id={`answer-${item._id}`} value={drafts[item._id] || ""} onChange={(event) => setDrafts((current) => ({ ...current, [item._id]: event.target.value }))} minLength={2} maxLength={2000} required rows={3} placeholder="Type a helpful reply…" /><button className="button button-primary" disabled={savingId === item._id}>{savingId === item._id ? "Saving…" : "Send answer"}<span>↗</span></button></form></article>)}</div> : <div className="empty-state"><span className="empty-icon">?</span><h3>No customer questions yet</h3><p>Questions submitted by clients will appear here.</p></div>}
  </section>;
}
