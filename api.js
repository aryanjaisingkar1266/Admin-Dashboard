const API_BASE_URL = 'http://localhost:5001/api';

export const fetchStats = async () => {
  const response = await fetch(`${API_BASE_URL}/stats`);
  return response.json();
};

export const fetchMonthlyData = async () => {
  const response = await fetch(`${API_BASE_URL}/monthly-data`);
  return response.json();
};

export const fetchUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/users`);
  return response.json();
};

export const fetchTraffic = async () => {
  const response = await fetch(`${API_BASE_URL}/traffic`);
  return response.json();
};

export const fetchConversion = async () => {
  const response = await fetch(`${API_BASE_URL}/conversion`);
  return response.json();
};
