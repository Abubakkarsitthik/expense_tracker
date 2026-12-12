import { formatMoney, sumByType } from '../utils.js'

export default function Dashboard({ transactions }) {
  // Calculated from the list, so they are always up to date
  const income = sumByType(transactions, 'income')
  const expense = sumByType(transactions, 'expense')
  const balance = (Math.round(income * 100) - Math.round(expense * 100)) / 100
  const spent = income > 0 ? Math.round((expense / income) * 100) : 0

  return (
    <section id="dashboard" className="dashboard">
      <div className="card balance">
        <h2>Total balance</h2>
        <p className="amount">{formatMoney(balance)}</p>
        <div className="meter">
          <div style={{ width: `${Math.min(spent, 100)}%` }} />
        </div>
        <small>
          {income > 0 ? `You have spent ${spent}% of your income` : 'Add income to see how much you have spent'}
        </small>
      </div>
      <div className="card income">
        <h2>Total income</h2>
        <p className="amount">{formatMoney(income)}</p>
      </div>
      <div className="card expense">
        <h2>Total expenses</h2>
        <p className="amount">{formatMoney(expense)}</p>
      </div>
    </section>
  )
}
