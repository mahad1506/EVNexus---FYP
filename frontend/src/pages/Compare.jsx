import { Check, X } from "lucide-react";
import { specRows, vehicles } from "@/data/vehicles";
import { GlassCard, Section, SectionHeading, btnGhost } from "@/components/Primitives.jsx";
import { PlaceholderTag } from "@/components/Placeholder.jsx";
import { notConnected } from "@/lib/placeholder";

// Fixed example shortlist shown in the prototype.
const shownIds = ["aurora-gt", "vega-s"];
const shown = vehicles.filter((v) => shownIds.includes(v.id));

function ComparePage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Comparison engine"
        title="Compare up to four EVs"
        subtitle="Pick your shortlist below. The best figure in each row will be highlighted."
      />

      <div className="mt-6 flex justify-center">
        <PlaceholderTag>Prototype: selection and highlighting not connected</PlaceholderTag>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {vehicles.map((v) => {
          const isOn = shownIds.includes(v.id);
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => notConnected("Vehicle selection")}
              className={
                isOn
                  ? "inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                  : btnGhost
              }
            >
              {isOn ? <Check className="h-4 w-4" /> : null}
              {v.brand} {v.name}
            </button>
          );
        })}
      </div>

      <GlassCard className="mt-8 overflow-x-auto p-0">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="sticky left-0 bg-card/80 p-4 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Specification
              </th>
              {shown.map((v) => (
                <th key={v.id} className="p-4 text-left align-top">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{v.brand}</p>
                      <p className="text-base font-extrabold text-foreground">{v.name}</p>
                      <p className="text-xs text-muted-foreground">{v.year}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${v.name}`}
                      onClick={() => notConnected("Removing a vehicle")}
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specRows.map((row) => (
              <tr key={row.key} className="border-t border-border">
                <td className="sticky left-0 bg-card/80 p-4 font-semibold text-foreground">{row.label}</td>
                {shown.map((v) => (
                  <td key={v.id} className="p-4 text-foreground/80">
                    {row.format(v[row.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </Section>
  );
}

export default ComparePage;
