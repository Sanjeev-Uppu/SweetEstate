import type { Item } from "@/utils/loadImages";

type Props = {
  item: Item;
  priority?: boolean;
};

export default function ProductCard({ item, priority }: Props) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gold/25 bg-offwhite shadow-sm transition-shadow hover:shadow-md">
      <div className="aspect-square overflow-hidden bg-beige">
        <img
          src={item.src}
          alt={item.name}
          width={600}
          height={600}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="px-5 py-4">
        <h3 className="font-serif text-lg font-medium text-maroon">
          {item.name}
        </h3>
      </div>
    </article>
  );
}
