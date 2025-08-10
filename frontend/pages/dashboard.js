// pages/dashboard.js
import { useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard({ data }) {
  useEffect(() => {
    console.log("Fetched data:", data);
  }, [data]);

  // Prepare chart data
  const chartData = {
    labels: data.map(d => {
      const date = new Date(d.last_scanned);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }),
    datasets: [
      {
        label: 'Quantity Over Time',
        data: data.map(d => d.quantity),
        borderColor: '#3487f5',
        backgroundColor: 'rgba(52, 135, 245, 0.2)',
        fill: true,
        tension: 0.2
      }
    ]
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Inventory Dashboard</h1>
      {data.length > 0 ? (
        <div className="chart-wrapper">
          <Line data={chartData} />
        </div>
      ) : (
        <p className="no-data">No data available</p>
      )}

      <style jsx>{`
        .dashboard-container {
          max-width: 900px;
          margin: 2rem auto;
          padding: 1.5rem;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          font-family: Arial, sans-serif;
        }
        .dashboard-title {
          text-align: center;
          color: #333;
          margin-bottom: 1.5rem;
          font-size: 1.8rem;
        }
        .chart-wrapper {
          padding: 1rem;
        }
        .no-data {
          text-align: center;
          color: #888;
          font-size: 1.1rem;
        }
      `}</style>
    </div>
  );
}

export async function getServerSideProps() {
  const res = await fetch('http://backend:8000/api/inventory');
  const data = await res.json();
  return { props: { data } };
}
