import ExpenseItem from "./ExpenseItem";

function ExpenseList({
  transactions,
  deleteTransaction,
  editHandler,
}) {

  return (
    <div>

      <h3>Transactions</h3>

      {
        transactions.map((transaction) => (
          <ExpenseItem
            key={transaction.id}
            transaction={transaction}
            deleteTransaction={deleteTransaction}
            editHandler={editHandler}
          />
        ))
      }

    </div>
  );
}

export default ExpenseList;