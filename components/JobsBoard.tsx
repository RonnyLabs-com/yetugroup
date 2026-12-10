"use client";

import { useMemo, useState } from "react";
import type { Job } from "@/lib/jobs";

/** Searchable, filterable list of open roles, with an empty state that points to the talent community. */
export default function JobsBoard({ jobs }: { jobs: Job[] }) {
  const [q, setQ] = useState("");
  const [team, setTeam] = useState("All");
  const [where, setWhere] = useState("All");

  const teams = useMemo(() => ["All", ...Array.from(new Set(jobs.map(j => j.team)))], [jobs]);
  const places = useMemo(() => ["All", ...Array.from(new Set(jobs.map(j => j.location)))], [jobs]);

  const shown = jobs.filter(j =>
    (team === "All" || j.team === team) &&
    (where === "All" || j.location === where) &&
    (!q || `${j.title} ${j.team} ${j.business} ${j.summary}`.toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="jobs">
      <div className="jobs__bar">
        <label className="jobs__search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
          <input type="search" placeholder="Search roles, teams or businesses" value={q} onChange={e => setQ(e.target.value)} aria-label="Search open roles" />
        </label>
        {jobs.length > 0 && (
          <>
            <select value={team} onChange={e => setTeam(e.target.value)} aria-label="Filter by team">
              {teams.map(t => <option key={t} value={t}>{t === "All" ? "All teams" : t}</option>)}
            </select>
            <select value={where} onChange={e => setWhere(e.target.value)} aria-label="Filter by location">
              {places.map(p => <option key={p} value={p}>{p === "All" ? "All locations" : p}</option>)}
            </select>
          </>
        )}
      </div>

      {shown.length > 0 ? (
        <ul className="jobs__list">
          {shown.map(j => (
            <li key={j.id} className="job">
              <div>
                <p className="job__meta"><span>{j.business}</span>{j.team}</p>
                <h3>{j.title}</h3>
                <p className="job__summary">{j.summary}</p>
              </div>
              <div className="job__side">
                <span className="job__tag">{j.location}</span>
                <span className="job__tag">{j.type}</span>
                <a href={j.apply} className="btn btn--green btn--sm">Apply <i className="arrow" /></a>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="jobs__empty">
          <span className="jobs__empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M2 13h20M10 12v2h4v-2" /></svg>
          </span>
          <h3>{jobs.length ? "No roles match your search" : "No open roles right now"}</h3>
          <p>{jobs.length
            ? "Try a different search or filter, or join our talent community and we’ll reach out when the right role opens."
            : "We’re growing and new roles open often. Join our talent community and we’ll get in touch when a role fits you."}</p>
          <a href="#talent" className="btn btn--green btn--sm">Join the Talent Community <i className="arrow" /></a>
        </div>
      )}
    </div>
  );
}
