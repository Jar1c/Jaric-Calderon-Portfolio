import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {skillGroups.map((g) => (
        <div key={g.category}>
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
            {g.category}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {g.skills.map((s) => (
              <li
                key={s}
                className="rounded border border-border bg-card px-2.5 py-1 text-xs text-foreground/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40 hover:text-foreground"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
