import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Faculty() {
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    axios.get('/api/facultymembers')
      .then(res => setFaculty(res.data))
      .catch(err => toast.error("Failed to load faculty"));
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Faculty</h1>
      <div className="glass-card overflow-hidden p-0">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Department</th>
              <th className="p-4">Email</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map((f: any) => (
              <tr key={f.id} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="p-4">{f.firstName} {f.lastName}</td>
                <td className="p-4"><span className="bg-purple-900/30 text-purple-400 px-2 py-1 rounded text-xs">{f.department}</span></td>
                <td className="p-4 text-gray-400">{f.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
