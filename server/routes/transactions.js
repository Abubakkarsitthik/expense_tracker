import { Router } from 'express'
import mongoose from 'mongoose'
import Transaction from '../models/Transaction.js'

const router = Router()

// GET /api/transactions : list everything, newest first
router.get('/', async (req, res, next) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1, createdAt: -1 })
    res.json(transactions)
  } catch (err) {
    next(err)
  }
})

// POST /api/transactions : add one
router.post('/', async (req, res, next) => {
  try {
    // Pick only the allowed fields so nothing unexpected gets saved
    const { title, amount, category, date, type } = req.body
    const transaction = await Transaction.create({ title, amount, category, date, type })
    res.status(201).json(transaction)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/transactions/:id : remove one
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid transaction id.' })
    }
    const deleted = await Transaction.findByIdAndDelete(req.params.id)
    if (!deleted) return res.status(404).json({ message: 'Transaction not found.' })
    res.status(204).end()
  } catch (err) {
    next(err)
  }
})

export default router
