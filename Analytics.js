import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const Analytics = () => {
  const trafficData = [
    { day: 'Mon', visitors: 4000, pageViews: 24000 },
    { day: 'Tue', visitors: 3000, pageViews: 13980 },
    { day: 'Wed', visitors: 2000, pageViews: 9800 },
    { day: 'Thu', visitors: 2780, pageViews: 39080 },
    { day: 'Fri', visitors: 1890, pageViews: 48000 },
    { day: 'Sat', visitors: 2390, pageViews: 38000 },
    { day: 'Sun', visitors: 3490, pageViews: 43000 },
  ];

  const conversionData = [
    { month: 'Jan', rate: 2.5 },
    { month: 'Feb', rate: 3.2 },
    { month: 'Mar', rate: 2.8 },
    { month: 'Apr', rate: 3.5 },
    { month: 'May', rate: 4.1 },
    { month: 'Jun', rate: 3.9 },
  ];

  const sourceData = [
    { name: 'Organic', value: 45, color: '#3b82f6' },
    { name: 'Direct', value: 25, color: '#10b981' },
    { name: 'Referral', value: 15, color: '#f59e0b' },
    { name: 'Social', value: 10, color: '#ef4444' },
    { name: 'Email', value: 5, color: '#8b5cf6' },
  ];

  const topPages = [
    { page: '/home', views: 45000, bounce: '35%' },
    { page: '/products', views: 32000, bounce: '42%' },
    { page: '/about', views: 28000, bounce: '28%' },
    { page: '/contact', views: 15000, bounce: '55%' },
    { page: '/blog', views: 12000, bounce: '38%' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>

      {/* Traffic Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Traffic Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="visitors" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Page Views</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="pageViews" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Conversion Rate */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Conversion Rate</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={conversionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="rate" stroke="#f59e0b" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Sources */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Traffic Sources</h2>
          <div className="space-y-4">
            {sourceData.map((source) => (
              <div key={source.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{source.name}</span>
                  <span className="text-sm text-gray-500">{source.value}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${source.value}%`,
                      backgroundColor: source.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Pages */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Pages</h2>
          <div className="space-y-3">
            {topPages.map((page, index) => (
              <div key={page.page} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-gray-900">{page.page}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">{page.views.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">Bounce: {page.bounce}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
