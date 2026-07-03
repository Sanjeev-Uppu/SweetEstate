import { MapPin } from "lucide-react";

type Props = {
  name: string;
  address: string;
  city: string;
};

export default function BranchCard({ name, address, city }: Props) {
  return (
    <article className="flex items-start gap-4 rounded-2xl border border-gold/25 bg-cream p-6 shadow-sm">
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-maroon/10 text-maroon">
        <MapPin size={18} />
      </span>
      <div>
        <h3 className="font-serif text-lg font-semibold text-maroon">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/75">
          {address}
          <br />
          {city}
        </p>
      </div>
    </article>
  );
}
