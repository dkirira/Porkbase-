"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowDown, ArrowRight, Beef, Bike, Clock3, Flame, MapPin, Menu as MenuIcon,
  Phone, Utensils, Wallet, X, MessageCircle, Star
} from "lucide-react";

const BUSINESS = {
  name: "J.S. KING'EERO PORK CENTRE",
  phonePrimary: "0715950553",
  phoneSecondary: "0712875823",
  glovoUrl: "https://glovoapp.com/en/ke/nairobi/stores/js-inn-kingeero-pork-centre-nbo",
  mapsUrl: "",
  whatsappNumber: "254715950553",
};

const menuGroups = [
  {
    title: "Main Courses",
    icon: Beef,
    items: [
      ["Pork dry Fry", "KSh 1,550"],
      ["Chicken Choma", "KSh 1,550"],
      ["Pork wet Fry", "KSh 775"],
      ["Beef", "KSh 770"],
      ["Fish Tilapia plain", "KSh 560"],
      ["Chicken (Wet fry)", "KSh 420"],
      ["Chapo + Beans", "KSh 355"],
      ["Ugali Omena", "KSh 250"],
      ["Ugali Greens", "KSh 210"],
      ["Matumbo", "KSh 210"],
      ["Pork Wrap", "KSh 140"],
    ],
  },
  {
    title: "Pork centre Specialty",
    icon: Flame,
    items: [
      ["Kuku Bahati", "KSh 3,800"],
      ["1/2 Kg Pork Choma Mix", "KSh 1,050"],
      ["1/2 Kg Pork Vuruga", "KSh 985"],
      ["1/2 Pork Choma", "KSh 985"],
    ],
  },
  {
    title: "Starters",
    icon: Utensils,
    items: [
      ["Kebab", "KSh 140"],
      ["Samosa", "KSh 85"],
      ["Sausage", "KSh 85"],
      ["Smokie", "KSh 70"],
      ["Toast mayai", "KSh 60"],
    ],
  },
  {
    title: "Combos",
    icon: Star,
    items: [
      ["Mega Platter", "KSh 5,140"],
      ["Family Platter", "KSh 3,590"],
      ["2 in 1 Platter", "KSh 2,600"],
    ],
  },
  {
    title: "Side Dishes",
    icon: Utensils,
    items: [
      ["Bhajia", "KSh 255"],
      ["Chips Masala", "KSh 250"],
      ["Rice plain", "KSh 210"],
      ["Chips", "KSh 200"],
      ["Mukimo", "KSh 140"],
      ["Ugali plain", "KSh 85"],
      ["Greens", "KSh 85"],
      ["Chapo plain", "KSh 60"],
    ],
  },
  {
    title: "Pastries",
    icon: Flame,
    items: [
      ["Mandazi", "KSh 40"],
    ],
  },
  {
    title: "Beverages",
    icon: Star,
    items: [
      ["Special Tea Masala", "KSh 90"],
    ],
  },
];

const navItems = [
  ["Our story", "#story"],
  ["Menu", "#menu"],
  ["Offers", "#offers"],
  ["Find us", "#contact"],
];

function GlovoButton({ light = false }: { light?: boolean }) {
  return (
    <a
      className={`btn ${light ? "btn-light" : "btn-red"}`}
      href={BUSINESS.glovoUrl || "#glovo"}
      target={BUSINESS.glovoUrl ? "_blank" : undefined}
      rel={BUSINESS.glovoUrl ? "noreferrer" : undefined}
      aria-label="Find us on Glovo"
    >
      <Bike size={17} /> Find us on Glovo <ArrowRight size={15} />
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsapp = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="J.S. King'eero Pork Centre home">
            <Image className="brand-mark" src="/logo.jpg" alt="J.S. King'eero Pork Centre logo" width={56} height={56} priority />
            <span className="brand-name"><b>JS INN</b><br />King'eero Pork Center</span>
          </a>
          <nav className="nav" aria-label="Main navigation">
            {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <GlovoButton />
          </nav>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
        {menuOpen && <nav className="mobile-nav-panel" aria-label="Mobile navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a href={BUSINESS.glovoUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Find us on Glovo ↗</a>
        </nav>}
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-photo" />
          <div className="container">
            <div className="hero-content">
              <div className="hero-kicker">A taste worth coming back for</div>
              <h1>Good food.<br /><em>Great taste.</em></h1>
              <p className="hero-copy">Big flavour, comforting Kenyan favourites and a proper plate made to hit the spot. Welcome to J.S. King'eero Pork Centre.</p>
              <div className="hero-actions">
                <a className="btn btn-red" href="#menu">Explore our menu <ArrowRight size={16} /></a>
                <GlovoButton light />
              </div>
              <div className="hero-note"><span /> PROUDLY SERVING KING'EERO <span /> MADE FOR GOOD FOOD MOMENTS</div>
            </div>
          </div>
        </section>

        <div className="trust-strip">
          <div className="container trust-inner">
            <div className="trust-item"><Utensils className="trust-icon" size={21} /><div><strong>Local favourites</strong><small>Kenyan comfort food, full of flavour</small></div></div>
            <div className="trust-item"><Bike className="trust-icon" size={22} /><div><strong>Free local delivery</strong><small>Within King'eero</small></div></div>
            <div className="trust-item"><Star className="trust-icon" size={21} /><div><strong>Good food. Great taste.</strong><small>Your neighbourhood food stop</small></div></div>
          </div>
        </div>

        <section className="section" id="story">
          <div className="container intro-grid">
            <div className="intro-image" role="img" aria-label="A generous spread of freshly prepared food" />
            <div className="intro-copy">
              <span className="eyebrow">Welcome to our table</span>
              <h2>Made for the moments that bring us together.</h2>
              <p>At J.S. King'eero Pork Centre, good food is about more than filling a plate. It is about familiar flavours, satisfying portions and the joy of sharing a meal. From pork favourites to everyday Kenyan classics, there is something delicious waiting for you.</p>
              <p>Find us in King'eero, explore the menu and get in touch when you are ready for your next great meal.</p>
              <div className="signature">Good Food <span>✳</span> Great Taste!</div>
            </div>
          </div>
        </section>

        <section className="section menu-section" id="menu">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Straight from our kitchen</span>
              <h2>A menu full of feel-good flavour.</h2>
              <p>Explore the full menu and current prices from our online Glovo store.</p>
            </div>
            <div className="menu-grid">
              {menuGroups.map((group) => {
                const Icon = group.icon;
                return <article className="menu-card" key={group.title}>
                  <div className="menu-card-top"><h3>{group.title}</h3><Icon className="menu-card-icon" size={23} /></div>
                  <ul className="menu-list">
                    {group.items.map(([name, price]) => <li key={name}><span>{name}</span><b>{price}</b></li>)}
                  </ul>
                </article>;
              })}
            </div>
            <p className="menu-footnote">Prices match our Glovo menu and may change there without notice.</p>
          </div>
        </section>

        <section className="offer-band" id="offers">
          <div className="offer-image" role="img" aria-label="A freshly cooked meal ready to enjoy" />
          <div className="offer-copy">
            <span className="eyebrow">A little something extra</span>
            <h2>Midweek and Sunday? Make it a food day.</h2>
            <p>Look out for our Wednesday and Sunday promotions. Get in touch or check our Glovo listing for the latest offer details.</p>
            <span className="offer-days">Wednesday · Sunday promotions</span>
          </div>
        </section>

        <section className="glovo-panel" id="glovo">
          <div className="container glovo-inner">
            <div>
              <span className="glovo-mark"><Bike size={19} /> GLOVO</span>
              <h2>Your next plate is calling.</h2>
              <p>Want to order? Open our Glovo store to see availability and delivery options.</p>
            </div>
            <GlovoButton />
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <div className="section-heading">
              <span className="eyebrow">Come through or say hello</span>
              <h2>Good food is closer than you think.</h2>
              <p>Find J.S. King'eero Pork Centre in King'eero. Call or WhatsApp us for enquiries, directions and the latest menu information.</p>
              <div style={{ marginTop: 25 }}><a className="btn btn-light" href={BUSINESS.mapsUrl || "https://www.google.com/maps/search/?api=1&query=King%27eero+Kenya"} target="_blank" rel="noreferrer"><MapPin size={16} /> Get directions</a></div>
            </div>
            <div className="contact-cards">
              <div className="contact-card"><MapPin size={21} /><strong>Visit us</strong><span>King'eero, Kenya<br />Free delivery within King'eero</span></div>
              <div className="contact-card"><Clock3 size={21} /><strong>Promotions</strong><span>Wednesday & Sunday<br />Ask us for current offers</span></div>
              <div className="contact-card"><Phone size={21} /><strong>Call us</strong><span><a href={`tel:${BUSINESS.phonePrimary}`}>{BUSINESS.phonePrimary}</a><br /><a href={`tel:${BUSINESS.phoneSecondary}`}>{BUSINESS.phoneSecondary}</a></span></div>
              <div className="contact-card"><MessageCircle size={21} /><strong>WhatsApp</strong><span><a href={whatsapp} target="_blank" rel="noreferrer">Chat with our team ↗</a><br />Quick enquiries and menu info</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div><strong className="brand-name">J.S. KING'EERO PORK CENTRE</strong><br /><small>Good Food. Great Taste. · King'eero, Kenya</small></div>
          <div className="footer-links"><a href="#story">Our story</a><a href="#menu">Menu</a><a href="#offers">Offers</a><a href="#contact">Contact</a></div>
          <small>© {new Date().getFullYear()} J.S. King'eero Pork Centre</small>
        </div>
      </footer>

      <div className="float-actions" aria-label="Quick contact">
        <a className="float-action" href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp us"><MessageCircle size={21} /></a>
        <a className="float-action call" href={`tel:${BUSINESS.phonePrimary}`} aria-label="Call us"><Phone size={20} /></a>
      </div>
    </>
  );
}
