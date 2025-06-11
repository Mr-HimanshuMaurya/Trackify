import moment from "moment";

// Validate Email
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Get Initials from Name
export const getInitials = (name) => {
  if (!name) return "";

  const words = name.trim().split(" ").filter(Boolean); // Split by space, remove empty
  let initials = "";

  for (let i = 0; i < Math.min(words.length, 2); i++) {
    initials += words[i][0];
  }

  return initials.toUpperCase();
};

// Add Thousands Separator
export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(Number(num))) return "";

  const [integerPart, fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : formattedInteger;
};


export const prepareExpenseBarChartData = (data = [])=>{
  const chartData = data.map((item)=>({
    category: item?.category,
    amount: item?.amount,
  }));

  return chartData;
};

export const prepareIncomeBarChartData = (data = [])=>{
  const sortedData = [...data].sort((a,b)=> new Date(a.date)-new Date(b.date));

  const chartData = sortedData.map((item)=>({
    month: moment(item?.data).format("Do MMM"),
    amount: item?.amount,
    source:item?.source,
  }));

  return chartData
}

export const  prepareExpenseLineChartData =(data =[])=>{
  const sortedData = [...data].sort((a,b)=> new Date(a.date)-new Date(b.date));

  const chartData = sortedData.map((item)=>({
    month: moment(item?.data).format("Do MMM"),
    amount: item?.amount,
    category:item?.source,
  }));

  return chartData
}