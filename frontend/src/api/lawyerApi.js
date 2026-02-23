import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/lawyer';

export const uploadFile = (formData) => axios.post(`${API_BASE}/upload-and-analyze`, formData);
export const getHistory = (userId) => axios.get(`${API_BASE}/history/${userId}`);
export const sendChat = (data) => axios.post(`${API_BASE}/chat`, data);
export const handleEmergency = (data) => axios.post(`${API_BASE}/emergency-notice`, data);