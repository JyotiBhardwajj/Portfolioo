import React, { useState } from 'react';
import { Zap, Activity, Cpu, Database, Server, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

export const BenchmarkVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'linkpulse' | 'arsu'>('linkpulse');

  return (
    <section id="benchmarks" className="py-20 bg-[#060a14]/90 relative border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>High-Throughput Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Stress-Tested Distributed Systems
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Real performance benchmarks captured under sustained concurrent load testing — engineered for extreme resilience, low tail latencies, and high write throughput.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs">
            <button
              onClick={() => setActiveTab('linkpulse')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
                activeTab === 'linkpulse'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>LinkPulse Engine (2,450+ req/s)</span>
            </button>
            <button
              onClick={() => setActiveTab('arsu')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
                activeTab === 'arsu'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>ARSU Streaming (10,000+ Viewers)</span>
            </button>
          </div>
        </div>

        {/* Tab 1: LinkPulse Benchmark Visualizer */}
        {activeTab === 'linkpulse' && (
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Metric Comparison Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-xl shadow-cyan-950/20 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                    <Server className="w-4 h-4" />
                    LinkPulse Architecture (Go + Redis + Postgres)
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Production Grade
                  </span>
                </div>

                {/* Progress bar 1: Throughput */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Throughput @ 500 Virtual Users</span>
                    <span className="text-cyan-400 font-bold">2,450 req/sec</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-800 overflow-hidden relative">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 w-[95%] shadow-glow-cyan" />
                  </div>
                </div>

                {/* Progress bar 2: P95 Latency */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">P95 Tail Latency (Lower is better)</span>
                    <span className="text-emerald-400 font-bold">&lt; 954 ms</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-800 overflow-hidden relative">
                    <div className="h-full rounded-full bg-emerald-400 w-[30%]" />
                  </div>
                </div>

                {/* Progress bar 3: API Success Rate */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">API Success Rate under Stress</span>
                    <span className="text-emerald-400 font-bold">99.8%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-800 overflow-hidden relative">
                    <div className="h-full rounded-full bg-emerald-400 w-[99.8%]" />
                  </div>
                </div>
              </div>

              {/* Comparison vs Unoptimized */}
              <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3 opacity-75">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Standard Monolithic REST Setup (No In-Memory Caching)</span>
                  <span className="text-rose-400">Baseline</span>
                </div>
                <div className="space-y-2 text-xs font-mono text-slate-500">
                  <div className="flex justify-between">
                    <span>Throughput: ~380 req/sec</span>
                    <span>P95 Latency: ~3,420 ms</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full rounded-full bg-rose-500/50 w-[18%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Architecture Explainer Diagram */}
            <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl glass-card border border-slate-800 space-y-5 font-mono text-xs">
              <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                <span>Architectural Optimizations</span>
              </h3>

              <div className="space-y-3 text-slate-300">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <Database className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-cyan-300 font-semibold block">Cache-Aside with Sub-Millisecond Redis:</span>
                    <span className="text-slate-400 text-[11px] leading-relaxed block mt-0.5">
                      92% of link resolution queries hit the in-memory Redis layer with zero disk I/O, shielding PostgreSQL from read bottlenecks.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <Server className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-emerald-300 font-semibold block">Asynchronous Worker Pools:</span>
                    <span className="text-slate-400 text-[11px] leading-relaxed block mt-0.5">
                      Analytics capture, geo-lookups, and user-agent parsing offloaded to buffered Go channel workers to keep request response loops sub-5ms.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-amber-300 font-semibold block">Prometheus Instrumentation & Health Probes:</span>
                    <span className="text-slate-400 text-[11px] leading-relaxed block mt-0.5">
                      Continuous real-time telemetry exporting P50/P90/P99 latency histograms, active worker saturation, and connection pool states.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: ARSU Streaming Platform Visualizer */}
        {activeTab === 'arsu' && (
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Visual Pipeline Flow */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-6 rounded-2xl glass-card border border-emerald-500/30 space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center gap-1.5">
                    <Activity className="w-4 h-4" />
                    Distributed Adaptive HLS Video Pipeline
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    10,000+ Viewers
                  </span>
                </div>

                {/* Pipeline Flowchart */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center font-mono text-xs">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">INGESTION</span>
                    <span className="text-white font-semibold">Video Stream</span>
                    <span className="text-[10px] text-cyan-400 block mt-1">Multi-Bitrate</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">QUEUE</span>
                    <span className="text-amber-400 font-semibold">Apache Kafka</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Decoupled Buffer</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">CACHE</span>
                    <span className="text-rose-400 font-semibold">Redis Cluster</span>
                    <span className="text-[10px] text-slate-400 block mt-1">HLS Manifests</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">CLIENT</span>
                    <span className="text-emerald-400 font-semibold">React Client</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Adaptive Bitrate</span>
                  </div>
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-800 font-mono text-center">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">CONCURRENT LOAD</span>
                    <span className="text-lg font-bold text-white">10,000+</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">LOAD TIME CUT</span>
                    <span className="text-lg font-bold text-emerald-400">-50%</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">ARCHITECTURE</span>
                    <span className="text-lg font-bold text-cyan-400">Microservices</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights bullet box */}
            <div className="lg:col-span-5 space-y-3 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <h4 className="text-sm font-bold text-white font-display">Why This Matters:</h4>
                <p className="text-slate-400 leading-relaxed">
                  Video streaming breaks when thousands of simultaneous clients hammer the origin server for .ts video chunks.
                </p>
                <div className="space-y-2 text-slate-300">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>HLS chunking splits streams into adaptive quality levels based on client network bandwidth.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Kafka absorbs sudden subscriber surges, preventing service worker thread starvation.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Redis caches segment indices, cutting origin response latency in half.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
