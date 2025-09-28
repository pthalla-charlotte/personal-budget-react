import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";


ChartJS.register(ArcElement, Tooltip, Legend);

function BudgetChart({ budget }) {
  const data = {
    labels: budget.map((item) => item.title),
    datasets: [
      {
        label: "Budget",
        data: budget.map((item) => item.budget),
        backgroundColor: [
          "#FF6384", 
          "#36A2EB", 
          "#FFCE56", 
          "#4BC0C0", 
          "#9966FF", 
          "#FF9F40", 
        ],
        borderWidth: 1,
      },
    ],
  };

  return <Pie data={data} />;
}

export default BudgetChart;
