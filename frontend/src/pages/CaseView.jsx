import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CaseView = ({ userId }) => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const response = await axios.get(`http://localhost:5000/api/lawyer/history/${userId}`);
      setHistory(response.data.history);
    };
    if (userId) fetchHistory();
  }, [userId]);

  return (
    <div>
      <h1>Case History</h1>
      <ul>
        {history.map((caseItem) => (
          <li key={caseItem.id}>{caseItem.analysis} - {caseItem.created_at}</li>
        ))}
      </ul>
    </div>
  );
};

export default CaseView;