"use client";
import { useState, useEffect, useRef } from "react";
import { Coins, BookOpen, Landmark, ArrowRight } from "lucide-react";
import { society as d } from "../lib/society";
import { type Language, translator, money } from "../lib/locale";
import { type Product, estimate } from "../lib/finance";

function Rates({ kind, lang }: { kind: Product; lang: Language }) {
  return (
    <table>
      <tbody>
        {d[kind].map((row) => (
          <tr key={row[0]}>
            <td>{row[lang]}</td>
            <td>{row[2]}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default function Products({ lang }: { lang: Language }) {
  const t = translator(lang);
  const labels = {
    fixed: t("Fixed deposits", "ಮುದ್ದತ್ತು ಠೇವಣಿ"),
    cumulative: t("Cumulative deposits", "ಸಂಚಿತ ಠೇವಣಿ"),
    savings: t("Savings", "ಉಳಿತಾಯ"),
    loans: t("Loans", "ಸಾಲಗಳು"),
  };
  const products = Object.keys(labels) as Product[];
  const [kind, setKind] = useState<Product>("fixed");
  const [idx, setIdx] = useState(0),
    [amount, setAmount] = useState("1,00,000"),
    [term, setTerm] = useState("36"),
    [bonus, setBonus] = useState(0);
  const skipNextScroll = useRef(false);
  useEffect(() => {
    function sync() {
      const k = location.hash.slice(1);
      if (
        k === "rates" ||
        k === "loans" ||
        k === "savings" ||
        k === "cumulative"
      ) {
        setKind(k === "rates" ? "fixed" : k);
        setIdx(0);
        if (k !== "rates" && !skipNextScroll.current) {
          document.getElementById("rates")?.scrollIntoView();
        }
      }
      skipNextScroll.current = false;
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const loan = kind === "loans",
    fixed = kind === "fixed";
  const row = d[kind][idx];
  const rawAmount = amount.replace(/[,\s]/g, "");
  const parsedAmount = /^\d+$/.test(rawAmount) ? Number(rawAmount) : NaN;
  const result =
    kind === "savings"
      ? null
      : estimate(
          kind,
          parsedAmount,
          row[2] + (fixed ? bonus : 0),
          loan ? Number(term) : (row[3] ?? 0),
        );
  const info = t(
    "Senior citizens receive an additional 0.50%. Eligible persons with disabilities and ex-service personnel receive an additional 1% on fixed deposits.",
    "ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ 0.50% ಮತ್ತು ಅರ್ಹ ವಿಶೇಷ ಚೇತನರು ಹಾಗೂ ಮಾಜಿ ಸೈನಿಕರಿಗೆ 1% ಹೆಚ್ಚುವರಿ ಬಡ್ಡಿ.",
  );
  const schemes = [
    {
      Icon: Coins,
      title: t("Double scheme", "ಡಬಲ್ ಸ್ಕೀಮ್"),
      copy: t(
        "₹1,00,000 → ₹2,00,000 in 78 months.",
        "78 ತಿಂಗಳಲ್ಲಿ ₹1,00,000 ರಿಂದ ₹2,00,000.",
      ),
    },
    {
      Icon: BookOpen,
      title: t("Children’s scheme", "ಮಕ್ಕಳಿಗಾಗಿ ಯೋಜನೆ"),
      copy: t(
        "For children under 12. ₹10,000 → ₹30,000 in 10 years.",
        "12 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ. 10 ವರ್ಷಗಳಲ್ಲಿ ₹10,000 ರಿಂದ ₹30,000.",
      ),
    },
    {
      Icon: Landmark,
      title: t("Aishwarya Nidhi", "ಐಶ್ವರ್ಯ ನಿಧಿ"),
      copy: t(
        "100 months. Ask a branch about the ₹10,000 and ₹25,000 amounts.",
        "100 ತಿಂಗಳು. ₹10,000 ಮತ್ತು ₹25,000 ಮೊತ್ತಗಳ ವಿವರಗಳಿಗೆ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      ),
    },
  ];
  return (
    <section className="wash relative" id="rates">
      <span
        id="loans"
        className="absolute top-0 scroll-mt-24"
        aria-hidden="true"
      />
      <div className="wrap block">
        <div className="eyebrow">
          <i />
          {t("Member services", "ಸದಸ್ಯರ ಸೇವೆಗಳು")}
        </div>
        <h2>{t("Interest rates & calculators", "ಬಡ್ಡಿ ದರಗಳು ಮತ್ತು ಲೆಕ್ಕಾಚಾರ")}</h2>
        <div className="tabs row">
          {products.map((k) => (
            <button
              key={k}
              data-product={k}
              aria-pressed={kind === k}
              onClick={() => {
                skipNextScroll.current = true;
                setKind(k);
                setIdx(0);
                history.replaceState(
                  history.state,
                  "",
                  k === "fixed" ? "#rates" : "#" + k,
                );
                window.dispatchEvent(new HashChangeEvent("hashchange"));
              }}
            >
              {labels[k]}
            </button>
          ))}
        </div>
        <div className="rateTools">
          <span>
            {t("Rates from the society prospectus", "ಸಂಘದ ಮಾಹಿತಿ ಪತ್ರದ ಬಡ್ಡಿ ದರಗಳು")}
          </span>
          <button onClick={() => window.print()}>
            {t("Print all rates", "ಎಲ್ಲಾ ದರಗಳನ್ನು ಮುದ್ರಿಸಿ")} ↗
          </button>
        </div>
        <div className="grid" id="products">
          <article>
            <h3>{labels[kind]}</h3>
            <Rates kind={kind} lang={lang} />
            {fixed && <p>{info}</p>}
          </article>
          {kind === "savings" ? (
            <article>
              <h3>{t("Savings enquiries", "ಉಳಿತಾಯ ವಿಚಾರಣೆ")}</h3>
              <p>
                {t(
                  "Contact your branch for account opening and Pigmy collection details. RTGS and NEFT are available.",
                  "ಖಾತೆ ತೆರೆಯಲು ಹಾಗೂ ಪಿಗ್ಮಿ ಸಂಗ್ರಹದ ವಿವರಗಳಿಗೆ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ. ಆರ್‌ಟಿಜಿಎಸ್ ಮತ್ತು ನೆಫ್ಟ್ ಸೇವೆ ಲಭ್ಯ.",
                )}
              </p>
              <a className="primary" href="#branches">
                {t("Find a branch", "ಶಾಖೆ ಹುಡುಕಿ")}
              </a>
            </article>
          ) : (
            <article id="calc">
              <h3>
                {loan
                  ? t("EMI calculator", "ಇಎಂಐ ಲೆಕ್ಕಾಚಾರ")
                  : t("Deposit calculator", "ಠೇವಣಿ ಲೆಕ್ಕಾಚಾರ")}
              </h3>
              <label>
                {t("Amount", "ಮೊತ್ತ")}
                <span className="money-input">
                  <span aria-hidden="true">₹</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    id="amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    onBlur={() => {
                      const digits = amount.replace(/[,\s]/g, "");
                      if (
                        /^\d+$/.test(digits) &&
                        Number(digits) >= 1 &&
                        Number(digits) <= 1e9
                      )
                        setAmount(Number(digits).toLocaleString("en-IN"));
                    }}
                  />
                </span>
              </label>
              <label>
                {loan ? t("Loan type", "ಸಾಲದ ವಿಧ") : t("Duration", "ಅವಧಿ")}
                <select
                  id="kind"
                  value={idx}
                  onChange={(e) => setIdx(+e.target.value)}
                >
                  {d[kind].map((r, i) => (
                    <option key={i} value={i}>
                      {r[lang]} · {r[2]}%
                    </option>
                  ))}
                </select>
              </label>
              {loan && (
                <label>
                  {t("Months", "ತಿಂಗಳು")}
                  <input
                    id="term"
                    type="number"
                    min="1"
                    max="360"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                  />
                </label>
              )}
              {fixed && (
                <>
                  <label>
                    <input
                      type="checkbox"
                      id="senior"
                      checked={bonus === 0.5}
                      onChange={(e) => setBonus(e.target.checked ? 0.5 : 0)}
                    />{" "}
                    {t("Senior citizen", "ಹಿರಿಯ ನಾಗರಿಕ")} (+0.50%)
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      id="benefit"
                      checked={bonus === 1}
                      onChange={(e) => setBonus(e.target.checked ? 1 : 0)}
                    />{" "}
                    {t(
                      "Eligible person with disability or ex-service member",
                      "ಅರ್ಹ ವಿಶೇಷ ಚೇತನರು ಅಥವಾ ಮಾಜಿ ಸೈನಿಕರು",
                    )}{" "}
                    (+1%)
                  </label>
                </>
              )}
              <output aria-live="polite">
                {result ? (
                  <>
                    {loan
                      ? t("Monthly EMI", "ಮಾಸಿಕ ಕಂತು")
                      : t("Estimated maturity", "ಅಂದಾಜು ಮೊತ್ತ")}
                    <strong>{money(result.total)}</strong>
                    {t("Interest", "ಬಡ್ಡಿ")} · {money(result.interest)}
                  </>
                ) : (
                  t(
                    "Enter a valid amount and duration.",
                    "ಸರಿಯಾದ ಮೊತ್ತ ಮತ್ತು ಅವಧಿ ನಮೂದಿಸಿ.",
                  )
                )}
              </output>
              <small>
                {loan
                  ? t(
                      "Monthly reducing balance estimate. Actual repayment terms may differ.",
                      "ಮಾಸಿಕ ಇಳಿಕೆ ಶಿಲ್ಕಿನ ಆಧಾರದ ಅಂದಾಜು. ನಿಜವಾದ ಕಂತು ಬದಲಾಗಬಹುದು.",
                    )
                  : fixed
                    ? t(
                        "Simple interest estimate before tax. Confirm payout terms with your branch.",
                        "ತೆರಿಗೆಗೆ ಮುನ್ನ ಸರಳ ಬಡ್ಡಿಯ ಅಂದಾಜು. ಶಾಖೆಯಲ್ಲಿ ವಿವರ ಪಡೆಯಿರಿ.",
                      )
                    : t(
                        "Estimate assuming annual compounding before tax. Confirm with your branch.",
                        "ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿಯ ಆಧಾರದಲ್ಲಿ ತೆರಿಗೆಗೆ ಮುನ್ನ ಅಂದಾಜು. ಶಾಖೆಯಲ್ಲಿ ವಿವರ ಪಡೆಯಿರಿ.",
                      )}
              </small>
              <div className="follow">
                <a href="#branches">
                  {t("Ask a branch", "ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ")} <ArrowRight />
                </a>
              </div>
            </article>
          )}
        </div>
        <h3>{t("Special deposit schemes", "ವಿಶೇಷ ಠೇವಣಿ ಯೋಜನೆಗಳು")}</h3>
        <div className="schemes [&>article]:transition-shadow [&>article:hover]:shadow-lg">
          {schemes.map(({ Icon, title, copy }) => (
            <article key={title}>
              <Icon />
              <h4>{title}</h4>
              {copy}
            </article>
          ))}
        </div>
        <p>
          {t(
            "Terms apply. Contact your branch to confirm eligibility and payout conditions.",
            "ಷರತ್ತುಗಳು ಅನ್ವಯಿಸುತ್ತವೆ. ಅರ್ಹತೆ ಮತ್ತು ಪಾವತಿ ವಿವರಗಳಿಗೆ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
          )}
        </p>
      </div>
      <div id="paper">
        <h3>Shri Veman Co-op. Credit Society Ltd.</h3>
        {products.map((k) => (
          <div key={k}>
            <h3>{labels[k]}</h3>
            <Rates lang={lang} kind={k} />
          </div>
        ))}
        <p>{info}</p>
        <p>
          Mudalagi 591312 · +91 {d.phone} · {d.landline}
        </p>
      </div>
    </section>
  );
}
