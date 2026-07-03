import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Item } from "@/utils/loadImages";
import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  items: Item[];
  to: string;
  ctaLabel?: string;
  className?: string;
};

export default function FeaturedGrid({
  eyebrow,
  title,
  description,
  items,
  to,
  ctaLabel = "See More",
  className = "",
}: Props) {
  const preview = items.slice(0, 5);
  return (
    <section className={`py-20 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionTitle eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {preview.map((item, i) => (
            <ProductCard key={item.id} item={item} priority={i === 0} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to={to}
            className="inline-flex items-center gap-2 rounded-full border border-maroon px-7 py-3 text-sm font-medium tracking-wide text-maroon transition-colors hover:bg-maroon hover:text-cream"
          >
            {ctaLabel}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
