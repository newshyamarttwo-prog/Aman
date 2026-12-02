/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutAndValues } from './components/AboutAndValues';
import { AuthModal } from './components/AuthModal';
import { ContactAndFooter } from './components/ContactAndFooter';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { DownloadAppModal, PlansComingSoonModal } from './components/InfoModals';
import { MemberDashboard } from './components/MemberDashboard';
import { Navbar } from './components/Navbar';
import { PortfolioView } from './components/PortfolioView';
import { ServicesAndPlans } from './components/ServicesAndPlans';
import { PlanItem } from './data/siteContent';
import {
  CooperativeState,
  RegisteredGroup,
  SEED_COOPERATIVE_STATE,
  SEED_GROUP,
} from './utils/banking';

const GROUPS_STORAGE_KEY = 'aman_ai_groups_v1';
const COOP_STATE_KEY = 'aman_ai_coop_state_v1';
const SESSION_KEY = 'aman_ai_session_v1';

type ActiveScreen = 'landing' | 'dashboard' | 'portfolio';

export default function App() {
  const [registeredGroups, setRegisteredGroups] = useState<RegisteredGroup[]>(() => {
    try {
      const saved = window.localStorage.getItem(GROUPS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [SEED_GROUP];
  });

  const [coopState, setCoopState] = useState<CooperativeState>(() => {
    try {
      const saved = window.localStorage.getItem(COOP_STATE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore storage errors
    }
    return SEED_COOPERATIVE_STATE;
  });

  const [activeUser, setActiveUser] = useState<RegisteredGroup | null>(() => {
    try {
      const saved = window.localStorage.getItem(SESSION_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const [screen, setScreen] = useState<ActiveScreen>('landing');
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: 'login' | 'register';
  }>({ open: false, mode: 'login' });
  const [selectedPlan, setSelectedPlan] = useState<PlanItem | null>(null);
  const [downloadOpen, setDownloadOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(GROUPS_STORAGE_KEY, JSON.stringify(registeredGroups));
    } catch {
      // ignore
    }
  }, [registeredGroups]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COOP_STATE_KEY, JSON.stringify(coopState));
    } catch {
      // ignore
    }
  }, [coopState]);

  useEffect(() => {
    try {
      if (activeUser) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
      } else {
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore
    }
  }, [activeUser]);

  const handleLoginSuccess = (group: RegisteredGroup) => {
    setActiveUser(group);
    setAuthModal({ open: false, mode: 'login' });
    setScreen('dashboard');
    window.scrollTo(0, 0);
  };

  const handleRegisterSuccess = (group: RegisteredGroup) => {
    setRegisteredGroups((prev) => [...prev, group]);
    setActiveUser(group);
    setAuthModal({ open: false, mode: 'register' });
    setScreen('dashboard');
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setActiveUser(null);
    setScreen('landing');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activeUser={activeUser}
        onOpenLogin={() => setAuthModal({ open: true, mode: 'login' })}
        onOpenDashboard={() => {
          setScreen('dashboard');
          window.scrollTo(0, 0);
        }}
        onGoHome={() => setScreen('landing')}
      />

      {screen === 'dashboard' && activeUser ? (
        <MemberDashboard
          group={activeUser}
          state={coopState}
          onUpdateState={setCoopState}
          onBackToLanding={() => {
            setScreen('landing');
            window.scrollTo(0, 0);
          }}
          onLogout={handleLogout}
        />
      ) : screen === 'portfolio' ? (
        <PortfolioView
          onBackToHome={() => {
            setScreen('landing');
            window.scrollTo(0, 0);
          }}
        />
      ) : (
        <main>
          <HeroSection
            activeUser={activeUser}
            onOpenLogin={() => setAuthModal({ open: true, mode: 'login' })}
            onOpenRegister={() => setAuthModal({ open: true, mode: 'register' })}
            onOpenDownloadApp={() => setDownloadOpen(true)}
            onOpenDashboard={() => {
              setScreen('dashboard');
              window.scrollTo(0, 0);
            }}
          />
          <AboutAndValues />
          <ServicesAndPlans onSelectPlan={(plan) => setSelectedPlan(plan)} />
          <GallerySection />
          <ContactAndFooter
            onOpenPortfolio={() => {
              setScreen('portfolio');
              window.scrollTo(0, 0);
            }}
          />
        </main>
      )}

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        registeredGroups={registeredGroups}
        onClose={() => setAuthModal({ ...authModal, open: false })}
        onLoginSuccess={handleLoginSuccess}
        onRegisterSuccess={handleRegisterSuccess}
      />

      <PlansComingSoonModal
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
        onStartFreePlan={() => setAuthModal({ open: true, mode: 'register' })}
      />

      <DownloadAppModal
        isOpen={downloadOpen}
        onClose={() => setDownloadOpen(false)}
      />
    </div>
  );
}
