'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [request, setRequest] = useState('');
  const [sending, setSending] = useState(false);

  const fetchLogs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/agent/logs');
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post('http://localhost:5000/api/agent/run', { userRequest: request });
      setRequest('');
      await fetchLogs();
    } catch (err) {
      alert('Error: ' + err.message);
    }
    setSending(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">AI Agent Audit Dashboard</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          placeholder="Ask the agent something..."
          className="flex-1 border rounded px-3 py-2 text-black"
          required
        />
        <button
          type="submit"
          disabled={sending}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {sending ? 'Running...' : 'Send'}
        </button>
      </form>

      {loading ? (
        <p>Loading logs...</p>
      ) : (
        <div className="space-y-4">
          {logs.map((log) => (
            <div key={log._id} className="border rounded p-4">
              <p className="text-sm text-gray-500">{new Date(log.timestamp).toLocaleString()}</p>
              <p className="font-semibold mt-1">Request: {log.userRequest}</p>
              <p className="text-sm mt-1"><b>Tool Used:</b> {log.toolUsed}</p>
              <p className="text-sm"><b>Decision:</b> {log.decision}</p>
              <p className="text-sm"><b>Reasoning:</b> {log.reasoning}</p>
              <p className="text-sm mt-1"><b>Output:</b> {log.finalOutput}</p>
              <p className={`text-xs mt-1 ${log.status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                {log.status} · {log.executionTimeMs}ms
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}