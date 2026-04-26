import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Attendance() {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    axios.get('/api/attendances')
      .then(res => setAttendance(res.data))
      .catch(err => toast.error("Failed to load attendance"));
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Attendance</h1>
      <div className="glass-card">
        {attendance.length > 0 ? (
           <table className="w-full">
             <thead>
               <tr><th>Student</th><th>Date</th><th>Status</th></tr>
             </thead>
             <tbody>
               {attendance.map((a: any) => (
                 <tr key={a.id}><td>{a.student?.firstName}</td><td>{a.date}</td><td>{a.status}</td></tr>
               ))}
             </tbody>
           </table>
        ) : <p className="text-gray-400">No attendance records found.</p>}
      </div>
    </div>
  );
}
