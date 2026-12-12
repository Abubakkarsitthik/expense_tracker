import { useState } from 'react'
import { CATEGORIES, getToday } from '../utils.js'

const emptyForm = () => ({ title: '', amount: '', category: '', date: getToday(), type: 'expense' })

function validate(form) {
  const errors = {}
  const title = form.title.trim()
  const amount = Number(form.amount)

  if (title.length < 2 || title.length > 50) errors.title = 'Enter a title of 2 to 50 characters.'
  if (!/^\d+(\.\d{1,2})?$/.test(form.amount) || amount <= 0 || amount > 10000000)
    errors.amount = 'Enter an amount above 0, up to 1,00,00,000, with at most 2 decimals.'
  if (!CATEGORIES.includes(form.category)) errors.category = 'Choose a category.'
  if (!form.date || form.date < '2000-01-01' || form.date > getToday())
    errors.date = 'Choose a date from 2000 up to today.'
  if (!['income', 'expense'].includes(form.type)) errors.type = 'Choose income or expense.'

  return errors
}

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  async function handleSubmit(event) {
    event.preventDefault() // stop the page from reloading
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSaving(true)
    try {
      await onAdd({ ...form, title: form.title.trim(), amount: Number(form.amount) })
      setForm(emptyForm()) // clear the form only after the server saved it
    } catch (err) {
      setErrors({ server: err.message })
    } finally {
      setSaving(false)
    }
  }

  // Shared props for each input
  const field = (name) => ({ name, value: form[name], onChange: handleChange, 'aria-invalid': !!errors[name] })
  const error = (name) => errors[name] && <span className="error" role="alert">{errors[name]}</span>

  return (
    <section id="add" className="card">
      <h2>Add transaction</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="toggle">
          {['expense', 'income'].map((type) => (
            <label key={type} className={form.type === type ? `active ${type}` : ''}>
              <input type="radio" name="type" value={type} checked={form.type === type} onChange={handleChange} />
              {type === 'income' ? 'Income' : 'Expense'}
            </label>
          ))}
        </div>
        {error('type')}
        <label>Title<input type="text" placeholder="e.g. Bus pass" {...field('title')} />{error('title')}</label>
        <label>Amount (₹)<input type="number" min="0" step="0.01" placeholder="0.00" {...field('amount')} />{error('amount')}</label>
        <label>Category
          <select {...field('category')}>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          {error('category')}
        </label>
        <label>Date<input type="date" min="2000-01-01" max={getToday()} {...field('date')} />{error('date')}</label>
        {error('server')}
        <button className="primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add transaction'}</button>
      </form>
    </section>
  )
}
