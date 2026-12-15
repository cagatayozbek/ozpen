import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS } from "./routes";

// JavaScript gerektirmeyen sabit WhatsApp düğmesi (stiller global.css içinde).
export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-fab"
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
