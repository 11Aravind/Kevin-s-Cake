import Arrow from "./Arrow";
import { enquireOnWhatsApp } from "../whatsapp";

const marqueeItems = [
  "Strawberry",
  "Red Velvet",
  "Chocolate",
  "Butterscotch",
  "Black Forest",
  "White Forest",
  "Mango",
  "Vanilla Velvet",
  "Blueberry",
  "Caramel Coffee",
  "Choco Nut",
  "Chocolate Truffle",
  "Milky Nutty",
  "Nutty Bubble",
  "Pistachio",
  "Rainbow",
  "Spanish Delight",
  "Vancho",
  "Vanilla Delight"
]

export default function Atelier() {
  return (
    <section className="atelier" id="atelier">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group}>
              {marqueeItems.map((item) => (
                <span key={item}>
                  {item}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
