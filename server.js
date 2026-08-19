const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
const dashboardStats = {
  totalUsers: 12345,
  revenue: 45678,
  orders: 1234,
  growth: 23
};

const monthlyData = [
  { month: 'Jan', users: 400, revenue: 2400 },
  { month: 'Feb', users: 300, revenue: 1398 },
  { month: 'Mar', users: 200, revenue: 9800 },
  { month: 'Apr', users: 278, revenue: 3908 },
  { month: 'May', users: 189, revenue: 4800 },
  { month: 'Jun', users: 239, revenue: 3800 }
];

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', joined: 'Jan 15, 2024' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active', joined: 'Feb 20, 2024' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive', joined: 'Mar 10, 2024' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Editor', status: 'Active', joined: 'Apr 5, 2024' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Active', joined: 'May 12, 2024' },
  { id: 6, name: 'Diana Lee', email: 'diana@example.com', role: 'User', status: 'Pending', joined: 'Jun 1, 2024' },
  { id: 7, name: 'Edward Miller', email: 'edward@example.com', role: 'User', status: 'Active', joined: 'Jun 15, 2024' },
  { id: 8, name: 'Fiona Davis', email: 'fiona@example.com', role: 'Editor', status: 'Inactive', joined: 'Jun 20, 2024' }
];

const trafficData = [
  { day: 'Mon', visitors: 4000, pageViews: 24000 },
  { day: 'Tue', visitors: 3000, pageViews: 13980 },
  { day: 'Wed', visitors: 2000, pageViews: 9800 },
  { day: 'Thu', visitors: 2780, pageViews: 39080 },
  { day: 'Fri', visitors: 1890, pageViews: 48000 },
  { day: 'Sat', visitors: 2390, pageViews: 38000 },
  { day: 'Sun', visitors: 3490, pageViews: 43000 }
];

const conversionData = [
  { month: 'Jan', rate: 2.5 },
  { month: 'Feb', rate: 3.2 },
  { month: 'Mar', rate: 2.8 },
  { month: 'Apr', rate: 3.5 },
  { month: 'May', rate: 4.1 },
  { month: 'Jun', rate: 3.9 }
];

// Routes
app.get('/api/stats', (req, res) => {
  res.json(dashboardStats);
});

app.get('/api/monthly-data', (req, res) => {
  res.json(monthlyData);
});

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/traffic', (req, res) => {
  res.json(trafficData);
});

app.get('/api/conversion', (req, res) => {
  res.json(conversionData);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
