import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Play, Trash2, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EXPERIENCES, ACHIEVEMENTS } from '../data/portfolioData';

export const TerminalSection: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; output: React.ReactNode }>>([
    {
      cmd: 'welcome',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-emerald-400 font-bold">
            ✨ Welcome to Jyoti Sharma's Interactive Developer Terminal (v2.4.0)
          </p>
          <p className="text-slate-400">
            Type <span className="text-cyan-400 font-bold">help</span> to see available commands or click the shortcut buttons below.
          </p>
        </div>
      ),
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommand = (cmdText: string) => {
    const rawCmd = cmdText.trim().toLowerCase();
    if (!rawCmd) return;

    let outputNode: React.ReactNode = null;

    switch (rawCmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 pl-2">
              <div><span className="text-emerald-400 font-mono">projects</span> - View production engineering builds</div>
              <div><span className="text-emerald-400 font-mono">skills</span> - Inspect technical stack & tools</div>
              <div><span className="text-emerald-400 font-mono">benchmarks</span> - View LinkPulse & ARSU stress metrics</div>
              <div><span className="text-emerald-400 font-mono">experience</span> - Roaming Duniya SDE internship log</div>
              <div><span className="text-emerald-400 font-mono">achievements</span> - SIH 2025, AlgoQueen & contests</div>
              <div><span className="text-emerald-400 font-mono">stats</span> - View competitive programming metrics</div>
              <div><span className="text-emerald-400 font-mono">cat resume</span> - Quick summary of qualifications</div>
              <div><span className="text-emerald-400 font-mono">sudo hire</span> - Direct contact & booking link</div>
              <div><span className="text-emerald-400 font-mono">clear</span> - Reset terminal screen</div>
            </div>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-1 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">⚡ Technical Arsenal:</p>
            <p><span className="text-slate-400 font-mono">Languages:</span> C++, Go (Golang), Python, JavaScript, TypeScript, Java, C</p>
            <p><span className="text-slate-400 font-mono">Backend:</span> Go Gin, Node.js, Express.js, FastAPI, RESTful APIs, Microservices, Spring Boot</p>
            <p><span className="text-slate-400 font-mono">Databases & Queues:</span> Redis, PostgreSQL, MongoDB, Apache Kafka, RabbitMQ, Pinecone, MySQL, SQLite</p>
            <p><span className="text-slate-400 font-mono">DevOps & Observability:</span> Docker, Git, GitHub Actions CI/CD, Linux, Prometheus, Swagger/OpenAPI</p>
            <p><span className="text-slate-400 font-mono">Core CS:</span> DSA (500+ Solved), System Design, Operating Systems, DBMS, Computer Networks</p>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">🚀 Featured Engineering Projects:</p>
            {PROJECTS.slice(0, 4).map((p) => (
              <div key={p.id} className="border-l-2 border-cyan-500/40 pl-3">
                <span className="text-emerald-400 font-bold">{p.title}</span> — <span className="text-slate-400">{p.tagline}</span>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                  Stack: {p.technologies.slice(0, 5).join(', ')}
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case 'benchmarks':
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">📊 Verified Production Benchmarks:</p>
            <div className="bg-slate-900/90 p-2.5 rounded border border-slate-800 space-y-1">
              <p className="text-emerald-400 font-semibold">[LinkPulse] Go URL Shortener Engine:</p>
              <p>• Peak Throughput: <span className="text-cyan-400 font-bold">2,450+ requests/sec</span></p>
              <p>• Concurrency: <span className="text-cyan-400 font-bold">500+ Virtual Users</span> under sustained load</p>
              <p>• Latency: <span className="text-cyan-400 font-bold">P95 &lt; 954 ms</span> with sub-millisecond Redis hit-path</p>
              <p>• Reliability: <span className="text-emerald-400 font-bold">99.8% API success rate</span> under stress</p>
            </div>
            <div className="bg-slate-900/90 p-2.5 rounded border border-slate-800 space-y-1">
              <p className="text-emerald-400 font-semibold">[ARSU] Video Streaming Microservices:</p>
              <p>• Concurrent Viewers: <span className="text-cyan-400 font-bold">10,000+ viewers</span> via adaptive HLS</p>
              <p>• Latency: <span className="text-emerald-400 font-bold">50% load time reduction</span> via Kafka + Redis tuning</p>
            </div>
          </div>
        );
        break;

      case 'experience':
        outputNode = (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">💼 Work Experience:</p>
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-emerald-500/40 pl-3">
                <p className="font-semibold text-white">{exp.role} @ <span className="text-cyan-300">{exp.company}</span> ({exp.period})</p>
                <ul className="list-disc list-inside text-slate-400 mt-1 space-y-0.5">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
        break;

      case 'achievements':
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">🏆 Honors & Accolades:</p>
            {ACHIEVEMENTS.map((ach) => (
              <div key={ach.id} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-medium">{ach.title}</span> — <span className="text-amber-400">{ach.subtitle}</span> ({ach.date})
                  <p className="text-[11px] text-slate-400">{ach.highlight}</p>
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case 'stats':
        outputNode = (
          <div className="space-y-1 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">📈 Competitive Programming Metrics:</p>
            <p>• <span className="text-purple-400 font-semibold">Codeforces:</span> Specialist (1501 Rating)</p>
            <p>• <span className="text-amber-400 font-semibold">CodeChef:</span> 5-Star (2084 Peak Rating)</p>
            <p>• <span className="text-emerald-400 font-semibold">DSA Questions:</span> 500+ across LeetCode, Codeforces, CodeChef</p>
            <p>• <span className="text-cyan-400 font-semibold">ICPC AlgoQueen 2026:</span> Top 4.5% Internationally</p>
          </div>
        );
        break;

      case 'cat resume':
      case 'resume':
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">📄 Jyoti Sharma — Resume Snapshot:</p>
            <p>• Education: B.Tech IT, JSS Academy of Technical Education (CGPA 8.6)</p>
            <p>• Focus: Distributed Backend Systems, High-Concurrency Go Services, Algorithm Optimization</p>
            <p>• Contact: {PERSONAL_INFO.email} | {PERSONAL_INFO.phone}</p>
            <p className="text-emerald-400 mt-1">👉 Click 'Resume' on the top navbar to view the full PDF.</p>
          </div>
        );
        break;

      case 'sudo hire':
      case 'hire':
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-emerald-400 font-bold">🚀 Permission granted! Jyoti is currently open for:</p>
            <p>• Software Development Engineer (SDE) Full-Time Roles</p>
            <p>• SDE Backend / Distributed Systems Internships</p>
            <p className="text-cyan-300 mt-1 font-mono">
              Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="underline">{PERSONAL_INFO.email}</a> | Phone: {PERSONAL_INFO.phone}
            </p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        outputNode = (
          <p className="text-xs text-rose-400">
            Command not found: <span className="font-mono">{rawCmd}</span>. Type <span className="text-cyan-400 font-bold">help</span> to view supported commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { cmd: cmdText, output: outputNode }]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    }
  };

  const quickCommands = ['help', 'benchmarks', 'projects', 'skills', 'stats', 'sudo hire', 'clear'];

  return (
    <section id="terminal" className="py-16 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Interactive Developer Shell</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Explore My Work in the Terminal
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mt-2">
            Run commands below to query live benchmarks, architecture highlights, work experience, and competitive stats.
          </p>
        </div>

        {/* Terminal Window Box */}
        <div className="rounded-2xl border border-slate-800 bg-[#080d1a] shadow-2xl shadow-cyan-950/30 overflow-hidden font-terminal">
          {/* Terminal Titlebar */}
          <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs text-slate-400 font-mono">jyoti@portfolio-macbook: ~</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setHistory([])}
                className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1 transition-colors"
                title="Clear screen"
              >
                <Trash2 className="w-3 h-3" />
                <span className="hidden sm:inline">clear</span>
              </button>
            </div>
          </div>

          {/* Quick command buttons pill bar */}
          <div className="px-4 py-2 bg-slate-950/60 border-b border-slate-800/60 flex items-center gap-1.5 overflow-x-auto text-[11px]">
            <span className="text-slate-500 shrink-0 font-mono">Quick Run:</span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-2 py-0.5 rounded bg-slate-800/70 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 border border-slate-700/60 hover:border-cyan-500/40 font-mono transition-colors shrink-0"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Terminal Body */}
          <div className="p-4 sm:p-5 h-80 sm:h-96 overflow-y-auto space-y-3 font-mono text-xs sm:text-sm">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-emerald-400">jyoti@portfolio</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-cyan-400">~</span>
                  <span className="text-slate-400">$</span>
                  <span className="text-white font-semibold">{item.cmd}</span>
                </div>
                <div className="pl-4">{item.output}</div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Input Line */}
          <div className="px-4 py-3 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-2">
            <span className="text-emerald-400 text-xs font-mono">jyoti@portfolio:~$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g. help, benchmarks, projects, sudo hire)..."
              className="flex-1 bg-transparent border-none outline-none text-slate-100 font-mono text-xs sm:text-sm placeholder:text-slate-600 focus:ring-0"
            />
            <button
              onClick={() => handleCommand(inputVal)}
              className="p-1.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 transition-colors"
              title="Run command"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
