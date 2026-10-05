import { VideoStory } from "@/components/premium/VideoStory";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import katiImg from "@/assets/kati-roll.jpg";
import chaatImg from "@/assets/chaat.jpg";
import chipsImg from "@/assets/chips.jpg";
import curryImg from "@/assets/curry.jpg";
import { HandArrow, Marquee, PaintStroke, Reveal, Spark, Squiggle, StarBurst } from "@/components/graphics";
import { MenuCard } from "@/components/MenuCard";
import { OrderButton } from "@/components/OrderButton";
import { business } from "@/data/business";
import { menu } from "@/data/menu";
import { VideoHero, HeroButton } from "@/components/premium/VideoHero";
import { DishShowcase } from "@/components/premium/DishShowcase";
import { stockVideo, stockPhoto } from "@/components/premium/stock";

const ACCENT = "#ec1c84";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Love Kati — Proper Indian Street Food in Harpenden" },
      { name: "description", content: "Calcutta-style Kati Rolls, chaat, gunpowder chips and curries. Street food and event catering across Harpenden & Wheathampstead." },
      { property: "og:title", content: "Love Kati — Proper Indian Street Food" },
      { property: "og:description", content: "Kati Rolls, chaat and big Indian flavours. Hire us for weddings, parties and events." },
    ],
  }),
  component: Home,
});

function Home() {
  const popular = menu.filter((m) => m.category === "kati-rolls").slice(0, 3);
  return (
    <>
      {/* HERO */}
      <VideoHero
        accent={ACCENT}
        slides={[
          { src: stockVideo.wokFire, eyebrow: "Harpenden · Wheathampstead", title: "Love Kati. Proper Indian street food.", subtitle: "Big Indian flavours. Proper street-food attitude." },
          { src: stockVideo.chiliPowder, eyebrow: "Kati rolls · Chaat · Gunpowder chips", title: "Rolled hot, loaded loud", subtitle: "Flaky paratha, smoky tikka, chutneys that bite back." },
          { src: stockVideo.kitchenTeam, eyebrow: "Weddings · Parties · BBQs", title: "We bring the street food to you", subtitle: "Book our team for your next event." },
        ]}
        actions={<>
          <HeroButton href="/menu" accent={ACCENT}>Explore the menu <ArrowRight className="h-4 w-4" /></HeroButton>
          <HeroButton href={business.phoneHref} ghost><Phone className="h-4 w-4" /> {business.phone}</HeroButton>
          <HeroButton href="/catering" ghost>Hire us</HeroButton>
        </>}
      />
      <DishShowcase
        accent={ACCENT}
        eyebrow="Street-food favourites"
        title="Grab it, roll it, love it"
        menuHref="/menu"
        dishes={[
          { name: "Kati Rolls", image: katiImg, tag: "Signature" },
          { name: "Chaat", image: chaatImg, tag: "Street classic" },
          { name: "Gunpowder Chips", image: chipsImg, tag: "Spicy" },
          { name: "Curries", image: curryImg, tag: "Comfort" },
          { name: "Samosas", image: stockPhoto.samosa, tag: "Snack" },
          { name: "Tandoori Tikka", image: stockPhoto.tandoori2, tag: "From the grill" },
        ]}
      />
      <VideoStory accent="#ec1c84" clips={[
        { src: stockVideo.chefPlating, eyebrow: "The kitchen", title: "Where the magic happens", text: "Fresh spices ground daily, sauces simmered slowly, every dish cooked to order at Love Kati." },
        { src: stockVideo.spiceTags, eyebrow: "The flavour", title: "Spice you can feel", text: "Bold, layered and balanced, the way Indian food is meant to taste." },
        { src: stockVideo.plated, eyebrow: "The experience", title: "Made to be shared", text: "Dine in, collect or have it delivered hot to your door." },
      ]} />

      <Marquee className="bg-sun text-ink -rotate-1 scale-105" items={["Kati Rolls", "Chaat", "Gunpowder Chips", "Curries", "Weddings", "Garden Parties", "Birthdays", "BBQs"]} />

      {/* THE KATI ROLL */}
      <section className="relative overflow-hidden bg-cream px-5 py-24 md:py-32">
        <div className="absolute inset-0 bg-dots opacity-50" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="font-label text-2xl text-magenta">What's a kati roll?</p>
            <h2 className="mt-2 text-6xl uppercase md:text-8xl">The <span className="text-magenta">Kati</span> Roll</h2>
            <Squiggle className="mt-4 h-5 w-40 text-saffron" />
            <p className="mt-6 text-2xl font-semibold">A quintessential Calcutta spicy street wrap.</p>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
              Bamboo skewer-roasted kebabs wrapped in paratha, layered with egg, rolled with spicy fillings and topped with chutney.
            </p>
            <div className="card-pop mt-8 max-w-md rotate-[-1.5deg] bg-sun p-6">
              <p className="font-label text-xl">Why "kati"?</p>
              <p className="mt-1">Those bamboo skewers gave the roll its name — <strong>"kati"</strong> means <em>stick</em> in Bengali.</p>
            </div>
          </Reveal>
          <Reveal delay={150} className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src={katiImg} alt="Kati rolls" loading="lazy" width={600} height={600} className="col-span-2 aspect-[16/10] w-full rounded-3xl border-2 border-ink object-cover" />
              <img src={chaatImg} alt="Samosa chole chaat" loading="lazy" width={400} height={400} className="aspect-square w-full rotate-[-2deg] rounded-3xl border-2 border-ink object-cover" />
              <img src={chipsImg} alt="Gunpowder masala chips" loading="lazy" width={400} height={400} className="aspect-square w-full rotate-[2deg] rounded-3xl border-2 border-ink object-cover" />
            </div>
            <StarBurst className="absolute -right-4 -top-6 h-16 w-16 animate-spin-slow" />
          </Reveal>
        </div>
      </section>

      {/* ROLLS */}
      <section className="bg-ink px-5 py-24 text-paper">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-5xl uppercase md:text-7xl">Roll <span className="text-sun">call</span></h2>
            <Link to="/menu/$category" params={{ category: "kati-rolls" }} className="btn-pop btn-sun">All 7 rolls <ArrowRight className="h-5 w-5" /></Link>
          </Reveal>
          <div className="mt-12 grid gap-8 text-ink sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((m, i) => (
              <Reveal key={m.id} delay={i * 120}><MenuCard item={m} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MORE MENU */}
      <section className="bg-cream px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal><h2 className="text-5xl uppercase md:text-7xl">More to <span className="text-magenta">munch</span></h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { c: "chaat", t: "Chaat", d: "Crispy, crunchy, spicy, sweet-tangy.", img: chaatImg, tone: "bg-sun" },
              { c: "chips", t: "Gunpowder Chips", d: "Masala or tamarind. Both proper.", img: chipsImg, tone: "bg-magenta text-paper" },
              { c: "curry", t: "Curries", d: "Keralian pumpkin & Goan lamb vindaloo.", img: curryImg, tone: "bg-saffron" },
            ].map((x, i) => (
              <Reveal key={x.c} delay={i * 120}>
                <Link to="/menu/$category" params={{ category: x.c }} className={`card-pop group block overflow-hidden ${x.tone} transition-transform hover:-translate-y-2`}>
                  <div className="aspect-square overflow-hidden border-b-2 border-ink">
                    <img src={x.img} alt={x.t} loading="lazy" width={600} height={600} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <h3 className="text-3xl uppercase">{x.t}</h3>
                      <p className="mt-1 text-sm opacity-80">{x.d}</p>
                    </div>
                    <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HIRE US */}
      <section className="relative overflow-hidden bg-saffron px-5 py-24 md:py-32">
        <div className="absolute inset-0 bg-dots" />
        <StarBurst className="absolute right-[10%] top-12 h-24 w-24 animate-float" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="font-label text-2xl">Weddings · Parties · Corporate</p>
            <h2 className="mt-2 text-6xl uppercase md:text-9xl">Hire <span className="text-paper text-shadow-pop">us!</span></h2>
            <p className="mt-4 max-w-xl text-xl">Proper Indian street food, wherever you're celebrating.</p>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            {business.events.map((e, i) => (
              <Reveal key={e} delay={i * 80}>
                <span className={`inline-block rounded-full border-2 border-ink px-6 py-3 font-display text-xl uppercase md:text-3xl ${i % 2 ? "bg-magenta text-paper" : "bg-paper"}`} style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)`, boxShadow: "var(--shadow-pop)" }}>{e}</span>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/catering" className="btn-pop btn-ink">Enquire about your event</Link>
            <a href={business.phoneHref} className="btn-pop btn-paper"><Phone className="h-5 w-5" /> Call {business.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
