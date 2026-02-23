import React, { useState } from 'react';
import axios from 'axios';

const EmergencyButton = ({ userId }) => {
  const [notice, setNotice] = useState('');

  const handleEmergency = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/lawyer/emergency-notice', { user_id: userId, notice_text: notice });
      alert('Reply: ' + JSON.stringify(response.data.reply));
    } catch (error) {
      alert('Emergency failed: ' + error.message);
    }
  };

  return (
    <div>
      <textarea value={notice} onChange={(e) => setNotice(e.target.value)} placeholder="Paste legal notice" />
      <button onClick={handleEmergency}>Handle Emergency</button>
    </div>
  );
};

export default EmergencyButton;