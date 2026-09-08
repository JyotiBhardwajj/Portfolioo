import React from 'react';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Education & Foundation
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Rigorous foundations in Computer Science, Discrete Mathematics, and physical sciences.
          </p>
        </div>

        <div className="space-y-6">
          {EDUCATION.map((edu, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-800 hover:border-cyan-500/30 transition-all space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold">
                      {edu.badge}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      {edu.score}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-display text-white mt-2">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-cyan-300 font-medium">
                    {edu.degree}
                  </p>
                </div>

                <div className="text-right text-xs font-mono text-slate-400 space-y-1">
                  <div className="flex items-center sm:justify-end gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center sm:justify-end gap-1 text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-1">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
