const Income = require("../models/income");
const Expense = require("../models/expense");
const { isValidObjectId, Types } = require("mongoose");

// Dashboard Data
exports.getDashboardData = async (req, res) => {
  try {
    const userId = req.user.id;
    const userObjectId = new Types.ObjectId(String(userId));

    // 🔹 Fetch total income
    const totalIncome = await Income.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    // 🔹 Fetch total expense
    const totalExpense = await Expense.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    console.log("Total Income & Expense", {
      totalIncome,
      totalExpense,
      userId,
      isValidId: isValidObjectId(userId),
    });

    // 🔹 Get income transactions in the last 60 days
    const last60DaysIncomeTransaction = await Income.find({
      userId,
      date: { $gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
    }).sort({ date: -1 });

    const incomeLast60Days = last60DaysIncomeTransaction.reduce(
      (sum, txn) => sum + txn.amount,
      0
    );

    // 🔹 Get expense transactions in the last 30 days
    const last30DaysExpenseTransaction = await Expense.find({
      userId,
      date: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    }).sort({ date: -1 });

    const expensesLast30Days = last30DaysExpenseTransaction.reduce(
      (sum, txn) => sum + txn.amount,
      0
    );

    // 🔹 Fetch last 5 income + expense transactions
    const lastIncome = (
      await Income.find({ userId }).sort({ date: -1 }).limit(5)
    ).map((txn) => ({ ...txn.toObject(), type: "income" }));

    const lastExpense = (
      await Expense.find({ userId }).sort({ date: -1 }).limit(5)
    ).map((txn) => ({ ...txn.toObject(), type: "expense" }));

    const lastTransaction = [...lastIncome, ...lastExpense].sort(
      (a, b) => b.date - a.date
    );

    // ✅ Final response
    res.json({
      totalBalance:
        (totalIncome[0]?.total || 0) - (totalExpense[0]?.total || 0),
      totalIncome: totalIncome[0]?.total || 0,
      totalExpense: totalExpense[0]?.total || 0,
      last30DaysExpenses: {
        total: expensesLast30Days,
        transactions: last30DaysExpenseTransaction,
      },
      last60DaysIncome: {
        total: incomeLast60Days,
        transactions: last60DaysIncomeTransaction,
      },
      recentTransaction: lastTransaction,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
