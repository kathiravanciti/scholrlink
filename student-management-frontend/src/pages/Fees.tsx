import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Fees() {
  const [fees, setFees] = useState([]);

  useEffect(() => {
    axios.get('/api/feerecords')
      .then(res => setFees(res.data))
      .catch(err => toast.error("Failed to load fees"));
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Fees</h1>
      <div className="glass-card">
        {fees.length > 0 ? (
           <table className="w-full">
             <thead>
               <tr><th>Student</th><th>Month</th><th>Amount</th><th>Status</th></tr>
             </thead>
             <tbody>
               {fees.map((f: any) => (
                 <tr key={f.id}><td>{f.student?.firstName}</td><td>{f.monthName}</td><td>{f.amount}</td><td>{f.status}</td></tr>
               ))}
             </tbody>
           </table>
        ) : <p className="text-gray-400">No fee records found.</p>}
      </div>
    </div>
  );
}
