import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border py-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 px-5 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          © 2026 {profile.name}
        </p>
        <p className="font-mono text-xs text-muted">
          built with Next.js · TypeScript · Tailwind
        </p>
      </div>
    </footer>
  );
}
