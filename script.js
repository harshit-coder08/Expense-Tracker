const tracker = (()=> {
    const createTransaction = (name, amount, date,type) => {
        return {name, amount, date, type};
    };

    const calculate = (transactions) => {
        let totalExpense = 0;
        let totalIncome = 0;
        for (let i=0;i<transactions.length;i++) {
            if (transactions[i].type === "income") {
                totalIncome += transactions[i]["amount"]

            } else if (transactions[i].type === "expense"){
                totalExpense += transactions[i]["amount"]
            }
        }
        const total = totalIncome-totalExpense;
        return {totalIncome, totalExpense, total}; 
    };

    const filter = (transactions, expenseType) => {
        return transactions.filter(transactions => transactions.type === expenseType);
    };

    const highest = (transactions) => {
        let highestExpense = 0

        for (let i=0; i<transactions.length; i++) {
            if (transactions[i].type === "expense") {
                if (transactions[i].amount > highestExpense) {
                    highestExpense = transactions[i].amount;
                }
            }
        }
        return highestExpense;
    };
    return {createTransaction, calculate, filter,highest};
})();

const transactions = [];

const displayTracker = (() => {
    const form = document.querySelector("#tracker-form");
    const amount = document.querySelector("#amount");
    const date = document.querySelector("#date");
    const name = document.querySelector("#name");
    const type = document.querySelector("#type");

    const income = document.querySelector("#income");
    const expense=document.querySelector("#expense");
    const balance=document.querySelector("#balance");

    const filterType = document.querySelector("#filterType");
    const tableBody = document.querySelector("#transactionBody");

    const highestExpense=document.querySelector("#highestExpense");

    const updateDashboard = () =>{
        const newCalc = tracker.calculate(transactions);
        income.textContent = `₹${newCalc.totalIncome}`;
        expense.textContent = `₹${newCalc.totalExpense}`;
        balance.textContent = `₹${newCalc.total}`;
        highestExpense.textContent = `₹${tracker.highest(transactions)}`
    };

    const renderTransactions = (argument) => {
        tableBody.replaceChildren(); // clears the old rows
        for (let i=0;i<argument.length;i++) {
            const transaction = argument[i];
            const row = document.createElement("tr");
            const values = Object.values(transaction);

            for (let j=0;j<values.length;j++) {
                const cell =document.createElement("td");
                cell.textContent=values[j];
                row.appendChild(cell);
            };
                
            const actionCell = document.createElement("td");
            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.textContent = "Delete";
            deleteBtn.classList.add("delete-btn");

            deleteBtn.addEventListener("click", () =>{
                const index = transactions.indexOf(transaction);
                
                if (index !== -1) {
                    transactions.splice(index,1);
                    updateForm();
                }
            });  
        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);
        tableBody.appendChild(row);
        };
    };

    const filteredTransaction = ()=> {
        const selectedEvent = filterType.value;
        if (selectedEvent === "expense") {
            renderTransactions(tracker.filter(transactions,"expense"));
        } else if (selectedEvent === "income") {
            renderTransactions(tracker.filter(transactions,"income"));
        } else {
            renderTransactions(transactions);
        };
    };
    filterType.addEventListener("change", filteredTransaction);

    const updateForm = () => {
        filteredTransaction();
        updateDashboard();
    }

    form.addEventListener("submit", (event)=> {
        event.preventDefault();
        if (name.value.trim() === "") return;
        const newTransaction = tracker.createTransaction(
            name.value,
            Number(amount.value),
            date.value,
            type.value,
        );
        transactions.push(newTransaction)
        updateForm();
        form.reset();
    });
    updateForm();
})();
