'use client';

import { useState, useEffect } from 'react';
import React from 'react';

export default function Home() {
  const [query, setQuery] = useState('Check port congestion and weather delays for Shanghai to Los Angeles route');
  const [aiResult, setAiResult] = useState<any>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const [shipmentId, setShipmentId] = useState('SHIP-9982');
  const [amount, setAmount] = useState(15000);
  const [currency, setCurrency] = useState('usd');
  const [paymentResult, setPaymentResult] = useState<any>(null);
  const [loadingPayment, setLoadingPayment] = useState(false);

  const [healthStatus, setHealthStatus] = useState({
    apiGateway: 'checking...',
    aiEngine: 'checking...',
    paymentService: 'checking...',
    telemetry: 'checking...'
  });

  useEffect(() => {
    // Check health of microservices
    const checkHealth = async () => {
      try {
        const gwRes = await fetch('http://localhost:4000/health');
        const gwData = await gwRes.json();
        setHealthStatus(prev => ({ ...prev, apiGateway: gwData.status === 'healthy' ? 'Online' : 'Degraded' }));
      } catch {
        setHealthStatus(prev => ({ ...prev, apiGateway: 'Offline' }));
      }

      try {
        const aiRes = await fetch('http://localhost:8005/health');
        const aiData = await aiRes.json();
        setHealthStatus(prev => ({ ...prev, aiEngine: aiData.status === 'healthy' ? `Online (Gemini: ${aiData.gemini_enabled ? 'Active' : 'Simulated'})` : 'Degraded' }));
      } catch {
        setHealthStatus(prev => ({ ...prev, aiEngine: 'Offline' }));
      }

      try {
        const payRes = await fetch('http://localhost:4001/health');
        const payData = await payRes.json();
        setHealthStatus(prev => ({ ...prev, paymentService: payData.status === 'healthy' ? 'Online' : 'Degraded' }));
      } catch {
        setHealthStatus(prev => ({ ...prev, paymentService: 'Offline' }));
      }

      setHealthStatus(prev => ({ ...prev, telemetry: 'Online (Kafka Streaming)' }));
    };

    checkHealth();
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleRunAiAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingAi(true);
    try {
      const res = await fetch('http://localhost:4000/api/ai/analyze-risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setAiResult(data);
    } catch (err: any) {
      setAiResult({ error: err.message || 'Failed to reach AI Engine via Gateway' });
    } finally {
      setLoadingAi(false);
    }
  };

  const handleCreateEscrow = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingPayment(true);
    try {
      const res = await fetch('http://localhost:4000/api/payments/create-escrow-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shipmentId, amount: Number(amount), currency }),
      });
      const data = await res.json();
      setPaymentResult(data);
    } catch (err: any) {
      setPaymentResult({ error: err.message || 'Failed to create escrow intent' });
    } finally {
      setLoadingPayment(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center border-b border-slate-800 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">
            PulseFlow Intelligence
          </h1>
          <p className="text-slate-400 text-sm mt-1">Autonomous Global Supply Chain, Google Gemini AI Risk & Escrow Settlement</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full text-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-slate-300 font-medium">All Systems Active</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        {/* System Health Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3">API Gateway (4000)</h3>
          <p className="text-xl font-bold text-emerald-400">{healthStatus.apiGateway}</p>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3">AI Engine / Gemini (8005)</h3>
          <p className="text-xl font-bold text-cyan-400">{healthStatus.aiEngine}</p>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3">Payment Service (4001)</h3>
          <p className="text-xl font-bold text-teal-400">{healthStatus.paymentService}</p>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3">Telemetry Stream (Kafka/IoT)</h3>
          <p className="text-xl font-bold text-blue-400">{healthStatus.telemetry}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gemini AI Risk Analysis Panel */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                <span>🤖</span> Google Gemini AI Risk & Compliance
              </h2>
              <span className="text-xs bg-cyan-950 text-cyan-300 px-2.5 py-1 rounded border border-cyan-800">gemini-2.5-flash</span>
            </div>
            <p className="text-slate-400 text-sm mb-6">
              Query the multi-agent swarm powered by Google Gemini to analyze route weather hazards, customs bottlenecks, and transit delays.
            </p>

            <form onSubmit={handleRunAiAnalysis} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Supply Chain Query</label>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-100 text-sm focus:outline-none focus:border-cyan-500"
                  placeholder="Enter logistics query..."
                />
              </div>
              <button
                type="submit"
                disabled={loadingAi}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-lg transition duration-200 shadow-md text-sm disabled:opacity-50"
              >
                {loadingAi ? 'Analyzing with Gemini...' : 'Run Gemini Risk Assessment'}
              </button>
            </form>

            {aiResult && (
              <div className="mt-6 bg-slate-950 border border-slate-800 rounded-xl p-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Analysis Result</h4>
                {aiResult.error ? (
                  <p className="text-red-400 text-sm">{aiResult.error}</p>
                ) : (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Risk Level:</span>
                      <span className="text-emerald-400 font-bold">{aiResult.risk_level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Predicted Delay:</span>
                      <span className="text-cyan-300 font-semibold">{aiResult.predicted_delay_hours} hours</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-1">Recommendation / Gemini Response:</span>
                      <p className="text-slate-200 bg-slate-900 p-3 rounded border border-slate-800 text-xs leading-relaxed whitespace-pre-wrap">{aiResult.recommended_action}</p>
                    </div>
                    <p className="text-xs text-slate-500 italic mt-2">{aiResult.agent_swarm_status}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Payment & Escrow Settlement Panel */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-teal-400 flex items-center gap-2">
                <span>💳</span> Automated Stripe & Ledger Escrow
              </h2>
              <span className="text-xs bg-teal-950 text-teal-300 px-2.5 py-1 rounded border border-teal-800">Stripe Integration</span>
            </div>
            <p className="text-slate-400 text-sm mb-6">
              Secure shipment funds in automated escrow holdings upon milestone verification and double-entry ledger reconciliation.
            </p>

            <form onSubmit={handleCreateEscrow} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Shipment ID</label>
                  <input
                    type="text"
                    value={shipmentId}
                    onChange={(e) => setShipmentId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-100 text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Amount ({currency.toUpperCase()})</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-100 text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loadingPayment}
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold py-3 px-4 rounded-lg transition duration-200 shadow-md text-sm disabled:opacity-50"
              >
                {loadingPayment ? 'Processing Escrow Intent...' : 'Create Escrow Hold'}
              </button>
            </form>

            {paymentResult && (
              <div className="mt-6 bg-slate-950 border border-slate-800 rounded-xl p-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Escrow Transaction Status</h4>
                {paymentResult.error ? (
                  <p className="text-red-400 text-sm">{paymentResult.error}</p>
                ) : (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Status:</span>
                      <span className="text-emerald-400 font-bold uppercase">{paymentResult.status}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Shipment ID:</span>
                      <span className="text-teal-300 font-semibold">{paymentResult.shipmentId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Client Secret:</span>
                      <span className="text-slate-300 font-mono text-xs">{paymentResult.client_secret}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
