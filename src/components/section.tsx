import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  number: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
};

export function Section({ id, number, title, action, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
        <h2 className="font-mono text-sm tracking-tight text-muted">
          <span className="text-foreground">{number}</span> — {title}
        </h2>
        {action}
      </div>
      <div className="pt-6">{children}</div>
    </section>
  );
}
