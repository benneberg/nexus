import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Plus, Folder, Github, Zap, Upload, Cpu } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export const CreateProjectModal = ({ isOpen, onClose, initialSelection }: { isOpen: boolean, onClose: () => void, initialSelection?: string | null }) => {
  const { addProject, templates: storeTemplates, importProjectFromZip, cloneProjectFromGit } = useStore();
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState<string | null>(null);
  const [projectName, setProjectName] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [gitUrl, setGitUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);

  // AI Scaffold variables
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(1);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generationError, setGenerationError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isGenerating) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isGenerating, onClose]);

  useEffect(() => {
    if (isOpen) {
      if (initialSelection) {
        setSelection(initialSelection);
        setStep(2);
      } else {
        setStep(1);
        setSelection(null);
      }
      setIsGenerating(false);
      setGenerationStep(1);
      setGenerationProgress(0);
      setGenerationError(null);
    }
  }, [isOpen, initialSelection]);

  if (!isOpen) return null;

  const coreTemplates = [
    { id: 'blank', name: 'Blank Workspace', desc: 'A clean slate for your intent.', icon: Plus },
    { id: 'git', name: 'Clone Git Repository', desc: 'Import logic from GitHub/GitLab.', icon: Github },
    { id: 'upload', name: 'Upload ZIP / Files', desc: 'Ingest local codebases directly.', icon: Upload },
    { id: 'ai', name: 'AI-Generated Scaffold', desc: 'Tell Nexus what to build from scratch.', icon: Zap },
  ];

  const handleCreate = () => {
    if (selection === 'ai') {
      setIsGenerating(true);
      setGenerationStep(1);
      setGenerationProgress(10);
      setGenerationError(null);

      const timer1 = setTimeout(() => { setGenerationStep(2); setGenerationProgress(35); }, 1500);
      const timer2 = setTimeout(() => { setGenerationStep(3); setGenerationProgress(65); }, 3000);
      const timer3 = setTimeout(() => { setGenerationStep(4); setGenerationProgress(85); }, 4500);

      fetch('/api/scaffold', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: projectDesc || 'React application structure',
          projectName: projectName || 'AI Generated Workspace'
        })
      })
      .then(res => {
        if (!res.ok) throw new Error('API Scaffold Generation failed');
        return res.json();
      })
      .then(data => {
        setGenerationProgress(100);
        setTimeout(() => {
          const newProjectId = `project-${Date.now()}`;
          
          // 1. Add project
          addProject({
            id: newProjectId,
            name: data.name || projectName || 'AI Generated Workspace',
            description: data.description || projectDesc || 'Nexus Synthesized Application',
            scaffoldType: 'ai',
            createdAt: Date.now(),
            updatedAt: Date.now(),
            status: 'active'
          });

          // 2. Add files as code artifacts
          if (Array.isArray(data.files)) {
            data.files.forEach((f: any, idx: number) => {
              useStore.getState().addArtifact({
                id: `ai-art-${Date.now()}-${idx}`,
                projectId: newProjectId,
                type: 'code' as any,
                title: f.path,
                content: f.content,
                createdAt: Date.now()
              });
            });
          }

          // 3. Add CCC semantic nodes
          if (Array.isArray(data.cccNodes)) {
            useStore.getState().updateCCC(newProjectId, {
              nodes: data.cccNodes,
              lastUpdated: Date.now()
            });
          }

          // 4. Set PCards
          if (Array.isArray(data.pCards)) {
            useStore.getState().setPCards(newProjectId, data.pCards);
          }

          // 5. Add activity logs
          useStore.getState().addActivityLog(`Nexus AI cognitive compiler completed synthesis of "${data.name}"`, 'scaffold', newProjectId);

          // 6. Navigate and highlight
          useStore.getState().setCurrentProject(newProjectId);
          useStore.getState().setActiveView('workspace');

          setIsGenerating(false);
          setStep(1);
          setSelection(null);
          setProjectName('');
          setProjectDesc('');
          onClose();
        }, 800);
      })
      .catch(err => {
        console.error(err);
        setGenerationError(err.message || 'An unexpected error occurred during synthesis');
        setIsGenerating(false);
      })
      .finally(() => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      });
      return;
    }

    if (selection === 'git' && gitUrl) {
      cloneProjectFromGit(projectName || 'Cloned Repository', gitUrl);
    } else if (selection === 'upload' && file) {
      importProjectFromZip(projectName || file.name, file);
    } else {
      addProject({
        id: `project-${Date.now()}`,
        name: projectName || 'New Workspace',
        description: projectDesc || 'Newly created nexus workspace',
        scaffoldType: selection || 'blank',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        status: 'active',
        gitStatus: selection === 'git' ? {
          branch: 'main',
          isDirty: false,
          ahead: 0,
          behind: 0,
          stagedFiles: [],
          unstagedFiles: []
        } : undefined
      });
    }
    setStep(1);
    setSelection(null);
    setProjectName('');
    setProjectDesc('');
    setGitUrl('');
    setFile(null);
    onClose();
  };

  const selectedTemplate = [...coreTemplates, ...storeTemplates].find(t => t.id === selection);

  const generationSteps = [
    { id: 1, label: "Synthesizing Nexus Cogito Layer..." },
    { id: 2, label: "Assembling AST dependencies & packages..." },
    { id: 3, label: "Analyzing semantic intent with Gemini AI..." },
    { id: 4, label: "Compiling CCC files & system architecture..." }
  ];

  const modalContent = (
    <div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-workspace-title"
      onClick={() => {
        if (!isGenerating) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl max-h-[calc(100dvh-1rem)] sm:max-h-[88dvh] bg-[#0F1115] border border-[#2D333B] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 sm:px-6 sm:py-4 border-b border-[#2D333B] flex items-center justify-between bg-[#15181E] shrink-0">
          <h2 id="create-workspace-title" className="text-base sm:text-lg font-semibold tracking-wide text-[#F27D26] flex items-center gap-2 min-w-0 truncate">
            <Cpu className="w-5 h-5 text-[#F27D26] shrink-0" />
            <span className="truncate">Initialize Workspace</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center hover:bg-white/5 rounded-full transition-colors text-white/50 hover:text-white shrink-0 disabled:opacity-40"
            disabled={isGenerating}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6">
          {isGenerating ? (
            <div className="py-8 sm:py-12 flex flex-col items-center justify-center space-y-6 sm:space-y-8">
              <div className="relative flex items-center justify-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-primary/20 border-t-primary animate-spin" />
                <div className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                </div>
              </div>

              <div className="text-center space-y-2 max-w-md px-2">
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-white">Synthesizing workspace</h3>
                <div className="text-sm text-primary/90 font-medium min-h-[1.5rem]">
                  {generationSteps.find(s => s.id === generationStep)?.label || "Compiling..."}
                </div>
                <p className="text-xs text-white/50 leading-relaxed">
                  {projectName || "AI Generated Workspace"} is being scaffolded under the semantic context controller.
                </p>
              </div>

              <div className="w-full max-w-md bg-white/5 h-2 rounded-full overflow-hidden border border-white/10">
                <div 
                  className="bg-primary h-full transition-all duration-700 ease-out"
                  style={{ width: `${generationProgress}%` }}
                />
              </div>

              <div className="text-xs text-white/40 font-mono tabular-nums">
                Progress: {generationProgress}%
              </div>
            </div>
          ) : generationError ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-14 h-14 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto">
                <X className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">Synthesis failed</h3>
                <p className="text-sm text-white/50 max-w-md mx-auto">{generationError}</p>
              </div>
              <button 
                type="button"
                onClick={() => { setGenerationError(null); setIsGenerating(false); }}
                className="min-h-[44px] px-6 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-sm font-medium text-white transition-colors"
              >
                Retry configuration
              </button>
            </div>
          ) : step === 1 ? (
            <div className="space-y-6 pb-2">
              <section>
                <h3 className="text-xs font-semibold text-white/50 mb-3">Core engines</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {coreTemplates.map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      onClick={() => { setSelection(t.id); setStep(2); }}
                      className="flex flex-row sm:flex-col items-center sm:items-start gap-3 p-3.5 sm:p-4 min-h-[56px] rounded-xl border border-white/10 bg-white/[0.02] hover:border-primary/50 hover:bg-primary/5 active:bg-primary/10 transition-colors text-left group"
                    >
                      <div className="p-2.5 bg-white/5 rounded-lg group-hover:bg-primary/20 group-hover:text-primary transition-colors shrink-0">
                        <t.icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold text-sm text-white/95 leading-snug">{t.name}</h4>
                        <p className="text-xs text-white/50 mt-0.5 leading-snug">{t.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xs font-semibold text-white/50 shrink-0">Scaffold blueprints</h3>
                  <div className="h-px flex-1 bg-white/10" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {storeTemplates.map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      onClick={() => { setSelection(t.id); setStep(2); }}
                      className="flex flex-col gap-2.5 p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-primary/50 hover:bg-primary/5 active:bg-primary/10 transition-colors text-left group"
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <div className="p-2.5 bg-white/5 rounded-lg group-hover:bg-primary/20 group-hover:text-primary transition-colors shrink-0">
                          <Folder className="w-4 h-4" />
                        </div>
                        <span className="text-xs text-white/45">{t.category}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-white/95 group-hover:text-primary transition-colors">{t.name}</h4>
                        <p className="text-xs text-white/50 mt-1 leading-relaxed">{t.description}</p>
                      </div>
                      <div className="text-xs text-white/40 pt-0.5 truncate w-full">
                        {t.stack.join(' · ')}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <span className="text-xs font-medium text-white/50 mb-2 block">Selected starting point</span>
                <div className="p-3.5 sm:p-4 bg-white/[0.04] rounded-xl border border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm text-white/80">
                    Configuring{' '}
                    <span className="text-primary font-semibold">
                      {selectedTemplate?.name || (selection === 'ai' ? 'AI-Generated Scaffold' : 'Custom Workspace')}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-medium text-white/60 hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Change selection
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                {selection === 'git' && (
                  <div className="space-y-1.5">
                    <label htmlFor="git-url-input" className="text-xs text-white/60 block">Repository URL</label>
                    <input
                      id="git-url-input"
                      placeholder="https://github.com/owner/repository"
                      value={gitUrl}
                      onChange={(e) => setGitUrl(e.target.value)}
                      className="w-full min-h-[44px] bg-[#050505] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors text-white placeholder:text-white/30"
                    />
                  </div>
                )}
                {selection === 'upload' && (
                  <div className="flex flex-col gap-2.5">
                    <label className="w-full border-2 border-dashed border-[#2D333B] rounded-xl p-6 flex flex-col items-center justify-center gap-2.5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors cursor-pointer">
                      <input 
                        type="file" 
                        className="hidden" 
                        accept=".zip"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                      />
                      <Upload className={cn("w-7 h-7 transition-colors", file ? "text-green-400" : "text-[#F27D26]/70")} />
                      <div className="text-center">
                        <p className="text-sm font-medium text-white/80 break-all">{file ? file.name : "Tap to choose a ZIP archive"}</p>
                        <p className="text-xs text-white/40 mt-0.5">or drag and drop files here</p>
                      </div>
                    </label>
                    <p className="text-xs text-white/45 text-center">Nexus maps ingested files into semantic nodes after creation.</p>
                  </div>
                )}
                
                <div className="space-y-1.5">
                  <label htmlFor="workspace-name-input" className="text-xs text-white/60 block">Workspace name</label>
                  <input
                    id="workspace-name-input"
                    placeholder="My Workspace"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="w-full min-h-[44px] bg-[#050505] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors text-white placeholder:text-white/30"
                  />
                </div>

                {selection === 'ai' ? (
                  <div className="space-y-1.5">
                    <label htmlFor="workspace-desc-input" className="text-xs text-white/60 block">Describe what to build</label>
                    <textarea
                      id="workspace-desc-input"
                      placeholder="Describe your application in plain English (e.g., an off-grid solar monitoring dashboard with live current indicators and daily energy charts)"
                      rows={4}
                      value={projectDesc}
                      onChange={(e) => setProjectDesc(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2D333B] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors resize-none text-white placeholder:text-white/30 leading-relaxed"
                    />
                    <p className="text-xs text-[#F27D26]/90">
                      Synthesizes starter files, semantic graph nodes, and initial PCards via /api/scaffold.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label htmlFor="workspace-desc-input" className="text-xs text-white/60 block">Description</label>
                    <textarea
                      id="workspace-desc-input"
                      placeholder="Project intent or short summary..."
                      rows={3}
                      value={projectDesc}
                      onChange={(e) => setProjectDesc(e.target.value)}
                      className="w-full bg-[#050505] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors resize-none text-white placeholder:text-white/30"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {!isGenerating && !generationError && step === 2 && (
          <div className="px-4 py-3 sm:px-6 sm:py-4 border-t border-[#2D333B] bg-[#15181E] flex items-center gap-3 shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => { setStep(1); setSelection(null); }}
              className="flex-1 min-h-[44px] px-4 py-2.5 border border-[#2D333B] rounded-xl font-medium text-sm hover:bg-white/5 transition-colors text-white/75 whitespace-nowrap"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleCreate}
              className="flex-1 min-h-[44px] px-4 py-2.5 bg-primary text-black rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 whitespace-nowrap"
            >
              Finalize Build
            </button>
          </div>
        )}
      </div>
    </div>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
};
