
let income = 0;
let expenses = [];

const incomeInput = document.getElementById('monthly-income');
const updateIncomeBtn = document.querySelector('.green-btn');

const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseCategoryInput = document.getElementById('expense-category');
const addExpenseBtn = document.querySelector('.blue-btn');

const totalIncomeDisplay = document.querySelector('.summary-box:nth-child(1) .value');
const totalExpensesDisplay = document.querySelector('.summary-box:nth-child(2) .value');
const remainingDisplay = document.querySelector('.summary-box:nth-child(3) .value');


const searchInput = document.querySelector('.search-input');
const sortSelect = document.querySelector('.sort-select');
const emptyText = document.querySelector('.empty-text');
const expensesBox = document.querySelector('.expenses-box');

function updateSummary() {
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const remaining = income - totalExpenses;

    totalIncomeDisplay.textContent = '$' + income.toFixed(2);
    totalExpensesDisplay.textContent = '$' + totalExpenses.toFixed(2);
    remainingDisplay.textContent = '$' + remaining.toFixed(2);
}

updateIncomeBtn.addEventListener('click', function() {
    const value = parseFloat(incomeInput.value);
    
    if (isNaN(value) || value < 0) {
        alert('Please enter a valid income amount');
        return;
    }
    
    income = value;
    updateSummary();
    incomeInput.value = '';
    alert('Income updated successfully!');
});

addExpenseBtn.addEventListener('click', function() {
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value);
    const category = expenseCategoryInput.value.trim();
    
    if (name === '') {
        alert('Please enter expense name');
        return;
    }
    
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    if (category === '') {
        alert('Please enter a category');
        return;
    }

    const currentTotalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const newTotalExpenses = currentTotalExpenses + amount;
    const newRemaining = income - newTotalExpenses;

    if (newRemaining < 0) {
        alert('Cannot add expense. This expense of $' + amount.toFixed(2) + ' would result in a negative balance. Remaining budget: $' + (income - currentTotalExpenses).toFixed(2));
        return;
    }
    
    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category
    };
    
    expenses.push(expense);
    
    expenseNameInput.value = '';
    expenseAmountInput.value = '';
    expenseCategoryInput.value = '';
    
    updateSummary();
    displayExpenses();
});

function displayExpenses() {
    // Get search and sort values
    const searchTerm = searchInput.value.toLowerCase();
    const sortValue = sortSelect.value;

    let filteredExpenses = expenses.filter(function(expense) {
        return expense.name.toLowerCase().includes(searchTerm) || 
               expense.category.toLowerCase().includes(searchTerm);
    });

    if (sortValue === 'name-asc') {
        filteredExpenses.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });
    } else if (sortValue === 'name-desc') {
        filteredExpenses.sort(function(a, b) {
            return b.name.localeCompare(a.name);
        });
    } else if (sortValue === 'amount-low') {
        filteredExpenses.sort(function(a, b) {
            return a.amount - b.amount;
        });
    } else if (sortValue === 'amount-high') {
        filteredExpenses.sort(function(a, b) {
            return b.amount - a.amount;
        });
    }

    const existingList = document.querySelector('.expense-list');
    if (existingList) {
        existingList.remove();
    }

    if (filteredExpenses.length === 0) {
        emptyText.style.display = 'block';
    } else {
        emptyText.style.display = 'none';
    }
 
    const expenseList = document.createElement('div');
    expenseList.className = 'expense-list';
    
    filteredExpenses.forEach(function(expense) {
        const expenseItem = document.createElement('div');
        expenseItem.className = 'expense-item';
        
        expenseItem.innerHTML = 
            '<div class="expense-info">' +
                '<h4>' + expense.name + '</h4>' +
                '<p>' + expense.category + '</p>' +
            '</div>' +
            '<div class="expense-actions">' +
                '<span class="expense-amount">$' + expense.amount.toFixed(2) + '</span>' +
                '<button class="delete-btn" data-id="' + expense.id + '">Delete</button>' +
            '</div>';
        
        expenseList.appendChild(expenseItem);
    });
    
    expensesBox.appendChild(expenseList);

    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            deleteExpense(id);
        });
    });
}

function deleteExpense(id) {
    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });
    
    updateSummary();
    displayExpenses();
}

searchInput.addEventListener('input', function() {
    displayExpenses();
});

sortSelect.addEventListener('change', function() {
    displayExpenses();
});

updateSummary();
