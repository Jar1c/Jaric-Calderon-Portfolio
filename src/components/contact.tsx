import { profile } from "@/lib/data";

export function Contact() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="text-lg font-semibold tracking-tight">Say hello</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          For OJT opportunities, collaborations, or just to say hi — drop me a
          line. I usually reply within a day.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-5 inline-block border border-foreground bg-foreground px-4 py-2 font-mono text-xs text-background transition-all duration-300 hover:-translate-y-0.5 hover:opacity-80"
        >
          {profile.email} ↗
        </a>

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="font-mono text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            {profile.phone}
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            download resume ↓
          </a>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="text-lg font-semibold tracking-tight">Find me online</h3>
        <ul className="mt-4 space-y-2.5">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className="flex items-center justify-between font-mono text-sm text-muted transition-all duration-300 hover:translate-x-1 hover:text-foreground"
              >
                {s.label}
                <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 font-mono text-xs text-muted">
          {profile.location}
        </p>
      </div>
    </div>
  );
}
