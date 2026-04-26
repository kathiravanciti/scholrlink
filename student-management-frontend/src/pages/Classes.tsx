import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Classes() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    axios.get('/api/classes')
      .then(res => setClasses(res.data))
      .catch(err => toast.error("Failed to load classes"));
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Classes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((c: any) => (
          <div key={c.id} className="glass-card hover:border-blue-500/50 transition">
            <h3 className="text-xl font-bold">{c.className}</h3>
            <p className="text-gray-400 mt-1">Section: {c.section}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-xs font-mono text-gray-500">Room {c.roomNumber}</span>
              <button className="text-blue-400 text-sm hover:underline">View Schedule</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
