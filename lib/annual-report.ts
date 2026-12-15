import type { Language } from "./locale";

export type ReportId = "summary" | "history" | "board" | "loans";
export type VerificationStatus = "needs_verification" | "verified";
export type Bilingual = readonly [en: string, kn: string];

export interface SummaryMetric {
  key:
    | "totalFunds"
    | "workingCapital"
    | "annualTurnover"
    | "totalDeposits"
    | "bankInvestments"
    | "bankBalances"
    | "shareCapital"
    | "loansDisbursed"
    | "netProfit";
  label: Bilingual;
  value: number;
  highlight?: boolean;
  sourcePage: "/summary.jpg";
  status: VerificationStatus;
}

export interface ProgressRow {
  year: string;
  members: number;
  bClassShares: number | null;
  shareCapital: number;
  funds: number;
  deposits: number;
  loans: number;
  workingCapital: number;
  netProfit: number;
  auditClass: Bilingual;
  sourcePage: "/history.jpg";
  status: VerificationStatus;
}

export interface BoardMember {
  tier: "leadership" | "director";
  name: Bilingual;
  role: Bilingual;
  initials: string;
  note?: Bilingual;
  sourcePage: "/board.jpg";
  status: VerificationStatus;
}

export interface ReportLoanRate {
  name: Bilingual;
  rate: number;
  description: Bilingual;
  sourcePage: "/loan-rates.jpg" | "/loan-rates.jpg (prospectus)";
  status: VerificationStatus;
}

export const annualReport = {
  meta: {
    fiscalYear: "2025–26",
    reportEdition: ["25th Annual Report", "25ನೇ ವಾರ್ಷಿಕ ವರದಿ"] as Bilingual,
    societyName: [
      "Shri Veman Co-op. Credit Society Ltd., Mudalagi",
      "ಶ್ರೀ ವೇಮನ್ ಕೋ-ಆಪ್. ಕ್ರೆಡಿಟ್ ಸೊಸಾಯಿಟಿ ಲಿ., ಮೂಡಲಗಿ",
    ] as Bilingual,
  },
  summary: [
    {
      key: "totalDeposits",
      label: ["Total deposits", "ಒಟ್ಟು ಠೇವುಗಳು"],
      value: 1836289010.79,
      highlight: true,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
    {
      key: "loansDisbursed",
      label: ["Loans disbursed", "ಸಾಲ ವಿತರಿಸಿದ್ದು"],
      value: 1142408693.0,
      highlight: true,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
    {
      key: "netProfit",
      label: ["March 2026 profit", "ಮಾರ್ಚ 2026 ರ ಲಾಭ"],
      value: 30630091.55,
      highlight: true,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
    {
      key: "workingCapital",
      label: ["Working capital", "ದುಡಿಯುವ ಬಂಡವಾಳ"],
      value: 2089606746.14,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
    {
      key: "annualTurnover",
      label: ["Annual turnover", "ವಾರ್ಷಿಕ ವಹಿವಾಟು"],
      value: 9461450639.28,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
    {
      key: "totalFunds",
      label: ["Total funds", "ಒಟ್ಟು ನಿಧಿಗಳು"],
      value: 123022193.3,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
    {
      key: "bankInvestments",
      label: ["Deposits in various banks", "ವಿವಿಧ ಬ್ಯಾಂಕುಗಳಲ್ಲಿ ಗುಂತಾಯಿಸಿದ್ದು"],
      value: 781345000.0,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
    {
      key: "bankBalances",
      label: ["Balance in bank accounts", "ವಿವಿಧ ಬ್ಯಾಂಕುಗಳ ಖಾತೆಗಳಲ್ಲಿ"],
      value: 75744412.4,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
    {
      key: "shareCapital",
      label: ["Share capital", "ಶೇರು ಬಂಡವಾಳ"],
      value: 35780400.0,
      sourcePage: "/summary.jpg",
      status: "needs_verification",
    },
  ] satisfies readonly SummaryMetric[],
  progress: [
    {
      year: "2017–18",
      members: 2612,
      bClassShares: null,
      shareCapital: 16700600.0,
      funds: 25873497.79,
      deposits: 480831298.11,
      loans: 285976540.0,
      workingCapital: 563041398.27,
      netProfit: 9445989.8,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
    {
      year: "2018–19",
      members: 2787,
      bClassShares: null,
      shareCapital: 18773500.0,
      funds: 32637497.59,
      deposits: 598868280.41,
      loans: 330530252.0,
      workingCapital: 689113877.1,
      netProfit: 11969597.85,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
    {
      year: "2019–20",
      members: 2984,
      bClassShares: 3,
      shareCapital: 23031400.0,
      funds: 41976272.44,
      deposits: 699576103.41,
      loans: 406391370.0,
      workingCapital: 805240612.21,
      netProfit: 11083811.68,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
    {
      year: "2020–21",
      members: 3106,
      bClassShares: 3,
      shareCapital: 24704900.0,
      funds: 50293757.12,
      deposits: 870085539.43,
      loans: 495478686.0,
      workingCapital: 995755929.27,
      netProfit: 15188780.57,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
    {
      year: "2021–22",
      members: 3249,
      bClassShares: 11,
      shareCapital: 26938000.0,
      funds: 61698907.69,
      deposits: 991086071.64,
      loans: 610570169.08,
      workingCapital: 1142271553.74,
      netProfit: 17213308.3,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
    {
      year: "2022–23",
      members: 3445,
      bClassShares: 12,
      shareCapital: 29619500.0,
      funds: 75105133.99,
      deposits: 1202529264.09,
      loans: 801680259.08,
      workingCapital: 1369838751.97,
      netProfit: 18387057.02,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
    {
      year: "2023–24",
      members: 3650,
      bClassShares: 14,
      shareCapital: 32204800.0,
      funds: 88829400.01,
      deposits: 1449140372.73,
      loans: 912464769.08,
      workingCapital: 1652390587.5,
      netProfit: 22088989.31,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
    {
      year: "2024–25",
      members: 3807,
      bClassShares: 14,
      shareCapital: 33734500.0,
      funds: 105296168.32,
      deposits: 1652262986.28,
      loans: 1036061873.92,
      workingCapital: 1887315626.96,
      netProfit: 22818772.98,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
    {
      year: "2025–26",
      members: 3999,
      bClassShares: 14,
      shareCapital: 35780400.0,
      funds: 123022193.3,
      deposits: 1836289010.79,
      loans: 1142408693.0,
      workingCapital: 2089606746.14,
      netProfit: 30630091.55,
      auditClass: ["A", "ಅ"],
      sourcePage: "/history.jpg",
      status: "needs_verification",
    },
  ] satisfies readonly ProgressRow[],
  board: [
    {
      tier: "leadership",
      name: ["Shri Santosh K. Sonawalkar", "ಶ್ರೀ ಸಂತೋಷ ಕೃ. ಸೋನವಾಲಕರ"],
      role: ["Chairman", "ಅಧ್ಯಕ್ಷರು"],
      initials: "SS",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "leadership",
      name: ["Shri Hanamant R. Pyatigoudar", "ಶ್ರೀ ಹಣಮಂತ ರಂ. ಪ್ಯಾಟಿಗೌಡರ"],
      role: ["Vice Chairman", "ಉಪಾಧ್ಯಕ್ಷರು"],
      initials: "HP",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Shri Vijay A. Sonawalkar", "ಶ್ರೀ ವಿಜಯ ಆ. ಸೋನವಾಲಕರ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "VS",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Shri Pandu H. Sonawalkar", "ಶ್ರೀ ಪಾಂಡು ಹ. ಸೋನವಾಲಕರ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "PS",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Shri Tammanna Y. Revannavar", "ಶ್ರೀ ತಮ್ಮಣ್ಣಾ ಯ. ರೇವಣ್ಣವರ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "TR",
      note: [
        "Glare on surname in photo — verify spelling",
        "ಚಿತ್ರದಲ್ಲಿ ಉಪನಾಮದ ಮೇಲೆ ಬೆಳಕಿದೆ — ಪರಿಶೀಲಿಸಿ",
      ],
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Shri Hanamant R. Dandappanavar", "ಶ್ರೀ ಹಣಮಂತ ರಾ. ದಂಡಪ್ಪನವರ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "HD",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Shri Siddappa D. Pujeri", "ಶ್ರೀ ಸಿದ್ದಪ್ಪ ದೊ.ಹ. ಪೂಜೇರಿ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "SP",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Shri Sachin G. Sonawalkar", "ಶ್ರೀ ಸಚಿನ ಗೋ. ಸೋನವಾಲಕರ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "SG",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Shri Vitthal V. Santi", "ಶ್ರೀ ವಿಠ್ಠಲ ವೆಂ. ಸಂತಿ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "VV",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Smt. Lata V. Sataraddi", "ಶ್ರೀಮತಿ ಲತಾ ವೆಂ. ಸತರಡ್ಡಿ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "LS",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Smt. Laxmibai Y. Mantanavar", "ಶ್ರೀಮತಿ ಲಕ್ಷ್ಮೀಬಾಯಿ ಯ. ಮಂಟನವರ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "LM",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
    {
      tier: "director",
      name: ["Shri Ramappa Y. Hadimani", "ಶ್ರೀ ರಾಮಪ್ಪ ಯ. ಹಾದಿಮನಿ"],
      role: ["Director", "ನಿರ್ದೇಶಕರು"],
      initials: "RH",
      sourcePage: "/board.jpg",
      status: "needs_verification",
    },
  ] satisfies readonly BoardMember[],
  loanRates: [
    {
      name: ["Gold loan", "ಬಂಗಾರ ಸಾಲ"],
      rate: 13,
      description: [
        "Secured gold ornament pledge financing",
        "ಬಂಗಾರದ ಆಭರಣಗಳ ಭದ್ರತಾ ಸಾಲ",
      ],
      sourcePage: "/loan-rates.jpg",
      status: "needs_verification",
    },
    {
      name: ["Vehicle loan", "ವಾಹನ ಸಾಲ"],
      rate: 13.5,
      description: [
        "Two-wheeler and four-wheeler member finance",
        "ದ್ವಿಚಕ್ರ ಮತ್ತು ನಾಲ್ಕು ಚಕ್ರ ವಾಹನ ಸಾಲ",
      ],
      sourcePage: "/loan-rates.jpg",
      status: "needs_verification",
    },
    {
      name: ["Agricultural loan", "ಕೃಷಿ ಸಾಲ"],
      rate: 14,
      description: [
        "Seasonal farm & allied credit (society prospectus)",
        "ಕೃಷಿ ಮತ್ತು ಪೂರಕ ಚಟುವಟಿಕೆ ಸಾಲ (ಮಾಹಿತಿ ಪತ್ರ)",
      ],
      sourcePage: "/loan-rates.jpg (prospectus)",
      status: "needs_verification",
    },
    {
      name: ["Medium-term loan", "ಮಧ್ಯಮಾವಧಿ ಸಾಲ"],
      rate: 14,
      description: [
        "Structured medium-duration member credit",
        "ಮಧ್ಯಮಾವಧಿ ಮರುಪಾವತಿ ಸಾಲ ಯೋಜನೆ",
      ],
      sourcePage: "/loan-rates.jpg",
      status: "needs_verification",
    },
    {
      name: ["Cash credit", "ನಗದು ಪತ್ತಿನ ಸಾಲ"],
      rate: 14,
      description: [
        "Working capital facility for traders & enterprises",
        "ವ್ಯಾಪಾರ ಮತ್ತು ಉದ್ಯಮಗಳಿಗೆ ನಗದು ಪತ್ತಿನ ಸೌಲಭ್ಯ",
      ],
      sourcePage: "/loan-rates.jpg",
      status: "needs_verification",
    },
    {
      name: ["Surety loan", "ಜಾಮೀನು ಸಾಲ"],
      rate: 17,
      description: [
        "Personal credit backed by member surety",
        "ಸದಸ್ಯರ ಜಾಮೀನು ಆಧಾರಿತ ವೈಯಕ್ತಿಕ ಸಾಲ",
      ],
      sourcePage: "/loan-rates.jpg",
      status: "needs_verification",
    },
  ] satisfies readonly ReportLoanRate[],
} as const;

export function formatCompactINR(value: number, lang: Language): string {
  if (value >= 1e7) {
    return "₹" + (value / 1e7).toFixed(2) + (lang ? " ಕೋಟಿ" : " Cr");
  }
  if (value >= 1e5) {
    return "₹" + (value / 1e5).toFixed(2) + (lang ? " ಲಕ್ಷ" : " Lakh");
  }
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

export function formatExactINR(value: number): string {
  return (
    "₹" +
    value.toLocaleString("en-IN", {
      minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
      maximumFractionDigits: 2,
    })
  );
}
