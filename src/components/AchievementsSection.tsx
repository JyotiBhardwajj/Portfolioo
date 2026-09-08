import React from 'react';
import { Trophy, Award, Star, Flame, Sparkles, CheckCircle, ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Hackathon Trophies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            National Recognition & Hackathon Wins
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Selected among top teams in nationwide competitions and hackathons with tens of thousands of participants.
          </p>
        </div>

        {/* Trophy Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle ambient accent glow */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {ach.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-display text-white group-hover:text-amber-300 transition-colors">
                  {ach.title}
                </h3>
                <p className="text-xs font-mono text-cyan-400 font-semibold mt-1">
                  {ach.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-slate-400 mt-3 leading-relaxed">
                  {ach.highlight}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between font-mono text-xs text-slate-500">
                <span>{ach.scale || 'National Tier'}</span>
                <span className="text-emerald-400 font-medium">{ach.rank || 'Finalist'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
