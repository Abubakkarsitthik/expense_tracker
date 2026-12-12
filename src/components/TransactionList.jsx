import { useState } from 'react'
import TransactionItem from './TransactionItem.jsx'

const FILTERS = { all: 'All', income: 'Income', expense: 'Expense' }

export default function TransactionList({ transactions, loading, onDelete }) {
  const [filter, setFilter] = useState('all')

  // filter() makes a new array, so sorting it does not change the original
  const visible = transactions
    .filter((t) => filter === 'all' || t.type === filter)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <section id="history" className="card">
      <h2>Transaction history</h2>
      <div className="filters">
        {Object.entries(FILTERS).map(([value, label]) => (
          <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>
      {loading ? (
        <p className="empty">Loading transactions...</p>
      ) : visible.length === 0 ? (
        <p className="empty">No transactions to show. Add one using the form.</p>
      ) : (
        <ul>
          {visible.map((t) => <TransactionItem key={t.id} transaction={t} onDelete={onDelete} />)}
        </ul>
      )}
    </section>
  )
}
