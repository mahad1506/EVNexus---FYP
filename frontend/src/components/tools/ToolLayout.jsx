import { GlassCard, Field, inputClass, btnPrimary } from "@/components/Primitives.jsx";
import { PlaceholderBox } from "@/components/Placeholder.jsx";
import { vehicles } from "@/data/vehicles";
import { placeholderSubmit } from "@/lib/placeholder";

// One input field. Inputs are plain HTML: nothing reads or uses what is typed.
function Input({ field }) {
  if (field.type === "vehicle") {
    return (
      <select className={inputClass} defaultValue={vehicles[0].id}>
        {vehicles.map((v) => (
          <option key={v.id} value={v.id}>
            {v.brand} {v.name}
          </option>
        ))}
      </select>
    );
  }
  if (field.type === "select") {
    return (
      <select className={inputClass} defaultValue={field.options[0]}>
        {field.options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    );
  }
  if (field.type === "range") {
    return <input type="range" min={field.min} max={field.max} defaultValue={field.value} className="w-full accent-[#26658c]" />;
  }
  if (field.type === "checkbox") {
    return (
      <label className="flex items-center gap-2 text-sm text-foreground/80">
        <input type="checkbox" defaultChecked className="h-4 w-4 accent-[#26658c]" /> {field.text}
      </label>
    );
  }
  return <input type="number" className={inputClass} defaultValue={field.value} />;
}

export default function ToolLayout({ icon: Icon, title, inputsTitle, fields, resultTitle, resultLabels, feature }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <GlassCard className="p-6">
        <h3 className="text-lg font-bold text-foreground">{inputsTitle}</h3>
        <form onSubmit={placeholderSubmit(feature)} className="mt-5 grid gap-5">
          {fields.map((f) => (
            <Field key={f.label} label={f.label}>
              <Input field={f} />
            </Field>
          ))}
          <button type="submit" className={btnPrimary}>
            Calculate
          </button>
        </form>
      </GlassCard>

      <GlassCard className="p-6">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
          <Icon className="h-4 w-4" /> {title}
        </p>
        <PlaceholderBox className="mt-4" title={resultTitle}>
          The result will appear here once the calculation is connected.
        </PlaceholderBox>
        <div className="mt-5 grid gap-2">
          {resultLabels.map((label) => (
            <div key={label} className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-2.5 text-sm">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-bold text-foreground">--</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
