/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { DoctorDetailPage } from './pages/DoctorDetailPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { WellnessPage } from './pages/WellnessPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FaqsPage } from './pages/FaqsPage';
import { JournalPage } from './pages/JournalPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { BookPage } from './pages/BookPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import {
  JOURNAL_ARTICLES,
  VETERINARIANS,
  VETERINARY_SERVICES,
} from './data/clinicData';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const exists = VETERINARY_SERVICES.some((s) => s.slug === slug);
      return exists ? (
        <ServiceDetailPage slug={slug} onNavigate={navigate} />
      ) : (
        <NotFoundPage onNavigate={navigate} />
      );
    }
    if (currentPath === '/doctors') {
      return <DoctorsPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/doctors/')) {
      const slug = currentPath.replace('/doctors/', '');
      const exists = VETERINARIANS.some((d) => d.slug === slug);
      return exists ? (
        <DoctorDetailPage slug={slug} onNavigate={navigate} />
      ) : (
        <NotFoundPage onNavigate={navigate} />
      );
    }
    if (currentPath === '/facilities') {
      return <FacilitiesPage />;
    }
    if (currentPath === '/wellness') {
      return <WellnessPage onNavigate={navigate} />;
    }
    if (currentPath === '/testimonials') {
      return <TestimonialsPage />;
    }
    if (currentPath === '/faqs') {
      return <FaqsPage />;
    }
    if (currentPath === '/journal') {
      return <JournalPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/journal/')) {
      const slug = currentPath.replace('/journal/', '');
      const exists = JOURNAL_ARTICLES.some((a) => a.slug === slug);
      return exists ? (
        <ArticleDetailPage slug={slug} onNavigate={navigate} />
      ) : (
        <NotFoundPage onNavigate={navigate} />
      );
    }
    if (currentPath === '/book') {
      return <BookPage />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/privacy') {
      return <LegalPage mode="privacy" />;
    }
    if (currentPath === '/terms') {
      return <LegalPage mode="terms" />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EE] text-[#252C2A]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
