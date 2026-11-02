export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-800 bg-slate-900/80 pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-slate-800/50 lg:p-4">
          PulseFlow &mdash; Autonomous Global Supply Chain & Logistics Intelligence
        </p>
      </div>

      <div className="flex flex-col items-center justify-center my-12">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-6 text-center">
          Intelligence in Motion
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl text-center mb-8">
          Real-time telemetry, AI-driven risk mitigation, multi-cloud inventory optimization, and automated escrow settlement.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          <div className="bg-slate-800/60 border border-slate-700 p-6 rounded-xl">
            <h2 className="text-xl font-bold text-cyan-400 mb-2">AI Agents</h2>
            <p className="text-slate-300 text-sm">Autonomous risk analysis and RAG-powered customs compliance.</p>
          </div>
          <div className="bg-slate-800/60 border border-slate-700 p-6 rounded-xl">
            <h2 className="text-xl font-bold text-cyan-400 mb-2">Telemetry</h2>
            <p className="text-slate-300 text-sm">High-throughput Kafka streaming for global IoT cargo sensors.</p>
          </div>
          <div className="bg-slate-800/60 border border-slate-700 p-6 rounded-xl">
            <h2 className="text-xl font-bold text-cyan-400 mb-2">Payments</h2>
            <p className="text-slate-300 text-sm">Automated Stripe escrow and double-entry ledger reconciliation.</p>
          </div>
        </div>
      </div>

      <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:grid-cols-4 lg:text-left">
        <div className="p-4">
          <span className="text-xs text-slate-500 uppercase tracking-widest">Status</span>
          <p className="text-emerald-400 font-bold mt-1">● All Systems Online</p>
        </div>
      </div>
    </main>
  );
}
