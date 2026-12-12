import { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Dashboard from './components/Dashboard.jsx'
import TransactionForm from './components/TransactionForm.jsx'
import TransactionList from './components/TransactionList.jsx'

const API = '/api/transactions'

// Small helper: calls the server and throws a readable error if something fails
async function request(url, options) {
  let response
  try {
    response = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options })
  } catch {
    throw new Error('Cannot reach the server. Is it running?')
  }
  const data = response.status === 204 ? null : await response.json().catch(() => null)
  if (!response.ok) throw new Error(data?.message || 'Something went wrong.')
  return data
}

export default function App() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load all transactions from the server once, when the app opens
  useEffect(() => {
    request(API)
      .then(setTransactions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  // Throws on failure so the form can show the message
  async function addTransaction(data) {
    const saved = await request(API, { method: 'POST', body: JSON.stringify(data) })
    setTransactions((previous) => [saved, ...previous])
    setError('')
  }

  async function deleteTransaction(id) {
    if (!window.confirm('Delete this transaction?')) return
    try {
      await request(`${API}/${id}`, { method: 'DELETE' })
      setTransactions((previous) => previous.filter((t) => t.id !== id))
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <Navbar />
      <main className="container">
        {error && <p className="banner" role="alert">{error}</p>}
        <Dashboard transactions={transactions} />
        <div className="columns">
          <TransactionForm onAdd={addTransaction} />
          <TransactionList transactions={transactions} loading={loading} onDelete={deleteTransaction} />
        </div>
      </main>
    </>
  )
}
