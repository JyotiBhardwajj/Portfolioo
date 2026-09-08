import React, { useState, useEffect } from 'react';
import { 
  Terminal as TerminalIcon, 
  Download, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  Sparkles, 
  Activity, 
  ShieldCheck, 
  ArrowRight,
  MapPin,
  Cpu
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const titles = [
    "Software Development Engineer",
    "Distributed Systems & Backend Builder",
    "Codeforces Specialist (1501)",
    "CodeChef 5-Star (2084)",
    "SIH 2025 Grand Finale Finalist"
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = titles[currentTitleIndex];
    const typingSpeed = isDeleting ? 30 : 60;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < fullText.length) {
          setDisplayText(fullText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(fullText.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitleIndex]);

  return (
    <section id="hero" className="relative min-h-[95vh] flex items-center pt-28 pb-16 overflow-hidden cyber-grid">
      {/* Background glow orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-purple-500/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bio and CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live Availability Radar Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-radar" />
              <span>{PERSONAL_INFO.status}</span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Hi, I'm <span className="gradient-text-cyan">{PERSONAL_INFO.name}</span>
              </h1>
              <div className="mt-3 flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-mono text-slate-300 min-h-[2.5rem]">
                <span className="text-cyan-400">&gt;</span>
                <span>{displayText}</span>
                <span className="w-2.5 h-6 bg-cyan-400 animate-pulse inline-block" />
              </div>
            </div>

            {/* Sub-paragraph */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              Backend-leaning software engineer building systems that hold up under load. Final-year IT student at <span className="text-slate-200 font-medium">JSS Noida (CGPA 8.6)</span> who optimized REST APIs by <span className="text-emerald-400 font-semibold">25%</span> at <span className="text-slate-200 font-medium">Roaming Duniya</span>, engineered <span className="text-cyan-400 font-semibold">2,450+ req/s</span> microservices with Go, and climbs the <span className="text-slate-200">Codeforces (Specialist 1501)</span> & <span className="text-slate-200">CodeChef (5★ 2084)</span> leaderboards.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={onOpenResumeModal}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>View & Download Resume</span>
              </button>

              <a
                href="#projects"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-750 font-medium text-sm hover:border-slate-600 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </a>

              <a
                href="#terminal"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-cyan-300 border border-slate-800 font-mono text-xs hover:border-cyan-500/30 transition-all"
              >
                <TerminalIcon className="w-4 h-4 text-emerald-400" />
                <span>Launch CLI</span>
              </a>
            </div>

            {/* Social Profiles bar */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Connect:</span>
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-[#0A66C2] hover:border-[#0A66C2]/40 transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.codechef}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-amber-400 hover:border-amber-500/40 transition-colors"
                  title="CodeChef 5-Star Profile"
                >
                  CodeChef 5★
                </a>
                <a
                  href={PERSONAL_INFO.codeforces}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-cyan-400 hover:border-cyan-500/40 transition-colors"
                  title="Codeforces Specialist Profile"
                >
                  CF Specialist
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                  title="Email Jyoti"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive System Diagnostic & Profile Card */}
          <div className="lg:col-span-5">
            <div className="relative glass-card rounded-2xl p-6 border border-slate-800 shadow-2xl shadow-cyan-950/20">
              {/* Card top bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">system_profile.json</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  <Activity className="w-3 h-3 animate-pulse" />
                  <span>online: v2.4</span>
                </div>
              </div>

              {/* Profile Image & Metadata */}
              <div className="flex items-start gap-4 mb-6">
                <div className="relative group shrink-0">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl blur opacity-40 group-hover:opacity-75 transition duration-300" />
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={PERSONAL_INFO.name}
                    className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-slate-700 bg-slate-900"
                    onError={(e) => {
                      // Fallback in case image fails
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-white font-display truncate">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs font-mono text-cyan-400 truncate">
                    {PERSONAL_INFO.role}
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>{PERSONAL_INFO.location}</span>
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded">
                      Go / Gin
                    </span>
                    <span className="text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2 py-0.5 rounded">
                      Kafka / Redis
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Metric Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block uppercase">Peak Load</span>
                  <span className="text-cyan-400 font-bold text-sm sm:text-base">2,450+ req/s</span>
                  <span className="text-[10px] text-slate-500 block">LinkPulse P95</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block uppercase">DSA Problems</span>
                  <span className="text-emerald-400 font-bold text-sm sm:text-base">500+ Solved</span>
                  <span className="text-[10px] text-slate-500 block">LeetCode & CF</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block uppercase">Codeforces</span>
                  <span className="text-purple-400 font-bold text-sm sm:text-base">1501 Rating</span>
                  <span className="text-[10px] text-slate-500 block">Specialist</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block uppercase">CodeChef</span>
                  <span className="text-amber-400 font-bold text-sm sm:text-base">2084 Peak</span>
                  <span className="text-[10px] text-slate-500 block">5-Star Tier</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block uppercase">Optimization</span>
                  <span className="text-emerald-400 font-bold text-sm sm:text-base">-25% Latency</span>
                  <span className="text-[10px] text-slate-500 block">Roaming Duniya</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block uppercase">Academics</span>
                  <span className="text-cyan-400 font-bold text-sm sm:text-base">8.6 CGPA</span>
                  <span className="text-[10px] text-slate-500 block">B.Tech IT, JSS</span>
                </div>
              </div>

              {/* Bottom Quote / Code Tag */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-slate-400 text-[11px] font-mono">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Clean Arch & High Concurrency
                </span>
                <span className="text-cyan-400/80">build: prod-ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
