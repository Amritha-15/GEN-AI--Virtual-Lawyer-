import React, { useState } from 'react';
import EmergencyButton from '../components/EmergencyButton';

const Emergency = () => {
  const [userId, setUserId] = useState('');

  return (
    <div>
      <h1>Emergency Legal Notice</h1>
      <input type="text" placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
      <EmergencyButton userId={userId} />
    </div>
  );
};

export default Emergency;