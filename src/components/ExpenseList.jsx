import React from "react";

const ExpenseList = () => {
  const expenses = [
    { id: 1, amount: 200, description: "Lunch", category: "Food" },
    { id: 2, amount: 500, description: "Taxi", category: "Travel" },
  ];
  return (
    <div>
      <h1>Expenses</h1>

      {expenses.map((e) => (
        <div key={e.id}>
          {e.amount} - {e.description} ({e.category})
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
