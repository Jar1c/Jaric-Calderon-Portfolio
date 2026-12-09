import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <ol className="space-y-8">
      {experiences.map((e, i) => (
        <li key={e.title} className="relative pl-6">
          {/* timeline dot */}
          <span className="absolute left-0 top-1.5 h-2 w-2 rounded-full bg-accent" />
          {/* connector line — hindi lang sa huling item */}
          {i < experiences.length - 1 && (
            <span className="absolute left-[3.5px] top-4 h-[calc(100%+1.5rem)] w-px bg-border" />
          )}

          <p className="font-mono text-xs text-muted">{e.period}</p>
          <h3 className="mt-1 text-base font-semibold tracking-tight">
            {e.title}
          </h3>
          <p className="mt-0.5 text-sm text-muted">{e.org}</p>
          <ul className="mt-3 space-y-1.5">
            {e.highlights.map((h) => (
              <li
                key={h}
                className="flex gap-2 text-sm leading-relaxed text-foreground/85"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-border" />
                {h}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
