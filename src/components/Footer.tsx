import { SiteFooter } from "@/components/premium/SiteFooter";
import { Link } from "@tanstack/react-router";
import { Facebook, Phone, MapPin } from "lucide-react";
import { business } from "@/data/business";
import { Marquee, StarBurst } from "./graphics";

export function Footer() {
  return (
    <SiteFooter accent="#ec1c84" logo={<span className="font-display text-5xl uppercase leading-none text-white">Love<span style={{ color: "#ec1c84" }}> Kati</span></span>} name="Love Kati" tagline="Proper Indian street food: kati rolls, chaat and gunpowder chips. Catering for weddings, parties and events." address={["Harpenden", "AL5 1SU"]} hours={undefined} phones={["01582 550100"]} email={undefined} links={[{ label: "Menu", href: "/menu" }, { label: "Catering", href: "/catering" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }]} socials={{ facebook: "https://www.facebook.com/people/Love-Kati/100070144726961/" }} orderUrl={"tel:+441582550100"} />
  );
}
