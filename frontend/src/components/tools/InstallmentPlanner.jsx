import { Landmark } from "lucide-react";
import ToolLayout from "./ToolLayout.jsx";

export default function InstallmentPlanner() {
  return (
    <ToolLayout
      icon={Landmark}
      title="Installment plan"
      inputsTitle="Financing inputs"
      feature="The installment planner"
      fields={[
        { label: "Vehicle", type: "vehicle" },
        { label: "Deposit (%)", type: "range", min: 0, max: 60, value: 15 },
        { label: "Trade-in value", type: "number", value: 0 },
        { label: "Plan", type: "select", options: ["Flex 36 months", "Balanced 60 months", "Easy Start 84 months"] },
      ]}
      resultTitle="Monthly payment"
      resultLabels={["Monthly payment", "Amount financed", "Total interest", "Total cost of ownership"]}
    />
  );
}
