export type Language = 0 | 1;
export function translator(lang: Language) {
  return (en: string, kn: string) => (lang ? kn : en);
}
export function money(n: number) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}
