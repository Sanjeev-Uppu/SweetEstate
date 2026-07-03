import SectionTitle from "@/components/SectionTitle";
import { aboutStory, business } from "@/data/site";

export default function AboutSection() {
  return (
    <section className="bg-offwhite py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-10">
        <div>
          <SectionTitle
            align="left"
            eyebrow={`Since ${business.since}`}
            title="A heritage of pure ghee, fresh every morning."
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
            {aboutStory.slice(0, 2).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-4">
          {[
            ["Pure Ghee", "Sourced & rendered in-house"],
            ["Live Bobbatlu", "Prepared in front of you"],
            ["Wedding Orders", "Pelli Kavillu & Sarelu"],
            ["Festival Specials", "Crafted in small batches"],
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
  );
}
