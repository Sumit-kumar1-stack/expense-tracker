function Balance({ transactions }) {

  const amounts = transactions.map((item) => item.amount);

  const total = amounts
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  return (
    <>
      <div className="balance">
        <h2>Balance: ₹{total}</h2>
      </div>

      <div className="summary">

        <div>
          <h3>Income</h3>
          <p>₹{income}</p>
        </div>

        <div>
          <h3>Expense</h3>
          <p>₹{Math.abs(expense)}</p>
        </div>

      </div>
    </>
  );
}

export default Balance;