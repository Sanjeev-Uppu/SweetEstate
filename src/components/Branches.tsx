import SectionTitle from "./SectionTitle";
import BranchCard from "./BranchCard";
import { branches } from "@/data/site";

export default function Branches() {
  return (
    <section className="bg-beige py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionTitle
          eyebrow="Visit Us"
          title="Our Branches across Visakhapatnam"
          description="Four beautiful flagship stores. Fresh sweets, hot snacks and traditional gifting — prepared on-site every day."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map((b) => (
            <BranchCard key={b.id} {...b} />
          ))}
        </div>
      </div>
    </section>
  );
}
