'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

const SparkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
    <path d="M12 2v5m0 10v5M4.93 4.93l3.54 3.54m7.06 7.06 3.54 3.54M2 12h5m10 0h5M4.93 19.07l3.54-3.54m7.06-7.06 3.54-3.54" strokeLinecap="round" />
  </svg>
);

const ToolIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
    <path d="M7 7h10v10H7zM9 7V5a3 3 0 0 1 6 0v2M9 17l-3 3M15 17l3 3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BrainIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
    <path d="M9 4a3 3 0 0 0-3 3v1a3 3 0 0 1-3 3v3a3 3 0 0 0 3 3h1a3 3 0 0 1 3 3v1a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3v-1a3 3 0 0 1 3-3h1a3 3 0 0 0 3-3v-3a3 3 0 0 0-3-3h-1a3 3 0 0 1-3-3V7a3 3 0 0 0-3-3h-1Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12h6M12 9v6" strokeLinecap="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
    <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Dashboard() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [request, setRequest] = useState('');
  const [sending, setSending] = useState(false);
  const [expanded, setExpanded] = useState({});

  const fetchLogs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/agent/logs');
      setLogs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const toggleLog = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!request.trim()) return;

    setSending(true);

    try {
      await axios.post('http://localhost:5000/api/agent/run', { userRequest: request.trim() });
      setRequest('');
      await fetchLogs();
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setSending(false);
    }
  };

  const totalRequests = logs.length;
  const successCount = logs.filter((log) => String(log.status).toLowerCase() === 'success').length;
  const successRate = totalRequests ? Math.round((successCount / totalRequests) * 100) : 0;
  const avgResponseTime = totalRequests
    ? Math.round(logs.reduce((total, log) => total + Number(log.executionTimeMs || 0), 0) / totalRequests)
    : 0;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_25%),linear-gradient(135deg,#020617_0%,#0f172a_35%,#111827_100%)] text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_25px_80px_rgba(2,6,23,0.7)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/30">
              <SparkIcon />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cyan-300/80">Agent Monitor</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">AI Agent Audit Dashboard</h1>
            </div>
          </div>

          <p className="text-sm text-slate-300">Real-time agent decision tracking</p>
        </header>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-4 shadow-lg shadow-slate-950/30 transition-transform duration-300 hover:-translate-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">Total requests</p>
            <p className="mt-3 text-3xl font-bold text-white">{totalRequests}</p>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-4 shadow-lg shadow-slate-950/30 transition-transform duration-300 hover:-translate-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">Success rate</p>
            <p className="mt-3 text-3xl font-bold text-emerald-400">{successRate}%</p>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-4 shadow-lg shadow-slate-950/30 transition-transform duration-300 hover:-translate-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">Avg response</p>
            <p className="mt-3 text-3xl font-bold text-sky-400">{avgResponseTime}ms</p>
          </div>
        </div>

        <div className="sticky top-0 z-20 pb-4 pt-2">
          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-slate-900/70 p-3 shadow-[0_18px_50px_rgba(15,23,42,0.6)] backdrop-blur-xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
                <ArrowIcon />
              </div>

              <input
                type="text"
                value={request}
                onChange={(e) => setRequest(e.target.value)}
                placeholder="Describe the task you want the agent to run..."
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-sky-400/70 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                required
              />

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Running...
                  </span>
                ) : (
                  'Send Request'
                )}
              </button>
            </div>
          </form>
        </div>

        {loading ? (
          <div className="mt-6 flex min-h-[240px] items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-900/60">
            <div className="flex items-center gap-3 text-slate-300">
              <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-600 border-t-cyan-400" />
              <span>Syncing agent logs...</span>
            </div>
          </div>
        ) : logs.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-slate-700 bg-slate-900/50 p-8 text-center shadow-lg shadow-slate-950/30">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 text-cyan-300">
              <SparkIcon />
            </div>
            <h2 className="text-xl font-semibold text-white">No agent activity yet</h2>
            <p className="mt-2 text-sm text-slate-400">Start a request above to generate the first audit trail for this session.</p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {logs.map((log, index) => {
              const entryId = log._id || `${log.userRequest}-${index}`;
              const isExpanded = Boolean(expanded[entryId]);
              const isSuccess = String(log.status).toLowerCase() === 'success';
              const reasoningPreview = log.reasoning
                ? log.reasoning.length > 160 && !isExpanded
                  ? `${log.reasoning.slice(0, 160)}...`
                  : log.reasoning
                : 'No reasoning available.';

              return (
                <div
                  key={entryId}
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleLog(entryId)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleLog(entryId);
                    }
                  }}
                  className={`group cursor-pointer rounded-2xl border border-slate-700/80 bg-slate-900/60 p-4 shadow-lg shadow-slate-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/60 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12),0_20px_45px_rgba(14,116,144,0.18)] ${isExpanded ? 'ring-1 ring-sky-500/40' : ''}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">Request</p>
                      <p className="mt-2 text-base font-medium text-slate-100">{log.userRequest}</p>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isSuccess
                          ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30'
                          : 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30'
                      }`}
                    >
                      {isSuccess ? 'Success' : 'Failed'}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-700/80 bg-slate-950/40 p-3">
                      <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                        <ToolIcon />
                        Tool used
                      </div>
                      <p className="mt-2 text-sm text-slate-100">{log.toolUsed || 'N/A'}</p>
                    </div>

                    <div className="rounded-xl border border-slate-700/80 bg-slate-950/40 p-3">
                      <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                        <ClockIcon />
                        Runtime
                      </div>
                      <p className="mt-2 text-sm text-slate-100">{log.executionTimeMs || 0} ms</p>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-slate-700/80 bg-slate-950/40 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                        <BrainIcon />
                        Decision
                      </div>
                      <span className="text-[10px] text-slate-500">{isExpanded ? 'Hide details' : 'Expand'}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-100">{log.decision || 'No decision captured'}</p>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                      <BrainIcon />
                      Reasoning
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{reasoningPreview}</p>
                  </div>

                  <div className="mt-4 rounded-xl border border-slate-700/80 bg-slate-950/60 p-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">Output</p>
                      <span className="text-[10px] text-slate-500">{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                    <pre className="max-h-40 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-slate-950/80 p-3 font-mono text-xs leading-6 text-cyan-100">
                      {log.finalOutput || 'No output returned.'}
                    </pre>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}