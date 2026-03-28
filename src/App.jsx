import "./App.css";
import "./index.css";
import NavBar from "./Components/Navbar/NavBar";
import { Suspense } from "react";
import PricingPlans from "./Components/PricingPlans/PricingPlans";
import Recharts from "./Components/Recharts/Recharts";
const PricingPromise = fetch("pricingPlans.json").then((res) => res.json());

function App() {
  return (
    <>
      <nav>
        <NavBar />
      </nav>
      <main>
        <Suspense>
          <PricingPlans PricingPromise={PricingPromise} />
        </Suspense>
        <Recharts/>
        
      </main>
    </>
  );
}

export default App;
