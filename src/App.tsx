import { useState, useEffect } from "react";
import {
  Phone, MapPin, Clock, Star, ArrowRight, Menu, X, CheckCircle2, Quote,
  ChefHat, Bath, PanelsTopLeft, DoorClosed, Tv,
  Ruler, Hammer, Truck, Mail, Award, Leaf,
  LayoutDashboard, Users, DollarSign, TrendingUp, Percent, Lock, Eye, EyeOff, ArrowLeft, FileText, Wallet,
} from "lucide-react";

/* Social icons (lucide dropped brand icons in this version) */
const IgIcon = (p: { className?: string }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={p.className}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>);
const FbIcon = (p: { className?: string }) => (<svg viewBox="0 0 24 24" fill="currentColor" className={p.className}><path d="M14 9h3l.5-3H14V4.5c0-.9.3-1.5 1.6-1.5H17V.2C16.6.1 15.6 0 14.5 0 12 0 10.3 1.5 10.3 4.3V6H7.5v3h2.8v9H14V9z" /></svg>);
const YtIcon = (p: { className?: string }) => (<svg viewBox="0 0 24 24" fill="currentColor" className={p.className}><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5C.6 9.4.6 12 .6 12s0 2.6.4 4.5A3 3 0 0 0 3.1 18.6C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1c.4-1.9.4-4.5.4-4.5s0-2.6-.4-4.5zM9.75 15.5v-7l6 3.5-6 3.5z" /></svg>);

const NAME = "Highend Custom Cabinetry";
const PHONE = "(585) 606-2809";
const PHONE_HREF = "tel:+15856062809";
const ADDRESS = "439 Central Ave, Unit 113, Rochester, NY 14605";
const HOURS = "Mon–Fri · Closes 4:30 PM";
const EMAIL = "info@highendcustomcabinetry.com";
const GOOGLE = "https://www.google.com/search?q=Highend+Custom+Cabinetry+Rochester+NY";
const MAP_SRC = "https://www.google.com/maps?q=439%20Central%20Ave%20Unit%20113%2C%20Rochester%2C%20NY%2014605&z=15&output=embed";
const IG = "#", FB = "#", YT = "#";

/* Formspree lead endpoint — create a form at formspree.io and paste its URL here.
   Until then the form falls back to "call/text us" instead of faking a success. */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/REPLACE_ME";

/* ---------------- Logo ---------------- */
// Gold logo — designed for dark backgrounds. On light surfaces pass `chip`.
function Logo({ h = "h-11", chip = false }: { h?: string; chip?: boolean }) {
  const img = <img src="/logo.png" alt="Highend Custom Cabinetry — Rochester, NY" className={`${h} w-auto object-contain`} />;
  if (chip) return <span className="grid place-items-center bg-espresso rounded-xl px-4 py-3">{img}</span>;
  return img;
}

/* ---------------- Header ---------------- */
function Header() {
  const [open, setOpen] = useState(false);
  const nav = [["Work", "#work"], ["Services", "#services"], ["About", "#about"], ["Reviews", "#reviews"], ["Contact", "#contact"]];
  return (
    <header className="sticky top-0 z-50 bg-espresso/95 backdrop-blur-md border-b border-brass/20">
      <div className="container-x flex items-center justify-between h-[88px]">
        <a href="#top"><Logo h="h-12 sm:h-14" /></a>
        <nav className="hidden lg:flex items-center gap-8">
          {nav.map(([l, h]) => (
            <a key={h} href={h} className="text-sm font-semibold text-cream/75 hover:text-brass-soft transition-colors">{l}</a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-4">
          <a href={PHONE_HREF} className="flex items-center gap-2 text-sm font-bold text-cream"><Phone className="w-4 h-4 text-brass-soft" /> {PHONE}</a>
          <a href="#contact" className="inline-flex items-center gap-1.5 bg-brass hover:bg-brass-soft text-espresso font-bold text-sm px-5 py-2.5 rounded-lg shadow-brass transition-colors">Get a Quote</a>
        </div>
        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-cream" aria-label="Menu">{open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}</button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-brass/15 bg-espresso">
          <div className="container-x py-4 flex flex-col gap-1">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-2.5 font-semibold text-cream/80">{l}</a>)}
            <a href={PHONE_HREF} className="mt-2 inline-flex items-center justify-center gap-2 bg-brass text-espresso font-bold px-4 py-3 rounded-lg"><Phone className="w-4 h-4" /> {PHONE}</a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative min-h-[92vh] flex items-center text-cream overflow-hidden">
      <img src="/img/k-subway.jpg" alt="Finished custom white kitchen by Eddie in Rochester, NY" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-espresso/95 via-espresso/88 to-walnut/78" />
      <div className="container-x relative py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-cream/10 border border-brass/40 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur">
            <span className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-brass-soft text-brass-soft" />)}</span>
            5.0 · 49 Google Reviews
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.02]">
            Custom cabinetry,<br /><span className="italic text-brass-soft">crafted to last a lifetime.</span>
          </h1>
          <p className="mt-6 text-lg text-cream/80 max-w-xl leading-relaxed">
            Handcrafted kitchen cabinets, bathroom vanities, and built-ins — designed, built, and installed
            to order by a master cabinetmaker in Rochester, New York.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-brass hover:bg-brass-dark text-espresso font-bold px-7 py-4 rounded-xl shadow-brass transition-all hover:scale-[1.02]">
              Request a Free Quote <ArrowRight className="w-5 h-5" />
            </a>
            <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 border-2 border-cream/40 hover:bg-cream hover:text-espresso font-bold px-7 py-4 rounded-xl transition-all">
              <Phone className="w-5 h-5" /> {PHONE}
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-cream/85">
            <span className="inline-flex items-center gap-2"><Hammer className="w-4 h-4 text-brass-soft" /> Handcrafted to order</span>
            <span className="inline-flex items-center gap-2"><Leaf className="w-4 h-4 text-brass-soft" /> Solid hardwoods</span>
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-brass-soft" /> Rochester, NY</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Marquee ---------------- */
function TrustBar() {
  const items: [typeof Star, string][] = [
    [Star, "5.0 ★ · 49 Reviews"], [Hammer, "Handcrafted to Order"], [Leaf, "Solid Hardwoods"],
    [Ruler, "Custom-Built to Fit"], [Award, "Rochester Craftsmanship"], [Truck, "Delivered & Installed"], [CheckCircle2, "Free Estimates"],
  ];
  const row = [...items, ...items];
  return (
    <div className="bg-espresso text-cream py-5 overflow-hidden border-y border-brass/20">
      <div className="marquee gap-10">
        {row.map(([Icon, label], i) => (
          <span key={i} className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-cream/85">
            <Icon className="w-4 h-4 text-brass-soft" /> {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Services ---------------- */
const SERVICES = [
  { icon: ChefHat, t: "Custom Kitchen Cabinets", d: "Fully custom kitchens designed around your space, style, and how you cook — every inch made to fit.", big: true },
  { icon: PanelsTopLeft, t: "Refacing & Refinishing", d: "Love your layout? I build new doors & drawer fronts, add soft-close, and refinish to look brand new." },
  { icon: Bath, t: "Bathroom Vanities", d: "Beautiful, moisture-tough vanities sized perfectly to your bathroom." },
  { icon: Tv, t: "Custom Bars & Built-Ins", d: "Home bars, libraries, and feature walls that fit like they were always there." },
  { icon: DoorClosed, t: "Islands & Countertops", d: "Custom islands and countertops built to fit and finished to last." },
];
function Services() {
  return (
    <section id="services" className="py-14 md:py-28 grain scroll-mt-20">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-14">
          <p className="text-brass-dark font-bold uppercase tracking-[0.22em] text-xs mb-3">What We Craft</p>
          <h2 className="text-4xl md:text-5xl text-ink">Made by hand, made to fit.</h2>
          <p className="mt-4 text-ink/60 text-lg">No stock boxes. Every piece is designed and built for your home — and only your home.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="relative lg:row-span-2 rounded-3xl overflow-hidden shadow-lift min-h-[260px] md:min-h-[360px] group">
            <img src="/img/wood.jpg" alt="Refinished solid oak cabinetry by Eddie" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/10" />
            <div className="relative h-full flex flex-col justify-end p-8 text-cream">
              <span className="inline-flex self-start items-center gap-1.5 bg-brass text-espresso text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">Most Requested</span>
              <div className="w-12 h-12 rounded-xl bg-cream/15 backdrop-blur grid place-items-center mb-3"><ChefHat className="w-6 h-6" /></div>
              <h3 className="font-display text-3xl font-semibold">Custom Kitchens</h3>
              <p className="text-cream/80 mt-2 max-w-sm">Fully custom cabinetry designed around your space and style — built and installed to perfection.</p>
              <a href="#contact" className="mt-5 inline-flex items-center gap-2 bg-cream text-espresso font-bold px-5 py-3 rounded-xl w-fit hover:bg-brass transition-colors">Start your kitchen <ArrowRight className="w-4 h-4" /></a>
            </div>
          </div>
          {SERVICES.filter((s) => !s.big).map((s) => (
            <div key={s.t} className="group rounded-3xl bg-parchment/60 border border-ink/10 shadow-card hover:shadow-lift hover:-translate-y-1.5 transition-all duration-300 p-5 md:p-7">
              <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl grid place-items-center mb-3 md:mb-4 bg-espresso text-brass group-hover:bg-brass group-hover:text-espresso transition-colors"><s.icon className="w-5 h-5 md:w-6 md:h-6" /></div>
              <h3 className="font-display text-lg md:text-xl font-semibold text-ink mb-1.5">{s.t}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */
function Gallery() {
  const shots = [
    { src: "/img/k-subway.jpg", t: "Modern White Kitchen" },
    { src: "/img/wood.jpg", t: "Solid Oak Refinish" },
    { src: "/img/vanity.jpg", t: "Custom Double Vanity" },
    { src: "/img/kitchen-green.jpg", t: "Two-Tone Shaker Kitchen" },
    { src: "/img/shelves.jpg", t: "Floating Walnut Shelves" },
    { src: "/img/dresser.jpg", t: "Custom Dresser Build" },
    { src: "/img/laundry.jpg", t: "Butcher-Block Laundry Room" },
    { src: "/img/k-dark.jpg", t: "Cabinet Refinishing" },
    { src: "/img/kitchen-build-1.jpg", t: "Custom Kitchen Build" },
    { src: "/img/laundry-2.jpg", t: "Laundry Room Cabinets" },
    { src: "/img/kitchen-build-2.jpg", t: "New Cabinet Install" },
    { src: "/img/blue-build.jpg", t: "Navy Custom Cabinets" },
    { src: "/img/fireplace.jpg", t: "Custom Fireplace Surround" },
  ];
  return (
    <section id="work" className="py-14 md:py-28 bg-walnut text-cream scroll-mt-20">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-14">
          <p className="text-brass-soft font-bold uppercase tracking-[0.22em] text-xs mb-3">Our Work</p>
          <h2 className="text-4xl md:text-5xl text-cream">Craftsmanship you can see.</h2>
          <p className="mt-4 text-cream/60 text-lg">A look at the kind of cabinetry we build — every joint, every finish, done right.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shots.map((p, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl shadow-lift border border-brass/20">
              <img src={p.src} alt={p.t} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 font-display text-lg font-medium">{p.t}</span>
            </div>
          ))}
          {/* Featured shop-walkthrough video — spans two columns on desktop to keep the grid even */}
          <div className="relative overflow-hidden rounded-2xl shadow-lift border border-brass/20 sm:col-span-2 lg:col-span-2">
            <video
              className="w-full h-64 object-cover bg-espresso"
              src="/img/tour.mp4"
              poster="/img/tour-poster.jpg"
              controls
              preload="none"
              playsInline
            />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-brass text-espresso text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full pointer-events-none">▶ Video</span>
            <span className="absolute top-4 right-4 font-display text-lg font-medium pointer-events-none drop-shadow">In the Workshop</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="about" className="section scroll-mt-20">
      <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative">
          <img src="/img/eddie.jpg" alt="Eddie, master cabinetmaker in Rochester, NY" className="rounded-3xl shadow-lift w-full object-cover aspect-[4/5] max-h-[560px]" />
          <div className="absolute -bottom-5 right-4 sm:right-8 bg-espresso text-cream rounded-2xl shadow-lift px-6 py-4 border border-brass/30">
            <div className="font-display text-3xl font-semibold text-brass-soft">5.0★</div>
            <div className="text-[12px] text-cream/70">49 happy homeowners</div>
          </div>
        </div>
        <div>
          <p className="text-brass-dark font-bold uppercase tracking-[0.22em] text-xs mb-3">Meet the Craftsman</p>
          <h2 className="text-4xl md:text-5xl text-ink">Hi — I'm Eddie.</h2>
          <div className="mt-6 space-y-4 text-ink/75 text-lg leading-relaxed">
            <p>I've spent my life working with wood. To me, cabinets aren't something you order off a shelf — they're something you'll open every single day for the next thirty years. So I build every one by hand, from solid hardwood, made to fit your home exactly.</p>
            <p>When you call, you talk to me — not a salesperson. I'll come measure, we'll design it together, and I'll build and install it myself. That's how I've earned 49 five-star reviews here in Rochester: one handshake, one kitchen at a time.</p>
          </div>
          <p className="font-hand text-4xl text-brass-dark mt-6 leading-none">— made by hand, made to last.</p>
          <ul className="mt-7 grid sm:grid-cols-2 gap-3">
            {["Solid hardwood construction", "Made to measure — no fillers", "You work directly with me", "Delivered & installed by me"].map((x) => (
              <li key={x} className="flex items-center gap-3 font-semibold text-ink"><CheckCircle2 className="w-5 h-5 text-brass shrink-0" /> {x}</li>
            ))}
          </ul>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 bg-espresso hover:bg-walnut text-cream font-bold px-7 py-4 rounded-xl transition-colors">Talk to me directly <ArrowRight className="w-5 h-5" /></a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
function Process() {
  const steps = [
    { icon: Ruler, t: "1. Design & Measure", d: "I sit down with you, take exact measurements, and design cabinetry around your space and how you live." },
    { icon: Hammer, t: "2. Handcrafted Build", d: "I build your cabinets by hand in my Rochester shop from solid hardwoods — made to order, just for you." },
    { icon: Truck, t: "3. Delivery & Install", d: "I deliver and install everything myself, so it fits perfectly and the finish is flawless." },
  ];
  return (
    <section className="section bg-parchment/50 grain scroll-mt-20">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-brass-dark font-bold uppercase tracking-[0.22em] text-xs mb-3">How It Works</p>
          <h2 className="text-4xl md:text-5xl text-ink">From idea to installed — done right.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((s) => (
            <div key={s.t} className="rounded-3xl bg-cream border border-ink/10 shadow-card p-8 text-center">
              <div className="w-14 h-14 rounded-2xl grid place-items-center mx-auto mb-5 bg-espresso text-brass"><s.icon className="w-7 h-7" /></div>
              <h3 className="font-display text-xl font-semibold text-ink">{s.t}</h3>
              <p className="mt-2 text-ink/65 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
function Reviews() {
  const reviews = [
    { n: "David Cocina", t: "Eddie is a true craftsman. You don't see many out there with the skills, craftsmanship and work ethic you'll find in Eddie. The end result is stunning — my wife is overjoyed! By the end of the job I'm privileged to call him my friend." },
    { n: "Michael Sirianni", t: "Eddie was a godsend. Not only did he finish on time but he was meticulous with his work and kept me in the loop every step of the way. Wonderful man. Thank you Eddie!" },
    { n: "Debora Smith", t: "I needed custom upper cabinets and the lowers refaced to match — Eddie does BOTH! A pleasure to work with. I could not be happier with how my kitchen looks. He takes a lot of pride in his work and it shows." },
    { n: "Shaun Ernewein", t: "Eddie built a magnificent bar for my wife and me. He took my vision and made it a reality — and then some! Very helpful guiding me through every meticulous detail." },
  ];
  return (
    <section id="reviews" className="section scroll-mt-20">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-brass-dark font-bold uppercase tracking-[0.22em] text-xs mb-3">Reviews</p>
            <h2 className="text-4xl md:text-5xl text-ink">5.0 stars across 49 reviews.</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-brass text-brass" />)}</span>
            <span className="font-display text-2xl font-semibold text-ink">5.0</span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {reviews.map((r, i) => (
            <div key={i} className="bg-parchment/50 rounded-2xl border border-ink/10 shadow-card p-7">
              <Quote className="w-8 h-8 text-brass/50" />
              <p className="mt-3 text-ink leading-relaxed text-[17px]">"{r.t}"</p>
              <div className="mt-5 flex items-center gap-2.5">
                <span className="grid place-items-center w-9 h-9 rounded-full bg-espresso text-brass font-bold text-sm">{r.n[0]}</span>
                <div><div className="font-bold text-ink text-sm">{r.n}</div><div className="text-[11px] text-ink/50">Verified Google review</div></div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href={GOOGLE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-espresso hover:bg-walnut text-cream font-bold px-7 py-3.5 rounded-xl transition-colors">
            <Star className="w-4 h-4 fill-brass-soft text-brass-soft" /> Read all 49 reviews on Google <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) { setStatus("done"); form.reset(); }
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") return (
    <div className="mt-6 rounded-xl bg-brass/15 border border-brass/40 p-8 text-center">
      <CheckCircle2 className="w-12 h-12 text-brass-dark mx-auto mb-3" />
      <div className="font-bold text-xl text-ink">Request sent!</div>
      <p className="text-ink/60 mt-1">Thanks — I'll reach out shortly to talk through your project.</p>
    </div>
  );

  const field = "w-full rounded-lg bg-cream border border-ink/15 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-brass transition";
  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3">
      <input required name="name" placeholder="Name" className={field} />
      <input required type="tel" name="phone" placeholder="Phone" className={field} />
      <input type="email" name="email" placeholder="Email (optional)" className={field} />
      <textarea rows={3} name="project" placeholder="Tell us about your project — kitchen, vanity, built-ins…" className={field} />
      {/* honeypot — hidden from people, catches bots */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input type="hidden" name="_subject" value="New quote request — Highend Custom Cabinetry" />
      <button type="submit" disabled={status === "sending"} className="w-full inline-flex items-center justify-center gap-2 bg-brass hover:bg-brass-dark text-espresso font-bold px-6 py-3.5 rounded-lg transition-colors disabled:opacity-60">
        {status === "sending" ? "Sending…" : <>Request My Free Quote <ArrowRight className="w-4 h-4" /></>}
      </button>
      {status === "error" && (
        <p className="text-center text-sm text-ink/70">
          Couldn't send just now — please call or text <a href={PHONE_HREF} className="font-bold text-brass-dark underline">{PHONE}</a>.
        </p>
      )}
    </form>
  );
}
function Contact() {
  return (
    <section id="contact" className="section bg-walnut text-cream scroll-mt-20">
      <div className="container-x grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-brass-soft font-bold uppercase tracking-[0.22em] text-xs mb-3">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl text-cream">Let's build something that lasts.</h2>
          <p className="font-hand text-3xl text-brass-soft mt-3 leading-none">you'll always talk to me — never a call center.</p>
          <p className="mt-5 text-cream/75 text-lg">Tell me about your space and I'll help you design cabinetry that's made to fit. Free quotes, honest advice, real craftsmanship — every time.</p>
          <div className="mt-8 space-y-3">
            <a href={PHONE_HREF} className="flex items-center gap-4 bg-cream/5 rounded-2xl p-5 border border-brass/20 hover:border-brass/50 transition">
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-brass/20 text-brass-soft"><Phone className="w-5 h-5" /></span>
              <div><div className="text-[11px] font-bold uppercase tracking-wider text-cream/60">Call or Text</div><div className="font-display text-lg font-semibold">{PHONE}</div></div>
            </a>
            <div className="flex items-center gap-4 bg-cream/5 rounded-2xl p-5 border border-brass/20">
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-brass/20 text-brass-soft"><MapPin className="w-5 h-5" /></span>
              <div><div className="text-[11px] font-bold uppercase tracking-wider text-cream/60">Shop</div><div className="font-semibold">{ADDRESS}</div></div>
            </div>
            <div className="flex items-center gap-4 bg-cream/5 rounded-2xl p-5 border border-brass/20">
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-brass/20 text-brass-soft"><Clock className="w-5 h-5" /></span>
              <div><div className="text-[11px] font-bold uppercase tracking-wider text-cream/60">Hours</div><div className="font-semibold">{HOURS}</div></div>
            </div>
          </div>
          <div className="mt-6 rounded-2xl overflow-hidden border border-brass/20 shadow-lift">
            <iframe title="Highend Custom Cabinetry location" src={MAP_SRC} className="w-full h-56 border-0" loading="lazy" />
          </div>
        </div>
        <div className="bg-cream text-ink rounded-2xl shadow-lift p-8 border-t-4 border-brass">
          <div className="flex items-center gap-2 text-brass-dark text-[11px] font-bold uppercase tracking-[0.2em] mb-2"><span className="w-1.5 h-1.5 rounded-full bg-brass" /> Free · No Obligation</div>
          <h3 className="font-display text-2xl font-semibold text-ink">Request your free quote</h3>
          <p className="text-ink/60 text-sm mt-1">We'll get back to you fast — usually the same day.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="bg-espresso text-cream/70 border-t border-brass/20">
      <div className="container-x py-14 grid md:grid-cols-3 gap-10">
        <div>
          <Logo h="h-16" />
          <p className="text-sm mt-4 max-w-xs">Handcrafted custom cabinetry — kitchens, vanities & built-ins, made to order in Rochester, NY.</p>
          <div className="flex items-center gap-3 mt-5">
            {[[IgIcon, IG], [FbIcon, FB], [YtIcon, YT]].map(([Icon, href], i) => (
              <a key={i} href={href as string} target="_blank" rel="noopener noreferrer" className="grid place-items-center w-10 h-10 rounded-lg bg-cream/10 hover:bg-brass hover:text-espresso text-brass-soft transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-cream font-bold text-xs uppercase tracking-[0.2em] mb-3">What We Build</h4>
          <ul className="space-y-1.5 text-sm">
            {["Custom Kitchens", "Bathroom Vanities", "Built-Ins & Bookcases", "Closets & Storage", "Commercial Cabinetry"].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-cream font-bold text-xs uppercase tracking-[0.2em] mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li><a href={PHONE_HREF} className="hover:text-brass-soft flex items-center gap-2"><Phone className="w-4 h-4" /> {PHONE}</a></li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5" /> {ADDRESS}</li>
            <li className="flex items-center gap-2"><Clock className="w-4 h-4" /> {HOURS}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-brass-soft flex items-center gap-2"><Mail className="w-4 h-4" /> {EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/45">
        © {new Date().getFullYear()} {NAME} · Rochester, NY · All rights reserved.
      </div>
    </footer>
  );
}

/* ---------------- Admin (demo) ---------------- */
const LEADS = [
  { name: "The Hendersons", detail: "Pittsford, NY", project: "Full Custom Kitchen", quote: 28500, cost: 16200, status: "Won", date: "Jun 28" },
  { name: "Maria Colombo", detail: "Brighton, NY", project: "Bathroom Vanity (double)", quote: 4800, cost: 2600, status: "In Progress", date: "Jun 30" },
  { name: "Robert Vance", detail: "Webster, NY", project: "Living Room Built-Ins", quote: 12400, cost: 7100, status: "New Lead", date: "Jul 1" },
  { name: "Grace Whitfield", detail: "Rochester, NY", project: "Walk-in Closet System", quote: 6900, cost: 3800, status: "New Lead", date: "Jul 2" },
];
const statusStyle: Record<string, string> = {
  "Won": "bg-green-100 text-green-700",
  "In Progress": "bg-brass/25 text-brass-dark",
  "New Lead": "bg-blue-100 text-blue-700",
};

function AdminLogin({ onIn }: { onIn: () => void }) {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  return (
    <div className="min-h-screen bg-espresso grid place-items-center px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="bg-cream rounded-2xl shadow-lift p-8">
          <div className="flex justify-center mb-6"><Logo h="h-16" chip /></div>
          <h1 className="font-display text-2xl font-semibold text-ink">Owner Sign In</h1>
          <p className="text-ink/60 text-sm mt-1">Your projects, leads, and quotes — all in one place.</p>
          <form onSubmit={(e) => { e.preventDefault(); if (pw) onIn(); }} className="mt-6 space-y-3">
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
              <input autoFocus type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password" className="w-full rounded-lg bg-parchment/60 border border-ink/15 pl-10 pr-10 py-3.5 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-brass" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink">{show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
            </div>
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-brass hover:bg-brass-dark text-espresso font-bold px-6 py-3.5 rounded-lg transition-colors">Log in <ArrowRight className="w-4 h-4" /></button>
          </form>
        </div>
        <a href="#top" onClick={() => (window.location.hash = "")} className="mt-5 flex items-center justify-center gap-1.5 text-sm text-cream/60 hover:text-cream"><ArrowLeft className="w-4 h-4" /> Back to site</a>
      </div>
    </div>
  );
}

function Admin() {
  const [authed, setAuthed] = useState(false);
  const money = (n: number) => "$" + n.toLocaleString();
  const pipeline = LEADS.reduce((s, l) => s + l.quote, 0);
  const margin = LEADS.reduce((s, l) => s + (l.quote - l.cost), 0);
  const avg = Math.round(pipeline / LEADS.length);
  if (!authed) return <AdminLogin onIn={() => setAuthed(true)} />;
  const kpis = [
    { icon: Users, label: "Active Leads", value: String(LEADS.length), sub: "2 new this week" },
    { icon: DollarSign, label: "Quote Pipeline", value: money(pipeline), sub: "across open projects" },
    { icon: TrendingUp, label: "Est. Profit", value: money(margin), sub: "on current pipeline" },
    { icon: Percent, label: "Avg Project", value: money(avg), sub: "per job" },
  ];
  return (
    <div className="min-h-screen bg-parchment/40">
      <div className="bg-espresso text-cream">
        <div className="container-x flex items-center justify-between h-16">
          <div className="flex items-center gap-3"><Logo h="h-9" /><span className="hidden sm:block font-display text-lg font-semibold">Owner <span className="text-brass-soft">Dashboard</span></span></div>
          <div className="flex items-center gap-4">
            <a href="#top" onClick={() => (window.location.hash = "")} className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-cream/70 hover:text-cream"><ArrowLeft className="w-4 h-4" /> Back to site</a>
            <button onClick={() => setAuthed(false)} className="text-sm font-semibold text-cream/70 hover:text-cream">Log out</button>
            <div className="flex items-center gap-2.5 pl-4 border-l border-cream/15">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-brass text-espresso font-bold text-sm">H</span>
              <div className="leading-tight"><div className="text-sm font-bold">Owner</div><div className="text-[11px] text-cream/55">Highend Cabinetry</div></div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-x py-8">
        <div className="flex items-center gap-2 mb-1 text-brass-dark"><LayoutDashboard className="w-5 h-5" /><span className="font-bold uppercase tracking-wider text-xs">Dashboard</span></div>
        <h1 className="font-display text-3xl font-semibold text-ink">Welcome back</h1>
        <p className="text-ink/60 mt-1">Here's how your leads and projects are looking.</p>
        <p className="mt-2 inline-block text-[11px] font-semibold bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">Demo data — sample leads for preview</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {kpis.map((k) => (
            <div key={k.label} className="bg-cream rounded-2xl border border-ink/10 shadow-card p-5">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-parchment/70 text-brass-dark"><k.icon className="w-5 h-5" /></span>
              <div className="mt-4 font-display text-3xl font-semibold text-ink">{k.value}</div>
              <div className="text-sm font-bold text-ink/70 mt-0.5">{k.label}</div>
              <div className="text-[12px] text-ink/50 mt-0.5">{k.sub}</div>
            </div>
          ))}
        </div>

        <div className="bg-cream rounded-2xl border border-ink/10 shadow-card p-6 mt-8">
          <div className="flex items-center gap-2 text-brass-dark"><FileText className="w-5 h-5" /><h2 className="font-display text-xl font-semibold text-ink">Create a quote</h2></div>
          <p className="text-sm text-ink/60 mt-1">Enter a project + price → generate a quote you can send the customer.</p>
          <div className="mt-4 grid sm:grid-cols-3 gap-3">
            <input placeholder="Customer name" className="rounded-lg bg-parchment/50 border border-ink/15 px-4 py-3 text-sm" />
            <input placeholder="Project (e.g. Kitchen)" className="rounded-lg bg-parchment/50 border border-ink/15 px-4 py-3 text-sm" />
            <input placeholder="Amount ($)" className="rounded-lg bg-parchment/50 border border-ink/15 px-4 py-3 text-sm" />
          </div>
          <button className="mt-3 inline-flex items-center gap-2 bg-espresso hover:bg-walnut text-cream font-bold px-5 py-3 rounded-lg text-sm"><Wallet className="w-4 h-4 text-brass-soft" /> Generate quote</button>
        </div>

        <div className="bg-cream rounded-2xl border border-ink/10 shadow-card mt-8 overflow-hidden">
          <div className="px-6 py-5 border-b border-ink/10"><h2 className="font-display text-xl font-semibold text-ink">Leads &amp; Projects</h2><p className="text-sm text-ink/60">Every quote, cost, margin, and status.</p></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-[11px] uppercase tracking-wider text-ink/50 bg-parchment/50">
                <th className="px-6 py-3 font-bold">Customer</th><th className="px-4 py-3 font-bold">Project</th>
                <th className="px-4 py-3 font-bold text-right">Quote</th><th className="px-4 py-3 font-bold text-right">Cost</th>
                <th className="px-4 py-3 font-bold text-right">Margin</th><th className="px-4 py-3 font-bold">Status</th>
              </tr></thead>
              <tbody className="divide-y divide-ink/5">
                {LEADS.map((l) => {
                  const m = l.quote - l.cost; const pct = Math.round((m / l.quote) * 100);
                  return (
                    <tr key={l.name} className="hover:bg-parchment/40">
                      <td className="px-6 py-4"><div className="font-bold text-ink">{l.name}</div><div className="text-[12px] text-ink/55 flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" /> {l.detail}</div><div className="text-[11px] text-ink/40 mt-0.5">{l.date}</div></td>
                      <td className="px-4 py-4 text-ink/70">{l.project}</td>
                      <td className="px-4 py-4 text-right font-bold text-ink">{money(l.quote)}</td>
                      <td className="px-4 py-4 text-right text-ink/60">{money(l.cost)}</td>
                      <td className="px-4 py-4 text-right"><div className="font-bold text-green-700">{money(m)}</div><div className="text-[11px] text-ink/50">{pct}% margin</div></td>
                      <td className="px-4 py-4"><span className={`inline-block text-[12px] font-bold px-2.5 py-1 rounded-full ${statusStyle[l.status]}`}>{l.status}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-[12px] text-ink/50 mt-6">Demo preview of the owner dashboard. When live, every quote request from the site drops in here automatically.</p>
      </div>
    </div>
  );
}

export default function App() {
  const [hash, setHash] = useState(typeof window !== "undefined" ? window.location.hash : "");
  useEffect(() => {
    const h = () => setHash(window.location.hash);
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  if (hash === "#admin") return <Admin />;
  return (
    <>
      <Header />
      <Hero />
      <TrustBar />
      <Services />
      <Gallery />
      <About />
      <Process />
      <Reviews />
      <Contact />
      <Footer />
    </>
  );
}
