import { education } from "@/lib/data";

export function Education() {
  return (
    <div className="space-y-6">
      {education.map((e) => (
        <div
          key={e.degree}
          className="rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40 hover:shadow-sm"
        >
          <p className="font-mono text-xs text-muted">{e.period}</p>
          <h3 className="mt-1.5 text-base font-semibold tracking-tight">
            {e.degree}
          </h3>
          <p className="mt-0.5 text-sm text-foreground/85">{e.school}</p>
          <p className="mt-2 font-mono text-xs text-accent">{e.note}</p>
        </div>
      ))}

      {/* OJT callout */}
      <div className="rounded-lg border border-dashed border-accent/50 bg-accent-soft/40 p-5">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          Looking for OJT
        </p>
        <p className="mt-2 text-sm leading-relaxed text-foreground/90">
          Currently seeking an On-the-Job Training placement — preferably in{" "}
          <strong className="font-semibold">networking</strong> or{" "}
          <strong className="font-semibold">IT support</strong>. Hands-on
          experience in hardware troubleshooting, home network setup, and OS
          installation. Available to start immediately.
        </p>
      </div>
    </div>
  );
}
