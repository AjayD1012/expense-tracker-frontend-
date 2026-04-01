import React, { useState } from "react";

const ExpenseForm = () => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();

    const expense = {
      amount,
      description,
      category,
    };

    console.log(expense);
    alert(JSON.stringify(expense));

    setAmount("");
    setDescription("");
    setCategory("");
  };
  return (
    <form onSubmit={handlesubmit}>
      <input
        type="number"
        placeholder="amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        type="text"
        placeholder="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit">Add Expense</button>
    </form>
  );
};

export default ExpenseForm;
