import React from 'react';

const RiskHeatmap = ({ risks }) => {
  return (
    <div>
      <h3>Risk Heatmap</h3>
      <ul>
        {risks.map((risk, idx) => <li key={idx}>{risk}</li>)}
      </ul>
    </div>
  );
};

export default RiskHeatmap;