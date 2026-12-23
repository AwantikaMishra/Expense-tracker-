/** @type {{name: string, amount: number, category: string}[]} */
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalAmount = document.getElementById("total-amount");
const filter = document.getElementById("filter-category");

// Add Expense

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("expense-name").value;
    const amount = Number(document.getElementById("expense-amount").value);
    const category = document.getElementById("expense-category").value;

    const expense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();
    updateTotal();

    form.reset();
});

// Save Expenses in Local Storage

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display Expenses and Filter Categories

function displayExpenses() {
    expenseList.innerHTML = "";

    const selected = filter.value;

    filter.innerHTML = '<option value="All">All Categories</option>';

    const categories = [...new Set(
        expenses.map(function(expense) {
            return expense.category;
        })
    )];

    categories.forEach(function(category) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        filter.appendChild(option);
    });

    filter.value = categories.includes(selected) ? selected : "All";

    expenses.forEach(function(expense, index) {

        if (filter.value !== "All" &&
            expense.category !== filter.value) {
            return;
        }

        const item = document.createElement("div");
        item.classList.add("expense-item");

        const name = document.createElement("span");
        name.classList.add("expense-name");
        name.textContent = expense.name;

        const amount = document.createElement("span");
        amount.classList.add("expense-amount");
        amount.textContent = "₹" + expense.amount;

        const category = document.createElement("span");
        category.classList.add("expense-category");
        category.textContent = expense.category;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", function() {
            deleteExpense(index);
        });

        item.appendChild(name);
        item.appendChild(amount);
        item.appendChild(category);
        item.appendChild(deleteButton);

        expenseList.appendChild(item);
    });
}
// Delete Expense

/** @param {number} index */
function deleteExpense(index) {
    expenses.splice(index, 1);

    saveExpenses();
    displayExpenses();
    updateTotal();
}
// Calculate Total Expense

function updateTotal() {
    let total = 0;

    expenses.forEach(function(expense) {
        total += expense.amount;
    });

    totalAmount.textContent = total;
}

// Filter Change Event

filter.addEventListener("change", function() {
    displayExpenses();
});

// Display Saved Expenses on Page Load

displayExpenses();
updateTotal();
