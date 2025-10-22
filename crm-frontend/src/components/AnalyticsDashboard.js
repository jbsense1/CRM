import React, { useState, useEffect } from 'react';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { analyticsService } from '../services/api';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const AnalyticsDashboard = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      const response = await analyticsService.getAnalyticsData();
      setAnalyticsData(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch analytics data');
      console.error('Error fetching analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading analytics...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!analyticsData) {
    return <div>No analytics data available</div>;
  }

  // Prepare data for charts
  const statusDistributionData = {
    labels: Object.keys(analyticsData.statusDistribution),
    datasets: [
      {
        label: 'Customer Status Distribution',
        data: Object.values(analyticsData.statusDistribution),
        backgroundColor: [
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const interactionTypesData = {
    labels: Object.keys(analyticsData.interactionTypes),
    datasets: [
      {
        label: 'Interaction Types',
        data: Object.values(analyticsData.interactionTypes),
        backgroundColor: [
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)',
          'rgba(255, 205, 86, 0.6)',
        ],
        borderColor: [
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
          'rgba(255, 205, 86, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const companiesData = {
    labels: Object.keys(analyticsData.companies),
    datasets: [
      {
        label: 'Customers per Company',
        data: Object.values(analyticsData.companies),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const dealStagesData = {
    labels: Object.keys(analyticsData.dealStages),
    datasets: [
      {
        label: 'Deals by Stage',
        data: Object.values(analyticsData.dealStages),
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const taskStatusData = {
    labels: Object.keys(analyticsData.taskStatus),
    datasets: [
      {
        label: 'Tasks by Status',
        data: Object.values(analyticsData.taskStatus),
        backgroundColor: [
          'rgba(255, 205, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 99, 132, 0.6)',
        ],
        borderColor: [
          'rgba(255, 205, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const campaignPerformanceData = {
    labels: analyticsData.campaignPerformance.map(c => c.name),
    datasets: [
      {
        label: 'Campaign ROI',
        data: analyticsData.campaignPerformance.map(c => c.roi),
        backgroundColor: 'rgba(153, 102, 255, 0.6)',
        borderColor: 'rgba(153, 102, 255, 1)',
        borderWidth: 1,
      },
    ],
  };

  const propertyTypesData = {
    labels: Object.keys(analyticsData.propertyTypes),
    datasets: [
      {
        label: 'Properties by Type',
        data: Object.values(analyticsData.propertyTypes),
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const reservationStatusData = {
    labels: Object.keys(analyticsData.reservationStatus),
    datasets: [
      {
        label: 'Reservations by Status',
        data: Object.values(analyticsData.reservationStatus),
        backgroundColor: [
          'rgba(255, 205, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 99, 132, 0.6)',
        ],
        borderColor: [
          'rgba(255, 205, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const customerIndustriesData = {
    labels: Object.keys(analyticsData.customerIndustries),
    datasets: [
      {
        label: 'Customers by Industry',
        data: Object.values(analyticsData.customerIndustries),
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 205, 86, 0.6)',
          'rgba(255, 159, 64, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 205, 86, 1)',
          'rgba(255, 159, 64, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        font: {
          size: 16
        }
      }
    },
  };

  return (
    <div>
      <h2>CRM Analytics Dashboard</h2>
      
      <div className="summary-cards">
        <div className="customer-card">
          <h3>Total Customers</h3>
          <p className="summary-number">{analyticsData.totalCustomers}</p>
        </div>
        <div className="customer-card">
          <h3>Total Interactions</h3>
          <p className="summary-number">{analyticsData.totalInteractions}</p>
        </div>
        <div className="customer-card">
          <h3>Total Deals</h3>
          <p className="summary-number">{analyticsData.totalDeals}</p>
        </div>
        <div className="customer-card">
          <h3>Total Value</h3>
          <p className="summary-number">${analyticsData.totalDealValue}</p>
        </div>
        <div className="customer-card">
          <h3>Total Properties</h3>
          <p className="summary-number">{analyticsData.totalProperties}</p>
        </div>
        <div className="customer-card">
          <h3>Total Reservations</h3>
          <p className="summary-number">{analyticsData.totalReservations}</p>
        </div>
      </div>

      <div className="chart-container">
        <h3>Customer Status Distribution</h3>
        <Pie data={statusDistributionData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Interaction Types</h3>
        <Bar data={interactionTypesData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Customers per Company</h3>
        <Bar data={companiesData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Deals by Stage</h3>
        <Pie data={dealStagesData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Tasks by Status</h3>
        <Bar data={taskStatusData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Campaign Performance (ROI)</h3>
        <Bar data={campaignPerformanceData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Customers by Industry</h3>
        <Pie data={customerIndustriesData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Properties by Type</h3>
        <Bar data={propertyTypesData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Reservations by Status</h3>
        <Bar data={reservationStatusData} options={options} />
      </div>
    </div>
  );
};

export default AnalyticsDashboard;