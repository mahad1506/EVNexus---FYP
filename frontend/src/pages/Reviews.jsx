import { Star } from "lucide-react";
import { vehicles } from "@/data/vehicles";
import { seedReviews } from "@/data/reviews";
import {
  GlassCard,
  Section,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
  Field,
  inputClass,
  btnPrimary,
  btnGhost,
} from "@/components/Primitives.jsx";
import { PlaceholderTag } from "@/components/Placeholder.jsx";
import { notConnected, placeholderSubmit } from "@/lib/placeholder";

function Stars({ value, size = "h-4 w-4" }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${size} ${n <= value ? "fill-[#54acbf] text-[#54acbf]" : "text-muted-foreground"}`} />
      ))}
    </div>
  );
}

function ReviewsPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Community"
        title="Owner reviews you can trust"
        subtitle="Example reviews from the EVNexus community. The average rating will appear here."
      />
      <div className="mt-6 flex justify-center">
        <PlaceholderTag>Prototype: filters and review form not connected</PlaceholderTag>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <GlassCard className="p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Vehicle">
                <select className={inputClass} defaultValue="all" onChange={() => notConnected("Review filters")}>
                  <option value="all">All vehicles</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Minimum rating">
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => notConnected("Review filters")} aria-label="Choose minimum rating">
                    <Stars value={0} size="h-5 w-5" />
                  </button>
                  <button type="button" onClick={() => notConnected("Review filters")} className={btnGhost}>
                    Clear
                  </button>
                </div>
              </Field>
            </div>
          </GlassCard>

          <StaggerGrid className="mt-6 grid gap-4">
            {seedReviews.map((r) => (
              <StaggerItem key={r.id}>
                <GlassCard hover className="p-5">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-bold text-foreground">{r.title}</h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                        {r.vehicle} · {r.author} · {r.date}
                      </p>
                    </div>
                    <Stars value={r.rating} />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        <form onSubmit={placeholderSubmit("Publishing a review")} className="glass h-fit rounded-3xl p-6 lg:sticky lg:top-24">
          <h3 className="text-lg font-extrabold text-foreground">Write a review</h3>
          <p className="mt-1 text-sm text-muted-foreground">Help the next buyer with your real-world numbers.</p>

          <div className="mt-5 grid gap-4">
            <Field label="Your name">
              <input className={inputClass} placeholder="e.g. Alex M." />
            </Field>
            <Field label="Vehicle">
              <select className={inputClass} defaultValue={vehicles[0].id}>
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.brand} {v.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Rating">
              <Stars value={0} size="h-6 w-6" />
            </Field>
            <Field label="Title">
              <input className={inputClass} placeholder="Summarise your ownership" />
            </Field>
            <Field label="Your review">
              <textarea
                className={`${inputClass} min-h-28 resize-y`}
                placeholder="Range in real conditions, charging experience, build quality..."
              />
            </Field>
            <button type="submit" className={btnPrimary}>
              Publish review
            </button>
          </div>
        </form>
      </div>
    </Section>
  );
}

export default ReviewsPage;
