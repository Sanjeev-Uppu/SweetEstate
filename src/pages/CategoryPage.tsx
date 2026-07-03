import Seo from "@/components/Seo";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import type { Item } from "@/utils/loadImages";

type Props = {
  title: string;
  eyebrow: string;
  description: string;
  items: Item[];
  path: string;
};

export default function CategoryPage({
  title,
  eyebrow,
  description,
  items,
  path,
}: Props) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <section className="bg-golden-tint py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTitle as="h1" eyebrow={eyebrow} title={title} description={description} />
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          {items.length === 0 ? (
            <p className="text-center text-ink/60">
              No images yet — drop files into the matching <code>src/assets</code> folder.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {items.map((item, i) => (
                <ProductCard key={item.id} item={item} priority={i < 4} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
