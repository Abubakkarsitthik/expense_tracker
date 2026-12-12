import mongoose from 'mongoose'

export const CATEGORIES = ['Food', 'Travel', 'Shopping', 'Education', 'Bills', 'Entertainment', 'Other']

// The schema describes what one transaction looks like and checks it before saving
const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required.'],
      trim: true,
      minlength: [2, 'Title must be at least 2 characters.'],
      maxlength: [50, 'Title must be at most 50 characters.'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required.'],
      min: [0.01, 'Amount must be above 0.'],
      max: [10000000, 'Amount is too large.'],
      set: (value) => Math.round(value * 100) / 100, // keep 2 decimals
    },
    category: {
      type: String,
      required: [true, 'Category is required.'],
      enum: { values: CATEGORIES, message: 'Choose a valid category.' },
    },
    date: {
      type: String, // stored as YYYY-MM-DD, the same format the form uses
      required: [true, 'Date is required.'],
      match: [/^\d{4}-\d{2}-\d{2}$/, 'Date must look like YYYY-MM-DD.'],
      validate: {
        validator: (value) => !Number.isNaN(new Date(value).getTime()) && value >= '2000-01-01',
        message: 'Enter a valid date from 2000 onwards.',
      },
    },
    type: {
      type: String,
      required: [true, 'Type is required.'],
      enum: { values: ['income', 'expense'], message: 'Type must be income or expense.' },
    },
  },
  {
    timestamps: true,
    toJSON: {
      // MongoDB uses _id; the React app uses id
      transform: (doc, ret) => {
        ret.id = ret._id.toString()
        delete ret._id
        delete ret.__v
        return ret
      },
    },
  }
)

export default mongoose.model('Transaction', transactionSchema)
