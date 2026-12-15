// Each text pair contains English and Kannada. Rates are percentages.
export const society = {
  notice: [
    "Celebrating 25 years of Shri Veman Co-op. Credit Society Ltd.   ✦   Senior citizens earn an additional 0.50% on fixed deposits   ✦   RTGS and NEFT services available",
    "ಶ್ರೀ ವೇಮನ್ ಕೋ-ಆಪ್ ಕ್ರೆಡಿಟ್ ಸೊಸಾಯಿಟಿಯ 25ನೇ ವರ್ಷದ ಸಂಭ್ರಮ   ✦   ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮುದ್ದತ್ತು ಠೇವಣಿಯ ಮೇಲೆ 0.50% ಹೆಚ್ಚುವರಿ ಬಡ್ಡಿ   ✦   ಆರ್‌ಟಿಜಿಎಸ್ ಮತ್ತು ನೆಫ್ಟ್ ಸೇವೆ ಲಭ್ಯ",
  ],
  phone: "9036499541",
  landline: "08334-250355",
  images: ["front.jpg", "palm.jpg", "corner.jpg"],
  // Optional official image paths. Leave empty to show the custom emblem and role list.
  logo: "/logo.png",
  leaders: [],
  branches: [
    ["Mudalagi", "ಮೂಡಲಗಿ", "9036499541"],
    ["Hulakund", "ಹುಲಕುಂದ", "9036499542"],
    ["Ramdurg", "ರಾಮದುರ್ಗ", "9036499543"],
    ["Hosakoti", "ಹೊಸಕೋಟಿ", "9036499545"],
    ["Yadwad", "ಯಾದವಾಡ", "9036499546"],
    ["Mudhol", "ಮುಧೋಳ", "9036499547"],
    ["Jamakhandi", "ಜಮಖಂಡಿ", "9036499548"],
    ["Yaragatti", "ಯರಗಟ್ಟಿ", ""],
    ["Savadatti", "ಸವದತ್ತಿ", "9036499540"],
  ],
  fixed: [
    ["46 days", "46 ದಿನ", 7, 46 / 365],
    ["3 months", "3 ತಿಂಗಳು", 8, 0.25],
    ["6 months", "6 ತಿಂಗಳು", 9, 0.5],
    ["1 year", "1 ವರ್ಷ", 11, 1],
    ["2 years", "2 ವರ್ಷ", 11.5, 2],
  ],
  cumulative: [
    ["1 year", "1 ವರ್ಷ", 10.5, 1],
    ["2 years", "2 ವರ್ಷ", 11.5, 2],
    ["3 years", "3 ವರ್ಷ", 12.5, 3],
  ],
  savings: [
    ["Savings account", "ಉಳಿತಾಯ ಖಾತೆ", 5],
    ["Pigmy account", "ಪಿಗ್ಮಿ ಖಾತೆ", 4],
  ],
  loans: [
    ["Gold loan", "ಬಂಗಾರ ಸಾಲ", 13],
    ["Vehicle loan", "ವಾಹನ ಸಾಲ", 13.5],
    ["Agricultural loan", "ಕೃಷಿ ಸಾಲ", 14],
    ["Medium-term loan", "ಮಧ್ಯಮಾವಧಿ ಸಾಲ", 14],
    ["Cash credit", "ನಗದು ಪತ್ತಿನ ಸಾಲ", 14],
    ["Gold overdraft", "ಬಂಗಾರ ಓವರ್‌ಡ್ರಾಫ್ಟ್", 13],
    ["Surety loan", "ಜಾಮೀನು ಸಾಲ", 17],
  ],
  // Year, members, deposits, loans and profit in rupees
  history: [
    ["2017–18", 2612, 480831298.11, 285976540, 9445989.8],
    ["2018–19", 2787, 598868280.41, 330530252, 11969597.85],
    ["2019–20", 2984, 699576103.41, 406391370, 11083811.68],
    ["2020–21", 3106, 870085539.43, 495478686, 15188780.57],
    ["2021–22", 3249, 991086071.64, 610570169.08, 17213308.3],
    ["2022–23", 3445, 1202529264.09, 801680259.08, 18387057.02],
    ["2023–24", 3650, 1449140372.73, 912464769.08, 22088989.31],
    ["2024–25", 3807, 1652262986.28, 1036061873.92, 22818772.98],
    ["2025–26", 3999, 1836289010.79, 1142408693, 30630091.55],
  ],
} as const;
