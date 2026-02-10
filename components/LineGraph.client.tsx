
import React from 'react';
import { Chart, LinearScale, CategoryScale, PointElement, LineElement } from 'chart.js';

Chart.register(CategoryScale);
Chart.register(LinearScale);
Chart.register(PointElement);
Chart.register(LineElement);

import { Line } from 'react-chartjs-2';

interface LineGraphProps {}

const LineGraph: React.FC<LineGraphProps> = function() {
  const data = {
    labels: ['6/30/2022',	'9/30/2022',	'12/31/2022',	'3/31/2023',	'6/30/2023'],
    datasets: [
      {
        label: 'Trailing P/E Ratio',
        data: [26.81,	24.13,	25.81,	32.03,	36.89],
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  };

  const options = {
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Trailing P/E Ratio',
          color: '#000',
          font: {
            size: 14
          }
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    },
  };

  return (
    <div style={{ width: '600px', height: '400px' }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default LineGraph;