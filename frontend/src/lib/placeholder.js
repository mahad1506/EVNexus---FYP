import { toast } from "sonner";

// Prototype only: every action below is a placeholder. Nothing is calculated,
// saved or sent. Each button just says that the feature is not connected yet.
export function notConnected(feature) {
  toast.info(`${feature} is a placeholder in this prototype. It is not connected yet.`);
}

// Stops a form from submitting and shows the placeholder message instead.
export function placeholderSubmit(feature) {
  return (event) => {
    event.preventDefault();
    notConnected(feature);
  };
}
