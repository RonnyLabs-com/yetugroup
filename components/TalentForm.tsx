"use client";

import { useState } from "react";

/**
 * Talent community sign-up. There is no backend yet, so it prepares an email to Yetu Group
 * in the visitor's own mail app (they review it and press send themselves).
 */
const TO = "hello@yetugroup.com";

export default function TalentForm({ areas }: { areas: string[] }) {
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const subject = `Talent community: ${name || "New applicant"} (${f.get("area")})`;
    const body = [
      `Name: ${name}`,
      `Email: ${f.get("email")}`,
      `Area of interest: ${f.get("area")}`,
      `LinkedIn / portfolio: ${f.get("link") || "-"}`,
      "",
      String(f.get("message") ?? ""),
      "",
      "(Please attach your CV to this email.)",
    ].join("\n");
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  return (
    <form className="talent" onSubmit={submit}>
      <div className="talent__row">
        <label><span>Full name</span><input name="name" required autoComplete="name" /></label>
        <label><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="talent__row">
        <label><span>Area of interest</span>
          <select name="area" defaultValue={areas[0]}>{areas.map(a => <option key={a}>{a}</option>)}</select>
        </label>
        <label><span>LinkedIn or portfolio <em>(optional)</em></span><input name="link" type="url" placeholder="https://" /></label>
      </div>
      <label><span>Tell us about yourself</span>
        <textarea name="message" rows={4} placeholder="What you do, what you’d love to build at Yetu, and where you’d like to be based." />
      </label>
      <div className="talent__foot">
        <button type="submit" className="btn btn--green">Prepare My Email <i className="arrow" /></button>
        <p>{done ? "Your email app should now be open. Attach your CV and press send." : "This opens your email app with your details filled in, so you can attach your CV."}</p>
      </div>
    </form>
  );
}
