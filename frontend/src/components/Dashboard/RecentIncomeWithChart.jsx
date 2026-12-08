import React, { useEffect, useState } from "react";
import { CustomPieChart } from "../Charts/CustomPieChart.jsx";
const COLORS = ["#875CF5", "#FA2C37", "#FF6900", "#4f39f6"];

export default function RecentIncomeWithChart({ data, totalIncome }) {
  const [chartData, setChartData] = useState([]);

  const prepareChartData = () => {
    const dataArr = data?.map((item) => ({
      name: item?.source,
      amount: item?.amount,
    }));

    setChartData(dataArr);
  };

  useEffect(() => {
    prepareChartData();

    return () => {};
  }, [data]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Last 60 Days Income</h5>
      </div>
      {data?.length === 0 ? (
        <p className="text-sm text-gray-500 mt-4">
          No income transactions in the last 60 days.
        </p>
      ) : (
        <CustomPieChart
          data={chartData}
          label="Total Income"
          totalAmount={`₹${totalIncome}`}
          showTextAnchor
          colors={COLORS}
        />
      )}
    </div>
  );
}
