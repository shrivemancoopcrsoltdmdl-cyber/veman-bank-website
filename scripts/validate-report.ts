import assert from "node:assert/strict";
import { annualReport } from "../lib/annual-report.ts";
import { society } from "../lib/society.ts";

const summaryByKey = Object.fromEntries(
  annualReport.summary.map((item) => [item.key, item]),
);

const latestProgress = annualReport.progress.at(-1);
assert.ok(latestProgress, "Missing latest progress row");
assert.equal(latestProgress.year, "2025–26");

// 1. Summary matches home stats in lib/society.ts
const homeLatest = society.history.at(-1);
assert.ok(homeLatest, "Missing latest society.history row");
assert.equal(homeLatest[0], "2025–26");
assert.equal(latestProgress.members, homeLatest[1], "Members mismatch with home stats");
assert.equal(summaryByKey.totalDeposits.value, homeLatest[2], "Deposits mismatch with home stats");
assert.equal(summaryByKey.loansDisbursed.value, homeLatest[3], "Loans mismatch with home stats");
assert.equal(summaryByKey.netProfit.value, homeLatest[4], "Net profit mismatch with home stats");

// Formatted Cr checks matching home page stats card
assert.equal((summaryByKey.totalDeposits.value / 1e7).toFixed(2), "183.63");
assert.equal((summaryByKey.loansDisbursed.value / 1e7).toFixed(2), "114.24");
assert.equal((summaryByKey.netProfit.value / 1e7).toFixed(2), "3.06");
assert.equal(latestProgress.members, 3999);

// 2. Nine-year table 2025-26 row agrees with Annual Summary across all overlapping fields
assert.equal(latestProgress.shareCapital, summaryByKey.shareCapital.value, "Share capital mismatch");
assert.equal(latestProgress.funds, summaryByKey.totalFunds.value, "Total funds mismatch");
assert.equal(latestProgress.deposits, summaryByKey.totalDeposits.value, "Progress deposits mismatch");
assert.equal(latestProgress.loans, summaryByKey.loansDisbursed.value, "Progress loans mismatch");
assert.equal(latestProgress.workingCapital, summaryByKey.workingCapital.value, "Working capital mismatch");
assert.equal(latestProgress.netProfit, summaryByKey.netProfit.value, "Progress net profit mismatch");

// 3. All 9 rows match society.history
assert.equal(annualReport.progress.length, society.history.length);
annualReport.progress.forEach((row, i) => {
  const hist = society.history[i];
  assert.equal(row.year, hist[0], `Year mismatch at index ${i}`);
  assert.equal(row.members, hist[1], `Members mismatch at ${row.year}`);
  assert.equal(row.deposits, hist[2], `Deposits mismatch at ${row.year}`);
  assert.equal(row.loans, hist[3], `Loans mismatch at ${row.year}`);
  assert.equal(row.netProfit, hist[4], `Profit mismatch at ${row.year}`);
});

// 4. Board structure: Chairman + Vice Chairman + 10 Directors
assert.equal(annualReport.board.length, 12);
assert.equal(annualReport.board.filter((m) => m.tier === "leadership").length, 2);
assert.equal(annualReport.board.filter((m) => m.tier === "director").length, 10);

// 5. Loan rates match society.loans percentages
const societyLoans = new Map<string, number>(
  society.loans.map(([name, , rate]) => [name, rate]),
);
for (const item of annualReport.loanRates) {
  assert.equal(
    item.rate,
    societyLoans.get(item.name[0]),
    `Loan rate mismatch for ${item.name[0]}`,
  );
}

// 6. Every extracted record carries sourcePage and verification status
const allRecords = [
  ...annualReport.summary,
  ...annualReport.progress,
  ...annualReport.board,
  ...annualReport.loanRates,
];
for (const rec of allRecords) {
  assert.ok(rec.sourcePage.startsWith("/"), `Invalid sourcePage: ${rec.sourcePage}`);
  assert.ok(
    rec.status === "needs_verification" || rec.status === "verified",
    `Invalid status: ${rec.status}`,
  );
}

console.log(
  `Annual report validation passed (${allRecords.length} records cross-checked against society.ts and 2025-26 summary).`,
);
