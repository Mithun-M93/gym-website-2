import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProgramsSection from './components/ProgramsSection';
import MembershipSection from './components/MembershipSection';
import TrainersSection from './components/TrainersSection';
import FacilitiesSection from './components/FacilitiesSection';
import TimetableSection from './components/TimetableSection';
import TransformationsSection from './components/TransformationsSection';
import GallerySection from './components/GallerySection';
import BmiCalculatorSection from './components/BmiCalculatorSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ActionModals, { ModalMode } from './components/ActionModals';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('premium');
  const [trialInterest, setTrialInterest] = useState<string>('Strength Training');

  const openJoinModal = (planId = 'premium') => {
    setSelectedPlanId(planId);
    setModalMode('membership');
  };

  const openTrialModal = (interest = 'Strength Training') => {
    setTrialInterest(interest);
    setModalMode('trial');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar
        onOpenJoinModal={(planId) => openJoinModal(planId)}
        onOpenTrialModal={() => openTrialModal()}
      />

      <main>
        <HeroSection
          onOpenJoinModal={() => openJoinModal('premium')}
          onOpenTrialModal={() => openTrialModal('General Club Trial')}
        />
        <AboutSection />
        <ProgramsSection
          onBookProgramTrial={(programTitle) => openTrialModal(programTitle)}
        />
        <MembershipSection onSelectPlan={(planId) => openJoinModal(planId)} />
        <TrainersSection
          onBookTrainerTrial={(trainerName) =>
            openTrialModal(`Personal Coaching with ${trainerName}`)
          }
        />
        <FacilitiesSection />
        <TimetableSection />
        <TransformationsSection />
        <GallerySection />
        <BmiCalculatorSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />

      <ActionModals
        mode={modalMode}
        initialPlanId={selectedPlanId}
        initialProgramOrTrainer={trialInterest}
        onClose={() => setModalMode(null)}
        onSwitchMode={(next) => setModalMode(next)}
      />
    </div>
  );
}
