"use client";

import { useEffect, useState } from "react";
import { daypartAt, indiaHour, isClosedHour, type DaypartId } from "./dayparts";

/**
 * Current time of day in India. Returns null on the server and on the first client render (the
 * page is static), then the real value after mount; it re-checks every minute.
 */
export function useDaypart() {
  const [state, setState] = useState<{ id: DaypartId; closed: boolean } | null>(null);
  useEffect(() => {
    const tick = () => {
      const h = indiaHour();
      setState({ id: daypartAt(h), closed: isClosedHour(h) });
    };
    tick();
    const t = window.setInterval(tick, 60_000);
    return () => window.clearInterval(t);
  }, []);
  return state;
}
