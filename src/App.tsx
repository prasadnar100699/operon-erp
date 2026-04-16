import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import HorizontalWalkthrough from './components/HorizontalWalkthrough';
import GridViewShowcase from './components/GridViewShowcase';
import ModulePreviews from './components/ModulePreviews';
import Workflow from './components/Workflow';
import Screenshots from './components/Screenshots';
import Benefits from './components/Benefits';
import TargetAudience from './components/TargetAudience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <HorizontalWalkthrough />
        <GridViewShowcase />
        <ModulePreviews />
        <Workflow />
        <Screenshots />
        <Benefits />
        <TargetAudience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
