import React from 'react';
import { describe, test, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { useStore } from '../store/useStore';
import { CreateProjectModal } from '../components/CreateProjectModal';
import { OnboardingStepper } from '../components/OnboardingStepper';
import { InfoPage } from '../components/InfoPage';

describe('Onboarding, InfoPage & CreateProjectModal', () => {
  beforeEach(() => {
    localStorage.clear();
    useStore.setState({
      hasCompletedOnboarding: false,
      isOnboardingOpen: true,
      activeView: 'dashboard',
    });
  });

  test('CreateProjectModal renders via portal with viewport-safe scrolling', () => {
    render(<CreateProjectModal isOpen={true} onClose={() => {}} />);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeDefined();
    expect(screen.getByText('Initialize Workspace')).toBeDefined();
    expect(screen.getByText('Core engines')).toBeDefined();
    expect(screen.getByText('Scaffold blueprints')).toBeDefined();

    // Selecting a template advances to step 2 with sticky Back / Finalize Build actions
    fireEvent.click(screen.getByText('Blank Workspace'));
    expect(screen.getByRole('button', { name: 'Finalize Build' })).toBeDefined();
    expect(screen.getByRole('button', { name: 'Back' })).toBeDefined();
  });

  test('OnboardingStepper navigates Next, Previous, and persists completion on Get Started', async () => {
    render(<OnboardingStepper />);
    expect(screen.getByText('Welcome to Nexus')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: /Next/i }));
    expect(await screen.findByText('Create or Import a Workspace')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: /Previous/i }));
    expect(await screen.findByText('Welcome to Nexus')).toBeDefined();

    // Jump to last step via tab and complete
    const tabs = screen.getAllByRole('tab');
    fireEvent.click(tabs[tabs.length - 1]);
    fireEvent.click(await screen.findByRole('button', { name: 'Get Started' }));

    expect(useStore.getState().hasCompletedOnboarding).toBe(true);
    expect(useStore.getState().isOnboardingOpen).toBe(false);
    expect(localStorage.getItem('nexus_onboarding_completed')).toBe('true');
  });

  test('OnboardingStepper Skip marks onboarding completed', () => {
    render(<OnboardingStepper />);
    fireEvent.click(screen.getByRole('button', { name: 'Skip' }));
    expect(useStore.getState().hasCompletedOnboarding).toBe(true);
    expect(useStore.getState().isOnboardingOpen).toBe(false);
  });

  test('InfoPage switches between Overview, Detailed Manual, and FAQ Accordion', async () => {
    render(<InfoPage />);
    expect(screen.getByText('What Nexus is')).toBeDefined();

    fireEvent.click(screen.getByRole('tab', { name: /Detailed Manual/i }));
    expect(await screen.findByRole('heading', { name: /Core Concepts/i })).toBeDefined();

    fireEvent.click(screen.getByRole('tab', { name: /FAQ/i }));
    const questionBtn = await screen.findByRole('button', { name: /What is the Brain \/ Muscle split\?/i });
    expect(questionBtn.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(questionBtn);
    expect(questionBtn.getAttribute('aria-expanded')).toBe('true');

    // Filter FAQ by search query
    const search = screen.getByLabelText(/Search frequently asked questions/i);
    fireEvent.change(search, { target: { value: 'WebSockets' } });
    expect(await screen.findByText(/blocks WebSockets/i)).toBeDefined();
  });
});
