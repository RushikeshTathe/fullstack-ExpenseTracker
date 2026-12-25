const Expense = require('../models/Expense.js');

// GET all expenses
// const getExpenses = async (req, res) => {
//     try {
//         const expenses = await Expense.find();
//         res.status(200).json(expenses);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };


// // GET expenses by category
// const getExpenseByCategory = async (req,res) => {
//     const category = req.query.category;
//     try{
//         const expenses =await Expense.find({category: category});
//         if(!expenses || expenses.length === 0){
//             return res.status(404).json({
//                 message: 'No expenses found in this category'
//             });
//         }
//         res.status(200).json(expenses);
//     }
//     catch (error) {
//         res.status(400).json({ message: error.message });
//     }
// }


// GET all expense with filtering by category and paymentMethod instead of seprate routes
const getExpenses = async (req, res) => {
  try {
    const { category, paymentMethod,
            minamount, maxamount, 
            startDate, endDate,
            page = 1, limit = 10
            } = req.query;

    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (paymentMethod) {
      filter.paymentMethod = paymentMethod;
    }

    // filter by amount range if minamount or maxamount is provided
    if(minamount || maxamount){
        filter.amount = {};
    if(minamount){
      filter.amount.$gte =  Number(minamount);
    }

    if(maxamount){
      filter.amount.$lte =  Number(maxamount);
    }
}

    // filter by date range if startDate or endDate is provided
    if(startDate || endDate){
        filter.date = {};
        if(startDate){
            filter.date.$gte = new Date(startDate);
        }
        if(endDate){
            filter.date.$lte = new Date(endDate);
        }
    }

    //pagination
    const skip =(page-1)* limit;    
    
    const expenses = await Expense.find(filter).skip(skip).limit(limit);

     const totalExpenses = await Expense.countDocuments(filter);
     const totalPages = Math.ceil(totalExpenses / limit);
    return res.status(200).json({
      count: expenses.length,
      page: Number(page),
      limit: Number(limit),
        totalExpenses,
        totalPages,
      expenses
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


// POST expense
const addExpense = async (req, res) => {

    try {
        const { title, amount, category, date, paymentMethod } = req.body;

        // Validate title
        if (!title || typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Valid title is required'
            });
        }

        // Validate amount
        if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({
                message: 'Amount must be a positive number'
            });
        }

        // create expense in mongodb
        const newExpense = await Expense.create({
            title,
            amount,
            category,
            date,
            paymentMethod
        });

        // Send response
        return res.status(201).json({
            message: 'Expense added successfully',
            expense: newExpense
        });

    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// GET expense by ID
const getExpenseById = async (req, res) => {
   
   try{
     const id = req.params.id;
    const expense = await Expense.findById(id);
    if (!expense) {
        return res.status(404).json({
            message: 'Expense not found'
        });
    }
        return res.status(200).json(expense);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// PUT expense
const updateExpense = async (req, res) => {
    try{
    const id = req.params.id;
    const { title,
            amount,
            category,
            date,
            paymentMethod } = req.body;

   

        if (!title || typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
            message: 'Valid title is required'
        });
    }

    if (typeof amount !== 'number' || amount <= 0) {
        return res.status(400).json({
            message: 'Amount must be a positive number'
        });
    }

     const expense = await Expense.findByIdAndUpdate(id, {
        title,
        amount,
        category,
        date,
        paymentMethod
    }, { new: true, runValidators: true });


    if (!expense) {
        return res.status(404).json({
            message: 'Expense not found'
        });
    }

    return res.status(200).json({
        message: 'Expense updated successfully',
        expense: expense
    });
}
catch (error) {
    res.status(400).json({ message: error.message });
}
};


// DELETE expense
const deleteExpense = async (req, res) => {
try{
    const id = req.params.id;

    const expense = await Expense.findByIdAndDelete(id);

    if (!expense) {
        return res.status(404).json({
            message: 'Expense not found'
        });
    }

    return res.status(200).json({
        message: 'Expense deleted successfully'
    });
}
catch (error) {
    res.status(400).json({ message: error.message });   

};
}




const deleteExpensesByCategory = async (req, res) => {
    try {
        const category = req.query.category;

        const result = await Expense.deleteMany({
            category: category
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: 'No expenses found in this category'
            });
        }

        return res.status(200).json({
            message: 'Expenses deleted successfully',
            deletedCount: result.deletedCount
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    getExpenses,
    addExpense,
    getExpenseById,
    updateExpense,
    deleteExpense,
    deleteExpensesByCategory
};