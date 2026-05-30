// Demo data powering the interactive dashboard.

export const CATEGORIES = [
  { name: "Food", color: "#ffb400" },
  { name: "Travel", color: "#ffd24a" },
  { name: "Shopping", color: "#f59e00" },
  { name: "Bills", color: "#d97e00" },
  { name: "Crypto", color: "#a85e00" },
  { name: "Other", color: "#7c5a13" },
];

export const SEED_TRANSACTIONS = [
  { id: 1, title: "Coffee & croissant", category: "Food", amount: 420, type: "expense" },
  { id: 2, title: "Monthly salary", category: "Other", amount: 92000, type: "income" },
  { id: 3, title: "Metro pass", category: "Travel", amount: 1100, type: "expense" },
  { id: 4, title: "Sneakers", category: "Shopping", amount: 4999, type: "expense" },
  { id: 5, title: "Electricity bill", category: "Bills", amount: 2340, type: "expense" },
  { id: 6, title: "ETH top-up", category: "Crypto", amount: 8000, type: "expense" },
  { id: 7, title: "Groceries", category: "Food", amount: 3120, type: "expense" },
  { id: 8, title: "Freelance payout", category: "Other", amount: 15000, type: "income" },
];

// 12-week spend trend for the area chart.
export const SPEND_TREND = [
  { week: "W1", spend: 12400 },
  { week: "W2", spend: 9800 },
  { week: "W3", spend: 15600 },
  { week: "W4", spend: 11200 },
  { week: "W5", spend: 18900 },
  { week: "W6", spend: 14300 },
  { week: "W7", spend: 9700 },
  { week: "W8", spend: 16800 },
  { week: "W9", spend: 13100 },
  { week: "W10", spend: 20400 },
  { week: "W11", spend: 12900 },
  { week: "W12", spend: 17500 },
];

export const BUDGETS = [
  { name: "Food", spent: 3540, cap: 6000 },
  { name: "Travel", spent: 1100, cap: 3000 },
  { name: "Shopping", spent: 4999, cap: 4000 },
  { name: "Bills", spent: 2340, cap: 5000 },
];

export const formatINR = (n) =>
  "₹" + Math.round(n).toLocaleString("en-IN");
