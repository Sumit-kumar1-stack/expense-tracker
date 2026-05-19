import "./App.css";
import { useState, useEffect } from "react";

import Balance from "./components/Balance";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {

  const [transactions, setTransactions] = useState(() => {

    const savedTransactions = localStorage.getItem("transactions");

    return savedTransactions
      ? JSON.parse(savedTransactions)
      : [
          { id: 1, text: "Salary", amount: 5000 },
          { id: 2, text: "Groceries", amount: -800 },
          { id: 3, text: "Freelance", amount: 1000 },
        ];
  });

  const [editTransaction, setEditTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    const updatedTransactions = transactions.filter(
      (transaction) => transaction.id !== id
    );

    setTransactions(updatedTransactions);
  };

  const updateTransaction = (updatedTransaction) => {

    const updatedTransactions = transactions.map((transaction) =>
      transaction.id === updatedTransaction.id
        ? updatedTransaction
        : transaction
    );

    setTransactions(updatedTransactions);

    setEditTransaction(null);
  };

  const editHandler = (transaction) => {
    setEditTransaction(transaction);
  };

  return (
    <div className="app">

      <h1>Expense Tracker</h1>

      <Balance transactions={transactions} />

      <ExpenseForm
        addTransaction={addTransaction}
        editTransaction={editTransaction}
        updateTransaction={updateTransaction}
      />

      <ExpenseList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
        editHandler={editHandler}
      />

    </div>
  );
}

export default App;