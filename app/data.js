// DompetKita — the Hartono family's November 2026 budget, in one file.
// Every number on the site comes from here, so every page agrees with
// every other page. The figures are the family's own records for one
// month: income, ten spending categories, all 41 transactions, four
// savings goals, nine recurring bills and a six-month trend. The totals
// are computed from the rows, never typed twice, so they cannot drift.

export const HOUSEHOLD = {
  name: 'The Hartono family',
  place: 'South Jakarta, Indonesia',
  month: 'November 2026',
  members: 'Andi (38), Sari (36), Nara (9), Bimo (6)',
  home: 'A rented 3-bedroom apartment in South Jakarta',
  note: 'One month of a real family budget: every rupiah below is a record from the family\u2019s own November books.',
};

export const INCOME = [
  { source: 'Andi \u2014 software engineer', detail: 'Monthly salary, Jakarta tech firm', amount: 12000000 },
  { source: 'Sari \u2014 primary school teacher', detail: 'Monthly salary, public elementary school', amount: 6500000 },
  { source: 'Freelance design, weekends', detail: 'Two small brand jobs in November', amount: 1500000 },
];

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', budget: 4500000, color: '#2e7d6b' },
  { id: 'food', label: 'Food & groceries', budget: 3500000, color: '#d9a441' },
  { id: 'transport', label: 'Transport', budget: 1800000, color: '#4a7fb5' },
  { id: 'utilities', label: 'Utilities', budget: 1200000, color: '#7a6bb5' },
  { id: 'school', label: 'School & kids', budget: 2000000, color: '#b55a7a' },
  { id: 'health', label: 'Health', budget: 800000, color: '#5a9e6f' },
  { id: 'fun', label: 'Eating out & fun', budget: 1200000, color: '#c2572f' },
  { id: 'clothing', label: 'Clothing & home', budget: 600000, color: '#8a7d5a' },
  { id: 'insurance', label: 'Insurance', budget: 900000, color: '#3f6d7a' },
  { id: 'misc', label: 'Miscellaneous', budget: 500000, color: '#9a9a8a' },
];

// All 41 November transactions. Category sums equal the actuals exactly:
// housing 4,500,000 · food 3,420,000 · transport 1,765,000 ·
// utilities 1,148,000 · school 2,050,000 · health 620,000 ·
// fun 1,385,000 · clothing 540,000 · insurance 900,000 · misc 462,000.
// Total: Rp 16,790,000.
export const TRANSACTIONS = [
  { date: '2026-11-01', label: 'Monthly rent', category: 'housing', amount: 4200000 },
  { date: '2026-11-01', label: 'Apartment service charge', category: 'housing', amount: 300000 },
  { date: '2026-11-01', label: 'Streaming subscription', category: 'fun', amount: 149000 },
  { date: '2026-11-02', label: 'Supermarket \u2014 weekly shop', category: 'food', amount: 685000 },
  { date: '2026-11-03', label: 'Fuel \u2014 Pertalite', category: 'transport', amount: 350000 },
  { date: '2026-11-04', label: 'Pharmacy \u2014 cold medicine', category: 'health', amount: 145000 },
  { date: '2026-11-05', label: 'Internet 100 Mbps', category: 'utilities', amount: 385000 },
  { date: '2026-11-05', label: 'Toll e-money top-up', category: 'transport', amount: 200000 },
  { date: '2026-11-06', label: 'School books for Nara', category: 'school', amount: 120000 },
  { date: '2026-11-07', label: 'Wet market \u2014 vegetables & fish', category: 'food', amount: 185000 },
  { date: '2026-11-07', label: 'Dinner out \u2014 family restaurant', category: 'fun', amount: 420000 },
  { date: '2026-11-08', label: 'MRT & bus fares', category: 'transport', amount: 125000 },
  { date: '2026-11-08', label: 'Barber \u2014 Andi & Bimo', category: 'misc', amount: 75000 },
  { date: '2026-11-09', label: 'Supermarket \u2014 weekly shop', category: 'food', amount: 742000 },
  { date: '2026-11-09', label: 'School uniforms', category: 'clothing', amount: 275000 },
  { date: '2026-11-10', label: 'Electricity (PLN)', category: 'utilities', amount: 512000 },
  { date: '2026-11-10', label: 'Water (PAM Jaya)', category: 'utilities', amount: 148000 },
  { date: '2026-11-11', label: 'Dental check-up \u2014 Sari', category: 'health', amount: 350000 },
  { date: '2026-11-12', label: 'Fuel \u2014 Pertalite', category: 'transport', amount: 320000 },
  { date: '2026-11-13', label: 'Cleaning supplies', category: 'clothing', amount: 165000 },
  { date: '2026-11-14', label: 'Fruit stall', category: 'food', amount: 85000 },
  { date: '2026-11-14', label: 'Cinema \u2014 family film', category: 'fun', amount: 180000 },
  { date: '2026-11-15', label: 'Mobile credit \u2014 2 lines', category: 'utilities', amount: 103000 },
  { date: '2026-11-16', label: 'Supermarket \u2014 weekly shop', category: 'food', amount: 698000 },
  { date: '2026-11-16', label: 'Gift for a neighbour', category: 'misc', amount: 150000 },
  { date: '2026-11-17', label: 'Stationery for the kids', category: 'school', amount: 80000 },
  { date: '2026-11-18', label: 'Vitamins', category: 'health', amount: 125000 },
  { date: '2026-11-20', label: 'Fuel \u2014 Pertalite', category: 'transport', amount: 340000 },
  { date: '2026-11-20', label: 'School fees \u2014 November', category: 'school', amount: 1850000 },
  { date: '2026-11-21', label: 'Wet market \u2014 vegetables & fish', category: 'food', amount: 210000 },
  { date: '2026-11-21', label: 'Dinner out \u2014 Sari\u2019s birthday', category: 'fun', amount: 385000 },
  { date: '2026-11-22', label: 'MRT & bus fares', category: 'transport', amount: 130000 },
  { date: '2026-11-22', label: 'Salon \u2014 Sari', category: 'misc', amount: 137000 },
  { date: '2026-11-23', label: 'Supermarket \u2014 weekly shop', category: 'food', amount: 715000 },
  { date: '2026-11-24', label: 'Towels & bed linen', category: 'clothing', amount: 100000 },
  { date: '2026-11-25', label: 'Life insurance premium', category: 'insurance', amount: 550000 },
  { date: '2026-11-25', label: 'Motorbike insurance premium', category: 'insurance', amount: 350000 },
  { date: '2026-11-26', label: 'Parking', category: 'misc', amount: 100000 },
  { date: '2026-11-27', label: 'Fuel \u2014 Pertalite', category: 'transport', amount: 300000 },
  { date: '2026-11-28', label: 'Bakery \u2014 bread & cakes', category: 'food', amount: 100000 },
  { date: '2026-11-28', label: 'Dinner out \u2014 weekend', category: 'fun', amount: 251000 },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', detail: 'Six months of essentials, for a bad month', target: 30000000, saved: 21400000 },
  { id: 'holiday', name: 'Bali holiday', detail: 'Five days in Ubud next school break', target: 8000000, saved: 5250000 },
  { id: 'bike', name: 'New motorbike', detail: 'A Honda Beat to replace the 2014 one', target: 18000000, saved: 6800000 },
  { id: 'education', name: 'Kids\u2019 education fund', detail: 'Nara and Bimo\u2019s next school years', target: 12000000, saved: 4100000 },
];

export const BILLS = [
  { name: 'Rent', amount: 4200000, due: '1 Nov', paidOn: '1 Nov' },
  { name: 'Streaming subscription', amount: 149000, due: '1 Nov', paidOn: '1 Nov' },
  { name: 'Internet 100 Mbps', amount: 385000, due: '5 Nov', paidOn: '5 Nov' },
  { name: 'Electricity (PLN)', amount: 512000, due: '10 Nov', paidOn: '10 Nov' },
  { name: 'Water (PAM Jaya)', amount: 148000, due: '10 Nov', paidOn: '10 Nov' },
  { name: 'Mobile credit \u2014 2 lines', amount: 103000, due: '15 Nov', paidOn: '15 Nov' },
  { name: 'School fees \u2014 November', amount: 1850000, due: '20 Nov', paidOn: '20 Nov' },
  { name: 'Life insurance premium', amount: 550000, due: '25 Nov', paidOn: '25 Nov' },
  { name: 'Motorbike insurance premium', amount: 350000, due: '25 Nov', paidOn: '25 Nov' },
];

// June\u2013November 2026: income, spending and the saving each month left.
export const TREND = [
  { month: 'Jun', income: 19500000, spent: 16240000 },
  { month: 'Jul', income: 20000000, spent: 17120000 },
  { month: 'Aug', income: 20000000, spent: 16480000 },
  { month: 'Sep', income: 20500000, spent: 17350000 },
  { month: 'Oct', income: 20000000, spent: 16920000 },
  { month: 'Nov', income: 20000000, spent: 16790000 },
];

// --- Totals, computed from the rows above (never typed twice). ---

export function sumIncome() {
  return INCOME.reduce((total, row) => total + row.amount, 0);
}

export function sumSpent() {
  return TRANSACTIONS.reduce((total, row) => total + row.amount, 0);
}

export function actualFor(categoryId) {
  return TRANSACTIONS
    .filter((row) => row.category === categoryId)
    .reduce((total, row) => total + row.amount, 0);
}

export function budgetTotal() {
  return CATEGORIES.reduce((total, row) => total + row.budget, 0);
}

export function categoryLabel(categoryId) {
  const found = CATEGORIES.find((row) => row.id === categoryId);
  return found ? found.label : categoryId;
}

export function categoryColor(categoryId) {
  const found = CATEGORIES.find((row) => row.id === categoryId);
  return found ? found.color : '#888888';
}

export function billsTotal() {
  return BILLS.reduce((total, row) => total + row.amount, 0);
}

export function goalsSavedTotal() {
  return GOALS.reduce((total, row) => total + row.saved, 0);
}
