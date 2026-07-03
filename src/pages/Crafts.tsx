import CategoryPage from "./CategoryPage";
import { crafts } from "@/utils/loadImages";

export default function Crafts() {
  return (
    <CategoryPage
      eyebrow="Gifting & Weddings"
      title="Crafts & Custom Packaging"
      description="Traditional Pelli Kavillu, Sarelu and bespoke hampers — designed to celebrate every occasion."
      items={crafts}
      path="/crafts"
    />
  );
}
