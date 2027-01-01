import { Construction } from "lucide-react";

export function PlaceholderTag({ children = "Placeholder" }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-secondary px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-secondary">
      <Construction className="h-3 w-3" />
      {children}
    </span>
  );
}

export function PlaceholderBox({ title, children, className = "" }) {
  return (
    <div
      className={`grid place-items-center gap-2 rounded-2xl border-2 border-dashed border-border bg-muted/40 p-8 text-center ${className}`}
    >
      <PlaceholderTag />
      {title ? <p className="text-base font-bold text-foreground">{title}</p> : null}
      {children ? <p className="max-w-md text-sm text-muted-foreground">{children}</p> : null}
    </div>
  );
}
