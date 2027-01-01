import { Sun } from "lucide-react";
import { notConnected } from "@/lib/placeholder";

export default function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle dark theme"
      onClick={() => notConnected("Dark theme")}
      className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-card/70 text-foreground transition hover:bg-accent/50"
    >
      <Sun className="h-5 w-5" />
    </button>
  );
}
