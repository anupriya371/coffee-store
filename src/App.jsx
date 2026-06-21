import { ShoppingBag, Search, Menu, ArrowRight, Star, Coffee, Leaf, Truck } from "lucide-react";

const products = [
  { name: "Ethiopia Yirgacheffe", origin: "Gedeo Zone, Ethiopia", notes: "Jasmine · Bergamot · Peach", price: 24, roast: "Light", img: "https://images.unsplash.com/photo-1559525839-d9acfd02363a?auto=format&fit=crop&w=900&q=80" },
  { name: "Colombia Huila", origin: "Pitalito, Colombia", notes: "Caramel · Red Apple · Cocoa", price: 22, roast: "Medium", img: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=900&q=80" },
  { name: "Sumatra Mandheling", origin: "Aceh, Indonesia", notes: "Dark Chocolate · Cedar · Tobacco", price: 23, roast: "Dark", img: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=900&q=80" },
  { name: "Kenya Nyeri AA", origin: "Nyeri County, Kenya", notes: "Blackcurrant · Grapefruit · Honey", price: 26, roast: "Light", img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=900&q=80" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur bg-cream/80 border-b border-bean/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="#" className="font-display text-2xl tracking-tight text-bean">
              Maison<span className="text-copper">·</span>Brûlot
            </a>
            <nav className="hidden md:flex items-center gap-8 text-sm text-bean/70">
              <a href="#shop" className="hover:text-bean transition">Shop</a>
              <a href="#story" className="hover:text-bean transition">Our Story</a>
              <a href="#brew" className="hover:text-bean transition">Brew Guides</a>
              <a href="#subscribe" className="hover:text-bean transition">Subscriptions</a>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button aria-label="Search" className="p-2.5 rounded-full hover:bg-bean/5 transition"><Search className="w-5 h-5 text-bean" /></button>
            <button aria-label="Cart" className="p-2.5 rounded-full hover:bg-bean/5 transition relative">
              <ShoppingBag className="w-5 h-5 text-bean" />
              <span className="absolute -top-0.5 -right-0.5 bg-copper text-cream text-[10px] w-4 h-4 rounded-full grid place-items-center font-medium">2</span>
            </button>
            <button aria-label="Menu" className="md:hidden p-2.5"><Menu className="w-5 h-5 text-bean" /></button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative z-10">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-copper-deep font-medium">
              <span className="w-8 h-px bg-copper-deep" /> Winter 2026 Harvest
            </span>
            <h1 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-tight text-bean mt-6">
              Coffee, the way the<br />
              <em className="text-copper-deep font-normal">farmer intended.</em>
            </h1>
            <p className="mt-8 text-lg text-bean/70 max-w-md leading-relaxed">
              Single-origin beans, sourced direct, roasted in small batches every Tuesday morning in Brooklyn. Shipped within 48 hours.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#shop" className="group inline-flex items-center gap-3 bg-bean text-cream px-7 py-4 rounded-full font-medium hover:bg-bean-soft transition">
                Shop the Harvest <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </a>
              <a href="#story" className="inline-flex items-center gap-2 text-bean font-medium border-b border-bean/30 hover:border-bean pb-0.5 transition">
                Read our sourcing story
              </a>
            </div>
            <div className="mt-14 flex items-center gap-8 text-sm text-bean/60">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-copper text-copper" />)}
                <span className="ml-2 text-bean/80 font-medium">4.9</span>
              </div>
              <span>· 12,400+ reviews</span>
              <span className="hidden sm:inline">· Featured in Eater & Bon Appétit</span>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden grain bg-bean-soft">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85"
                alt="A warm pour of single-origin coffee"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-cream-soft border border-bean/10 rounded-2xl p-5 max-w-[220px] shadow-[0_30px_60px_-20px_rgba(42,26,16,0.25)] hidden sm:block">
              <div className="text-xs uppercase tracking-widest text-copper-deep font-medium">Now Brewing</div>
              <div className="font-display text-xl text-bean mt-1">Ethiopia Yirgacheffe</div>
              <div className="text-xs text-bean/60 mt-2">Jasmine · Bergamot · Peach</div>
            </div>
            <div className="absolute -top-4 -right-4 w-28 h-28 rounded-full bg-copper grid place-items-center text-cream font-display text-center text-sm leading-tight rotate-12 hidden lg:grid">
              Roasted<br/>this<br/>week
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-y border-bean/10 bg-cream-soft/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid sm:grid-cols-3 gap-8">
          {[
            { icon: Coffee, title: "Roasted to order", desc: "Within 48 hours of shipping. Never warehoused." },
            { icon: Leaf, title: "Direct trade", desc: "Premiums paid above Fair Trade, to every farmer." },
            { icon: Truck, title: "Free shipping $40+", desc: "Carbon-neutral delivery, anywhere in the US." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-bean/5 grid place-items-center shrink-0"><Icon className="w-5 h-5 text-bean" /></div>
              <div>
                <div className="font-display text-lg text-bean">{title}</div>
                <div className="text-sm text-bean/60 mt-1">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-copper-deep font-medium">The Collection</span>
            <h2 className="font-display text-5xl md:text-6xl text-bean mt-3 tracking-tight">This week's roasts.</h2>
          </div>
          <div className="flex gap-2">
            {["All", "Light", "Medium", "Dark", "Decaf"].map((t, i) => (
              <button key={t} className={`px-4 py-2 rounded-full text-sm transition ${i === 0 ? "bg-bean text-cream" : "text-bean/70 hover:bg-bean/5"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <article key={p.name} className="group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-bean-soft mb-4">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                <span className="absolute top-4 left-4 bg-cream/90 backdrop-blur text-bean text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full font-medium">{p.roast} Roast</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl text-bean leading-tight">{p.name}</h3>
                  <div className="text-xs text-bean/50 mt-1">{p.origin}</div>
                </div>
                <div className="font-display text-lg text-bean">${p.price}</div>
              </div>
              <div className="text-sm text-bean/70 mt-3">{p.notes}</div>
            </article>
          ))}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="bg-bean text-cream relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square rounded-[2rem] overflow-hidden">
            <img src="https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?auto=format&fit=crop&w=1200&q=85" alt="Roasting coffee" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-copper font-medium">Since 2011</span>
            <h2 className="font-display text-5xl md:text-6xl mt-4 tracking-tight">
              We travel so the<br /><em className="text-copper font-normal">beans don't have to.</em>
            </h2>
            <p className="mt-8 text-cream/70 leading-relaxed text-lg">
              Each season our buyers visit every farm we work with — from the highlands of Sidamo to the volcanic slopes of Antigua — to taste, to sort, and to settle on a price that lets the next harvest happen.
            </p>
            <a href="#" className="inline-flex items-center gap-3 mt-10 bg-copper hover:bg-copper-deep text-cream px-7 py-4 rounded-full font-medium transition">
              Meet our farmers <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section id="subscribe" className="max-w-5xl mx-auto px-6 lg:px-10 py-28 text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-copper-deep font-medium">The Subscription</span>
        <h2 className="font-display text-5xl md:text-6xl text-bean mt-4 tracking-tight">Coffee on your counter.<br/>Never on your mind.</h2>
        <p className="mt-6 text-bean/70 max-w-xl mx-auto">A rotating selection of our finest single-origins, delivered as often as you'd like. Pause, swap, or cancel anytime.</p>
        <form className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input type="email" required placeholder="you@morningritual.com" className="flex-1 px-5 py-4 rounded-full bg-cream-soft border border-bean/10 focus:outline-none focus:border-bean/30 text-bean placeholder:text-bean/40" />
          <button className="bg-bean text-cream px-7 py-4 rounded-full font-medium hover:bg-bean-soft transition">Start Tasting</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-bean-soft text-cream/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-4 gap-10">
          <div>
            <div className="font-display text-2xl text-cream">Maison·Brûlot</div>
            <p className="text-sm mt-4 text-cream/60 max-w-xs">Small-batch specialty coffee, roasted in Brooklyn since 2011.</p>
          </div>
          {[
            { title: "Shop", links: ["All Coffee", "Subscriptions", "Gift Cards", "Equipment"] },
            { title: "Learn", links: ["Brew Guides", "Our Story", "Sourcing", "Journal"] },
            { title: "Help", links: ["Contact", "Shipping", "Returns", "FAQ"] },
          ].map((col) => (
            <div key={col.title}>
              <div className="text-xs uppercase tracking-widest text-copper mb-4">{col.title}</div>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => <li key={l}><a href="#" className="hover:text-cream transition">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-cream/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex justify-between text-xs text-cream/40">
            <span>© 2026 Maison Brûlot Coffee Co.</span>
            <span>Brooklyn, NY</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
