import { Phone, Mail, MapPin } from "lucide-react";
import Seo from "@/components/Seo";
import SectionTitle from "@/components/SectionTitle";
import Branches from "@/components/Branches";
import { business } from "@/data/site";

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description={`Call ${business.phoneDisplay}, WhatsApp us, or visit any of our four flagship stores across Visakhapatnam.`}
        path="/contact"
      />

      <section className="bg-golden-tint py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTitle
            as="h1"
            eyebrow="Get in touch"
            title="We would love to hear from you"
            description="For wedding orders, festival hampers or daily sweets — call, WhatsApp or visit us."
          />
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_1.2fr] lg:px-10">
          <div className="space-y-4">
            {[
              {
                Icon: Phone,
                label: "Call us",
                value: business.phoneDisplay,
                href: `tel:${business.phone}`,
              },
              {
                Icon: Mail,
                label: "Email",
                value: business.email,
                href: `mailto:${business.email}`,
              },
              {
                Icon: MapPin,
                label: "City",
                value: business.city,
                href: undefined,
              },
            ].map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-start gap-4 rounded-2xl border border-gold/30 bg-offwhite p-6 transition-colors hover:border-maroon"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-maroon/10 text-maroon">
                  <Icon size={20} />
                </span>
                <span className="block">
                  <span className="block text-xs uppercase tracking-[0.25em] text-ink/50">
                    {label}
                  </span>
                  <span className="mt-1 block font-serif text-lg font-medium text-maroon">
                    {value}
                  </span>
                </span>
              </a>
            ))}

            <div className="flex gap-3 pt-3">
              <a
                href={`tel:${business.phone}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1FAB55] px-5 py-3 text-sm font-medium text-white"
              >
                <Phone size={16} /> Call Now
              </a>
              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gold/30 shadow-sm">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Seethammadhara,+Visakhapatnam&output=embed"
              className="h-[420px] w-full lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Branches />
    </>
  );
}
