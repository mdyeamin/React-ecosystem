import React, { use } from "react";
import SalaryChart from "../SalaryChart/SalaryChart";

const SalaryCharts = ({ salaryPromise }) => {
  const salaryDataRes = use(salaryPromise);
const salaryData = salaryDataRes.data;




  return <>
  
   <h2 className="text-6xl text-center">salary Charts</h2>
   
        <SalaryChart  salaryData={salaryData}/>
    

  </>;
};

export default SalaryCharts;
