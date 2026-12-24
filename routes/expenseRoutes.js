const express = require('express');

const router = express.Router();

const {
    getExpenses,
    addExpense,
    getExpenseById,
    updateExpense,
    deleteExpense,
    deleteExpensesByCategory
} = require('../controllers/expenseController');

router.get('/', getExpenses);
router.post('/', addExpense);
router.get('/:id', getExpenseById);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);
router.delete('/category/:category', deleteExpensesByCategory);

module.exports = router;