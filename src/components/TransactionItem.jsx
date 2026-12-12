import { formatMoney } from '../utils.js'

export default function TransactionItem({ transaction, onDelete }) {
  const { id, title, amount, category, date, type } = transaction
  const niceDate = new Date(`${date}T00:00`).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

  return (
    <li className={type}>
      <div className="info">
        <strong>{title}</strong>
        <small>{category}, {niceDate}</small>
      </div>
      <span className="value">{type === 'income' ? '+' : '−'}{formatMoney(amount)}</span>
      <button className="delete" onClick={() => onDelete(id)} aria-label={`Delete ${title}`}>Delete</button>
    </li>
  )
}
