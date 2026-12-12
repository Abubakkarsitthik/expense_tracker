import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import transactionRoutes from './routes/transactions.js'

const app = express()
app.use(express.json({ limit: '10kb' }))

app.use('/api/transactions', transactionRoutes)
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found.' }))

// One place that turns errors into JSON messages for the frontend
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(' ')
    return res.status(400).json({ message })
  }
  if (err.status && err.status < 500) return res.status(err.status).json({ message: 'Bad request.' })
  console.error(err)
  res.status(500).json({ message: 'Server error. Please try again.' })
})

const { MONGODB_URI, PORT = 5000 } = process.env
if (!MONGODB_URI) {
  console.error('MONGODB_URI is missing. Copy .env.example to .env and add your Atlas connection string.')
  process.exit(1)
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas')
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB:', err.message)
    process.exit(1)
  })
