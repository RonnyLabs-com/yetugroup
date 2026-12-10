"use client";

import { useEffect, useState } from "react";

/**
 * Contact form. There is no backend yet, so it prepares an email in the visitor's own mail app,
 * addressed to Yetu Group with the topic in the subject. A ?topic= link (e.g. from a "Partner With Us"
 * button) preselects the topic.
 */
const TO = "hello@yetugroup.com";

export default function ContactForm({ topics }: { topics: { id: string; label: string }[] }) {
  const [topic, setTopic] = useState(topics[0].id);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = new URLSearchParams(location.search).get("topic");
    if (t && topics.some(x => x.id === t)) setTopic(t);
    // other parts of the page can pick a topic too (the cards above the form)
    const pick = (e: Event) => setTopic((e as CustomEvent<string>).detail);
    addEventListener("contact-topic", pick);
    return () => removeEventListener("contact-topic", pick);
  }, [topics]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const label = topics.find(t => t.id === topic)?.label ?? "Enquiry";
    const name = String(f.get("name") ?? "").trim();
    const org = String(f.get("org") ?? "").trim();
    const subject = `${label}: ${name}${org ? ` (${org})` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${f.get("email")}`,
      org ? `Organisation: ${org}` : "",
      `Phone: ${f.get("phone") || "-"}`,
      `Topic: ${label}`,
      "",
      String(f.get("message") ?? ""),
    ].filter(Boolean).join("\n");
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  return (
    <form className="talent contact-form" onSubmit={submit} id="contact-form">
      <fieldset className="contact-form__topics">
        <legend>What’s it about?</legend>
        <div>
          {topics.map(t => (
            <label key={t.id} className={"contact-chip" + (topic === t.id ? " on" : "")}>
              <input type="radio" name="topic" value={t.id} checked={topic === t.id} onChange={() => setTopic(t.id)} />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="talent__row">
        <label><span>Full name</span><input name="name" required autoComplete="name" /></label>
        <label><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="talent__row">
        <label><span>Organisation <em>(optional)</em></span><input name="org" autoComplete="organization" /></label>
        <label><span>Phone <em>(optional)</em></span><input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <label><span>Message</span>
        <textarea name="message" rows={5} required placeholder="How can we help?" />
      </label>
      <div className="talent__foot">
        <button type="submit" className="btn btn--green">Prepare My Email <i className="arrow" /></button>
        <p>{done ? "Your email app should now be open with your message ready. Just press send." : "This opens your email app with your message filled in, ready to send to hello@yetugroup.com."}</p>
      </div>
    </form>
  );
}
