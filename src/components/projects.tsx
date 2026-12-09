import { projects } from "@/lib/data";

const badgeTones = {
  amber:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200",
  emerald:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200",
  stone: "bg-stone-200 text-stone-600 dark:bg-stone-800 dark:text-stone-300",
} as const;

export function Projects() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((p) => {
        const isPlaceholder = "placeholder" in p && p.placeholder;
        return (
          <a
            key={p.number}
            href={p.href}
            className={`group flex flex-col rounded-lg border border-border bg-card p-5 transition-all duration-300 ${
              isPlaceholder
                ? "border-dashed opacity-70 hover:opacity-100"
                : "hover:-translate-y-1 hover:border-foreground/40 hover:shadow-md"
            } ${p.number === "#1" ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-muted">{p.number}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${badgeTones[p.badgeTone]}`}
              >
                {p.badge}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-semibold tracking-tight">
              {p.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {p.description}
            </p>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <li
                  key={t}
                  className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>

            {!isPlaceholder && (
              <span className="mt-4 inline-block font-mono text-xs text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-foreground">
                view →
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}
