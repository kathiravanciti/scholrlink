import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchStudents = () => {
    axios.get('/api/students')
      .then(res => setStudents(res.data))
      .catch(err => toast.error("Failed to load students"));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filtered = students.filter((s: any) => 
    s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Students</h1>
        <input 
          type="text" 
          placeholder="Search students..." 
          className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="glass-card overflow-hidden p-0">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Enrollment</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s: any) => (
              <tr key={s.id} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="p-4">{s.id}</td>
                <td className="p-4">{s.firstName} {s.lastName}</td>
                <td className="p-4 text-gray-400">{s.email}</td>
                <td className="p-4 font-mono">{s.enrollmentNumber}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
