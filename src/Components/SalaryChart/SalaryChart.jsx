import { Bar, BarChart, Tooltip, XAxis, YAxis } from "recharts";

const SalaryChart = ({ salaryData }) => {
  const chartData = salaryData.map((data) => {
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
    return jobHolders;
  });

  console.log(chartData);

  return (
    <div>
      <BarChart width={"100%"} height={500} data={chartData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip
          contentStyle={{
            backgroundColor: "#1e293b",
            borderRadius: "10px",
            border: "none",
          }}
          labelStyle={{ color: "#fff" }}
          itemStyle={{ color: "#38bdf8" }}
        />
        <Bar dataKey="salary" fill="#82ca9d" stroke="#4caf7a" />
      </BarChart>
    </div>
  );
};

export default SalaryChart;
