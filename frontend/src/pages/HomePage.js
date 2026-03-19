import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import PlatformSection from '@/components/PlatformSection';
import GallerySection from '@/components/GallerySection';
import GetInvolvedSection from '@/components/GetInvolvedSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <PlatformSection />
      <GallerySection />
      <GetInvolvedSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
