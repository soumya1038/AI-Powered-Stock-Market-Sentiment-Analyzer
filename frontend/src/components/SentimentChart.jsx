import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend);

function SentimentChart({ history }) {
  const labels = history.map((item) => new Date(item.date).toLocaleDateString());
  const values = history.map((item) => Number(item.aggregateScore || 0));

  const data = {
    labels,
    datasets: [
      {
        label: "Sentiment score",
        data: values,
        borderColor: "#047857",
        backgroundColor: "rgba(4, 120, 87, 0.12)",
        pointBackgroundColor: values.map((value) => (value < -0.05 ? "#dc2626" : value > 0.05 ? "#047857" : "#94a3b8")),
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 5,
        tension: 0.35
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        min: -1,
        max: 1,
        grid: { color: "#e2e8f0" },
        ticks: { color: "#64748b" }
      },
      x: {
        grid: { color: "#f1f5f9" },
        ticks: { color: "#64748b" }
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` Score: ${context.parsed.y.toFixed(3)}`
        }
      }
    }
  };

  return (
    <div className="h-[320px]">
      {history.length ? (
        <Line data={data} options={options} />
      ) : (
        <div className="grid h-full place-items-center rounded-md bg-slate-50 text-sm text-muted">
          No sentiment history yet.
        </div>
      )}
    </div>
  );
}

export default SentimentChart;

