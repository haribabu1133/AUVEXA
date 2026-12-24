
import { MessageCircle } from "lucide-react";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  const phoneNumber = "918838481133";

  const message = encodeURIComponent(
    "Hello AUVEXA International School! I would like to know more about admissions."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact AUVEXA International School on WhatsApp"
    >
      <MessageCircle size={27} />
      <span>Chat with Us</span>
    </a>
  );
}
