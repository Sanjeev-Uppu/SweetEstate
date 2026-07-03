import CategoryPage from "./CategoryPage";
import { sweets } from "@/utils/loadImages";

export default function Sweets() {
  return (
    <CategoryPage
      eyebrow="Our Collection"
      title="Premium Sweets"
      description="Live Ghee Bobbatlu, Kova Kajjikayalu, Mysore Pak and more — every piece freshly crafted."
      items={sweets}
      path="/sweets"
    />
  );
}
