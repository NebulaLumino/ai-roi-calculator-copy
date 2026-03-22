"use client";
import { useState } from "react";

const METRIC_OPTIONS = ["Time saved", "Revenue gained", "Cost reduced", "Efficiency improved", "Productivity boost", "Customer acquisition"];

export default function Home() {
  const [form, setForm] = useState({ productType: "", primaryMetric: "Revenue gained", inputFields: "", industryBenchmarks: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    if (!form.productType) { setError("Product type is required."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-3">ROI Calculator Copy Generator</h1>
          <p className="text-slate-400">Full copy suites for interactive sales page ROI calculators.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Product / Service Type *</label>
              <input name="productType" value={form.productType} onChange={handleChange} placeholder="e.g., Project management software, CRM platform"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Primary Metric Measured</label>
              <select name="primaryMetric" value={form.primaryMetric} onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none">
                {METRIC_OPTIONS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Input Fields to Capture</label>
              <input name="inputFields" value={form.inputFields} onChange={handleChange} placeholder="e.g., Team size, monthly hours saved, hourly rate"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Industry Benchmarks</label>
              <input name="industryBenchmarks" value={form.industryBenchmarks} onChange={handleChange} placeholder="e.g., SaaS avg: 23% cost reduction"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-900 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating Copy..." : "Generate ROI Calculator Copy"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-emerald-300">Generated Copy</h2>
              {result && <button onClick={copy} className="text-sm text-emerald-400 hover:text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Copy will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
