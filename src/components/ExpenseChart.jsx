import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ expenses }) => {
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: "Expense by Category",
        data: Object.values(categoryTotals),
        backgroundColor: ["#f87171", "#60a5fa", "#fbbf24", "#34d399"],
      },
    ],
  };

  return (
    <div className="bg-white p-4 shadow rounded mb-4">
      <h2 className="text-xl font-semibold mb-2">Expense Chart</h2>
      <Pie data={data} />
    </div>
  );
};

export default ExpenseChart;
