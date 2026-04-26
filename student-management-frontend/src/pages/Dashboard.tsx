import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState({ totalStudents: 0, activeClasses: 0, facultyCount: 0 });

  useEffect(() => {
    axios.get('/api/dashboard/stats')
      .then(res => setStats(res.data))
      .catch(err => console.error(err));
  }, []);

  const data = [
    { name: 'Jan', students: 400 },
    { name: 'Feb', students: 300 },
    { name: 'Mar', students: 600 },
    { name: 'Apr', students: 800 },
    { name: 'May', students: 500 }
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-white">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="glass-card">
          <h3 className="text-gray-400 text-sm">Total Students</h3>
          <p className="text-3xl font-bold mt-2">{stats.totalStudents}</p>
        </div>
        <div className="glass-card">
          <h3 className="text-gray-400 text-sm">Active Classes</h3>
          <p className="text-3xl font-bold mt-2">{stats.activeClasses}</p>
        </div>
        <div className="glass-card">
          <h3 className="text-gray-400 text-sm">Faculty Members</h3>
          <p className="text-3xl font-bold mt-2">{stats.facultyCount}</p>
        </div>
      </div>

      <div className="glass-card h-96">
        <h3 className="text-xl font-bold mb-4">Enrollment Growth</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '8px' }} />
            <Bar dataKey="students" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
