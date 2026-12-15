"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  BarChart3,
  Box,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";
import {
  annualReport,
  formatCompactINR,
  formatExactINR,
  type BoardMember,
  type ReportId,
} from "../lib/annual-report";
import { translator, type Language } from "../lib/locale";

const Growth3D = dynamic(() => import("./Growth3D"), {
  ssr: false,
  loading: () => <div className="growth3d-loading">3D …</div>,
});

type GrowthMetric = "depLoans" | "profit" | "members" | "workingCapital";

function CountUpValue({
  target,
  lang,
  active,
}: {
  target: number;
  lang: Language;
  active: boolean;
}) {
  const [display, setDisplay] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? target
      : 0,
  );

  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setDisplay(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 700;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(target * eased);
      if (p < 1) raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [target, active]);

  return <>{formatCompactINR(display, lang)}</>;
}

function BoardCard({
  member,
  lang,
}: {
  member: BoardMember;
  lang: Language;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const t = translator(lang);

  function handleMove(e: React.PointerEvent<HTMLElement>) {
    if (
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    el.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
  }

  function handleLeave() {
    if (cardRef.current) cardRef.current.style.transform = "";
  }

  return (
    <article
      ref={cardRef}
      className={
        "boardCard " +
        (member.tier === "leadership" ? "boardCard-lead" : "")
      }
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="boardAvatar" aria-hidden="true">
        {member.initials}
      </div>
      <div className="boardMeta">
        <span className="boardRole">{member.role[lang]}</span>
        <h4>{member.name[1]}</h4>
        <p className="boardSub">{member.name[0]}</p>
        {member.note && (
          <small className="boardNote">
            {t(member.note[0], member.note[1])}
          </small>
        )}
      </div>
    </article>
  );
}

export default function ReportViewer({
  activeReport,
  lang,
  onSelect,
  onClose,
  onOpenCalculator,
  restoreFocusTo,
}: {
  activeReport: ReportId | null;
  lang: Language;
  onSelect: (id: ReportId) => void;
  onClose: () => void;
  onOpenCalculator: () => void;
  restoreFocusTo: HTMLElement | null;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const t = translator(lang);

  const [chartMode, setChartMode] = useState<"2d" | "3d">("2d");
  const [webglError, setWebglError] = useState(false);
  const [metric, setMetric] = useState<GrowthMetric>("depLoans");
  const [hoveredYear, setHoveredYear] = useState<string>(
    annualReport.progress.at(-1)!.year,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeReport) {
      if (!dialog.open) dialog.showModal();
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeReport]);

  function handleClose() {
    onClose();
    requestAnimationFrame(() => restoreFocusTo?.focus());
  }

  function requestClose() {
    if (dialogRef.current?.open) dialogRef.current.close();
    else handleClose();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDialogElement>) {
    if (e.key !== "Tab") return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusables = [
      ...dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  const tabs: Array<{ id: ReportId; label: string; source: string }> = [
    {
      id: "summary",
      label: t("Annual summary", "ವಾರ್ಷಿಕ ಸಾರಾಂಶ"),
      source: "/summary.jpg",
    },
    {
      id: "history",
      label: t("Nine years of growth", "9 ವರ್ಷಗಳ ಪ್ರಗತಿ"),
      source: "/history.jpg",
    },
    {
      id: "board",
      label: t("Board of directors", "ನಿರ್ದೇಶಕ ಮಂಡಳಿ"),
      source: "/board.jpg",
    },
    {
      id: "loans",
      label: t("Loan rates", "ಸಾಲದ ದರಗಳು"),
      source: "/loan-rates.jpg",
    },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeReport) || tabs[0];
  const progressRows = annualReport.progress;
  const activeRow =
    progressRows.find((r) => r.year === hoveredYear) || progressRows.at(-1)!;

  const maxDep = Math.max(...progressRows.map((r) => r.deposits));
  const maxProfit = Math.max(...progressRows.map((r) => r.netProfit));
  const maxMembers = Math.max(...progressRows.map((r) => r.members));
  const maxWorking = Math.max(...progressRows.map((r) => r.workingCapital));

  const leadership = annualReport.board.filter((m) => m.tier === "leadership");
  const directors = annualReport.board.filter((m) => m.tier === "director");

  return (
    <dialog
      ref={dialogRef}
      id="report-viewer"
      className="reportModal"
      aria-modal="true"
      aria-labelledby="report-viewer-title"
      aria-describedby="report-viewer-desc"
      onClose={handleClose}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) requestClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="reportModal-head">
        <div>
          <div className="reportModal-eyebrow">
            <span>{annualReport.meta.reportEdition[lang]} · FY 2025–26</span>
            <span className="verifyBadge">
              <ShieldAlert aria-hidden="true" />
              {t("Needs verification", "ಪರಿಶೀಲನೆ ಬಾಕಿ")}
            </span>
          </div>
          <h3 id="report-viewer-title">{currentTab.label}</h3>
          <p id="report-viewer-desc" className="reportModal-sub">
            {annualReport.meta.societyName[lang]}
          </p>
        </div>
        <button
          type="button"
          className="reportModal-close"
          aria-label={t("Close report viewer", "ವರದಿ ವೀಕ್ಷಕ ಮುಚ್ಚಿ")}
          onClick={requestClose}
        >
          <X />
        </button>
      </div>

      <div
        className="reportModal-tabs"
        role="tablist"
        aria-label={t("Annual report sections", "ವಾರ್ಷಿಕ ವರದಿ ವಿಭಾಗಗಳು")}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeReport === tab.id}
            className={activeReport === tab.id ? "active" : ""}
            onClick={() => onSelect(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="reportModal-body" ref={bodyRef}>
        {activeReport === "summary" && (
          <div className="summaryPanel">
            <div className="summaryGrid">
              {annualReport.summary.map((item) => (
                <article
                  key={item.key}
                  className={
                    "summaryTile " + (item.highlight ? "summaryTile-hi" : "")
                  }
                >
                  <span className="summaryLabel">{item.label[lang]}</span>
                  <strong className="summaryValue">
                    <CountUpValue
                      target={item.value}
                      lang={lang}
                      active={activeReport === "summary"}
                    />
                  </strong>
                  <small className="summaryExact">
                    {formatExactINR(item.value)}
                  </small>
                </article>
              ))}
            </div>
            <p className="reportNote">
              {t(
                "Figures transcribed from the 25th Annual Report (FY 2025–26) and pending final society sign-off.",
                "25ನೇ ವಾರ್ಷಿಕ ವರದಿಯ (2025–26) ಅಂಕಿಅಂಶಗಳನ್ನು ಲಿಪ್ಯಂತರಿಸಲಾಗಿದ್ದು, ಸಂಘದ ಅಂತಿಮ ದೃಢೀಕರಣ ಬಾಕಿ ಇದೆ.",
              )}
            </p>
          </div>
        )}

        {activeReport === "history" && (
          <div className="historyPanel">
            <div className="historyToolbar">
              <div className="historyModeBtns">
                <button
                  type="button"
                  aria-pressed={chartMode === "2d"}
                  onClick={() => setChartMode("2d")}
                >
                  <BarChart3 /> {t("2D Chart", "2D ನಕ್ಷೆ")}
                </button>
                <button
                  type="button"
                  aria-pressed={chartMode === "3d"}
                  onClick={() => {
                    setWebglError(false);
                    setChartMode("3d");
                  }}
                >
                  <Box /> {t("3D Growth", "3D ಪ್ರಗತಿ")}
                </button>
              </div>
              {chartMode === "2d" && (
                <div className="historyMetrics">
                  {(
                    [
                      ["depLoans", t("Deposits vs Loans", "ಠೇವಣಿ vs ಸಾಲ")],
                      ["profit", t("Net profit", "ನಿವ್ವಳ ಲಾಭ")],
                      ["members", t("Members", "ಸದಸ್ಯರು")],
                      ["workingCapital", t("Working capital", "ದುಡಿಯುವ ಬಂಡವಾಳ")],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={metric === id}
                      onClick={() => setMetric(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {webglError && (
              <p className="reportNote">
                {t(
                  "3D view is unavailable on this device; showing the 2D chart instead.",
                  "ಈ ಸಾಧನದಲ್ಲಿ 3D ಲಭ್ಯವಿಲ್ಲ; ಬದಲಾಗಿ 2D ನಕ್ಷೆಯನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.",
                )}
              </p>
            )}

            {chartMode === "3d" ? (
              <Growth3D
                lang={lang}
                onFallback={() => {
                  setWebglError(true);
                  setChartMode("2d");
                }}
              />
            ) : (
              <div className="chart2dWrap">
                <div className="chartTooltip" aria-live="polite">
                  <strong>{activeRow.year}</strong>
                  <span>
                    {t("Deposits", "ಠೇವಣಿ")}:{" "}
                    <b>{formatCompactINR(activeRow.deposits, lang)}</b>
                  </span>
                  <span>
                    {t("Loans", "ಸಾಲ")}:{" "}
                    <b>{formatCompactINR(activeRow.loans, lang)}</b>
                  </span>
                  <span>
                    {t("Profit", "ಲಾಭ")}:{" "}
                    <b>{formatCompactINR(activeRow.netProfit, lang)}</b>
                  </span>
                  <span>
                    {t("Members", "ಸದಸ್ಯರು")}:{" "}
                    <b>{activeRow.members.toLocaleString("en-IN")}</b>
                  </span>
                </div>
                <div className="chart2dBars">
                  {progressRows.map((row) => {
                    const isActive = row.year === activeRow.year;
                    const singlePct =
                      metric === "profit"
                        ? (row.netProfit / maxProfit) * 100
                        : metric === "members"
                          ? (row.members / maxMembers) * 100
                          : (row.workingCapital / maxWorking) * 100;
                    return (
                      <button
                        key={row.year}
                        type="button"
                        className={"chartCol " + (isActive ? "is-active" : "")}
                        onMouseEnter={() => setHoveredYear(row.year)}
                        onFocus={() => setHoveredYear(row.year)}
                        onClick={() => setHoveredYear(row.year)}
                        aria-label={`${row.year}: ${t("Deposits", "ಠೇವಣಿ")} ${formatCompactINR(row.deposits, lang)}, ${t("Loans", "ಸಾಲ")} ${formatCompactINR(row.loans, lang)}`}
                      >
                        <span className="chartCol-track">
                          {metric === "depLoans" ? (
                            <>
                              <span
                                className="chartCol-bar bar-dep"
                                style={{
                                  height: `${(row.deposits / maxDep) * 100}%`,
                                }}
                              />
                              <span
                                className="chartCol-bar bar-loan"
                                style={{
                                  height: `${(row.loans / maxDep) * 100}%`,
                                }}
                              />
                            </>
                          ) : (
                            <span
                              className="chartCol-bar bar-dep"
                              style={{ height: `${singlePct}%` }}
                            />
                          )}
                        </span>
                        <span className="chartCol-yr">{row.year.slice(2)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="reportTableWrap">
              <table className="reportTable">
                <caption>
                  {t(
                    "Progress at a glance (FY 2017–18 to 2025–26)",
                    "ಸಂಘದ ಪ್ರಗತಿ ನೋಟ (2017–18 ರಿಂದ 2025–26)",
                  )}
                </caption>
                <thead>
                  <tr>
                    <th>{t("Year", "ವರ್ಷ")}</th>
                    <th>{t("Members", "ಸದಸ್ಯರು")}</th>
                    <th>{t("Share capital", "ಶೇರು ಬಂಡವಾಳ")}</th>
                    <th>{t("Funds", "ನಿಧಿಗಳು")}</th>
                    <th>{t("Deposits", "ಠೇವಣಿಗಳು")}</th>
                    <th>{t("Loans", "ಸಾಲ")}</th>
                    <th>{t("Working capital", "ದುಡಿಯುವ ಬಂಡವಾಳ")}</th>
                    <th>{t("Net profit", "ನಿವ್ವಳ ಲಾಭ")}</th>
                    <th>{t("Audit", "ಆಡಿಟ್")}</th>
                  </tr>
                </thead>
                <tbody>
                  {progressRows.map((row) => (
                    <tr key={row.year}>
                      <td>{row.year}</td>
                      <td>{row.members.toLocaleString("en-IN")}</td>
                      <td>{formatCompactINR(row.shareCapital, lang)}</td>
                      <td>{formatCompactINR(row.funds, lang)}</td>
                      <td>{formatCompactINR(row.deposits, lang)}</td>
                      <td>{formatCompactINR(row.loans, lang)}</td>
                      <td>{formatCompactINR(row.workingCapital, lang)}</td>
                      <td>{formatCompactINR(row.netProfit, lang)}</td>
                      <td>{row.auditClass[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeReport === "board" && (
          <div className="boardPanel">
            <div className="boardLeadGrid">
              {leadership.map((member) => (
                <BoardCard
                  key={member.name[0]}
                  member={member}
                  lang={lang}
                />
              ))}
            </div>
            <h4 className="boardSubHead">
              <Users aria-hidden="true" />{" "}
              {t("Directors (10)", "ನಿರ್ದೇಶಕರು (10)")}
            </h4>
            <div className="boardGrid">
              {directors.map((member) => (
                <BoardCard
                  key={member.name[0]}
                  member={member}
                  lang={lang}
                />
              ))}
            </div>
            <p className="reportNote">
              {t(
                "Initials avatars are displayed until the society approves portrait photographs for public display.",
                "ಸಾರ್ವಜನಿಕ ಪ್ರದರ್ಶನಕ್ಕೆ ಭಾವಚಿತ್ರಗಳನ್ನು ಸಂಘವು ಅನುಮೋದಿಸುವವರೆಗೆ ಅಕ್ಷರ ಚಿಹ್ನೆಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ.",
              )}
            </p>
          </div>
        )}

        {activeReport === "loans" && (
          <div className="loanPanel">
            <div className="rateBars">
              {annualReport.loanRates.map((item) => (
                <div className="rateBarRow" key={item.name[0]}>
                  <div className="rateBarTop">
                    <div>
                      <strong>{item.name[lang]}</strong>
                      <span>{item.description[lang]}</span>
                    </div>
                    <b className="ratePct">{item.rate}%</b>
                  </div>
                  <div className="rateBarTrack" aria-hidden="true">
                    <span
                      style={{
                        width: `${Math.min(100, (item.rate / 18) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="loanFooter">
              <p className="reportNote">
                {t(
                  "Terms and conditions apply. Contact your branch for eligibility, security, and repayment schedules.",
                  "ಷರತ್ತುಗಳು ಅನ್ವಯಿಸುತ್ತವೆ. ಅರ್ಹತೆ, ಭದ್ರತೆ ಮತ್ತು ಮರುಪಾವತಿ ವಿವರಗಳಿಗೆ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
                )}
              </p>
              <button
                type="button"
                className="primary"
                onClick={() => {
                  requestClose();
                  onOpenCalculator();
                }}
              >
                {t("Calculate EMI", "ಇಎಂಐ ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ")} <ArrowRight />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="reportModal-foot">
        <span className="reportSourceTag">
          {t("Source: 25th Annual Report", "ಮೂಲ: 25ನೇ ವಾರ್ಷಿಕ ವರದಿ")}
        </span>
      </div>
    </dialog>
  );
}
