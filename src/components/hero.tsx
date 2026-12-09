import Image from "next/image";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="pt-14 pb-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl">
          <p
            className="anim-in font-mono text-xs text-muted"
            style={{ animationDelay: "0ms" }}
          >
            {profile.location} · available for OJT
          </p>

          <h1
            className="anim-in mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
            style={{ animationDelay: "80ms" }}
          >
            {profile.name}
          </h1>

          <p
            className="anim-in mt-5 text-base leading-relaxed text-foreground/90 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {profile.intro}
          </p>
          <p
            className="anim-in mt-3 text-sm leading-relaxed text-muted md:text-base"
            style={{ animationDelay: "240ms" }}
          >
            {profile.subIntro}
          </p>

          {/* Social links */}
          <div
            className="anim-in mt-6 flex flex-wrap gap-3"
            style={{ animationDelay: "320ms" }}
          >
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:text-foreground"
              >
                {s.label} ↗
              </a>
            ))}
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-foreground bg-foreground px-3 py-1.5 font-mono text-xs text-background transition-all duration-300 hover:-translate-y-0.5 hover:opacity-80"
            >
              resume ↓
            </a>
          </div>

          {/* Pills */}
          <ul
            className="anim-in mt-6 flex flex-wrap gap-2"
            style={{ animationDelay: "400ms" }}
          >
            {profile.pills.map((p) => (
              <li
                key={p}
                className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo */}
        <div
          className="anim-in shrink-0"
          style={{ animationDelay: "200ms" }}
        >
          <Image
            src={profile.photo}
            alt={profile.name}
            width={220}
            height={230}
            priority
            className="h-[230px] w-[220px] rounded-lg border border-border object-cover object-top grayscale-[15%] transition-all duration-500 hover:scale-[1.02] hover:grayscale-0"
          />
        </div>
      </div>

      {/* Stats */}
      <dl
        className="anim-in mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3"
        style={{ animationDelay: "480ms" }}
      >
        {profile.stats.map((s) => (
          <div
            key={s.value}
            className="bg-card px-5 py-4 transition-colors duration-300 hover:bg-accent-soft/40"
          >
            <dt className="text-xl font-semibold tracking-tight">{s.value}</dt>
            <dd className="mt-1 text-xs text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
