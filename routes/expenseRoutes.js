const express = require('express');

const router = express.Router();

const {
    getExpenses,
    addExpense,
    getExpenseById,
    updateExpense,
    deleteExpense,
    getExpenseByCategory,
    deleteExpensesByCategory
} = require('../controllers/expenseController');

router.get('/', getExpenses);
router.post('/', addExpense);
router.delete('/category', deleteExpensesByCategory);
router.get('/:id', getExpenseById);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);


module.exports = router;