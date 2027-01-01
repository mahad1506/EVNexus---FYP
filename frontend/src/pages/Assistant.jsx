import { Send, Zap } from "lucide-react";
import { GlassCard, Section, SectionHeading } from "@/components/Primitives.jsx";
import { PlaceholderTag } from "@/components/Placeholder.jsx";
import { notConnected, placeholderSubmit } from "@/lib/placeholder";


const suggestions = [
  "Which EV suits a 60 km daily commute on a $45k budget?",
  "How fast does a 250 kW charger fill an 80 kWh battery?",
  "What affects EV battery degradation the most?",
  "Should I lease or finance my first EV?",
];

const greeting = {
  role: "assistant",
  content:
    "Hi, I'm Nexi, your EVNexus assistant. Ask me about range, charging, running costs, incentives or financing, and I'll give you the practical numbers.",
};

// Example conversation shown in the prototype. Nothing is sent to an AI service.
const exampleChat = [
  greeting,
  { role: "user", content: "Which EV suits a 60 km daily commute?" },
  { role: "assistant", content: "Nexi's answer will appear here once the AI assistant is connected." },
];

function AssistantPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="AI assistant"
        title="Meet Nexi, your EV expert"
        subtitle="Real answers on range, charging, costs and ownership, with no showroom pressure."
      />
      <div className="mt-6 flex justify-center">
        <PlaceholderTag>Prototype: AI assistant not connected</PlaceholderTag>
      </div>

      <GlassCard className="mx-auto mt-6 flex max-w-3xl flex-col overflow-hidden p-0">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-b border-border bg-card/60 px-5 py-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Zap className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-extrabold text-foreground">Nexi</span>
            <span className="block text-xs text-muted-foreground">EVNexus AI assistant · prototype</span>
          </span>
        </div>

        <div className="min-h-[320px] space-y-5 px-5 py-6">
          {exampleChat.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              {m.role === "user" ? (
                <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                  {m.content}
                </p>
              ) : (
                <p className="max-w-[92%] text-sm leading-relaxed text-foreground">{m.content}</p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 px-5 pb-4">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => notConnected("The AI assistant")}
              className="rounded-full border border-border bg-card/70 px-3.5 py-2 text-xs font-semibold text-foreground/80 transition hover:bg-accent/50"
            >
              {s}
            </button>
          ))}
        </div>

        <form onSubmit={placeholderSubmit("The AI assistant")} className="border-t border-border bg-card/60 p-4">
          <div className="flex items-end gap-3">
            <textarea
              rows={2}
              placeholder="Ask about range, charging, costs, incentives..."
              className="min-h-[52px] flex-1 resize-none rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/40"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </GlassCard>
    </Section>
  );
}

export default AssistantPage;