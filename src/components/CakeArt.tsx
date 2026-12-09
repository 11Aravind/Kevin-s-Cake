import type { CakeId } from "../data";
import strwbaryImg from "../../assets/strwbary.webp";
import mangoImg from "../../assets/mango.webp";
import blackforestImg from "../../assets/blackforest.webp";

interface Props {
  variant: CakeId;
  title?: string;
  className?: string;
}

const CAKE_IMAGES: Record<CakeId, string> = {
  velvet: strwbaryImg,
  strawberry: mangoImg,
  pistachio: blackforestImg,
};

export default function CakeArt({ variant, title, className }: Props) {
  const label =
    title ??
    (variant === "velvet"
      ? "Rouge Velvet layer cake"
      : variant === "strawberry"
        ? "Strawberry Cloud layer cake"
        : "Pistachio Bloom layer cake");

  return (
    <img
      className={className}
      src={CAKE_IMAGES[variant]}
      alt={label}
      loading="eager"
      decoding="async"
      draggable={false}
    />
  );
}
