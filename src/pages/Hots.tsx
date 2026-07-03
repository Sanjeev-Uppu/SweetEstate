import CategoryPage from "./CategoryPage";
import { hots } from "@/utils/loadImages";

export default function Hots() {
  return (
    <CategoryPage
      eyebrow="Crispy & Spicy"
      title="Hot Items"
      description="Hand-fried savouries, mixtures and crispy snacks — the perfect tea-time companions."
      items={hots}
      path="/hots"
    />
  );
}
