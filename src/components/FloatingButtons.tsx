import { Phone } from "lucide-react";
import { business } from "@/data/site";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 sm:bottom-7 sm:right-7">
      <a
        href={`https://wa.me/${business.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-1 ring-black/5 transition-transform hover:scale-105"
      >
        {/* Original WhatsApp glyph */}
        <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
          <path
            fill="currentColor"
            d="M19.11 17.27c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.1 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM16.02 5.33c-5.9 0-10.7 4.8-10.7 10.7 0 1.88.49 3.72 1.43 5.35L5 27l5.8-1.52a10.68 10.68 0 0 0 5.22 1.33h.01c5.9 0 10.7-4.8 10.7-10.7s-4.8-10.78-10.71-10.78zm0 19.6c-1.62 0-3.2-.44-4.59-1.26l-.33-.2-3.45.91.92-3.36-.22-.35a8.92 8.92 0 0 1-1.36-4.74c0-4.93 4.01-8.94 8.93-8.94 2.39 0 4.63.93 6.32 2.62a8.85 8.85 0 0 1 2.62 6.32c0 4.93-4.01 8.94-8.83 8.94z"
          />
        </svg>
      </a>

      <a
        href={`tel:${business.phone}`}
        aria-label={`Call ${business.phoneDisplay}`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAB55] text-white shadow-lg ring-1 ring-black/5 transition-transform hover:scale-105"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}
