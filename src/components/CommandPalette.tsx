import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, ExternalLink, Code, Briefcase, Trophy, FileText, Terminal, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumeModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResumeModal,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickActions = [
    { label: 'View Projects', href: '#projects', icon: <Code className="w-4 h-4 text-cyan-400" /> },
    { label: 'System Benchmarks (LinkPulse 2450 req/s)', href: '#benchmarks', icon: <Sparkles className="w-4 h-4 text-cyan-400" /> },
    { label: 'DSA & Competitive Programming', href: '#competitive-programming', icon: <Trophy className="w-4 h-4 text-amber-400" /> },
    { label: 'Work Experience (Roaming Duniya)', href: '#experience', icon: <Briefcase className="w-4 h-4 text-emerald-400" /> },
    { label: 'Hackathons & Honors (SIH 2025)', href: '#achievements', icon: <Trophy className="w-4 h-4 text-amber-400" /> },
    { label: 'Technical Skills Matrix', href: '#skills', icon: <Code className="w-4 h-4 text-purple-400" /> },
    { label: 'Open Terminal CLI', href: '#terminal', icon: <Terminal className="w-4 h-4 text-emerald-400" /> },
    { label: 'Contact & Hire Jyoti', href: '#contact', icon: <Mail className="w-4 h-4 text-rose-400" /> },
  ];

  const externalLinks = [
    { label: 'GitHub Profile', url: PERSONAL_INFO.github },
    { label: 'LinkedIn Profile', url: PERSONAL_INFO.linkedin },
    { label: 'Codeforces Profile (1501)', url: PERSONAL_INFO.codeforces },
    { label: 'CodeChef Profile (2084)', url: PERSONAL_INFO.codechef },
    { label: 'LeetCode Profile', url: PERSONAL_INFO.leetcode },
  ];

  const filteredProjects = PROJECTS.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.technologies.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
    p.tagline.toLowerCase().includes(query.toLowerCase())
  );

  const handleActionClick = (href: string) => {
    onClose();
    window.location.hash = href;
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl rounded-2xl bg-[#0a0f1d] border border-slate-750 shadow-2xl shadow-cyan-950/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input line */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, benchmarks, or quick links..."
            className="flex-1 bg-transparent border-none outline-none text-white text-sm font-sans placeholder:text-slate-500 focus:ring-0"
          />
          <button
            onClick={onClose}
            className="p-1 text-slate-500 hover:text-slate-300 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 text-xs font-mono">
          {/* Quick Actions */}
          <div>
            <div className="px-3 py-1 text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
              Navigation
            </div>
            <div className="space-y-1 mt-1">
              {quickActions
                .filter((a) => a.label.toLowerCase().includes(query.toLowerCase()))
                .map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleActionClick(item.href)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  </button>
                ))}
            </div>
          </div>

          {/* Projects results */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
                Projects ({filteredProjects.length})
              </div>
              <div className="space-y-1 mt-1">
                {filteredProjects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleActionClick('#projects')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 transition-colors text-left"
                  >
                    <div>
                      <span className="font-bold text-cyan-400">{p.title}</span>
                      <span className="text-slate-500 ml-2 text-[11px]">({p.category})</span>
                      <p className="text-[11px] text-slate-400 line-clamp-1 font-sans">{p.tagline}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* External profiles */}
          <div>
            <div className="px-3 py-1 text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
              Profiles & Resume
            </div>
            <div className="space-y-1 mt-1">
              <button
                onClick={() => {
                  onClose();
                  onOpenResumeModal();
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-emerald-400 hover:bg-slate-900 transition-colors text-left"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>View Resume PDF</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono">Open</span>
              </button>

              {externalLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800 text-[11px] font-mono text-slate-500 flex items-center justify-between">
          <span>Use ESC to exit</span>
          <span>Jyoti Sharma Portfolio Search</span>
        </div>
      </div>
    </div>
  );
};
