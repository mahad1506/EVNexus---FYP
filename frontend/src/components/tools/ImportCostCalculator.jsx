import { Ship } from "lucide-react";
import ToolLayout from "./ToolLayout.jsx";

export default function ImportCostCalculator() {
  return (
    <ToolLayout
      icon={Ship}
      title="Landed cost"
      inputsTitle="Shipment details"
      feature="The import cost calculator"
      fields={[
        { label: "Vehicle", type: "vehicle" },
        { label: "Destination country", type: "select", options: ["Kenya", "Nigeria", "South Africa", "UAE", "United Kingdom"] },
        { label: "Freight", type: "number", value: 2200 },
        { label: "Clearing fees", type: "number", value: 900 },
        { label: "Marine insurance (% of FOB)", type: "range", min: 0, max: 5, value: 1.5 },
        { label: "EV incentive", type: "checkbox", text: "Apply EV duty rebate" },
      ]}
      resultTitle="Total landed cost"
      resultLabels={["Vehicle cost (FOB)", "Freight and insurance", "Import duty", "Excise and VAT", "Clearing fees", "Total"]}
    />
  );
}
