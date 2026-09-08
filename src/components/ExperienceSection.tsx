import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp, Users, Zap } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative bg-[#060a14]/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Work Experience & Leadership
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Engineering real-world backend microservices, performance tuning, and leading campus initiatives.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:-translate-x-px before:w-0.5 before:bg-gradient-to-b before:from-cyan-500/40 before:via-emerald-500/30 before:to-slate-800">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="relative flex flex-col sm:flex-row items-start group">
              {/* Timeline center node */}
              <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/30 z-10">
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Card Container */}
              <div className={`w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0 ${
                idx % 2 === 0 ? 'sm:mr-auto sm:pr-8' : 'sm:ml-auto sm:pl-8'
              }`}>
                <div className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono text-cyan-400 font-semibold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                        {exp.type}
                      </span>
                      <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white font-display mt-2">
                      {exp.role}
                    </h3>
                    <div className="flex items-center justify-between text-sm text-slate-300 font-medium mt-1">
                      <span className="text-emerald-400">{exp.company}</span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Highlight Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-center font-mono text-xs">
                    {exp.metrics.map((metric, i) => (
                      <div key={i} className="p-1 rounded bg-slate-900/60 text-emerald-400 font-semibold text-[11px]">
                        {metric}
                      </div>
                    ))}
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
