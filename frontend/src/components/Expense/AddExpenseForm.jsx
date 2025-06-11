import React, { useState } from 'react'
import Input from '../inputs/input'
import EmojiPickerPopup from '../EmojiPickerPopup'

export default function AddExpenseForm({onAddExpense}) {
    const [income, setIncome] = useState({
        category:"",
        amount:"",
        date:"",
        icon:"",
    });

     const [submitting, setSubmitting] = useState(false);


      const handleSubmit = async () => {
    setSubmitting(true);
    await onAddExpense(income);
    setSubmitting(false);
  };

  
    const handleChange = (key, value)=> setIncome({...income, [key]: value});

  return (
    <div>
        <EmojiPickerPopup
        icon={income.icon}
        onSelect={(selectedIcon)=> handleChange("icon", selectedIcon)}
        />

        <Input
        value={income.category}
        onChange={({target})=> handleChange("category", target.value)}
        label="Category"
        placeholder="Rent, Groceries, shopping etc."
        type="text"
        />

        <Input
        value={income.amount}
        onChange={({target})=> handleChange("amount", target.value)}
        label="Amount"
        placeholder=""
        type="number"
        />

         <Input
        value={income.date}
        onChange={({target})=> handleChange("date", target.value)}
        label="Date"
        placeholder=""
        type="date"
        />

        <div className='flex justify-end mt-6'>
            <button 
            type='button'
            className={`add-btn add-btn-fill ${submitting ? 'opacity-50 cursor-not-allowed' : ''}`}
           onClick={handleSubmit}
            >
                {submitting ? 'Adding...' : 'Add Expense'}
            </button>
        </div>
    </div>
  )
}
