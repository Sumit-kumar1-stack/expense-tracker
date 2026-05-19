import { useState, useEffect } from "react";

function ExpenseForm({
  addTransaction,
  editTransaction,
  updateTransaction,
}) {

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {

    if (editTransaction) {
      setText(editTransaction.text);
      setAmount(editTransaction.amount.toString());
    }

  }, [editTransaction]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text === "" || amount === "") {
      alert("Please fill all fields");
      return;
    }

    if (editTransaction) {

      const updatedTransaction = {
        id: editTransaction.id,
        text: text,
        amount: Number(amount),
      };

      updateTransaction(updatedTransaction);

    } else {

      const newTransaction = {
        id: Date.now(),
        text: text,
        amount: Number(amount),
      };

      addTransaction(newTransaction);
    }

    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter description"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button type="submit">
        {
          editTransaction
            ? "Update Transaction"
            : "Add Transaction"
        }
      </button>

    </form>
  );
}

export default ExpenseForm;