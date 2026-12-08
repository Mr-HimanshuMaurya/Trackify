import React from 'react'
import { CustomPieChart } from '../Charts/CustomPieChart';

const COLORS = ["#875CF5", "#FA2C37", "#FF6900"];

export default function FinanceOverview({totalBalance, totalIncome, totalExpense}) {
 
    const balanceData = [
        {name: "Total Balance", amount: totalBalance},
        {name: "Total Expense", amount: totalExpense},
        {name: "Total Income", amount: totalIncome},
    ];
 
    return (
      <div className="card">
        <div className="flex items-center justify-between">
          <h5 className="text-lg">Financial Overview</h5>
        </div>

        {totalBalance === 0 || totalIncome === 0 || totalExpense === 0 ? (
          <p className="text-sm text-gray-500 mt-4">
            Please add Expense & Income for Financial Overview
          </p>
        ) : (
          <CustomPieChart
            data={balanceData}
            label="Total Balance"
            totalAmount={`₹${totalBalance}`}
            colors={COLORS}
            showTextAnchor
          />
        )}
      </div>
    );
}
