# 💰 Expense Tracker

A modern **Expense Tracker Web App** built using **HTML, CSS,
JavaScript, and Chart.js**.\
It allows users to **add, view, and delete transactions**, categorize
them, and visualize spending patterns in a **pie chart**.\
Additionally, expenses are stored **monthly (via JSON)** so users can
track and analyze their financial activity month by month.

------------------------------------------------------------------------

## 🚀 Features

✅ **Add Transactions** → Enter title, amount, and category (Food,
Travel, Shopping, Other).\
✅ **Delete Transactions** → Remove unwanted entries.\
✅ **Categorized Tracking** → Every transaction is assigned a category.\
✅ **Pie Chart Visualization** → Built with Chart.js, showing spending
distribution.\
✅ **Monthly Expenses Summary** → Select any month to view transactions,
totals, and category breakdown.\
✅ **LocalStorage Support** → Saves your added transactions locally.\
✅ **JSON Monthly Data** → Preloaded `data.json` stores transactions per
month.\
✅ **Responsive Design** → Works on Desktop, Tablet, and Mobile.

------------------------------------------------------------------------

## 🖼️ Screenshots

### Main Interface

(Add screenshot of home page)

### Monthly Expense Card

(Add screenshot showing dropdown + totals + pie chart)

------------------------------------------------------------------------

## 📂 Project Structure

    📦 Expense-Tracker
    ├── index.html        # Main UI
    ├── style.css         # Styling (responsive + glassmorphism)
    ├── script.js         # Logic (transactions, chart, monthly updates)
    ├── data.json         # Preloaded transactions (monthly)
    └── README.md         # Documentation

------------------------------------------------------------------------

## ⚙️ Installation & Setup

1.  **Clone the repository**

    ``` bash
    git clone https://github.com/<your-username>/expense-tracker.git
    cd expense-tracker
    ```

2.  **Open `index.html` in browser**

    -   No build step needed (pure HTML, CSS, JS).\
    -   Works offline since it uses LocalStorage + JSON data.

------------------------------------------------------------------------

## 📊 How It Works

1.  **Adding a Transaction**
    -   Enter Title, Amount, Category → Click **Add**.\
    -   Transaction is saved in `localStorage` and shown in the list.
2.  **Monthly Expenses (via JSON)**
    -   A dropdown lets you select a month (Jan--Dec).\
    -   Reads from `data.json` → Displays all transactions for that
        month.\
    -   Updates **total amount** + **category pie chart** dynamically.
3.  **Pie Chart**
    -   Shows percentage distribution of spending categories for the
        selected month.\
    -   Built using **Chart.js**.

------------------------------------------------------------------------

## 🛠️ Technologies Used

-   **Frontend:** HTML5, CSS3, Vanilla JavaScript\
-   **Charting:** [Chart.js](https://www.chartjs.org/)\
-   **Storage:** LocalStorage + JSON (`data.json`)\
-   **Design:** Responsive layout, Glassmorphism effects

------------------------------------------------------------------------

## 🔮 Future Enhancements

-   ✅ Merge LocalStorage transactions with `data.json`.\
-   ✅ Export reports to PDF/Excel.\
-   ✅ Add income vs expense tracking.\
-   ✅ Authentication (multi-user support).\
-   ✅ Dark/Light theme toggle.

------------------------------------------------------------------------

## 👨‍💻 Author

-   **Your Name**\
-   GitHub: [@your-username](https://github.com/your-username)\
-   LinkedIn: [your-linkedin](https://linkedin.com/in/your-linkedin)

------------------------------------------------------------------------

## 📜 License

This project is licensed under the **MIT License** -- free to use and
modify.
