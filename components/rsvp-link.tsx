"use client";

import { useEffect, useState, type ReactNode } from "react";
import { relativeLabel } from "./countdown";
import { nextStop } from "@/lib/content";

/** RSVP until the party ends; after that, or between parties, it sends people to `afterHref`. */
export default function RsvpLink({ className, children, after, afterHref }: { className: string; children: ReactNode; after: ReactNode; afterHref: string }) {
  const [over, setOver] = useState(!nextStop);
  useEffect(() => {
    if (!nextStop) return;
    const { start, end } = nextStop;
    const tick = () => setOver(relativeLabel(start, end) === "Arrived");
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  const href = over || !nextStop ? afterHref : nextStop.rsvp;
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {over ? after : children}
    </a>
  );
}
