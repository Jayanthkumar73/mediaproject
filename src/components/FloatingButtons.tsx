import { Phone, MessageCircle } from "lucide-react";

const FloatingButtons = () => {
  // TODO: replace these with the real phone number (international format)
  const phoneNumber = "+919492807863"; // example: +91 7306028068
  const whatsappNumber = "919492807863"; // wa.me requires international number without + or dashes

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      {/* WhatsApp Button - opens WhatsApp Web or app */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="group w-16 h-16 bg-accent rounded-full flex items-center justify-center
                 shadow-[0_0_30px_rgba(42,196,182,0.4)] hover:shadow-[0_0_50px_rgba(42,196,182,0.6)]
                 transition-all duration-500 hover:scale-110 transform"
      >
        <MessageCircle className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
      </a>

      {/* Call Button - initiates phone call on supported devices */}
      <a
        href={`tel:${phoneNumber}`}
        aria-label="Call"
        className="group w-16 h-16 bg-primary rounded-full flex items-center justify-center
                 shadow-[0_0_30px_rgba(34,82,155,0.4)] hover:shadow-[0_0_50px_rgba(34,82,155,0.6)]
                 transition-all duration-500 hover:scale-110 transform"
      >
        <Phone className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
      </a>
    </div>
  );
};

export default FloatingButtons;
