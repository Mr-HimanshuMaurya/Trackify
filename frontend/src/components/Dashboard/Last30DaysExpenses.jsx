import React, { useEffect, useState } from 'react'
import { prepareExpenseBarChartData } from '../../utils/helper';
import CustomBarChart from '../Charts/CustomBarChart';

export default function Last30DaysExpenses({data}) {

const [chartData, setChartData] = useState([]);

    useEffect(()=>{
        const result = prepareExpenseBarChartData(data);
        setChartData(result);

        return()=>{};
    },[data]);
  return (
    <div className='card col-span-1'>
        <div className='flex items-center justify-between '>
            <h5 className='text-lg'>Last 30 Days Expenses</h5>
        </div>
        {data?.length === 0 ? (
          <p className="text-sm text-gray-500 mt-4">No expense found in the last 60 days.</p>
        ) : (

        <CustomBarChart data={chartData}/>

        )}

    </div>
  )
}
