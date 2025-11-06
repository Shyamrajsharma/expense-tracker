
const Expense = require("../models/expense");
const xlsx = require("xlsx")


//  add Expense source
exports.addExpense = async (req, res) => {
    const userId = req.user.id;
    try {
        const { icon, category, amount, date } = req.body;


        // validation:check for missing field
        if (!category|| !amount || date) {
            return res.status(400).json({ message: "All fields are required" })
        }
        const newExpense = new Expense({
            userId,
            icon,
            source,
            amount,
            date: new Date(date)
        });
        await newExpense.save();
        res.status(200).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: "server error" })

    }
};

//  get all Expense source
exports.getAllExpense= async (req, res) => {
    const userId = req.user.id;

    try {
        const expense = await Expense.find({ userId }).sort({ date: -1 });
        res.json(expense);
    } catch (error) {
        res.status(500).json({ message: "erver error" });
    }
};

//  download excel sheet
exports.deleteExpense= async (req, res) => {
    try {
        await Income.findByIdAndDelete(req.params.id);
        res.json({ message: "Expense Delete Successfully" })
    } catch (error) {
        res.status(500).json({ message: "server error" })

    }
};


//  delete income source
exports.downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const expense = await Expense.find({ userId }).sort({ data: -1 });

        // prepare data for excel
        const data = income.map((item) => ({
            Category: item.Category,
            Amount: item.amount,
            Date: item.date,

        }));
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws,"Income");
        xlsx.writeFile(wb,"income_detail.xlxs");
        res.download("income_detail.xlxs") 

    }catch{
        res.status(500).json({message:"Server error"})
    }
}

