import { TrendingDown } from "lucide-react";
import ToolLayout from "./ToolLayout.jsx";

export default function ResaleEstimator() {
  return (
    <ToolLayout
      icon={TrendingDown}
      title="Resale estimate"
      inputsTitle="Vehicle details"
      feature="The resale estimator"
      fields={[
        { label: "Model", type: "vehicle" },
        { label: "Model year", type: "select", options: ["2026", "2025", "2024", "2023", "2022", "2021"] },
        { label: "Odometer (km)", type: "range", min: 0, max: 200000, value: 45000 },
        { label: "Battery health (%)", type: "range", min: 60, max: 100, value: 94 },
        { label: "Overall condition", type: "select", options: ["Excellent", "Good", "Fair", "Needs work"] },
      ]}
      resultTitle="Estimated resale value"
      resultLabels={["Estimated value", "Likely range", "Value retained", "Depreciation"]}
    />
  );
}
