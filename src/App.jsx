import "./App.css";
import "./index.css";
import NavBar from "./Components/Navbar/NavBar";
import { Suspense } from "react";
import PricingPlans from "./Components/PricingPlans/PricingPlans";
import Recharts from "./Components/Recharts/Recharts";
import SalaryCharts from "./Components/SalaryCharts/SalaryCharts";
import axios from "axios";
const PricingPromise = fetch("pricingPlans.json").then((res) => res.json());
const salaryPromise = axios.get("salaryCharts.json")


function App() {
  return (
    <>
      <nav>
        <NavBar />
      </nav>
      <main>
        <Suspense fallback={<span className="loading loading-ring loading-lg"></span>}>
          <PricingPlans PricingPromise={PricingPromise} />
        </Suspense>
        <Recharts />
        <Suspense
          fallback={<span className="loading loading-ring loading-lg"></span>}
        >
          <SalaryCharts salaryPromise={salaryPromise}/>
        </Suspense>
      </main>
    </>
  );
}

export default App;
