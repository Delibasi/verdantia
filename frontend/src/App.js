import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Leaf, Mail, Clock, ArrowUpRight, Check, Loader2, Sparkles } from "lucide-react";
import { Toaster, toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const IMG = {
  hero: "https://static.prod-images.emergentagent.com/jobs/15312910-7290-460f-93a6-e7e5e604ff99/images/7a2d1f3ac39fba98462c1499446c3ec914046cb76e77a4715c68d76e83db8839.png",
  bamboo: "https://static.prod-images.emergentagent.com/jobs/15312910-7290-460f-93a6-e7e5e604ff99/images/f2ec828eb568113f19916b845ba52842afa6ad685f82392eea1ec65befe1f456.png",
  olive: "https://static.prod-images.emergentagent.com/jobs/15312910-7290-460f-93a6-e7e5e604ff99/images/861942dbe461c0b52bc348e67db961d0f94244170d0ca941bdf1adecfdb3d122.png",
  glass: "https://static.prod-images.emergentagent.com/jobs/15312910-7290-460f-93a6-e7e5e604ff99/images/9c1c469f8064c5d207034818fd758121adb6525d923c05a618ffd5b02b235871.png",
  personal: "https://static.prod-images.emergentagent.com/jobs/15312910-7290-460f-93a6-e7e5e604ff99/images/169a399655e7f00b875acd51a8828c697f85b1b5dd4c2207fefe44a906a17394.png",
  household: "https://images.unsplash.com/photo-1690310588500-fc19cb92b26d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc3VzdGFpbmFibGUlMjBob21lJTIwZGVjb3IlMjBuYXR1cmUlMjBuZXV0cmFsJTIwdG9uZXN8ZW58MHx8fHwxNzc5MzEyOTY1fDA&ixlib=rb-4.1.0&q=85",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.12 } },
};

function Nav() {
  const items = [
    { id: "verhaal", label: "Ons Verhaal" },
    { id: "collectie", label: "Collectie" },
    { id: "producten", label: "Producten" },
    { id: "duurzaamheid", label: "Duurzaamheid" },
    { id: "contact", label: "Contact" },
  ];
  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <header
      data-testid="site-header"
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-[#F4F1ED]/70 border-b border-[#D1CCC3]/70"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); goTo("top"); }}
          className="flex items-center gap-2"
          data-testid="brand-logo"
        >
          <Leaf className="w-5 h-5 text-[#2C4C3B]" strokeWidth={1.5} />
          <span className="font-serif-display text-2xl md:text-[26px] tracking-tight text-[#1A1A1A]">
            Verdantia
          </span>
          <span className="hidden md:inline overline ml-2 mt-1">EchoHabitat</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => goTo(it.id)}
              data-testid={`nav-${it.id}`}
              className="text-sm text-[#1A1A1A]/80 hover:text-[#2C4C3B] transition-colors link-underline"
            >
              {it.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => goTo("contact")}
          data-testid="nav-contact-cta"
          className="btn-primary px-5 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-1.5"
        >
          Neem Contact Op
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-20 md:pb-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.div variants={fadeUp} className="overline mb-6 flex items-center gap-3">
            <span className="inline-block h-px w-10 bg-[#2C4C3B]" />
            Duurzaam leven · sinds 2018
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-serif-display text-[44px] sm:text-[64px] md:text-[84px] leading-[0.95] tracking-tight text-[#1A1A1A]"
          >
            Natuurlijk Leven,
            <span className="block italic text-[#2C4C3B]">Bewust Kiezen.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 md:mt-8 max-w-xl text-[17px] md:text-[18px] leading-[1.7] text-[#1A1A1A]/70"
          >
            Verdantia / EchoHabitat biedt duurzame huishoudelijke en persoonlijke
            verzorgingsproducten voor een wereld in balans. Een zorgvuldig
            samengestelde collectie — gemaakt om te blijven.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => document.getElementById("producten")?.scrollIntoView({ behavior: "smooth" })}
              data-testid="hero-cta-primary"
              className="btn-primary px-7 py-3.5 rounded-full text-sm font-medium inline-flex items-center gap-2"
            >
              Ontdek Collectie
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => document.getElementById("verhaal")?.scrollIntoView({ behavior: "smooth" })}
              data-testid="hero-cta-secondary"
              className="btn-ghost px-7 py-3.5 rounded-full text-sm font-medium"
            >
              Ons Verhaal
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              ["100%", "Duurzame verpakking"],
              ["0", "Plastic in keten"],
              ["50+", "Leveranciers"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="font-serif-display text-3xl md:text-4xl text-[#2C4C3B]">{num}</div>
                <div className="mt-1 text-[12px] uppercase tracking-[0.18em] text-[#1A1A1A]/60">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] grain">
            <img
              src={IMG.hero}
              alt="Sustainable living"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 bg-[#F4F1ED]/90 backdrop-blur-md px-5 py-4 border border-[#D1CCC3]">
              <div className="overline text-[10px]">Editie 01 · 2026</div>
              <div className="font-serif-display text-xl mt-1">"Echte luxe is in harmonie met de aarde."</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="verhaal" className="py-24 md:py-32 border-t border-[#D1CCC3]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <div className="overline mb-4">— 01 / Ons Verhaal</div>
          <h2 className="font-serif-display text-4xl md:text-5xl leading-[1.05] text-[#1A1A1A]">
            Een leven in <span className="italic text-[#2C4C3B]">balans</span> met de natuur.
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="text-[18px] md:text-[19px] leading-[1.75] text-[#1A1A1A]/75">
            Wij geloven dat echte luxe in harmonie met de natuur bestaat. Onze
            collectie is zorgvuldig samengesteld uit hernieuwbare bronnen, met
            respect voor vakmanschap en de aarde.
          </p>
          <p className="mt-6 text-[16px] leading-[1.75] text-[#1A1A1A]/60">
            Van bamboe-vezels tot olijfhout, van borosilicaat glas tot
            biologisch katoen — elke materiaalkeuze is een statement. Niet voor
            morgen, maar voor de generaties na ons.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Leaf, t: "Hernieuwbaar", d: "Materialen die teruggegeven kunnen worden." },
              { icon: Sparkles, t: "Vakmanschap", d: "Handgemaakt door geselecteerde ateliers." },
              { icon: Check, t: "Transparant", d: "Volledige inzicht in onze keten." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="border-l border-[#2C4C3B]/40 pl-4">
                <Icon className="w-4 h-4 text-[#2C4C3B] mb-3" strokeWidth={1.5} />
                <div className="font-serif-display text-xl text-[#1A1A1A]">{t}</div>
                <div className="text-sm text-[#1A1A1A]/60 mt-1">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const cats = [
    { id: "huishoudelijk", title: "Huishoudelijk", sub: "Voor de bewuste woning", img: IMG.household, span: "md:col-span-7 md:row-span-2" },
    { id: "keuken", title: "Keuken", sub: "Vakmanschap aan tafel", img: IMG.olive, span: "md:col-span-5" },
    { id: "verzorging", title: "Persoonlijke Verzorging", sub: "Lichaam in balans", img: IMG.personal, span: "md:col-span-5" },
  ];
  return (
    <section id="collectie" className="py-24 md:py-32 border-t border-[#D1CCC3]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="overline mb-3">— 02 / Collectie</div>
            <h2 className="font-serif-display text-4xl md:text-5xl text-[#1A1A1A] tracking-tight">
              Drie pijlers van duurzaam leven
            </h2>
          </div>
          <p className="max-w-md text-[15px] text-[#1A1A1A]/60 leading-relaxed">
            Elke categorie is opgebouwd rond één principe: producten die
            verbeteren naarmate ze ouder worden.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-[240px] md:auto-rows-[260px]">
          {cats.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              data-testid={`category-${c.id}`}
              className={`group relative overflow-hidden ${c.span} col-span-12`}
            >
              <img
                src={c.img}
                alt={c.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end text-[#F4F1ED]">
                <div className="overline text-[#F4F1ED]/80 mb-2">Categorie</div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="font-serif-display text-3xl md:text-4xl leading-tight">{c.title}</div>
                    <div className="text-[13px] mt-1 opacity-85">{c.sub}</div>
                  </div>
                  <ArrowUpRight className="w-6 h-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.4} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  const products = [
    { id: "bamboo", name: "Bamboe Luchtreiniger", price: "€ 45,00", tags: ["CO₂-Neutraal"], img: IMG.bamboo },
    { id: "olive", name: "Olijfhouten Snijplank", price: "€ 38,50", tags: ["Biologisch Afbreekbaar"], img: IMG.olive },
    { id: "glass", name: "Glazen Waterfles", price: "€ 24,00", tags: ["Recyclebaar"], img: IMG.glass },
    { id: "care", name: "Verzorgingsset", price: "€ 32,00", tags: ["Plasticvrij"], img: IMG.personal },
  ];
  return (
    <section id="producten" className="py-24 md:py-32 border-t border-[#D1CCC3]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="overline mb-3">— 03 / Uitgelicht</div>
            <h2 className="font-serif-display text-4xl md:text-5xl text-[#1A1A1A] tracking-tight">
              Uitgelichte producten
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              data-testid={`product-${p.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E5E0D8]">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-[1000ms] group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[10px] uppercase tracking-[0.15em] bg-[#F4F1ED]/95 backdrop-blur px-2 py-1 text-[#2C4C3B]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <h3 className="font-serif-display text-xl text-[#1A1A1A] leading-tight">{p.name}</h3>
                <span className="text-sm text-[#1A1A1A]/80 whitespace-nowrap">{p.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { num: "100%", label: "Duurzame Verpakking", desc: "Recyclebaar of composteerbaar." },
    { num: "0", label: "Plastic in Onze Keten", desc: "Van bron tot voordeur." },
    { num: "50+", label: "Gecontroleerde Leveranciers", desc: "Jaarlijks geaudit." },
  ];
  return (
    <section id="duurzaamheid" className="py-24 md:py-32 bg-[#2C4C3B] text-[#F4F1ED] relative overflow-hidden">
      <div className="absolute inset-0 grain opacity-30" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-5">
            <div className="overline text-[#F4F1ED]/70 mb-4">— 04 / Waarom Duurzaam?</div>
            <h2 className="font-serif-display text-4xl md:text-5xl leading-[1.05] text-[#F4F1ED]">
              Cijfers die een<br />
              <span className="italic text-[#C49A76]">verschil maken.</span>
            </h2>
          </div>
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {items.map((it, i) => (
              <motion.div
                key={it.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="border-t border-[#F4F1ED]/25 pt-6"
              >
                <div className="font-serif-display text-5xl md:text-6xl text-[#F4F1ED]">{it.num}</div>
                <div className="mt-2 text-sm uppercase tracking-[0.18em] text-[#F4F1ED]/85">{it.label}</div>
                <div className="mt-3 text-sm text-[#F4F1ED]/65 leading-relaxed">{it.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Naam is verplicht.";
    if (!form.email.trim()) er.email = "E-mailadres is verplicht.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "Vul een geldig e-mailadres in.";
    if (!form.subject.trim()) er.subject = "Onderwerp is verplicht.";
    if (!form.message.trim()) er.message = "Bericht is verplicht.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast.success("Bedankt! We nemen spoedig contact op.");
    } catch (err) {
      const msg = err?.response?.data?.detail || "Er ging iets mis. Probeer het opnieuw.";
      toast.error(typeof msg === "string" ? msg : "Er ging iets mis.");
    } finally {
      setLoading(false);
    }
  };

  const fieldCls = (err) =>
    `w-full bg-transparent border-b ${err ? "border-red-500" : "border-[#1A1A1A]/25"} focus:border-[#2C4C3B] py-3 text-[15px] text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 transition-colors`;

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-[#D1CCC3]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14">
        <div className="md:col-span-5">
          <div className="overline mb-4">— 05 / Contact</div>
          <h2 className="font-serif-display text-4xl md:text-5xl leading-[1.05] text-[#1A1A1A]">
            Neem <span className="italic text-[#2C4C3B]">Contact</span> Op
          </h2>
          <p className="mt-6 text-[16px] leading-[1.75] text-[#1A1A1A]/70 max-w-md">
            Heb je een vraag over onze producten of duurzaamheidsmissie? We
            horen graag van je.
          </p>
          <div className="mt-10 space-y-5">
            <div className="flex items-start gap-3 text-[#1A1A1A]/80">
              <Mail className="w-4 h-4 mt-1 text-[#2C4C3B]" strokeWidth={1.5} />
              <div>
                <div className="overline mb-0.5">E-mail</div>
                <a href="mailto:info@verdantia.nl" className="text-[15px] hover:text-[#2C4C3B]" data-testid="contact-email-link">
                  info@verdantia.nl
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 text-[#1A1A1A]/80">
              <Clock className="w-4 h-4 mt-1 text-[#2C4C3B]" strokeWidth={1.5} />
              <div>
                <div className="overline mb-0.5">Openingstijden</div>
                <div className="text-[15px]">Ma–Vr: 09:00–17:00</div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          {sent ? (
            <motion.div
              data-testid="contact-success"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-[#2C4C3B] bg-white p-10 md:p-12"
            >
              <Check className="w-8 h-8 text-[#2C4C3B]" strokeWidth={1.4} />
              <div className="font-serif-display text-3xl mt-4 text-[#1A1A1A]">Bedankt voor je bericht.</div>
              <p className="mt-3 text-[#1A1A1A]/65 leading-relaxed">
                Je bericht is goed bij ons aangekomen. We nemen binnen één
                werkdag persoonlijk contact met je op.
              </p>
              <button
                onClick={() => setSent(false)}
                data-testid="contact-send-another"
                className="mt-8 btn-ghost px-6 py-3 rounded-full text-sm"
              >
                Stuur nog een bericht
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} data-testid="contact-form" noValidate className="space-y-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <label className="overline">Naam</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Volledige naam"
                    data-testid="contact-input-name"
                    className={fieldCls(errors.name)}
                    autoComplete="name"
                  />
                  {errors.name && <div className="mt-1 text-xs text-red-600" data-testid="contact-error-name">{errors.name}</div>}
                </div>
                <div>
                  <label className="overline">E-mailadres</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="jij@voorbeeld.nl"
                    data-testid="contact-input-email"
                    className={fieldCls(errors.email)}
                    autoComplete="email"
                  />
                  {errors.email && <div className="mt-1 text-xs text-red-600" data-testid="contact-error-email">{errors.email}</div>}
                </div>
              </div>
              <div>
                <label className="overline">Onderwerp</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={update("subject")}
                  placeholder="Waar gaat het over?"
                  data-testid="contact-input-subject"
                  className={fieldCls(errors.subject)}
                />
                {errors.subject && <div className="mt-1 text-xs text-red-600" data-testid="contact-error-subject">{errors.subject}</div>}
              </div>
              <div>
                <label className="overline">Bericht</label>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  rows={5}
                  placeholder="Vertel ons meer..."
                  data-testid="contact-input-message"
                  className={fieldCls(errors.message) + " resize-none"}
                />
                {errors.message && <div className="mt-1 text-xs text-red-600" data-testid="contact-error-message">{errors.message}</div>}
              </div>
              <div className="pt-2 flex items-center justify-between gap-4">
                <p className="text-xs text-[#1A1A1A]/50 max-w-sm">
                  Door te versturen ga je akkoord met onze zorgvuldige
                  privacy-omgang. We gebruiken je gegevens uitsluitend om te
                  reageren.
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  data-testid="contact-submit"
                  className="btn-primary px-8 py-3.5 rounded-full text-sm font-medium inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Versturen…
                    </>
                  ) : (
                    <>
                      Versturen <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2C4C3B] text-[#F4F1ED]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5" strokeWidth={1.4} />
              <span className="font-serif-display text-3xl">Verdantia</span>
            </div>
            <p className="mt-5 text-[15px] text-[#F4F1ED]/75 max-w-sm leading-relaxed">
              Een zorgvuldig samengestelde marktplaats voor premium, duurzame
              huishoudelijke en persoonlijke verzorgingsessentials.
            </p>
          </div>
          <div className="md:col-span-3">
            <div className="overline text-[#F4F1ED]/65">Onderneming</div>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              <li>KVK-nummer: 73005851</li>
              <li>BTW-nummer: NL004567890B01</li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <div className="overline text-[#F4F1ED]/65">Contact</div>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              <li>
                <a href="mailto:info@verdantia.nl" className="hover:text-[#C49A76] transition-colors">
                  info@verdantia.nl
                </a>
              </li>
              <li>Openingstijden: Ma–Vr: 09:00–17:00</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-6 border-t border-[#F4F1ED]/15 flex flex-col md:flex-row justify-between gap-3 text-xs text-[#F4F1ED]/55">
          <div>© {new Date().getFullYear()} Verdantia — EchoHabitat. Alle rechten voorbehouden.</div>
          <div className="flex gap-5">
            <span>Algemene Voorwaarden</span>
            <span>Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

const Home = () => {
  useEffect(() => {
    axios.get(`${API}/`).catch(() => {});
  }, []);
  return (
    <div className="App relative">
      <Nav />
      <main>
        <Hero />
        <About />
        <Categories />
        <Products />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
