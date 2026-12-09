import { certifications, achievements } from "@/lib/data";

export function Certifications() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Certifications */}
      <div>
        <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
          Certifications
        </h3>
        <ul className="mt-3 space-y-3">
          {certifications.map((c) => (
            <li key={c.title}>
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40 hover:shadow-sm"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-accent-soft font-mono text-xs text-accent transition-transform duration-300 group-hover:scale-110">
                  ✓
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-tight">
                    {c.title}
                  </p>
                  <p className="text-xs text-muted">{c.issuer}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    {c.date}
                  </p>
                  <span className="mt-2 inline-block font-mono text-[11px] text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
                    verify ↗
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
          Achievements
        </h3>
        <ul className="mt-3 space-y-3">
          {achievements.map((a) => (
            <li
              key={a.title}
              className="rounded-lg border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40 hover:shadow-sm"
            >
              <p className="font-mono text-[11px] text-muted">{a.year}</p>
              <p className="mt-1 text-sm font-semibold tracking-tight">
                {a.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {a.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
