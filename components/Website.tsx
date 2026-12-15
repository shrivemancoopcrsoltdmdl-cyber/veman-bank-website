"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  Coins,
  Expand,
  Globe,
  Landmark,
  MapPin,
  Menu,
  Pause,
  Phone,
  Play,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { society as d } from "../lib/society";
import { type Language, translator } from "../lib/locale";
import Journey from "./Journey";
import Products from "./Products";
const Model = dynamic(() => import("./Model"), {
  ssr: false,
  loading: () => <p className="p-10">3D …</p>,
});
function Brand({ lang }: { lang: Language }) {
  const t = translator(lang);
  return (
    <a href="#home" className="brand">
      <Image src={d.logo || "/mark.svg"} width={54} height={54} alt="" />
      <span>
        {t("SHRI VEMAN", "ಶ್ರೀ ವೇಮನ್")}
        <small>{t("CO-OP. CREDIT SOCIETY LTD.", "ಕೋ-ಆಪ್ ಕ್ರೆಡಿಟ್ ಸೊಸಾಯಿಟಿ ಲಿ.")}</small>
      </span>
    </a>
  );
}
function Hero({ lang }: { lang: Language }) {
  const t = translator(lang);
  const [index, setIndex] = useState(0);
  const [model, setModel] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  function open(isModel: boolean) {
    setModel(isModel);
    dialog.current?.showModal();
  }
  const move = (n: number) =>
    setIndex((i) => (i + n + d.images.length) % d.images.length);
  const prev = (
    <button
      aria-label={t("Previous image", "ಹಿಂದಿನ ಚಿತ್ರ")}
      onClick={() => move(-1)}
    >
      <ArrowLeft />
    </button>
  );
  const next = (
    <button aria-label={t("Next image", "ಮುಂದಿನ ಚಿತ್ರ")} onClick={() => move(1)}>
      <ArrowRight />
    </button>
  );
  const values = d.history.at(-1)!;
  const stats = [
    {
      Icon: Users,
      value: values[1].toLocaleString("en-IN"),
      label: t("Members", "ಸದಸ್ಯರು"),
    },
    {
      Icon: Landmark,
      value: String(d.branches.length - 1).padStart(2, "0"),
      label: t("Branches", "ಶಾಖೆಗಳು"),
    },
    {
      Icon: Coins,
      value: "₹" + (values[2] / 1e7).toFixed(2) + t(" Cr", " ಕೋಟಿ"),
      label: t("Deposits", "ಠೇವಣಿಗಳು"),
    },
    {
      Icon: ChartNoAxesCombined,
      value: "₹" + (values[3] / 1e7).toFixed(2) + t(" Cr", " ಕೋಟಿ"),
      label: t("Loans disbursed", "ವಿತರಿಸಿದ ಸಾಲ"),
    },
  ];
  return (
    <>
      <section className="hero">
        <div className="photos">
          {d.images.map((src, i) => (
            <Image
              key={src}
              className={i === index ? "on" : ""}
              fill
              sizes="(max-width:740px) 100vw, 54vw"
              priority={i === 0}
              aria-hidden={i !== index}
              src={"/" + src}
              alt={t("Society building render", "ಕಟ್ಟಡದ ಚಿತ್ರ") + " " + (i + 1)}
            />
          ))}
        </div>
        <div className="wrap intro">
          <div className="eyebrow">
            <i />
            {t("Silver Jubilee", "ಬೆಳ್ಳಿ ಹಬ್ಬ")} <b>✦</b> 2001 – 2026
          </div>
          <h1>
            {t("25 Years of Trust.", "25 ವರ್ಷಗಳ ವಿಶ್ವಾಸ.")}
            <br />
            <em>{t("Growing Together.", "ಜೊತೆಯಾಗಿ ಬೆಳೆಯೋಣ.")}</em>
          </h1>
          <p>
            {t(
              "From our home in Mudalagi, we’ve helped families, farmers and local businesses save and grow since 2001.",
              "2001ರಿಂದ ಮೂಡಲಗಿಯಲ್ಲಿ ಕುಟುಂಬಗಳು, ರೈತರು ಹಾಗೂ ಸ್ಥಳೀಯ ಉದ್ಯಮಗಳ ಉಳಿತಾಯ ಮತ್ತು ಬೆಳವಣಿಗೆಗೆ ನಮ್ಮ ಸಹಕಾರ.",
            )}
          </p>
          <div className="row actions">
            <a className="primary" href="#rates">
              {t("Explore Rates", "ಬಡ್ಡಿ ದರಗಳು")}
              <ArrowRight />
            </a>
            <a className="secondary" href="#journey">
              <BookOpen />
              {t("Our Journey", "ನಮ್ಮ ಪಯಣ")}
            </a>
          </div>
          <div className="switch row">
            <button className="tour" onClick={() => open(true)}>
              3D
            </button>
            {prev}
            <span aria-live="polite">0{index + 1} / 03</span>
            {next}
            <button
              aria-label={t("Expand", "ಪೂರ್ಣ ಚಿತ್ರ")}
              onClick={() => open(false)}
            >
              <Expand />
            </button>
          </div>
        </div>
      </section>
      <dialog
        ref={dialog}
        id={model ? "tour" : "gallery"}
        aria-label={model ? "3D" : t("Gallery", "ಚಿತ್ರಗಳು")}
        onClose={() => setModel(false)}
        onKeyDown={(e) => {
          if (!model && e.key.startsWith("Arrow"))
            move(e.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <button
          data-do="close"
          aria-label={t("Close", "ಮುಚ್ಚಿ")}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {model ? (
          <Model lang={lang} />
        ) : (
          <>
            <Image
              unoptimized
              src={"/" + d.images[index]}
              width={880}
              height={900}
              alt={t("Society building", "ಕಟ್ಟಡದ ಚಿತ್ರ")}
              style={{ width: "auto", height: "auto" }}
            />
            <div className="row">
              {prev}
              {t("Architectural render", "ಕಟ್ಟಡದ ಚಿತ್ರ")}
              {next}
            </div>
          </>
        )}
      </dialog>
      <div className="wrap facts">
        {stats.map(({ Icon, label, value }) => (
          <div className="row" key={label}>
            <span>
              <Icon />
            </span>
            <div>
              <strong>{value}</strong>
              {label}
            </div>
          </div>
        ))}
      </div>
      <div className="wrap source">
        FY 2025–26 · {t("25th Annual Report", "25ನೇ ವಾರ್ಷಿಕ ವರದಿ")}
      </div>
    </>
  );
}
export default function Website() {
  const [lang, setLang] = useState<Language>(0);
  const [menu, setMenu] = useState(false),
    [paused, setPaused] = useState(false),
    [query, setQuery] = useState("");
  const [hash, setHash] = useState("home");
  const privacy = useRef<HTMLDialogElement>(null);
  const t = translator(lang);
  useEffect(() => {
    try {
      if (localStorage.getItem("veman-lang") === "1") setLang(1);
    } catch {}
    const sync = () => setHash(location.hash.slice(1) || "home");
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  useEffect(() => {
    let raf = 0;
    const targets = [".hero", "#journey", "#rates", "#contact", "#branches"];
    const update = () => {
      raf = 0;
      if (window.scrollY < 100) {
        setHash("home");
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setHash("branches");
        return;
      }
      let current = "home";
      for (const sel of targets) {
        const el = document.querySelector(sel);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          if (el.classList.contains("hero")) {
            current = "home";
          } else if (el.id === "rates") {
            const isLoan = document.querySelector(
              '[data-product="loans"][aria-pressed="true"]',
            );
            current = isLoan ? "loans" : "rates";
          } else if (el.id) {
            current = el.id;
          }
        }
      }
      setHash(current);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang ? "kn" : "en";
    document.title = t(
      "Shri Veman Co-op. Credit Society Ltd. | Mudalagi",
      "ಶ್ರೀ ವೇಮನ್ ಕೋ-ಆಪ್ ಕ್ರೆಡಿಟ್ ಸೊಸಾಯಿಟಿ ಲಿ. | ಮೂಡಲಗಿ",
    );
  }, [lang]);
  const links = {
    home: t("Home", "ಮುಖಪುಟ"),
    journey: t("Our Journey", "ನಮ್ಮ ಪಯಣ"),
    rates: t("Deposits", "ಠೇವಣಿಗಳು"),
    loans: t("Loans", "ಸಾಲಗಳು"),
    branches: t("Branches", "ಶಾಖೆಗಳು"),
    contact: t("Contact Us", "ಸಂಪರ್ಕಿಸಿ"),
  };
  const matches = d.branches.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const faq = [
    [
      t("How do I open a deposit?", "ಠೇವಣಿ ಖಾತೆ ತೆರೆಯುವುದು ಹೇಗೆ?"),
      t(
        "Choose a term, then call your branch to check membership, documents, minimum amounts and interest payment dates.",
        "ಅವಧಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. ಸದಸ್ಯತ್ವ, ದಾಖಲೆಗಳು, ಕನಿಷ್ಠ ಮೊತ್ತ ಹಾಗೂ ಬಡ್ಡಿ ಪಾವತಿ ದಿನಾಂಕಗಳನ್ನು ಶಾಖೆಯಲ್ಲಿ ವಿಚಾರಿಸಿ.",
      ),
    ],
    [
      t("What should I ask about a loan?", "ಸಾಲ ಪಡೆಯುವ ಮೊದಲು ಏನು ಕೇಳಬೇಕು?"),
      t(
        "Ask about eligibility, security, fees, the repayment schedule and early repayment.",
        "ಅರ್ಹತೆ, ಭದ್ರತೆ, ಶುಲ್ಕ, ಮರುಪಾವತಿ ಅವಧಿ ಹಾಗೂ ಮುಂಗಡ ಪಾವತಿ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.",
      ),
    ],
    [
      t("Are RTGS and NEFT available?", "ಆರ್‌ಟಿಜಿಎಸ್ ಮತ್ತು ನೆಫ್ಟ್ ಸೇವೆ ಇದೆಯೇ?"),
      t(
        "Yes. Contact your branch for timing, charges and instructions. This site does not accept payments.",
        "ಹೌದು. ಸಮಯ ಮತ್ತು ಶುಲ್ಕಕ್ಕಾಗಿ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ. ಈ ತಾಣದಲ್ಲಿ ಹಣ ವರ್ಗಾವಣೆ ಸಾಧ್ಯವಿಲ್ಲ.",
      ),
    ],
    [t("Society notices", "ಪ್ರಕಟಣೆಗಳು"), d.notice[lang]],
  ];
  return (
    <div
      id="site"
      onClick={(e) => {
        if (!(e.target as Element).closest("[data-do=menu]")) setMenu(false);
      }}
    >
      <a className="skip" href="#rates">
        {t("Skip to rates", "ಬಡ್ಡಿ ದರಗಳು")}
      </a>
      <div className="notice">
        <div className="wrap row">
          <Volume2 />
          <div className={"track " + (paused ? "paused" : "")}>
            <div>
              {[0, 1].map((i) => (
                <span key={i} aria-hidden={!!i}>
                  {d.notice[lang]}　 ✦　{" "}
                </span>
              ))}
            </div>
          </div>
          <button
            data-do="pause"
            aria-label={t("Pause notice", "ಪ್ರಕಟಣೆ ನಿಲ್ಲಿಸಿ")}
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      </div>
      <header>
        <div className="wrap row">
          <Brand lang={lang} />
          <nav id="navigation" className={menu ? "open" : ""}>
            {Object.entries(links).map(([key, label]) => (
              <a
                key={key}
                className={key === hash ? "active" : ""}
                href={"#" + key}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="row tools">
            <button
              data-do="language"
              onClick={() => {
                setLang(lang ? 0 : 1);
                try {
                  localStorage.setItem("veman-lang", String(1 - lang));
                } catch {}
              }}
            >
              <Globe />
              {t("ಕನ್ನಡ", "English")}
            </button>
            <a className="primary" href="#contact">
              <Phone />
              {links.contact}
            </a>
            <button
              data-do="menu"
              aria-controls="navigation"
              aria-expanded={menu}
              aria-label={t("Menu", "ಮೆನು")}
              onClick={() => setMenu(!menu)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <main>
        <Hero lang={lang} />
        <Journey lang={lang} />
        <Products lang={lang} />
        <section className="wrap block support" id="contact">
          <div>
            <div className="eyebrow">
              <i />
              {links.contact}
            </div>
            <h2>{t("Talk to our team", "ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ")}</h2>
            <p>
              {t(
                "Head office · Mudalagi, Belagavi, Karnataka 591312",
                "ಪ್ರಧಾನ ಕಚೇರಿ · ಮೂಡಲಗಿ, ಬೆಳಗಾವಿ, ಕರ್ನಾಟಕ 591312",
              )}
            </p>
            <div className="contact-actions">
              <a className="primary" href={"tel:+91" + d.phone}>
                <Phone /> +91 {d.phone}
              </a>
              <a
                className="secondary landline"
                href={"tel:+91" + d.landline.slice(1)}
              >
                <Phone /> {d.landline}
              </a>
            </div>
            <p>
              <a href="#branches">{links.branches} ↓</a>
            </p>
          </div>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="branches" className="wrap block">
          <div className="eyebrow">
            <i />
            {links.branches}
          </div>
          <h2>{t("Find your nearest branch", "ನಿಮ್ಮ ಹತ್ತಿರದ ಶಾಖೆ")}</h2>
          <input
            type="search"
            id="search"
            aria-label={links.branches}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Search by town", "ಪಟ್ಟಣವನ್ನು ಹುಡುಕಿ")}
          />
          <div
            id="locations"
            className="[&>article]:transition-shadow [&>article:hover]:shadow-md"
          >
            {matches.map((x) => (
              <article key={x[0]}>
                <h4>
                  <MapPin />
                  {x[lang]}{" "}
                  {x === d.branches[0] && t("· Head Office", "· ಪ್ರಧಾನ ಕಚೇರಿ")}
                </h4>
                <a href={"tel:+91" + (x[2] || d.phone)}>
                  <Phone />
                  {x[2] || t("Call head office", "ಪ್ರಧಾನ ಕಚೇರಿಗೆ ಕರೆ ಮಾಡಿ")}
                </a>
                <a
                  href={
                    "https://www.google.com/maps/search/?api=1&query=Shri+Veman+Cooperative+Credit+Society+" +
                    encodeURIComponent(x[0]) +
                    "+Karnataka"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("Search Maps ↗", "ನಕ್ಷೆಯಲ್ಲಿ ಹುಡುಕಿ ↗")}
                </a>
              </article>
            ))}
            {!matches.length && t("No matching town.", "ಪಟ್ಟಣ ಕಂಡುಬಂದಿಲ್ಲ.")}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap row">
          <Brand lang={lang} />
          <div>
            Mudalagi 591312 · Karnataka
            <br />
            Reg. AR/10/RSR/31057/2000-01
          </div>
          <a href={"tel:+91" + d.phone}>
            <Phone /> +91 {d.phone}
          </a>
          <a href="#home">{t("Back to top ↑", "ಮೇಲಕ್ಕೆ ↑")}</a>
        </div>
        <div className="wrap bottom">
          <a href="#reports">{t("Annual report", "ವಾರ್ಷಿಕ ವರದಿ")}</a>
          <a href="#rates">{t("Calculators", "ಲೆಕ್ಕಾಚಾರ")}</a>
          <button onClick={() => privacy.current?.showModal()}>
            {t("Privacy", "ಗೌಪ್ಯತೆ")}
          </button>
          <small>
            © 2026 Shri Veman Co-op. Credit Society Ltd. · Built by{" "}
            <a
              href="https://webkoder.in"
              target="_blank"
              rel="noopener noreferrer"
              className="!text-[length:inherit]"
            >
              Webkoder (webkoder.in)
            </a>{" "}
            · Vaseem (
            <a href="tel:+919738176663" className="!text-[length:inherit]">
              9738176663
            </a>
            )
          </small>
        </div>
      </footer>
      <dialog ref={privacy} id="privacy">
        <button
          onClick={() => privacy.current?.close()}
          aria-label={t("Close", "ಮುಚ್ಚಿ")}
        >
          <X />
        </button>
        <h3>{t("Your privacy", "ನಿಮ್ಮ ಗೌಪ್ಯತೆ")}</h3>
        <p>
          {t(
            "Calculations and search stay on your device. Your browser remembers your language choice. Hosting providers may log visits. Maps opens Google Maps with the selected branch.",
            "ಲೆಕ್ಕಾಚಾರ ಮತ್ತು ಹುಡುಕಾಟ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತವೆ. ಭಾಷೆಯ ಆಯ್ಕೆ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ಹೋಸ್ಟಿಂಗ್ ಸೇವೆಯು ಭೇಟಿ ದಾಖಲೆಗಳನ್ನು ಇಡಬಹುದು. ಗೂಗಲ್ ನಕ್ಷೆಯಲ್ಲಿ ಶಾಖೆಯ ಹೆಸರು ತೆರೆಯುತ್ತದೆ.",
          )}
        </p>
      </dialog>
    </div>
  );
}
