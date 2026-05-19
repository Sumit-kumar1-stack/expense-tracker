function ExpenseItem({
  transaction,
  deleteTransaction,
  editHandler,
}) {

  return (
    <div className="expense-item">

      <div>
        <h4>{transaction.text}</h4>
        <p>₹{transaction.amount}</p>
      </div>

      <div>

        <button
          onClick={() => editHandler(transaction)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTransaction(transaction.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default ExpenseItem;