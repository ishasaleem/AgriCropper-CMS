import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DashboardChart() {
  const data = {
    labels: ["Users", "Crops", "Orders", "Revenue"],
    datasets: [
      {
        label: "Statistics",
        data: [120, 75, 45, 250000],
        backgroundColor: ["#16a34a", "#3b82f6", "#facc15", "#ef4444"],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Platform Statistics" },
    },
  };

  return <Bar data={data} options={options} />;
}
