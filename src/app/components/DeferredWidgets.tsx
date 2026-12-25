import Chatbot from "./Chatbot";
import WhatsAppButton from "./WhatsAppButton";

// These two lightweight controls must be available on the first paint, not after idle.
export default function DeferredWidgets() {
  return <><Chatbot /><WhatsAppButton /></>;
}
