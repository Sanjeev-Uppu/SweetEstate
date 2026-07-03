import { Instagram, Facebook, MessageCircle, Star } from "lucide-react";
import qr from "@/assets/qr/qr.svg";
import { social } from "@/data/site";
import SectionTitle from "./SectionTitle";

const channels = [
  { label: "Instagram", href: social.instagram, Icon: Instagram },
  { label: "Facebook", href: social.facebook, Icon: Facebook },
  { label: "WhatsApp", href: social.whatsapp, Icon: MessageCircle },
  { label: "Google Reviews", href: social.google, Icon: Star },
];

export default function QRSection() {
  return (
    <section className="bg-golden-tint py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-10">
        <SectionTitle
          eyebrow="Follow Us"
          title="Scan to Connect"
          description="Tap the code or follow us across every platform — we share fresh sweets, festival specials and behind-the-scenes craft daily."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <div className="flex justify-center">
            <div className="rounded-3xl border border-gold/40 bg-cream p-6 shadow-lg">
              <img
                src={qr}
                alt="QR code to follow Tapeswaram Vari Sweet Estate"
                width={260}
                height={260}
                loading="lazy"
                className="h-64 w-64"
              />
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {channels.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-gold/30 bg-cream px-5 py-4 transition-colors hover:border-maroon hover:bg-maroon hover:text-cream"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon/10 text-maroon group-hover:bg-cream group-hover:text-maroon">
                    <Icon size={18} />
                  </span>
                  <span className="font-serif text-base font-medium">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
