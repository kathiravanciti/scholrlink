import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Workflows() {
  const [workflows, setWorkflows] = useState([]);

  useEffect(() => {
    axios.get('/api/workflowconfigs')
      .then(res => setWorkflows(res.data))
      .catch(err => toast.error("Failed to load workflows"));
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Workflows</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {workflows.map((w: any) => (
          <div key={w.id} className="glass-card">
            <h3 className="text-xl font-bold">{w.eventName}</h3>
            <p className="text-gray-400 mt-1">{w.description}</p>
            <div className="mt-4 p-2 bg-black/20 rounded font-mono text-xs truncate">
              {w.webhookUrl}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
