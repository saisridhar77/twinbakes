"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { site, about, menu, steps, gallery, reviews } from "@/lib/content";
import { Art, toneBg } from "./Art";

const wa = (msg) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
const ease = [0.22, 1, 0.36, 1];
const rise = (d = 0) => ({ initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.8, ease, delay: d } });

const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z" /></svg>
);

function Nav() {
  const [s, setS] = useState(false);
  useEffect(() => { const f = () => setS(window.scrollY > 40); f(); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <motion.nav className={`nav ${s ? "solid" : ""}`} initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.9, ease }}>
      <div className="wrap">
        <a href="#top" className="logo">Twin<span>Bakes</span></a>
        <div className="nav-links">
          <a href="#menu" className="hide-m">Menu</a>
          <a href="#custom" className="hide-m">Custom Cakes</a>
          <a href="#visit" className="hide-m">Visit</a>
          <a className="btn btn-primary nav-cta" href={wa("Hi Twin Bakes! I'd like to order a cake.")}>Order</a>
        </div>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 90]);
  const rot = useTransform(scrollY, [0, 600], [0, 8]);
  const dots = Array.from({ length: 16 }, (_, i) => ({ l: (i * 61) % 100, t: (i * 37) % 100, c: ["#e8788f", "#d9a35b", "#fff", "#c9506b"][i % 4], r: i * 47, d: 3 + (i % 5) }));
  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>{site.tagline} · Zuarinagar, Goa</motion.p>
          <h1>
            {site.headline.split(" ").map((w, i) => (
              <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: ".08em" }}>
                <motion.span style={{ display: "inline-block", marginRight: ".25em" }} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.09 }}>
                  {i === 1 || i === 2 ? <em>{w}</em> : w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>{site.sub}</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.8 }}>
            <a className="btn btn-primary" href={wa("Hi Twin Bakes! I'd like to order a custom cake.")}>Order a custom cake</a>
            <a className="btn btn-ghost" href="#menu">See the menu</a>
          </motion.div>
        </div>
        <motion.div className="hero-art" style={{ y }} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease, delay: 0.3 }}>
          <div className="blob" />
          {dots.map((d, i) => (
            <motion.span key={i} className="sprinkle" style={{ left: `${d.l}%`, top: `${d.t}%`, background: d.c, rotate: d.r }} animate={{ y: [0, -14, 0], rotate: [d.r, d.r + 40, d.r] }} transition={{ duration: d.d, repeat: Infinity, ease: "easeInOut" }} />
          ))}
          <motion.div style={{ rotate: rot, width: "100%", display: "flex", justifyContent: "center" }} animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <Art kind="cake" tone="red" className="main" />
          </motion.div>
          <motion.div className="badge" style={{ left: "2%", bottom: "14%" }} animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>Baked fresh daily</motion.div>
          <motion.div className="badge" style={{ right: "0", top: "10%" }} animate={{ y: [0, 8, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>★ 4.5 on Google</motion.div>
        </motion.div>
      </div>
    </header>
  );
}

function Marquee() {
  const items = ["Custom Cakes", "Fresh Croissants", "Cafe Coffee", "Cupcake Boxes", "Birthday Specials", "Brownies & Cookies"];
  const row = [...items, ...items];
  return (
    <div className="marquee"><div className="marquee-track">{row.map((t, i) => <span key={i}>{t}</span>)}</div></div>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <motion.div {...rise()}>
          <p className="eyebrow">Our story</p>
          <h2>{about.title}</h2>
          {about.text.map((p, i) => <p key={i}>{p}</p>)}
          <div className="stats">{about.stats.map((s) => <div className="stat" key={s.l}><b>{s.n}</b><span>{s.l}</span></div>)}</div>
        </motion.div>
        <motion.div className="about-art" {...rise(0.15)}><Art kind="cupcake" tone="pink" /></motion.div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section className="menu" id="menu">
      <div className="wrap">
        <motion.div className="head-c" {...rise()}>
          <p className="eyebrow">From the counter</p>
          <h2>Sweet things, made fresh</h2>
          <p>A taste of what is on the shelf. Tap order and tell us what you fancy.</p>
        </motion.div>
        <div className="cards">
          {menu.map((m, i) => (
            <motion.a key={m.name} className="card" href={wa(`Hi Twin Bakes! I'd like to order: ${m.name}`)} {...rise((i % 3) * 0.1)}>
              <div className="card-art" style={{ background: toneBg(m.tone) }}>
                {m.photo ? <img src={m.photo} alt={m.name} /> : <Art kind={m.art} tone={m.tone} />}
                {m.tag && <span className="tag">{m.tag}</span>}
              </div>
              <div className="card-body">
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
                <span className="price">{m.price}</span>
              </div>
            </motion.a>
          ))}
        </div>
        <p className="note">Sample items and prices shown for this preview. Real menu goes here.</p>
      </div>
    </section>
  );
}

function Custom() {
  return (
    <section className="custom" id="custom">
      <div className="wrap custom-grid">
        <motion.div {...rise()}>
          <p className="eyebrow">Custom cakes</p>
          <h2>Dream it. We will bake it.</h2>
          <p className="big">Birthdays, anniversaries, surprise parties. Share your idea and we turn it into a cake.</p>
          <a className="btn btn-wa" href={wa("Hi Twin Bakes! I want a custom cake.\nOccasion: \nFlavour: \nSize/weight: \nDate needed: ")}>Start your order on WhatsApp</a>
        </motion.div>
        <div className="steps">
          {steps.map((s, i) => (
            <motion.div className="step" key={s.t} initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease, delay: i * 0.12 }}>
              <i>0{i + 1}</i><div><h3>{s.t}</h3><p>{s.d}</p></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const kinds = ["cake", "cupcake", "cake", "cake", "cookie", "cupcake"];
  return (
    <section id="gallery">
      <div className="wrap">
        <motion.div className="head-c" {...rise()}>
          <p className="eyebrow">Gallery</p>
          <h2>Follow the sprinkles</h2>
          <p>Fresh work lands on Instagram first: @{site.instagram}</p>
        </motion.div>
        <div className="gal">
          {gallery.map((tone, i) => (
            <motion.div key={i} style={{ background: toneBg(tone) }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}>
              <Art kind={kinds[i]} tone={tone} />
            </motion.div>
          ))}
        </div>
        <p className="note" style={{ marginTop: 44 }}>Sample artwork for this preview. Real cake photos go here.</p>
        <div style={{ textAlign: "center", marginTop: 14 }}>
          <a className="btn btn-ghost" href={`https://instagram.com/${site.instagram}`}>@{site.instagram} on Instagram</a>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="reviews">
      <div className="wrap">
        <motion.div className="head-c" {...rise()}><p className="eyebrow">Kind words</p><h2>Loved around Goa</h2></motion.div>
        <div className="rev-grid">
          {reviews.map((r, i) => (
            <motion.div className="rev" key={i} {...rise(i * 0.1)}>
              <div className="stars">★★★★★</div><p>“{r.q}”</p><span>{r.n} · sample review</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit">
      <div className="wrap visit-grid">
        <motion.div {...rise()}>
          <p className="eyebrow">Visit us</p>
          <h2>Come say hello</h2>
          <div className="info">
            <div><b>Address</b>{site.address}</div>
            <div><b>Hours{site.hoursPlaceholder ? " (sample)" : ""}</b>{site.hours}</div>
            <div><b>Call or WhatsApp</b>{site.phones.map((p, i) => <span key={p}>{i ? " · " : ""}<a href={`tel:+91${p}`}>{p}</a></span>)}</div>
            <div><b>Instagram</b><a href={`https://instagram.com/${site.instagram}`}>@{site.instagram}</a></div>
          </div>
          <a className="btn btn-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`}>Get directions</a>
        </motion.div>
        <motion.div className="map" {...rise(0.15)}>
          <iframe title="Map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`} />
        </motion.div>
      </div>
    </section>
  );
}

export default function Page() {
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <>
      <div className="demo-bar">Preview design for The Twin Bakes. Sample content shown.</div>
      <motion.div style={{ scaleX: sx, transformOrigin: "0 0", position: "fixed", top: 0, left: 0, right: 0, height: 3, background: "var(--rose-d)", zIndex: 80 }} />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Menu />
      <Custom />
      <Gallery />
      <Reviews />
      <Visit />
      <footer>
        <div className="logo">Twin<span style={{ color: "#e8788f" }}>Bakes</span></div>
        <p>Cafe &amp; Cakery · Zuarinagar, Goa</p>
        <p style={{ marginTop: 6 }}>© The Twin Bakes</p>
      </footer>
      <a className="sticky-wa" href={wa("Hi Twin Bakes!")} aria-label="WhatsApp"><span className="pulse" /><WaIcon /></a>
    </>
  );
}

