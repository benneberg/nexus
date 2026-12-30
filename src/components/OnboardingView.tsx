import React from 'react';
import { Plus, Github, Sparkles, Layout, Compass, BookOpen } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export const OnboardingView = ({ onOpenCreate }: { onOpenCreate: (selection?: string) => void }) => {
  const { templates, openOnboarding, setActiveView } = useStore();

  const quickEngines = [
    { id: 'blank', name: 'Blank Workspace', desc: 'Start with a clean slate for your intent', icon: Plus, color: 'text-white' },
    { id: 'ai', name: 'AI Scaffold', desc: 'Describe an app and generate its starter structure', icon: Sparkles, color: 'text-primary' },
    { id: 'git', name: 'Git Repository', desc: 'Clone an existing codebase into Nexus', icon: Github, color: 'text-blue-400' },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-[#050505] p-5 sm:p-10 overflow-y-auto overflow-x-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-full space-y-10 relative z-10 py-6">
        <div className="space-y-4 text-center sm:text-left">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight text-balance">
            What are we <span className="text-primary">building</span> today?
          </h1>
          <p className="text-white/55 text-sm sm:text-base max-w-2xl leading-relaxed">
            Nexus is an intent-driven engineering workspace. Seed a new workspace, import an existing repo, or take the guided tour to see how every view fits together.
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
            <button
              type="button"
              onClick={openOnboarding}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/25 text-primary hover:bg-primary/20 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Compass className="w-4 h-4" />
              Take guided tour
            </button>
            <button
              type="button"
              onClick={() => setActiveView('info')}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white/75 hover:bg-white/[0.08] hover:text-white text-xs font-medium transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              Read user manual
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {quickEngines.map((engine) => (
            <button
              type="button"
              key={engine.id}
              onClick={() => onOpenCreate(engine.id)}
              className="group flex flex-col gap-4 p-5 sm:p-6 rounded-2xl bg-[#0F1115]/90 border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-colors text-left"
            >
              <div className={cn("p-3 bg-white/5 rounded-xl w-fit transition-colors", engine.color)}>
                <engine.icon className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-white">{engine.name}</h3>
                <p className="text-xs sm:text-sm text-white/50 leading-relaxed">{engine.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-semibold text-white/45 shrink-0">Scaffold blueprints</h2>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {templates.slice(0, 4).map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => onOpenCreate(t.id)}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-colors text-left group min-h-[60px]"
              >
                <div className="p-2.5 bg-white/5 rounded-lg group-hover:bg-primary/15 group-hover:text-primary transition-colors shrink-0">
                  <Layout className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-xs text-white/90 truncate">{t.name}</h3>
                  <p className="text-[11px] text-white/40 truncate">{t.category}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
