"use client";

import type { ReactNode } from "react";

/** Picks a topic in the contact form and scrolls to it. */
export default function TopicLink({ topic, className, children }: { topic: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`?topic=${topic}#contact-form`}
      className={className}
      onClick={e => {
        e.preventDefault();
        dispatchEvent(new CustomEvent("contact-topic", { detail: topic }));
        history.replaceState(null, "", `?topic=${topic}#contact-form`);
        document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
