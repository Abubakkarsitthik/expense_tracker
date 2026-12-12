export const CATEGORIES = ['Food', 'Travel', 'Shopping', 'Education', 'Bills', 'Entertainment', 'Other']

// Change 'en-IN' and 'INR' to use another currency
export function formatMoney(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)
}

// Today's date as YYYY-MM-DD in the user's own time zone
export function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

// Add in paise (whole numbers) to avoid errors like 0.1 + 0.2
export function sumByType(transactions, type) {
  const paise = transactions
    .filter((t) => t.type === type)
    .reduce((total, t) => total + Math.round(t.amount * 100), 0)
  return paise / 100
}
