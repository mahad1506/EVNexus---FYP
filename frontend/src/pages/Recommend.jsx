import { useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, Sparkles } from "lucide-react";
import { GlassCard, Section, SectionHeading, Field, inputClass, btnPrimary, btnGhost } from "@/components/Primitives.jsx";
import { PlaceholderTag } from "@/components/Placeholder.jsx";
import { notConnected } from "@/lib/placeholder";

const cities = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Other"];
const resultSlots = [1, 2, 3];

function RecommendPage() {
  // Only switches between the empty panel and the example results layout.
  // The answers are not read or used: nothing is recommended yet.
  const [showExample, setShowExample] = useState(false);

  return (
    <Section>
      <SectionHeading
        eyebrow="AI recommendations"
        title="Find the EV or PHEV that fits your life"
        subtitle="Answer five quick questions and get up to three vehicles, each with a match score and the reasons it fits."
      />
      <div className="mt-6 flex justify-center">
        <PlaceholderTag>Prototype: recommendation engine not connected</PlaceholderTag>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setShowExample(true);
          }}
          className="glass h-fit rounded-3xl p-6"
        >
          <h3 className="text-lg font-extrabold text-foreground">Your preferences</h3>
          <div className="mt-5 grid gap-4">
            <Field label="Budget (PKR)">
              <input type="number" className={inputClass} placeholder="e.g. 10000000" />
            </Field>
            <Field label="Daily travel (km)">
              <input type="number" className={inputClass} placeholder="e.g. 30" />
            </Field>
            <Field label="City">
              <select className={inputClass} defaultValue="">
                <option value="" disabled>
                  Choose your city
                </option>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Family size">
              <input type="number" className={inputClass} placeholder="e.g. 4" />
            </Field>
            <Field label="Can you charge at home?">
              <div className="flex gap-4 text-sm text-foreground/80">
                <label className="flex items-center gap-2">
                  <input type="radio" name="homeCharging" className="accent-[#26658c]" /> Yes
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="homeCharging" className="accent-[#26658c]" /> No
                </label>
              </div>
            </Field>
            <button type="submit" className={btnPrimary}>
              <Sparkles className="h-4 w-4" /> Get recommendations
            </button>
          </div>
        </form>

        {showExample ? (
          <div className="grid content-start gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold text-foreground">Your top matches</h3>
              <PlaceholderTag>Example results layout</PlaceholderTag>
            </div>
            <p className="text-sm text-muted-foreground">
              This shows where the results will go. Your answers are not used yet, so these cards are empty.
            </p>
            {resultSlots.map((n) => (
              <GlassCard key={n} className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary">Match {n}</p>
                    <p className="text-lg font-extrabold text-foreground">Recommended vehicle</p>
                    <p className="text-sm text-muted-foreground">Variant and price will appear here</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Match score</p>
                    <p className="text-2xl font-extrabold text-foreground">-- / 100</p>
                  </div>
                </div>
                <ul className="mt-4 grid gap-1.5 text-sm text-muted-foreground">
                  <li>• Reason 1 will appear here</li>
                  <li>• Reason 2 will appear here</li>
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link to="/catalogue" className={btnGhost}>
                    View details
                  </Link>
                  <button type="button" onClick={() => notConnected("Adding to compare")} className={btnGhost}>
                    Add to compare
                  </button>
                </div>
              </GlassCard>
            ))}
            <p className="text-xs text-muted-foreground">
              Recommendations are general guidance, not financial advice.
            </p>
            <button type="button" onClick={() => setShowExample(false)} className={`${btnGhost} w-fit`}>
              Start again
            </button>
          </div>
        ) : (
          <GlassCard className="grid min-h-[360px] place-items-center p-8 text-center">
            <div className="grid justify-items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                <ClipboardList className="h-6 w-6" />
              </span>
              <p className="text-lg font-extrabold text-foreground">No recommendations yet</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                Answer the questions and press Get recommendations to see your matches.
              </p>
            </div>
          </GlassCard>
        )}
      </div>
    </Section>
  );
}

export default RecommendPage;
