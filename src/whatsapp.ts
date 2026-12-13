const WHATSAPP_NUMBER = "918848310248";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string) {
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
}

export function enquireOnWhatsApp(cake?: { name: string; image?: string }) {
  if (!cake) {
    openWhatsApp("Hi, I would like to enquire about your cakes.");
    return;
  }

  const lines = [
    "Hi, I would like to enquire about this cake.",
    "",
    `Cake: ${cake.name}`,
  ];

  if (cake.image) {
    lines.push(`Image: ${new URL(cake.image, window.location.origin).toString()}`);
  }

  openWhatsApp(lines.join("\n"));
}
