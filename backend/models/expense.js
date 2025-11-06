const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    icon: { type: String },
    category: { type: String, required: true }, // e.g. food, rent, groceries
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now }, // ✅ capital "D"
  },
  { timestamps: true }
);

// ✅ Correct export syntax
module.exports = mongoose.model("Expense", ExpenseSchema);
