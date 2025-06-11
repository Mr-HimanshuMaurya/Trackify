import React from 'react'
import{
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";
import CustomTooltip from './CustomTooltip';
import CustomLegend from './CustomLegend';

export const CustomPieChart=({data, label, totalAmount, colors, showTextAnchor,}) => {

  return (
    <ResponsiveContainer width="100%" height={380}>
        <PieChart>
            <Pie
            data={data}
            dataKey="amount"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={130}
            innerRadius={100}
            labelLine={false}
            >
                {data.map((entry, index)=>(
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]}/>
                ))}
            </Pie>
            <Tooltip content={CustomTooltip}/>
            <Legend content={CustomLegend}/>

            {showTextAnchor && (
                <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#333"
                    fontSize="16px"
                >
                    <tspan x="50%" dy={-50} fontSize="14px" fill="#666" fontWeight="500">
                    {label}
                    </tspan>
                    <tspan x="50%" dy="1.2em" fontSize="24px" fontWeight="600" fill="#111">
                    {totalAmount}
                    </tspan>
                </text>
                )}
        </PieChart>
    </ResponsiveContainer>
  )
}
