export type Product = "fixed" | "savings" | "cumulative" | "loans";
export function estimate(
  kind: Exclude<Product, "savings">,
  amount: number,
  percent: number,
  duration: number,
) {
  if (
    !Number.isInteger(amount) ||
    amount < 1 ||
    amount > 1e9 ||
    !Number.isFinite(percent) ||
    percent < 0 ||
    !(duration > 0) ||
    !Number.isFinite(duration)
  )
    return null;
  if (kind === "loans" && (!Number.isInteger(duration) || duration > 360))
    return null;
  const rate = percent / 100;
  if (kind === "loans") {
    const monthly = rate / 12;
    const total = monthly
      ? (amount * monthly) / (1 - (1 + monthly) ** -duration)
      : amount / duration;
    return { total, interest: total * duration - amount };
  }
  const total =
    kind === "fixed"
      ? amount * (1 + rate * duration)
      : amount * (1 + rate) ** duration;
  return { total, interest: total - amount };
}
