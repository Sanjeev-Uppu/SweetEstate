import Seo from "@/components/Seo";
import SectionTitle from "@/components/SectionTitle";
import Branches from "@/components/Branches";
import { aboutStory, business } from "@/data/site";
import { sweets, crafts } from "@/utils/loadImages";

export default function About() {
  const gallery = [...sweets, ...crafts].slice(0, 8);

  return (
    <>
      <Seo
        title="About Us"
        description="Our family-run sweet estate has been crafting Live Ghee Bobbatlu, Pelli Kavillu and traditional sweets since 2011."
        path="/about"
      />

      <section className="bg-golden-tint py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTitle
            as="h1"
            eyebrow={`Since ${business.since}`}
            title="Our Story"
            description="Three generations of sweet-making, rooted in the legendary Bobbatlu tradition of Tapeswaram."
          />
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-10">
          <div className="space-y-5 text-base leading-relaxed text-ink/80 sm:text-lg">
            {aboutStory.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {gallery.slice(0, 4).map((g) => (
              <figure
                key={g.id}
                className="aspect-square overflow-hidden rounded-2xl border border-gold/25 shadow-sm"
              >
                <img src={g.src} alt={g.name} loading="lazy" className="h-full w-full object-cover" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTitle
            eyebrow="What sets us apart"
            title="Pure ingredients. Fresh every day."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Pure Desi Ghee", "We render our ghee in-house — no shortcuts."],
              ["Fresh Preparation", "Sweets are made daily, not stored in cold rooms."],
              ["Wedding Orders", "Pelli Kavillu, Sarelu and bespoke hampers."],
              ["Festival Specials", "Every festival has its own handcrafted box."],
            ].map(([h, s]) => (
              <li
                key={h}
                className="rounded-2xl border border-gold/30 bg-cream p-6 shadow-sm"
              >
                <p className="font-serif text-xl font-semibold text-maroon">{h}</p>
                <p className="mt-2 text-sm text-ink/70">{s}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTitle eyebrow="Gallery" title="A glimpse inside our estate" />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {gallery.map((g) => (
              <figure
                key={g.id}
                className="aspect-square overflow-hidden rounded-xl border border-gold/20"
              >
                <img src={g.src} alt={g.name} loading="lazy" className="h-full w-full object-cover" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Branches />
    </>
  );
}
