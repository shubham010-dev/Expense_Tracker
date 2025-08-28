const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const transactionList = document.getElementById("transaction-list");
const monthlyTotalEl = document.getElementById("monthly-total"); // ✅ new for monthly card
const balanceEl = document.getElementById("balance"); // ✅ ensure balance updates too

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Chart.js setup
const ctx = document.getElementById("expenseChart").getContext("2d");
let expenseChart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: ["#007bff", "#28a745", "#ffc107", "#ff5722"],
    }]
  }
});

// Render Transactions
function renderTransactions() {
  transactionList.innerHTML = "";
  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${t.title} - ₹${t.amount}</span>
      <span class="category">${t.category}</span>
      <button onclick="deleteTransaction(${index})">❌</button>
    `;
    transactionList.appendChild(li);
  });
  updateChart();
  updateBalance();
  updateMonthlyExpenses();
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Add Transaction
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!title || !amount) return;

  // ✅ Save transaction with today's date
  const date = new Date().toISOString();
  transactions.push({ title, amount, category, date });

  renderTransactions();

  titleInput.value = "";
  amountInput.value = "";
});

// Delete Transaction
function deleteTransaction(index) {
  transactions.splice(index, 1);
  renderTransactions();
}

// Update Chart
function updateChart() {
  const categories = {};
  transactions.forEach((t) => {
    categories[t.category] = (categories[t.category] || 0) + t.amount;
  });

  expenseChart.data.labels = Object.keys(categories);
  expenseChart.data.datasets[0].data = Object.values(categories);
  expenseChart.update();
}

// ✅ Update Balance
function updateBalance() {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  balanceEl.textContent = `₹${total}`;
}

// ✅ Update Monthly Expenses
function updateMonthlyExpenses() {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  let monthlyTotal = transactions
    .filter(t => {
      let txDate = new Date(t.date);
      return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
    })
    .reduce((sum, t) => sum + Number(t.amount), 0);

  monthlyTotalEl.textContent = `₹${monthlyTotal}`;
}
const monthSelect = document.getElementById("month-select");
const jsonMonthlyTotalEl = document.getElementById("json-monthly-total");

// Load data.json
// Load data.json with transactions
// Load data.json with transactions and update pie chart
async function loadMonthlyData(year, month) {
  try {
    const response = await fetch("data.json");
    const data = await response.json();

    if (data[year] && data[year][month]) {
      const monthData = data[year][month].transactions || [];

      // ✅ Total
      const total = monthData.reduce((sum, t) => sum + t.amount, 0);
      jsonMonthlyTotalEl.textContent = `₹${total}`;

      // ✅ Transaction list for that month
      transactionList.innerHTML = "";
      if (monthData.length > 0) {
        monthData.forEach((t) => {
          const li = document.createElement("li");
          li.innerHTML = `
            <span>${t.title} - ₹${t.amount}</span>
            <span class="category">${t.category}</span>
          `;
          transactionList.appendChild(li);
        });
      } else {
        transactionList.innerHTML = "<li>No transactions</li>";
      }

      // ✅ Update Pie Chart with month’s categories
      const categories = {};
      monthData.forEach((t) => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });

      expenseChart.data.labels = Object.keys(categories);
      expenseChart.data.datasets[0].data = Object.values(categories);
      expenseChart.update();

    } else {
      // No data for that month
      jsonMonthlyTotalEl.textContent = "₹0";
      transactionList.innerHTML = "<li>No transactions</li>";

      expenseChart.data.labels = [];
      expenseChart.data.datasets[0].data = [];
      expenseChart.update();
    }

  } catch (error) {
    console.error("Error loading JSON data", error);
  }
}



// Event Listener for month select
monthSelect.addEventListener("change", () => {
  const selectedMonth = monthSelect.value;
  const currentYear = new Date().getFullYear();
  loadMonthlyData(currentYear, selectedMonth);
});

// Default load → current month
const currentMonth = new Date().getMonth() + 1;
monthSelect.value = currentMonth;
loadMonthlyData(new Date().getFullYear(), currentMonth);


// Initial render
renderTransactions();
