import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { TeamIntroSection } from './components/sections/TeamIntroSection';
import { HeroSection } from './components/sections/HeroSection';
import { HookSection } from './components/sections/HookSection';
import { ProblemSection } from './components/sections/ProblemSection';
import { SolutionSection } from './components/sections/SolutionSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { WorkflowSection } from './components/sections/WorkflowSection';
import { AttendanceSystemSection } from './components/sections/AttendanceSystemSection';
import { RolesSection } from './components/sections/RolesSection';
import { ArchitectureSection } from './components/sections/ArchitectureSection';
import { ShowcaseSection } from './components/sections/ShowcaseSection';
import { FutureSection } from './components/sections/FutureSection';
import { ThankYouSection } from './components/sections/ThankYouSection';
import {
  INITIAL_ARCHITECTURE_LAYERS,
  INITIAL_TEAM_MEMBERS,
  SCREENSHOT_PLACEHOLDERS,
} from './data/presentationData';

const SECTION_IDS = [
  'team',
  'hook',
  'problem',
  'home',
  'solution',
  'features',
  'workflow',
  'attendance-system',
  'roles',
  'architecture',
  'showcase',
  'future',
  'thank-you',
];

function mapSectionToNavId(sectionId: string): string {
  if (sectionId === 'hook') return 'problem';
  if (sectionId === 'attendance-system') return 'features';
  if (sectionId === 'roles') return 'workflow';
  if (sectionId === 'showcase' || sectionId === 'future' || sectionId === 'thank-you') {
    return 'architecture';
  }
  return sectionId;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('team');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(mapSectionToNavId(entry.target.id));
            break;
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.05,
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070609] text-slate-100 selection:bg-amber-500/30">
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main>
          {/* Section 01: Team Introduction */}
          <TeamIntroSection
            members={INITIAL_TEAM_MEMBERS}
            onEnterPresentation={() => scrollToSection('hook')}
          />

          {/* Section 02: Workplace Problem & Hook */}
          <HookSection onNextSection={() => scrollToSection('problem')} />

          {/* Section 03: The Problem Comparison */}
          <ProblemSection />

          {/* Section 04: Cinematic Hero (Solution Reveal) */}
          <HeroSection
            onExplore={() => scrollToSection('solution')}
            onJumpFeatures={() => scrollToSection('features')}
          />

          {/* Section 05: Our Solution */}
          <SolutionSection />

          {/* Section 06: Core Features */}
          <FeaturesSection />

          {/* Section 07: How It Works */}
          <WorkflowSection />

          {/* Section 08: Smart Attendance System */}
          <AttendanceSystemSection />

          {/* Section 09: User Roles & Permissions */}
          <RolesSection />

          {/* Section 10: System Architecture & Technologies */}
          <ArchitectureSection layers={INITIAL_ARCHITECTURE_LAYERS} />

          {/* Section 11: Live Project Showcase */}
          <ShowcaseSection screenshots={SCREENSHOT_PLACEHOLDERS} />

          {/* Section 12: Future Improvements */}
          <FutureSection />

          {/* Section 13: Team Thank You & 3D Gift Box */}
          <ThankYouSection members={INITIAL_TEAM_MEMBERS} />
        </main>
      </div>
    </MotionConfig>
  );
}
