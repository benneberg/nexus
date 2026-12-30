import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Layers,
  MessageSquare,
  Share2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { ONBOARDING_STEPS, OnboardingStepItem } from '../data/appContent';
import { cn } from '../lib/utils';

const StepIcon = ({ name, className }: { name: OnboardingStepItem['icon']; className?: string }) => {
  switch (name) {
    case 'compass':
      return <Compass className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'message':
      return <MessageSquare className={className} />;
    case 'git-graph':
      return <Share2 className={className} />;
    case 'shield-check':
      return <ShieldCheck className={className} />;
  }
};

export const OnboardingStepper = () => {
  const { isOnboardingOpen, completeOnboarding, closeOnboarding, setActiveView } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const totalSteps = ONBOARDING_STEPS.length;
  const step = ONBOARDING_STEPS[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSteps - 1;
  const progressPercent = Math.round(((currentIndex + 1) / totalSteps) * 100);

  useEffect(() => {
    if (isOnboardingOpen) {
      setCurrentIndex(0);
      setDirection(1);
    }
  }, [isOnboardingOpen]);

  useEffect(() => {
    if (!isOnboardingOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeOnboarding();
      } else if (e.key === 'ArrowRight' && currentIndex < totalSteps - 1) {
        setDirection(1);
        setCurrentIndex((i) => Math.min(totalSteps - 1, i + 1));
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setDirection(-1);
        setCurrentIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOnboardingOpen, currentIndex, totalSteps, closeOnboarding]);

  if (!isOnboardingOpen) return null;

  const goToStep = (nextIdx: number) => {
    if (nextIdx === currentIndex || nextIdx < 0 || nextIdx >= totalSteps) return;
    setDirection(nextIdx > currentIndex ? 1 : -1);
    setCurrentIndex(nextIdx);
  };

  const handleNext = () => {
    if (isLast) {
      completeOnboarding();
      if (step.targetView) {
        setActiveView(step.targetView);
      }
      return;
    }
    goToStep(currentIndex + 1);
  };

  const handlePrev = () => {
    if (!isFirst) goToStep(currentIndex - 1);
  };

  const handleOpenManual = () => {
    completeOnboarding();
    setActiveView('info');
  };

  const content = (
    <div
      className="fixed inset-0 z-[250] flex items-end sm:items-center justify-center bg-black/85 backdrop-blur-sm p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-step-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 12 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl max-h-[calc(100dvh-1rem)] sm:max-h-[88dvh] bg-[#0F1115] border border-[#2D333B] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
      >
        {/* Top bar with progress */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 border-b border-white/10 bg-[#15181E] shrink-0 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-white/50 tabular-nums">
                Step {currentIndex + 1} of {totalSteps}
                <span aria-hidden="true"> · </span>
                <span>{step.previewTag}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={closeOnboarding}
                className="min-h-[36px] px-3 text-xs font-medium text-white/60 hover:text-white rounded-lg hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                Skip
              </button>
              <button
                type="button"
                onClick={closeOnboarding}
                aria-label="Close onboarding"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center text-white/45 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stepper progress indicators */}
          <div className="space-y-2">
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-primary transition-all duration-300 ease-out rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="grid grid-cols-5 gap-1.5" role="tablist" aria-label="Onboarding steps">
              {ONBOARDING_STEPS.map((item, idx) => {
                const isDone = idx < currentIndex;
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Step ${idx + 1}: ${item.title}`}
                    onClick={() => goToStep(idx)}
                    className={cn(
                      'flex items-center justify-center sm:justify-start gap-1.5 px-2 py-1.5 rounded-lg text-xs transition-colors min-h-[34px]',
                      isActive
                        ? 'bg-primary/15 text-primary font-medium'
                        : isDone
                          ? 'bg-white/[0.04] text-white/75 hover:bg-white/[0.08]'
                          : 'text-white/35 hover:bg-white/[0.04] hover:text-white/60'
                    )}
                  >
                    <span
                      className={cn(
                        'w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 tabular-nums',
                        isActive
                          ? 'bg-primary text-black'
                          : isDone
                            ? 'bg-white/15 text-white'
                            : 'bg-white/10 text-white/50'
                      )}
                    >
                      {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                    </span>
                    <span className="hidden sm:inline truncate text-[11px]">
                      {idx === 0 ? 'Welcome' : idx === 1 ? 'Workspaces' : idx === 2 ? 'Steer' : idx === 3 ? 'Context' : 'Extend'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scrollable step content */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: direction * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -20 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <StepIcon name={step.icon} className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-primary font-medium">{step.subtitle}</p>
                  <h2 id="onboarding-step-title" className="text-xl sm:text-2xl font-bold text-white tracking-tight text-balance">
                    {step.title}
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                {step.description}
              </p>

              {/* Key highlights */}
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
                {step.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-white/70">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              {/* Next action callout */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-white/50">
                <span className="flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>
                    {isLast ? 'Finish to enter the workspace or open the manual.' : `Up next: ${ONBOARDING_STEPS[currentIndex + 1].title}`}
                  </span>
                </span>
                {isLast && (
                  <button
                    type="button"
                    onClick={handleOpenManual}
                    className="inline-flex items-center gap-1.5 text-primary hover:text-white transition-colors font-medium whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Read full manual
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation footer */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 border-t border-white/10 bg-[#15181E] flex items-center justify-between gap-3 shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={handlePrev}
            disabled={isFirst}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-white/10 text-sm font-medium text-white/80 hover:bg-white/5 transition-colors inline-flex items-center gap-1.5 disabled:opacity-35 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-primary text-black text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5 shadow-lg shadow-primary/20 whitespace-nowrap shrink-0"
          >
            <span>{isLast ? 'Get Started' : 'Next'}</span>
            {!isLast && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </motion.div>
    </div>
  );

  if (typeof document === 'undefined') return content;
  return createPortal(content, document.body);
};
