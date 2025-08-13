import React from "react";

const ExpenseList = ({ expenses, onDelete }) => {
  return (
    <div className="bg-white p-4 shadow rounded">
      <h2 className="text-xl font-semibold mb-2">Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses added.</p>
      ) : (
        <ul>
          {expenses.map((exp) => (
            <li key={exp.id} className="flex justify-between items-center border-b py-2">
              <div>
                <p className="font-medium">₹{exp.amount} - {exp.category}</p>
                <p className="text-sm text-gray-500">{exp.date} | {exp.note}</p>
              </div>
              <button onClick={() => onDelete(exp.id)} className="text-red-500">Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;
