import { Link } from "react-router-dom";
import { Instagram, Facebook, MessageCircle, Star } from "lucide-react";
import logo from "@/assets/logo/logo.png";
import { business, social, branches } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-maroon text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" width={56} height={56} className="h-14 w-14 rounded-full bg-cream p-1" />
            <div className="leading-tight">
              <p className="font-serif text-xs uppercase tracking-[0.25em] text-gold">
                {business.brand}
              </p>
              <p className="font-serif text-lg font-semibold">{business.name}</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-cream/70">
            {business.tagline}.<br /> {business.subHeading}.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-sm uppercase tracking-[0.25em] text-gold">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["/", "Home"],
              ["/sweets", "Sweets"],
              ["/hots", "Hots"],
              ["/crafts", "Crafts"],
              ["/all-items", "All Items"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-cream/75 transition-colors hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm uppercase tracking-[0.25em] text-gold">
            Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            <li>
              <a href={`tel:${business.phone}`} className="hover:text-gold">
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="hover:text-gold">
                {business.email}
              </a>
            </li>
            <li className="flex gap-3 pt-2">
              <a aria-label="Instagram" href={social.instagram} className="rounded-full border border-cream/30 p-2 hover:bg-cream/10">
                <Instagram size={16} />
              </a>
              <a aria-label="Facebook" href={social.facebook} className="rounded-full border border-cream/30 p-2 hover:bg-cream/10">
                <Facebook size={16} />
              </a>
              <a aria-label="WhatsApp" href={social.whatsapp} className="rounded-full border border-cream/30 p-2 hover:bg-cream/10">
                <MessageCircle size={16} />
              </a>
              <a aria-label="Google Reviews" href={social.google} className="rounded-full border border-cream/30 p-2 hover:bg-cream/10">
                <Star size={16} />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm uppercase tracking-[0.25em] text-gold">
            Branches
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            {branches.map((b) => (
              <li key={b.id}>
                <span className="font-medium text-cream">{b.name}</span>
                <br />
                {b.address}, {b.city}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-7xl px-5 py-5 text-center text-xs text-cream/60 lg:px-10">
          © {new Date().getFullYear()} {business.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
