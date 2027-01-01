import { Link } from "react-router-dom";
import { GraduationCap, Target, Users } from "lucide-react";
import { GlassCard, Reveal, Section, SectionHeading, StaggerGrid, StaggerItem, btnPrimary } from "@/components/Primitives.jsx";

// Figures quoted in Section 1 of the SRS, with the source named there.
const facts = [
  { value: "30%", label: "of new vehicle sales to be EV or PHEV by 2030", source: "NEV Policy 2025-2030" },
  { value: "80,000+", label: "EVs and PHEVs registered by June 2025", source: "NEV Policy 2025-2030" },
  { value: "< 25", label: "public charging stations working and open today", source: "Arab News, 2026" },
];

const objectives = [
  "A checked, up-to-date catalogue of the EV and PHEV models officially sold in Pakistan.",
  "An AI recommendation tool and assistant designed for Pakistan.",
  "An interactive map of charging stations and dealerships.",
  "A review section where Pakistani owners share their experience.",
];

// Team roles from Table 3 (Scrum roles) of the SRS.
const team = [
  { name: "Syed Nabeel Ali Shah", role: "Development team", work: "Python/FastAPI services, recommendation engine, AI assistant, data collection, AWS deployment" },
  { name: "Mahad Atif", role: "Scrum Master and development team", work: "React frontend, UI/UX, map features, comparison and catalogue screens" },
  { name: "Afnan Akhtar", role: "Development team", work: "Node.js/Express API, MongoDB, admin access and tools, catalogue and review APIs" },
];

export default function AboutPage() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="About EV Nexus"
          title="Helping Pakistan choose electric with confidence"
          subtitle="Buyers collect models, prices and charging information from social media, dealers and reviews, and many are still unsure when they decide. EV Nexus brings it all into one place."
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-3">
          {facts.map((f) => (
            <StaggerItem key={f.label}>
              <GlassCard className="h-full p-6 text-center">
                <p className="text-3xl font-extrabold text-primary">{f.value}</p>
                <p className="mt-2 text-sm text-foreground">{f.label}</p>
                <p className="mt-2 text-xs text-muted-foreground">Source: {f.source}</p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <GlassCard className="h-full p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-lg font-bold">What we are building</h2>
              <ul className="mt-3 grid gap-2 text-sm text-foreground/85">
                {objectives.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="text-secondary">•</span>
                    {o}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.1}>
            <GlassCard className="h-full p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
                <Users className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-lg font-bold">Who it is for</h2>
              <p className="mt-3 text-sm text-foreground/85">
                City buyers aged 25-50 in Lahore, Karachi and Islamabad looking at an EV or PHEV, owners who want to share their
                experience, and fleet managers thinking of going electric. No account is needed: only administrators log in.
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading eyebrow="The team" title="A Final Year Project" subtitle="EV Nexus is being built as a Final Year Project (group F26CS172) using Agile/Scrum over 32 weeks." />
        <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
          {team.map((m) => (
            <StaggerItem key={m.name}>
              <GlassCard className="h-full p-6">
                <p className="text-lg font-bold">{m.name}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{m.role}</p>
                <p className="mt-3 text-sm text-muted-foreground">{m.work}</p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
        <Reveal>
          <GlassCard className="mt-6 flex flex-wrap items-center gap-4 p-6">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-accent-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold">Hina Tahir</p>
              <p className="text-sm text-muted-foreground">Project advisor and Product Owner</p>
            </div>
            <Link to="/recommend" className={btnPrimary}>
              Try the recommender
            </Link>
          </GlassCard>
        </Reveal>
      </Section>
    </>
  );
}
