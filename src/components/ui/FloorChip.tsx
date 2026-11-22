import { business } from "@/data/business";

export function FloorChip({ floor, className = "", short = false }: { floor: "ground" | "first"; className?: string; short?: boolean }) {
  const f = business.floors[floor];
  return (
    <span className={`floor-chip ${className}`}>
      <span className="code" aria-hidden="true">{f.code}</span>
      <span>
        {f.name}
        {!short && <span className="opacity-70"> · {f.service}</span>}
      </span>
    </span>
  );
}

/** Two-line floor guide used in the hero, location, contact and footer. */
export function FloorGuide({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  const text = tone === "dark" ? "text-cream" : "text-charcoal";
  const sub = tone === "dark" ? "text-cream/70" : "text-charcoal/70";
  return (
    <dl className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"} ${text}`}>
      {(["ground", "first"] as const).map((k) => {
        const f = business.floors[k];
        return (
          <div key={k} className="grid grid-cols-[auto_1fr] gap-x-3">
            <dt className="col-span-2 grid grid-cols-subgrid items-start">
              <span className="floor-chip !p-0 !border-0" aria-hidden="true">
                <span className="code">{f.code}</span>
              </span>
              <span className="font-display font-bold text-lg leading-tight">
                {f.name} · {f.service}
              </span>
            </dt>
            {!compact && <dd className={`col-start-2 text-sm ${sub} mt-0.5`}>{f.line}</dd>}
          </div>
        );
      })}
    </dl>
  );
}
