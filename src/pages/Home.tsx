import Seo from "@/components/Seo";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import FeaturedGrid from "@/components/FeaturedGrid";
import Branches from "@/components/Branches";
import { sweets, hots, crafts } from "@/utils/loadImages";
import { business } from "@/data/site";
import { Phone, MessageCircle } from "lucide-react";
import qrImage from "@/assets/qr/QR.png";

export default function Home() {
  return (
    <>
      <Seo
        title="Home"
        description={`${business.tagline}. ${business.subHeading}. Visit our four flagship sweet stores across Visakhapatnam.`}
        path="/"
      />

      <Hero />

      <AboutSection />

      <div className="bg-cream">
        <FeaturedGrid
          eyebrow="Signature Sweets"
          title="Featured Sweets"
          description="Hand-rolled in pure desi ghee, with the same recipes we have cherished for generations."
          items={sweets}
          to="/sweets"
        />
      </div>

      <div className="bg-offwhite">
        <FeaturedGrid
          eyebrow="Crispy & Spicy"
          title="Featured Hots"
          description="Freshly fried savouries — crunchy, fragrant and impossible to stop at one."
          items={hots}
          to="/hots"
        />
      </div>

      <div className="bg-beige">
        <FeaturedGrid
          eyebrow="Gifting & Weddings"
          title="Crafts & Custom Packaging"
          description="Royal Pelli Kavillu, Sarelu and bespoke hampers — gifting that honours every occasion."
          items={crafts}
          to="/crafts"
        />
      </div>

      <Branches />

      {/* QR Image Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex justify-center">
            <img
              src={qrImage}
              alt="QR Code"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain"
            />
          </div>
        </div>
      </section>

      <section className="bg-maroon py-20 text-cream lg:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-10">
          <p className="font-serif text-xs uppercase tracking-[0.4em] text-gold">
            Place an order
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
            Wedding orders, festival boxes & daily fresh sweets.
          </h2>

          <p className="mt-5 text-cream/80">
            Call or WhatsApp us — our team will help you plan the perfect order.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${business.phone}`}
              className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3 text-sm font-medium text-maroon hover:bg-gold"
            >
              <Phone size={16} /> {business.phoneDisplay}
            </a>

            <a
              href={`https://wa.me/${business.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream px-7 py-3 text-sm font-medium hover:bg-cream hover:text-maroon"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}