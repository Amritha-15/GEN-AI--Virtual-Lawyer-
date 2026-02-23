import React, { useState } from 'react';
import FileUpload from '../components/FileUpload';
import RiskHeatmap from '../components/RiskHeatmap';
import FairnessScore from '../components/FairnessScore';
import LegalChat from '../components/LegalChat';

const Dashboard = () => {
  const [analysis, setAnalysis] = useState(null);
  const [userId, setUserId] = useState('');

  return (
    <div>
      <h1>Virtual Lawyer Dashboard</h1>
      <input type="text" placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
      <FileUpload onAnalysis={setAnalysis} />
      {analysis && (
        <>
          <FairnessScore score={analysis.fairness_score} />
          <RiskHeatmap risks={analysis.risky_clauses} />
        </>
      )}
      <LegalChat userId={userId} />
    </div>
  );
};

export default Dashboard;