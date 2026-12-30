import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Info,
  BookOpen,
  HelpCircle,
  Cpu,
  Target,
  Users,
  Workflow,
  Layers,
  Rocket,
  MessageSquare,
  LayoutGrid,
  Share2,
  GitBranch,
  Shield,
  ChevronDown,
  Compass,
  ExternalLink,
  Mail,
  Search,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  APP_META,
  OVERVIEW_PILLARS,
  VALUE_HIGHLIGHTS,
  MANUAL_SECTIONS,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  ManualSection,
  OverviewPillar,
  FAQItem,
} from '../data/appContent';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

type InfoTabId = 'overview' | 'manual' | 'faq';

const PillarIcon = ({ name }: { name: OverviewPillar['icon'] }) => {
  switch (name) {
    case 'cpu':
      return <Cpu className="w-5 h-5" />;
    case 'target':
      return <Target className="w-5 h-5" />;
    case 'users':
      return <Users className="w-5 h-5" />;
    case 'workflow':
      return <Workflow className="w-5 h-5" />;
    default:
      return <Info className="w-5 h-5" />;
  }
};

const ManualIcon = ({ name }: { name: ManualSection['icon'] }) => {
  switch (name) {
    case 'layers':
      return <Layers className="w-4 h-4" />;
    case 'rocket':
      return <Rocket className="w-4 h-4" />;
    case 'message':
      return <MessageSquare className="w-4 h-4" />;
    case 'layout':
      return <LayoutGrid className="w-4 h-4" />;
    case 'network':
      return <Share2 className="w-4 h-4" />;
    case 'cpu':
      return <Cpu className="w-4 h-4" />;
    case 'git':
      return <GitBranch className="w-4 h-4" />;
    case 'shield':
      return <Shield className="w-4 h-4" />;
  }
};

const ManualDiagram = ({ type }: { type: NonNullable<ManualSection['diagramType']> }) => {
  if (type === 'bi-modal') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0A0A0A] p-4 sm:p-5">
        <p className="text-xs text-white/45 mb-3">Architecture diagram</p>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="rounded-xl border border-primary/25 bg-primary/5 p-3.5 space-y-1">
            <p className="text-xs font-semibold text-primary">The Brain (Browser)</p>
            <p className="text-xs text-white/60 leading-snug">
              React 19 UI · Zustand store · PCards · Chat · Monaco Editor · IndexedDB
            </p>
          </div>
          <div className="flex sm:flex-col items-center justify-center gap-1 text-[11px] font-mono text-white/40 py-1">
            <span className="whitespace-nowrap">REST /api/*</span>
            <ArrowRight className="w-3.5 h-3.5 text-primary rotate-90 sm:rotate-0" />
            <span className="whitespace-nowrap">WS /nsp</span>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3.5 space-y-1">
            <p className="text-xs font-semibold text-white">The Muscle (server.ts)</p>
            <p className="text-xs text-white/60 leading-snug">
              Express proxy · Gemini AI · CCC compiler · Git CLI · skills.json · snapshots
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'pcard') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0A0A0A] p-4 sm:p-5">
        <p className="text-xs text-white/45 mb-3">PCard anatomy</p>
        <div className="rounded-xl border border-white/10 bg-[#0F1115] p-4 space-y-3 max-w-md">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-white">Identity & Tagline</p>
              <p className="text-xs text-white/45">System name · active build status</p>
            </div>
            <span className="text-xs font-mono text-green-400">SUCCESS</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-white/55 tabular-nums border-y border-white/10 py-2">
            <span>Latency 42ms</span>
            <span aria-hidden="true">·</span>
            <span>Errors 0</span>
          </div>
          <div className="space-y-1 text-xs text-white/60">
            <p>Active goals, blockers, and Autonomous Insights with one-tap Deploy Fix.</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ccc') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0A0A0A] p-4 sm:p-5">
        <p className="text-xs text-white/45 mb-3">CCC indexing pipeline</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          {[
            { title: 'Source files', detail: 'TypeScript, routes, types, package.json' },
            { title: 'CCC compiler', detail: 'Native ccc CLI or memory-ast fallback' },
            { title: '.llm-context/', detail: 'symbol-index, type-graph, context-manifest' },
          ].map((stage, i) => (
            <div key={stage.title} className="rounded-lg border border-white/10 bg-white/[0.02] p-3 space-y-1">
              <p className="font-semibold text-white/90">{i + 1}. {stage.title}</p>
              <p className="text-white/50 leading-snug">{stage.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0A0A] p-4 sm:p-5">
      <p className="text-xs text-white/45 mb-3">Manifest v2 skill fields</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        {[
          { k: 'triggers', v: 'Activation keywords' },
          { k: 'permissions', v: 'git:read · fs:write' },
          { k: 'workflows', v: 'Action templates' },
          { k: 'insight_triggers', v: 'PCard observations' },
        ].map((f) => (
          <div key={f.k} className="rounded-lg border border-white/10 bg-white/[0.02] p-3 space-y-1">
            <p className="font-mono text-primary truncate">{f.k}</p>
            <p className="text-white/50">{f.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const InfoPage = () => {
  const { openOnboarding, setActiveView } = useStore();
  const [activeTab, setActiveTab] = useState<InfoTabId>('overview');
  const [activeManualId, setActiveManualId] = useState<string>(MANUAL_SECTIONS[0].id);
  const [faqCategory, setFaqCategory] = useState<'All' | FAQItem['category']>('All');
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({
    [FAQ_ITEMS[0].id]: true,
  });

  const tabs: Array<{ id: InfoTabId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'manual', label: 'Detailed Manual', icon: BookOpen },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
  ];

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = faqCategory === 'All' || item.category === faqCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [faqCategory, faqQuery]);

  const groupedFaqs = useMemo(() => {
    const groups: Array<{ category: FAQItem['category']; items: FAQItem[] }> = [];
    for (const category of FAQ_CATEGORIES) {
      const items = filteredFaqs.filter((item) => item.category === category);
      if (items.length > 0) groups.push({ category, items });
    }
    return groups;
  }, [filteredFaqs]);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToManualSection = (id: string) => {
    setActiveManualId(id);
    const el = document.getElementById(`manual-section-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex-1 flex flex-col bg-[#050505] overflow-y-auto">
      {/* Header */}
      <div className="px-4 py-6 sm:px-8 sm:py-8 border-b border-white/10 bg-[#080808]">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="p-2.5 sm:p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary shrink-0">
                <Info className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  About {APP_META.name}
                </h1>
                <p className="text-xs sm:text-sm text-white/50 mt-0.5">
                  {APP_META.tagline} · v{APP_META.version}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openOnboarding}
              className="min-h-[40px] self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/25 text-primary hover:bg-primary/20 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4" />
              Replay onboarding tour
            </button>
          </div>

          {/* Segmented Tabs */}
          <div
            className="flex items-center gap-1.5 p-1 bg-white/[0.04] border border-white/10 rounded-xl overflow-x-auto no-scrollbar w-full sm:w-fit"
            role="tablist"
            aria-label="Information sections"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex-1 sm:flex-initial min-h-[40px] flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0',
                    isActive
                      ? 'bg-primary text-black font-semibold'
                      : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
                  )}
                >
                  <tab.icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 sm:px-8 sm:py-8 max-w-5xl mx-auto w-full pb-20">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-10"
            >
              <div className="space-y-3 max-w-3xl">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight text-balance">
                  Engineering steered by intent, backed by real semantic context
                </h2>
                <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                  Nexus replaces fragmented file-tree juggling with a cohesive workspace for directing AI-assisted software architecture across desktop and mobile.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {OVERVIEW_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="p-5 rounded-2xl bg-[#0F1115] border border-white/10 space-y-2.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <PillarIcon name={pillar.icon} />
                    </div>
                    <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{pillar.description}</p>
                  </div>
                ))}
              </div>

              <section className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Why Nexus is valuable</h3>
                <div className="divide-y divide-white/10 border border-white/10 rounded-2xl bg-[#0F1115]">
                  {VALUE_HIGHLIGHTS.map((item) => (
                    <div key={item.title} className="p-4 sm:p-5 flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" />
                      <div className="space-y-1">
                        <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                        <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/55">
                  <span className="inline-flex items-center gap-2">
                    <Mail className="w-4 h-4 text-white/40" />
                    {APP_META.contactEmail}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('manual')}
                    className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-black text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4" />
                    Open detailed manual
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('workspace')}
                    className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white/80 hover:bg-white/[0.08] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    Go to workspace
                  </button>
                  <a
                    href={APP_META.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white/80 hover:bg-white/[0.08] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Repository
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'manual' && (
            <motion.div
              key="manual"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 lg:gap-8 items-start"
            >
              {/* Quick-jump section index */}
              <nav
                aria-label="Manual sections"
                className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar lg:sticky lg:top-6 pb-2 lg:pb-0"
              >
                {MANUAL_SECTIONS.map((section) => {
                  const isActive = activeManualId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToManualSection(section.id)}
                      className={cn(
                        'min-h-[38px] flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left whitespace-nowrap shrink-0',
                        isActive
                          ? 'bg-primary/15 text-primary'
                          : 'text-white/55 hover:text-white hover:bg-white/[0.04]'
                      )}
                    >
                      <ManualIcon name={section.icon} />
                      <span>{section.title}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Sections */}
              <div className="space-y-8 min-w-0">
                {MANUAL_SECTIONS.map((section, idx) => (
                  <article
                    key={section.id}
                    id={`manual-section-${section.id}`}
                    className="scroll-mt-6 p-5 sm:p-6 rounded-2xl bg-[#0F1115] border border-white/10 space-y-5"
                  >
                    <header className="space-y-1.5">
                      <p className="text-xs text-primary font-medium tabular-nums">
                        Section {idx + 1} of {MANUAL_SECTIONS.length}
                      </p>
                      <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
                        <span className="text-primary shrink-0">
                          <ManualIcon name={section.icon} />
                        </span>
                        <span>{section.title}</span>
                      </h2>
                      <p className="text-sm text-white/60 leading-relaxed">{section.summary}</p>
                    </header>

                    {section.diagramType && <ManualDiagram type={section.diagramType} />}

                    {section.steps && section.steps.length > 0 && (
                      <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-white/[0.015]">
                        {section.steps.map((step) => (
                          <div key={step.title} className="p-4 space-y-1">
                            <h3 className="text-sm font-semibold text-white/95">{step.title}</h3>
                            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{step.detail}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.example && (
                      <div className="rounded-xl border border-white/10 bg-[#070707] p-4 space-y-1.5">
                        <p className="text-xs text-white/45 font-medium">{section.example.label}</p>
                        <pre className="text-xs sm:text-sm font-mono text-primary/90 whitespace-pre-wrap break-words leading-relaxed">
                          {section.example.content}
                        </pre>
                      </div>
                    )}

                    {section.tips && section.tips.length > 0 && (
                      <div className="rounded-xl border border-primary/20 bg-primary/[0.05] p-4 space-y-2">
                        <p className="text-xs font-semibold text-primary flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5" />
                          Tips & best practices
                        </p>
                        <ul className="space-y-1.5">
                          {section.tips.map((tip, tipIdx) => (
                            <li key={tipIdx} className="text-xs sm:text-sm text-white/70 leading-relaxed flex items-start gap-2">
                              <span aria-hidden="true" className="text-primary mt-0.5">·</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'faq' && (
            <motion.div
              key="faq"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              {/* Search & Category filters */}
              <div className="space-y-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-white/35 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={faqQuery}
                    onChange={(e) => setFaqQuery(e.target.value)}
                    placeholder="Search questions or keywords..."
                    aria-label="Search frequently asked questions"
                    className="w-full min-h-[44px] bg-[#0F1115] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(['All', ...FAQ_CATEGORIES] as const).map((cat) => {
                    const isActive = faqCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFaqCategory(cat)}
                        className={cn(
                          'min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap',
                          isActive
                            ? 'bg-primary text-black font-semibold'
                            : 'bg-white/[0.04] border border-white/10 text-white/60 hover:text-white hover:bg-white/[0.08]'
                        )}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Categorized Accordions */}
              {groupedFaqs.length === 0 ? (
                <div className="p-8 rounded-2xl border border-white/10 bg-[#0F1115] text-center space-y-2">
                  <p className="text-sm font-semibold text-white">No matching questions</p>
                  <p className="text-xs text-white/50">Try another keyword or clear your category filter.</p>
                </div>
              ) : (
                <div className="space-y-7">
                  {groupedFaqs.map((group) => (
                    <section key={group.category} className="space-y-3">
                      <h2 className="text-sm font-semibold text-white/80">{group.category}</h2>
                      <div className="divide-y divide-white/10 border border-white/10 rounded-2xl bg-[#0F1115] overflow-hidden">
                        {group.items.map((item) => {
                          const isOpen = !!openFaqIds[item.id];
                          return (
                            <div key={item.id}>
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={`faq-panel-${item.id}`}
                                onClick={() => toggleFaq(item.id)}
                                className="w-full min-h-[54px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors"
                              >
                                <span className="text-sm sm:text-base font-medium text-white/95 leading-snug">
                                  {item.question}
                                </span>
                                <ChevronDown
                                  className={cn(
                                    'w-4 h-4 text-white/50 shrink-0 transition-transform duration-200',
                                    isOpen && 'rotate-180 text-primary'
                                  )}
                                />
                              </button>
                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    id={`faq-panel-${item.id}`}
                                    role="region"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="overflow-hidden"
                                  >
                                    <div className="px-4 sm:px-5 pb-4 pt-0.5 text-sm text-white/65 leading-relaxed">
                                      {item.answer}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
