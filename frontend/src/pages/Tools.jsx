import { Section, SectionHeading } from "@/components/Primitives.jsx";
import { PlaceholderTag } from "@/components/Placeholder.jsx";
import ResaleEstimator from "@/components/tools/ResaleEstimator.jsx";
import ImportCostCalculator from "@/components/tools/ImportCostCalculator.jsx";
import InstallmentPlanner from "@/components/tools/InstallmentPlanner.jsx";

const tools = [
  { key: "installments", label: "Installment plans", Component: InstallmentPlanner },
  { key: "import", label: "Import cost", Component: ImportCostCalculator },
  { key: "resale", label: "Resale value", Component: ResaleEstimator },
];

function ToolsPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Financial planning suite"
        title="Run the numbers before you sign"
        subtitle="Three calculators covering financing, importation and long-term value."
      />
      <div className="mt-6 flex justify-center">
        <PlaceholderTag>Prototype: calculations not connected</PlaceholderTag>
      </div>

      <nav className="mt-8 flex flex-wrap gap-2 rounded-full glass p-2 sm:w-fit">
        {tools.map((t) => (
          <a key={t.key} href={`#${t.key}`} className="rounded-full px-5 py-2.5 text-sm font-semibold text-foreground/70 hover:text-foreground">
            {t.label}
          </a>
        ))}
      </nav>

      {tools.map(({ key, label, Component }) => (
        <div key={key} id={key} className="mt-10 scroll-mt-24">
          <h2 className="mb-4 text-xl font-extrabold text-foreground">{label}</h2>
          <Component />
        </div>
      ))}
    </Section>
  );
}

export default ToolsPage;
