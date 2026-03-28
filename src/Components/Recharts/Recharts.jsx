import React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const studentsData = [
  { id: 1, name: "Rahim", math: 35, biology: 40, chemistry: 38, english: 45 }, // low
  { id: 2, name: "Karim", math: 65, biology: 60, chemistry: 68, english: 62 }, // mid
  { id: 3, name: "Sakib", math: 92, biology: 88, chemistry: 90, english: 85 }, // high
  { id: 4, name: "Tamim", math: 50, biology: 48, chemistry: 52, english: 55 }, // mid-low
  { id: 5, name: "Jahid", math: 75, biology: 72, chemistry: 78, english: 74 }, // mid-high
  { id: 6, name: "Nusrat", math: 30, biology: 35, chemistry: 28, english: 10 }, // low
  { id: 7, name: "Mim", math: 96, biology: 94, chemistry: 98, english: 42 }, // high
  { id: 8, name: "Arif", math: 55, biology: 58, chemistry: 60, english: 57 }, // mid
  { id: 9, name: "Rafi", math: 80, biology: 78, chemistry: 82, english: 79 }, // mid-high
  { id: 10, name: "Tania", math: 45, biology: 42, chemistry: 48, english: 50 }, // low-mid
];
const Recharts = () => {
  return (
    <>
      <LineChart
        style={{ width: "800px", height: "500px" }}
        responsive
        data={studentsData}
      >
        <XAxis dataKey={"name"} />
        <CartesianGrid />
        <YAxis />
        <Tooltip />
        <Line dataKey={"math"}></Line>
        <Line dataKey={"chemistry"}></Line>
        <Line dataKey={"biology"}></Line>
        <Line dataKey={"english"}></Line>
      </LineChart>
    </>
  );
};

export default Recharts;
