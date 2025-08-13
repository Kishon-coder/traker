import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";


const ExpenseForm = ({ onAdd }) => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !date) return;

    onAdd({
      id: uuidv4(),
      amount: parseFloat(amount),
      category,
      date,
      note,
    });

    setAmount("");
    setCategory("Food");
    setDate("");
    setNote("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded mb-4">
      <div className="flex gap-2 mb-2">
        <input type="number" placeholder="Amount" className="input" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="flex gap-2 mb-2">
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Others</option>
        </select>
        <input type="text" placeholder="Note" className="input" value={note} onChange={(e) => setNote(e.target.value)} />
      </div>
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Add Expense</button>
    </form>
  );
};

export default ExpenseForm;
