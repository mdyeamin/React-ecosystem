import React from "react";

const SalaryChart = ({ data }) => {
  const jobHolders = {
    id: data.id,
    name: data.name,
    age: data.age,
    position: data.position,
    salary: data.salary.salary,
    bonus: data.salary.bonus,
    tips: data.salary.tips,
    promotion: data.salary.promotion,
  };
  const totalSalary =
    jobHolders.salary +
    jobHolders.bonus +
    jobHolders.tips +
    jobHolders.promotion;
  jobHolders.totalSalary = totalSalary;

  console.log(jobHolders);

  return (
<div>

</div>  
);
};

export default SalaryChart;
