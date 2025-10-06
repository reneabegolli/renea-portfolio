import React, { useMemo, useState } from "react";

const DATA = {
  name: "Renea Begolli",
  tagline: {
    en: "Artist working across painting, installation, video, and research.",
    sq: "Artiste që punon me pikturë, instalacion, video dhe hulumtim.",
  },
  location: "Prishtina, Kosovo",
  highlights: [
    { en: "Winner of Artists of Tomorrow (2023)", sq: "Fituesja e 'Artistët e së Nesërmes' (2023)" },
    { en: "Residency Unlimited, NYC (2024)", sq: "Residency Unlimited, Nju Jork (2024)" },
    { en: "MQ Vienna (2023)", sq: "MuseumsQuartier, Vjenë (2023)" },
  ],
  heroImage:
    "https://images.unsplash.com/photo-1517519014922-8fc06f3cbfcd?q=80&w=1600&auto=format&fit=crop",
  shortBio: {
    en: "Renea Begolli is a visual artist and researcher based in Prishtina. Her practice weaves gender, ecology, memory, and the body across drawing, painting, installation, and moving image.",
    sq: "Renea Begolli është artiste vizuale dhe hulumtuese me bazë në Prishtinë. Praktika e saj ndërthur gjininë, ekologjinë, kujtesën dhe trupin përmes vizatimit, pikturës, instalacionit dhe videos.",
  },
  about: {
    en: `Renea Begolli is a visual artist and researcher based in Prishtina, Kosovo. Her work addresses gender, ecology, memory, and the body. She completed BA and MA studies in Painting at the University of Prishtina and attended a semester in Sociology & Social Anthropology at Bournemouth University (Erasmus+, 2021). Since late 2024 she has worked as Program Coordinator at ODA Theatre. She co-leads the research project “The Body as Archive,” supported by the National Gallery of Kosovo. She has participated in residencies including Residency Unlimited, New York (2024) and MuseumsQuartier, Vienna (2023). In 2023 she received the “Artists of Tomorrow” award in Kosovo.`,
    sq: `Renea Begolli është artiste vizuale dhe hulumtuese me bazë në Prishtinë, Kosovë. Puna e saj trajton gjininë, ekologjinë, kujtesën dhe trupin. Ka përfunduar studimet Bachelor dhe Master në Pikturë në Universitetin e Prishtinës dhe ka ndjekur një semestër në Sociologji & Antropologji Sociale në Bournemouth University (Erasmus+, 2021). Që nga fundi i vitit 2024 punon Koordinatore e Programit në Teatrin ODA. Është bashkë-udhëheqëse e projektit hulumtues “Trupi si Arkiv,” të mbështetur nga Galeria Kombëtare e Kosovës. Ka marrë pjesë në rezidenca si Residency Unlimited, Nju Jork (2024) dhe MuseumsQuartier, Vjenë (2023). Në vitin 2023 fitoi çmimin “Artistët e së Nesërmes”.`,
  },
  projects: [
    {
      title: { en: "All This Time, I Become", sq: "Gjatë gjithë kësaj kohe, bëhem" },
      year: "2025",
      media: { en: "Multimedia installation & paintings", sq: "Instalacion multimedial & piktura" },
      venue: { en: "Hajde! Foundation, Grand Hotel, Prishtina", sq: "Hajde! Foundation, Grand Hotel, Prishtinë" },
      image:
        "https://images.unsplash.com/photo-1519710884009-87aa7f9285df?q=80&w=1500&auto=format&fit=crop",
      blurb: {
        en: "Interweaving personal memory, technological mediation, and ecological thinking to explore interdependence between body, archive, and the more-than-human.",
        sq: "Ndërthur kujtesën personale, ndërmjetësimin teknologjik dhe mendimin ekologjik për të eksploruar ndërvarësinë mes trupit, arkivit dhe botës më-shumë-se-njerëzore.",
      },
      links: [
        { label: { en: "Exhibition booklet (SQ)", sq: "Libërthi i ekspozitës (SQ)" }, href: "#booklet" },
      ],
    },
    {
      title: { en: "Jungle Room — Tropics of Repetition", sq: "Dhoma Xhungël — Tropikët e Përsëritjes" },
      year: "2023–2025",
      media: { en: "Spatial installation", sq: "Instalacion hapësinor" },
      venue: { en: "Various iterations", sq: "Iteracione të ndryshme" },
      image:
        "https://images.unsplash.com/photo-1514517220033-abeb4f57646c?q=80&w=1500&auto=format&fit=crop",
      blurb: {
        en: "A living ecosystem of recycled materials, beads, water and light—staying with the trouble and resisting sterile minimalism.",
        sq: "Një ekosistem i gjallë materialesh të ricikluara, rruza, ujë e dritë—qëndrim me telashet dhe rezistencë ndaj minimalizmit steril.",
      },
      links: [],
    },
    {
      title: { en: "You Can’t Look at the Sun Directly", sq: "Nuk mund ta shohësh direkt diellin" },
      year: "2024",
      media: { en: "Video, 07:19", sq: "Video, 07:19" },
      venue: { en: "—", sq: "—" },
      image:
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1500&auto=format&fit=crop",
      blurb: {
        en: "City textures interlace with skin—smog and color layered into an embodied moving image.",
        sq: "Teksturat e qytetit ndërthuren me lëkurën—smog dhe ngjyra të shtresuara në imazh të lëvizshëm të mishëruar.",
      },
      links: [],
    },
  ],
  exhibitions: {
    solo: [
      { title: "What Are You Waiting For?", place: "Brooklyn, NYC", year: 2024 },
      { title: "Pragu", place: "Galeria Qahili, Prishtina", year: 2023 },
      { title: "All This Time, I Become", place: "Hajde! Foundation, Prishtina", year: 2025 },
    ],
    group: [
      { title: "The House of Confluence: Far and Near", place: "Residency Unlimited House, Governors Island, NYC", year: 2024 },
      { title: "Artists of Tomorrow 2023", place: "Klubi i Boksit, Prishtina", year: 2023 },
      { title: "Hybrids in Sight", place: "Termokiss, Prishtina", year: 2022 },
      { title: "Art During Pandemic", place: "National Gallery of Kosovo, Prishtina", year: 2021 },
    ],
  },
  contacts: [
    { label: "Email", value: "reneabegolli@gmail.com", href: "mailto:reneabegolli@gmail.com" },
    { label: "Instagram", value: "@renea.begolli", href: "https://instagram.com/renea.begolli" },
    { label: "Behance", value: "behance.net/reneabegolli", href: "https://www.behance.net/reneabegolli" },
  ],
};

export default function App() {
  const [lang, setLang] = useState("en");
  const t = useMemo(() => (key) => (DATA[key] ? DATA[key][lang] : ""), [lang]);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight text-lg">{DATA.name}</a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#work" className="hover:opacity-80">{lang === "en" ? "Work" : "Punët"}</a>
            <a href="#about" className="hover:opacity-80">{lang === "en" ? "About" : "Rreth"}</a>
            <a href="#exhibitions" className="hover:opacity-80">{lang === "en" ? "Exhibitions" : "Ekspozita"}</a>
            <a href="#contact" className="hover:opacity-80">{lang === "en" ? "Contact" : "Kontakt"}</a>
          </nav>
          <div className="flex items-center gap-3">
            <LanguageToggle lang={lang} onChange={setLang} />
            <a href="#contact" className="rounded-2xl border px-3 py-1.5 text-sm hover:bg-neutral-900 hover:text-white transition">{lang === "en" ? "Get in touch" : "Kontakto"}</a>
          </div>
        </div>
      </header>

      <section id="home" className="relative isolate">
        <img src={DATA.heroImage} alt="background" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"/>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl/tight sm:text-5xl/tight font-semibold tracking-tight">
                {DATA.name}
              </h1>
              <p className="mt-4 text-lg text-neutral-700">{t("tagline")}</p>
              <p className="mt-3 text-neutral-600 max-w-prose">{t("shortBio")}</p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {DATA.highlights.map((h, i) => (
                  <span key={i} className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs">{h[lang]}</span>
                ))}
              </div>
              <div className="mt-8 flex gap-3">
                <a href="#work" className="rounded-2xl bg-neutral-900 text-white px-4 py-2 text-sm hover:opacity-90">{lang === "en" ? "See recent work" : "Shiko punët e fundit"}</a>
                <a href="#booklet" className="rounded-2xl border px-4 py-2 text-sm hover:bg-white">{lang === "en" ? "Exhibition booklet" : "Libërthi i ekspozitës"}</a>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {DATA.projects.slice(0,3).map((p, i) => (
                <img key={i} src={p.image} alt="work" className={`h-40 sm:h-56 w-full object-cover rounded-2xl shadow ${i===1?"col-span-2 row-span-2 h-full":""}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{lang === "en" ? "Selected Work" : "Puna e përzgjedhur"}</h2>
            <span className="text-sm text-neutral-500">2019–2025</span>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {DATA.projects.map((p, idx) => (
              <article key={idx} className="group rounded-3xl overflow-hidden bg-white border border-neutral-200 shadow-sm hover:shadow-md transition">
                <img src={p.image} alt={p.title[lang]} className="h-64 w-full object-cover"/>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-neutral-600">
                    <span>{p.year}</span>
                    <span>•</span>
                    <span>{p.media[lang]}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-semibold">{p.title[lang]}</h3>
                  <p className="text-sm text-neutral-700">{p.venue[lang]}</p>
                  <p className="mt-3 text-sm text-neutral-600">{p.blurb[lang]}</p>
                  {p.links?.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.links.map((l, i) => (
                        <a key={i} href={l.href} className="text-sm underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900">{l.label[lang]}</a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="booklet" className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-xl font-semibold">{lang === "en" ? "Exhibition Booklet" : "Libërthi i Ekspozitës"}</h3>
            <p className="mt-2 text-neutral-600 text-sm">
              {lang === "en"
                ? "Add a link to your booklet PDF here (Google Drive, Dropbox, or your hosting)."
                : "Shto këtu linkun e PDF-së së libërthit (Google Drive, Dropbox ose hostimi yt)."}
            </p>
            <div className="mt-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm hover:bg-neutral-900 hover:text-white transition"
              >
                {lang === "en" ? "Download PDF" : "Shkarko PDF"}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 lg:py-24 bg-white border-y">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{lang === "en" ? "About" : "Rreth"}</h2>
            <p className="mt-2 text-sm text-neutral-600">{DATA.location}</p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-neutral-800 leading-relaxed">{t("about")}</p>
          </div>
        </div>
      </section>

      <section id="exhibitions" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-8">{lang === "en" ? "Selected Exhibitions" : "Ekspozita të Përzgjedhura"}</h2>
          <div className="grid lg:grid-cols-2 gap-10">
            <ExhibitionsColumn title={lang === "en" ? "Solo" : "Personale"} items={DATA.exhibitions.solo} />
            <ExhibitionsColumn title={lang === "en" ? "Group" : "Kolektive"} items={DATA.exhibitions.group} />
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 lg:py-24 bg-white border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{lang === "en" ? "Contact" : "Kontakt"}</h2>
              <p className="mt-2 text-neutral-700 max-w-prose">
                {lang === "en" ?
                  "For exhibitions, collaborations, or studio visits, feel free to reach out."
                  : "Për ekspozita, bashkëpunime apo vizita në studio, më kontakto lirshëm."}
              </p>
              <ul className="mt-6 space-y-2">
                {DATA.contacts.map((c, i) => (
                  <li key={i} className="text-sm">
                    <a href={c.href} className="underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900">{c.value}</a> <span className="text-neutral-500">· {c.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm lang={lang} />
          </div>
        </div>
      </section>

      <footer className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-sm text-neutral-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {DATA.name}</p>
          <p className="opacity-80">
            {lang === "en"
              ? "Site built with React & Tailwind — Vite template."
              : "Faqe e ndërtuar me React & Tailwind — shabllon Vite."}
          </p>
        </div>
      </footer>
    </div>
  );
}

function ExhibitionsColumn({ title, items }) {
  return (
    <div className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-3">
            <div>
              <p className="font-medium">{it.title}</p>
              <p className="text-sm text-neutral-600">{it.place}</p>
            </div>
            <div className="text-sm text-neutral-600">{it.year}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LanguageToggle({ lang, onChange }) {
  return (
    <div className="inline-flex rounded-full border bg-white p-1 text-xs">
      {[
        { code: "en", label: "EN" },
        { code: "sq", label: "SQ" },
      ].map((opt) => (
        <button
          key={opt.code}
          onClick={() => onChange(opt.code)}
          className={`px-2.5 py-1 rounded-full transition ${lang === opt.code ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function ContactForm({ lang }) {
  const [status, setStatus] = useState("idle");
  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
  };
  return (
    <form onSubmit={onSubmit} className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm w-full">
      <div className="grid grid-cols-1 gap-4">
        <input required placeholder={lang === "en" ? "Your name" : "Emri juaj"} className="w-full rounded-xl border px-3 py-2" />
        <input required type="email" placeholder="Email" className="w-full rounded-xl border px-3 py-2" />
        <textarea required placeholder={lang === "en" ? "Message" : "Mesazhi"} className="w-full rounded-xl border px-3 py-2 h-28" />
        <button type="submit" className="rounded-2xl bg-neutral-900 text-white px-4 py-2 text-sm hover:opacity-90">
          {lang === "en" ? "Send" : "Dërgo"}
        </button>
        {status === "sent" && (
          <p className="text-sm text-emerald-700 mt-2">
            {lang === "en" ? "Message sent (demo). Connect to your email provider to enable sending." : "Mesazhi u dërgua (demo). Lidhe me ofruesin e email-it për dërgim real."}
          </p>
        )}
      </div>
    </form>
  );
}
