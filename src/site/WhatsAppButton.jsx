import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS } from "./routes";

export default function WhatsAppButton({ inline = false }) {
  return (
    <a
      className={inline ? "whatsapp-fab hero-whatsapp" : "whatsapp-fab"}
      href={`https://wa.me/${BUSINESS.whatsapp.replace("+", "")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile İletişime Geç"
      title="WhatsApp ile İletişime Geç"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
