import { WhatsAppIcon } from "./icons.jsx";

export default function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href="https://wa.me/233558542830"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon width={24} height={24} />
    </a>
  );
}
