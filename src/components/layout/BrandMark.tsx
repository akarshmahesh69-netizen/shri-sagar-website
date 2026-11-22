"use client";

import { useEffect, useState } from "react";
import { business } from "@/data/business";

/** Indian vegetarian symbol: green square outline with a filled green dot. */
export function VegMark({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="Pure vegetarian" className={`inline-grid place-items-center w-4 h-4 border-2 border-[#1f9d55] bg-white rounded-[3px] shrink-0 ${className}`}>
      <span className="block w-2 h-2 rounded-full bg-[#1f9d55]" />
    </span>
  );
}

/** Minutes since midnight in India, whatever the visitor's own time zone. */
function indiaMinutes(now = new Date()) {
  const [h, m] = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" })
    .format(now)
    .split(":")
    .map(Number);
  return h * 60 + m;
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Live open/closed line from the verified hours (6:00 AM to 11:55 PM, every day). Renders nothing
 * until mounted, because the page is static and the time is only known in the browser.
 */
export function OpenStatus({ className = "" }: { className?: string }) {
  const [mins, setMins] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setMins(indiaMinutes());
    tick();
    const t = window.setInterval(tick, 60_000);
    return () => window.clearInterval(t);
  }, []);

  if (mins === null) return <span className={`${className} invisible`}>Open daily</span>;

  const open = toMin(business.hours.value.open);
  const close = toMin(business.hours.value.close);
  const isOpen = mins >= open && mins < close;
  const closingSoon = isOpen && close - mins <= 60;

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className={`block w-2 h-2 rounded-full ${isOpen ? (closingSoon ? "bg-yellow" : "bg-[#3ccf7a]") : "bg-[#e5675a]"}`} aria-hidden="true" />
      {isOpen ? (closingSoon ? "Closing soon · 11:55 PM" : "Open now · till 11:55 PM") : "Closed · opens 6 AM"}
    </span>
  );
}
