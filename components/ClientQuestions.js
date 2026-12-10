"use client";

import { useCallback, useEffect, useState } from "react";

export default function ClientQuestions() {
  const [questions, setQuestions] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadQuestions = useCallback(async () => {
    try {
      const response = await fetch("/api/faqs");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load your questions.");
      setQuestions(data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { loadQuestions(); const timer = window.setInterval(loadQuestions, 15000); return () => window.clearInterval(timer); }, [loadQuestions]);

  async function submit(event) {
    event.preventDefault(); setSaving(true); setError(""); setMessage("");
    try {
      const response = await fetch("/api/faqs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not submit your question.");
      setQuestion(""); setQuestions((current) => [data, ...current]); setMessage("Your question was sent to the FixMate team.");
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  return <section className="panel faq-panel"><div className="panel-heading"><div><span className="eyebrow">HELP & SUPPORT</span><h2>Ask FixMate</h2></div><span className="subtle-count">{questions.length} questions</span></div>
    <form className="faq-form" onSubmit={submit}><label htmlFor="client-question">Have a question?</label><textarea id="client-question" value={question} onChange={(event) => setQuestion(event.target.value)} minLength={5} maxLength={1000} required rows={3} placeholder="Type your question for the admin team…" /><button className="button button-primary" disabled={saving}>{saving ? "Sending…" : "Send question"}<span>↗</span></button></form>
    {error && <div className="notice notice-error">{error}</div>}{message && <p className="faq-success" role="status">{message}</p>}
    <div className="faq-list">{loading ? <p className="faq-muted">Loading your questions…</p> : questions.length ? questions.map((item) => <article className="faq-item" key={item._id}><p className="faq-question"><strong>You asked</strong>{item.question}</p><p className={`faq-answer ${item.answer ? "answered" : "pending"}`}><strong>{item.answer ? "FixMate reply" : "Awaiting admin reply"}</strong>{item.answer || "The team will reply here when your question has been reviewed."}</p></article>) : <p className="faq-muted">Your questions and answers will appear here.</p>}</div>
  </section>;
}
