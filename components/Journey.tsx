"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Landmark,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";
import { society as d } from "../lib/society";
import type { ReportId } from "../lib/annual-report";
import { translator, type Language } from "../lib/locale";
import ReportViewer from "./ReportViewer";

const reports: Array<[ReportId, string, string, string]> = [
  ["summary", "Annual financial summary", "ವಾರ್ಷಿಕ ಆರ್ಥಿಕ ಸಾರಾಂಶ", "cover-summary.svg"],
  ["history", "Nine years of growth", "ಒಂಬತ್ತು ವರ್ಷಗಳ ಪ್ರಗತಿ", "cover-history.svg"],
  ["board", "Board of directors", "ನಿರ್ದೇಶಕ ಮಂಡಳಿ", "cover-board.svg"],
  ["loans", "Loan rates", "ಸಾಲದ ಬಡ್ಡಿ ದರಗಳು", "cover-loan-rates.svg"],
];
export default function Journey({ lang }: { lang: Language }) {
  const t = translator(lang);
  const leaf = useRef<HTMLDivElement>(null),
    previous = useRef(0),
    triggerRef = useRef<HTMLElement | null>(null);
  const [page, setPage] = useState(0),
    [metric, setMetric] = useState<1 | 2 | 3 | 4>(2),
    [activeReport, setActiveReport] = useState<ReportId | null>(null);
  function openReport(id: ReportId, el: HTMLElement | null) {
    triggerRef.current = el;
    setActiveReport(id);
  }
  const pages = [
    [
      "03.08.2001",
      t("It began in Mudalagi", "ಮೂಡಲಗಿಯಲ್ಲಿ ಆರಂಭ"),
      t(
        "Registered on 19 July 2001, Shri Veman Co-op. Credit Society Ltd. opened on 3 August. Mudalagi remains our home.",
        "19 ಜುಲೈ 2001ರಂದು ನೋಂದಣಿಯಾದ ಶ್ರೀ ವೇಮನ್ ಕೋ-ಆಪ್ ಕ್ರೆಡಿಟ್ ಸೊಸಾಯಿಟಿ ಆಗಸ್ಟ್ 3ರಂದು ಆರಂಭವಾಯಿತು. ಮೂಡಲಗಿ ನಮ್ಮ ನೆಲೆ.",
      ),
    ],
    [
      "2017–18",
      t("2,612 members", "2,612 ಸದಸ್ಯರು"),
      t(
        "The society recorded ₹48.08 crore in deposits and ₹28.60 crore in loans.",
        "ಸಂಘದ ಠೇವಣಿ ₹48.08 ಕೋಟಿ ಹಾಗೂ ಸಾಲ ₹28.60 ಕೋಟಿ ತಲುಪಿತು.",
      ),
    ],
    [
      "2022–23",
      t("A growing community", "ಬೆಳೆಯುತ್ತಿರುವ ಬಳಗ"),
      t(
        "By 2022–23, membership reached 3,445. Deposits crossed ₹120 crore.",
        "2022–23ರಲ್ಲಿ ಸದಸ್ಯರ ಸಂಖ್ಯೆ 3,445 ತಲುಪಿತು. ಠೇವಣಿ ₹120 ಕೋಟಿ ದಾಟಿತು.",
      ),
    ],
    [
      "2025–26",
      t("Our silver jubilee", "ನಮ್ಮ ಬೆಳ್ಳಿ ಹಬ್ಬ"),
      t(
        "Our 25th annual report records 3,999 members, ₹183.63 crore in deposits and ₹946.15 crore in annual turnover.",
        "25ನೇ ವಾರ್ಷಿಕ ವರದಿಯಲ್ಲಿ 3,999 ಸದಸ್ಯರು, ₹183.63 ಕೋಟಿ ಠೇವಣಿ ಹಾಗೂ ₹946.15 ಕೋಟಿ ವಾರ್ಷಿಕ ವಹಿವಾಟು ದಾಖಲಾಗಿದೆ.",
      ),
    ],
  ];
  const Icon = [Landmark, Users, ChartNoAxesCombined][page];
  function turn(i: number) {
    setPage(Math.min(3, Math.max(0, i)));
  }
  useEffect(() => {
    if (previous.current === page) return;
    const isReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const direction = page > previous.current ? "normal" : "reverse";
    previous.current = page;
    if (isReduced) return;
    const animation = leaf.current?.animate(
      [
        { transform: "rotateY(0deg)", opacity: 0.92 },
        { transform: "rotateY(-90deg)", opacity: 0.85, offset: 0.5 },
        { transform: "rotateY(-180deg)", opacity: 0 },
      ],
      {
        duration: 420,
        direction,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    );
    return () => animation?.cancel();
  }, [page]);
  return (
    <section id="journey" className="wrap block">
      <div className="eyebrow">
        <i />
        {t("Our Journey", "ನಮ್ಮ ಪಯಣ")}
      </div>
      <h2>{t("A quarter century, page by page.", "ನಮ್ಮ 25 ವರ್ಷಗಳ ಕಥೆ")}</h2>
      <div className="story">
        <div className="bookcase">
          <div className="book">
            <div id="illustration">
              {page === 3 ? (
                <Image width={260} height={270} src="/corner.jpg" alt="" />
              ) : (
                <div className="stamp">
                  <Icon />
                  <strong>{["2001", "2,612", "₹120 Cr"][page]}</strong>SHRI
                  VEMAN · MUDALAGI
                </div>
              )}
            </div>
            <article id="page" aria-live="polite">
              <small>
                {t("SOCIETY PASSBOOK", "ಸಂಘದ ಪಾಸ್‌ಬುಕ್")} / 0{page + 1}
              </small>
              <h3>{pages[page][1]}</h3>
              <p>{pages[page][2]}</p>
              <b>{pages[page][0]}</b>
            </article>
            <div ref={leaf} id="leaf" />
          </div>
          <div className="row timeline">
            <button
              aria-label={t("Previous", "ಹಿಂದೆ")}
              disabled={!page}
              onClick={() => turn(page - 1)}
            >
              <ArrowLeft />
            </button>
            {[2001, 2017, 2022, 2026].map((y, i) => (
              <button
                key={y}
                data-page={i}
                aria-pressed={page === i}
                onClick={() => turn(i)}
              >
                {y}
              </button>
            ))}
            <button
              aria-label={t("Next", "ಮುಂದೆ")}
              disabled={page === 3}
              onClick={() => turn(page + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <details>
        <summary>{t("Financial growth", "ಆರ್ಥಿಕ ಪ್ರಗತಿ")} · 2017–2026</summary>
        <div id="chart">
          <select
            aria-label={t("Metric", "ಆರ್ಥಿಕ ವಿವರ")}
            value={metric}
            onChange={(e) => setMetric(Number(e.target.value) as typeof metric)}
          >
            {[
              t("Members", "ಸದಸ್ಯರು"),
              t("Deposits", "ಠೇವಣಿಗಳು"),
              t("Loans disbursed", "ವಿತರಿಸಿದ ಸಾಲ"),
              t("Net profit", "ನಿವ್ವಳ ಲಾಭ"),
            ].map((label, i) => (
              <option key={i} value={i + 1}>
                {label}
              </option>
            ))}
          </select>
          {d.history.map((r) => (
            <div className="bar" key={r[0]}>
              {r[0]}
              <span
                style={{
                  width: (100 * r[metric]) / d.history.at(-1)![metric] + "%",
                }}
              />
              {metric === 1
                ? r[metric].toLocaleString("en-IN")
                : "₹" + (r[metric] / 1e7).toFixed(2) + t(" Cr", " ಕೋಟಿ")}
            </div>
          ))}
        </div>
      </details>
      <details>
        <summary>{t("Board of directors", "ನಿರ್ದೇಶಕ ಮಂಡಳಿ")} · 2025–26</summary>
        <p>
          {t(
            "The board comprises a Chairman, a Vice Chairman and ten directors.",
            "ನಿರ್ದೇಶಕ ಮಂಡಳಿಯಲ್ಲಿ ಅಧ್ಯಕ್ಷರು, ಉಪಾಧ್ಯಕ್ಷರು ಹಾಗೂ ಹತ್ತು ನಿರ್ದೇಶಕರಿದ್ದಾರೆ.",
          )}
        </p>
        <button
          type="button"
          className="boardInlineBtn"
          onClick={(e) => openReport("board", e.currentTarget)}
        >
          {t("View board members", "ಸದಸ್ಯರನ್ನು ನೋಡಿ")} ↗
        </button>
      </details>
      <div id="reports">
        <h3>{t("Inside the 25th annual report", "25ನೇ ವಾರ್ಷಿಕ ವರದಿಯಿಂದ")}</h3>
        <p>
          {t(
            "Interactive bilingual summary · FY 2025–26",
            "ಸಂವಾದಾತ್ಮಕ ದ್ವಿಭಾಷಾ ಸಾರಾಂಶ · 2025–26",
          )}
        </p>
        <div className="reportGrid [&_button]:focus-visible:ring-2">
          {reports.map(([id, en, kn, cover]) => (
            <button
              key={id}
              type="button"
              className="reportCard"
              data-report={id}
              onClick={(e) => openReport(id, e.currentTarget)}
            >
              <Image
                src={"/" + cover}
                width={640}
                height={400}
                unoptimized
                alt={`${t(en, kn)} — ${t("25th Annual Report FY 2025–26", "25ನೇ ವಾರ್ಷಿಕ ವರದಿ 2025–26")}`}
              />
              <span>{t(en, kn)} ↗</span>
            </button>
          ))}
        </div>
      </div>
      <ReportViewer
        activeReport={activeReport}
        lang={lang}
        onSelect={(id) => setActiveReport(id)}
        onClose={() => setActiveReport(null)}
        onOpenCalculator={() => {
          history.replaceState(history.state, "", "#loans");
          window.dispatchEvent(new HashChangeEvent("hashchange"));
        }}
        restoreFocusTo={triggerRef.current}
      />
    </section>
  );
}
