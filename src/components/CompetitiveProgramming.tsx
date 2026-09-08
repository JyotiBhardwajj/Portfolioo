import React from 'react';
import { Award, Trophy, Code2, ExternalLink, Flame, CheckCircle, Target } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const CompetitiveProgramming: React.FC = () => {
  const topics = [
    { name: "Dynamic Programming", level: "Advanced" },
    { name: "Graph Theory & Trees", level: "Advanced" },
    { name: "Segment Trees & Fenwick", level: "Proficient" },
    { name: "Binary Search & Monotonicity", level: "Mastered" },
    { name: "Greedy & Math", level: "Mastered" },
    { name: "Disjoint Set Union (DSU)", level: "Mastered" },
  ];

  return (
    <section id="competitive-programming" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Algorithmic Excellence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Competitive Programming & Problem Solving
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Strong theoretical and algorithmic intuition tested through 500+ competitive problems, international contests, and high-rating milestones.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Card 1: Codeforces */}
          <a
            href={PERSONAL_INFO.codeforces}
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-2xl glass-card border border-purple-500/20 hover:border-purple-500/40 transition-all group relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-purple-400 font-bold px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20">
                Specialist
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Codeforces</p>
            <h3 className="text-3xl font-extrabold text-white font-display mt-1">1501</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Peak rating achieved with consistent contest problem-solving across Div. 2 / Div. 3 rounds.
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-mono text-purple-400 group-hover:text-purple-300">
              <span>View CF Profile</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </a>

          {/* Card 2: CodeChef */}
          <a
            href={PERSONAL_INFO.codechef}
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-2xl glass-card border border-amber-500/20 hover:border-amber-500/40 transition-all group relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-amber-400 font-bold px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                5-Star
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">CodeChef</p>
            <h3 className="text-3xl font-extrabold text-white font-display mt-1">2084</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Reached 5★ (Peak rating 2084) competing against thousands of global algorithmic participants.
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-mono text-amber-400 group-hover:text-amber-300">
              <span>View CodeChef Profile</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </a>

          {/* Card 3: DSA Count */}
          <div className="p-6 rounded-2xl glass-card border border-emerald-500/20 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Target className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                Verified
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">DSA Problems Solved</p>
            <h3 className="text-3xl font-extrabold text-white font-display mt-1">500+</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Comprehensive problem solving spanning LeetCode, Codeforces, CodeChef, and GeeksforGeeks.
            </p>
            <div className="mt-4 text-xs font-mono text-emerald-400">
              <span>Greedy • Graphs • DP • Trees</span>
            </div>
          </div>

          {/* Card 4: ICPC AlgoQueen */}
          <div className="p-6 rounded-2xl glass-card border border-cyan-500/20 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-cyan-400 font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                Global Contest
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">ICPC AlgoQueen 2026</p>
            <h3 className="text-3xl font-extrabold text-white font-display mt-1">Top 4.5%</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Ranked among top 4.5% internationally in the premier global competitive programming contest for women.
            </p>
            <div className="mt-4 text-xs font-mono text-cyan-400">
              <span>International Standing</span>
            </div>
          </div>
        </div>

        {/* Algorithm Topics Grid */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              <span>Core Algorithmic Competencies</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">Applied directly to low-latency system design</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {topics.map((t, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-center">
                <p className="text-xs font-medium text-slate-200">{t.name}</p>
                <span className="text-[10px] font-mono text-cyan-400 block mt-1">{t.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
