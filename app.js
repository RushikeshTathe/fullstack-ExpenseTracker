const express = require('express');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
const expenseRoutes = require('./routes/expenseRoutes.js');

app.use('/api/expenses', expenseRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Expense Tracker API'
    });
});

module.exports = app;