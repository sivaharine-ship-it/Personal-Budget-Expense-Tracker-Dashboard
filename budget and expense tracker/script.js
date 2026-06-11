const budgetForm = document.getElementById('budget-form');
const budgetInput = document.getElementById('budget-input');
const expenseForm = document.getElementById('expense-form');
const expenseTitle = document.getElementById('expense-title');
const expenseAmount = document.getElementById('expense-amount');
const expenseCategory = document.getElementById('expense-category');

const totalBudgetEl = document.getElementById('total-budget');
const totalExpensesEl = document.getElementById('total-expenses');
const remainingBalanceEl = document.getElementById('remaining-balance');
const expenseTableBody = document.getElementById('expense-table-body');

// Variables to hold current data (fetches from localStorage if exists)
let budget = localStorage.getItem('budget') ? parseFloat(localStorage.getItem('budget')) : 0;
let expenses = localStorage.getItem('expenses') ? JSON.parse(localStorage.getItem('expenses')) : [];

// Initial Load UI Call
updateDashboard();

// 1. Budget Form Submit Event
budgetForm.addEventListener('submit', function(e) {
    e.preventDefault();
    budget = parseFloat(budgetInput.value);
    localStorage.setItem('budget', budget); // Save to LocalStorage
    budgetInput.value = '';
    updateDashboard();
});

// 2. Expense Form Submit Event
expenseForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newExpense = {
        id: Date.now(), // Unique ID generation
        title: expenseTitle.value,
        amount: parseFloat(expenseAmount.value),
        category: expenseCategory.value
    };

    expenses.push(newExpense);
    localStorage.setItem('expenses', JSON.stringify(expenses)); // Save updated array
    
    // Clear Form Fields
    expenseTitle.value = '';
    expenseAmount.value = '';
    expenseCategory.value = '';
    
    updateDashboard();
});

// 3. Delete Expense Event Function
function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    updateDashboard();
}

// 4. Update Dashboard Cards and Tables Dynamically
function updateDashboard() {
    // Calculate total expenses spending
    const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = budget - totalSpent;

    // Update Text Values in Top Cards
    totalBudgetEl.innerText = `₹${budget}`;
    totalExpensesEl.innerText = `₹${totalSpent}`;
    remainingBalanceEl.innerText = `₹${balance}`;

    // Alert indicator change color if balance goes negative
    if (balance < 0) {
        remainingBalanceEl.parentElement.style.backgroundColor = '#fce4e4';
        remainingBalanceEl.style.color = '#c0392b';
    } else {
        remainingBalanceEl.parentElement.style.backgroundColor = '#fff';
        remainingBalanceEl.style.color = '#27ae60';
    }

    // Render Table Rows completely from scratch based on array data
    expenseTableBody.innerHTML = '';
    
    if (expenses.length === 0) {
        expenseTableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#999;">No expenses recorded yet.</td></tr>`;
        return;
    }

    expenses.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.title}</td>
            <td><span style="font-size:0.85rem; background:#f1f2f6; padding:4px 8px; border-radius:15px;">${item.category}</span></td>
            <td>₹${item.amount}</td>
            <td><button class="delete-btn" onclick="deleteExpense(${item.id})">Delete</button></td>
        `;
        expenseTableBody.appendChild(row);
    });
}

