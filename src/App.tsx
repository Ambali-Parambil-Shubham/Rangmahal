import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OurStory } from './components/OurStory';
import { Categories } from './components/Categories';
import { CategoryGalleryModal } from './components/CategoryGalleryModal';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Projects } from './components/Projects';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { OurWork } from './components/OurWork';
import { Lightbox } from './components/Lightbox';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SpaceCategory, ProjectItem } from './types';
import { siteConfig } from './config/siteConfig';
import { AuthProvider } from './admin/context/AuthContext';
import { AdminApp } from './admin/AdminApp';

export const App: React.FC = () => {
  // Check if current URL is under /admin route
  const isAdminRoute = window.location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <AuthProvider>
        <AdminApp />
      </AuthProvider>
    );
  }

  // =======================================================================
  // PUBLIC WEBSITE (Accessible without authentication)
  // =======================================================================
  const [selectedCategory, setSelectedCategory] = useState<SpaceCategory | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactRequirement, setContactRequirement] = useState<string>('');

  // Lightbox state
  const [lightboxImages, setLightboxImages] = useState<{ url: string; caption: string }[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Dynamic Content Synchronization from Backend CMS (Drafts excluded)
  const [dynamicProjects, setDynamicProjects] = useState<ProjectItem[]>(siteConfig.projects);
  const [dynamicCategories, setDynamicCategories] = useState<SpaceCategory[]>(siteConfig.categories);

  useEffect(() => {
    const fetchLiveContent = async () => {
      try {
        const res = await fetch('/api/public/content');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            if (json.data.projects && json.data.projects.length > 0) {
              setDynamicProjects(json.data.projects);
            }
            if (json.data.categories && json.data.categories.length > 0) {
              setDynamicCategories(json.data.categories);
            }
          }
        }
      } catch (e) {
        // Fallback gracefully to default static config
      }
    };

    fetchLiveContent();
  }, []);

  // Smooth scroll handler
  const scrollToSection = (sectionId: string) => {
    setSelectedCategory(null);
    setSelectedProject(null);

    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleOpenLightbox = (images: { url: string; caption: string }[], initialIndex: number) => {
    setLightboxImages(images);
    setLightboxIndex(initialIndex);
    setIsLightboxOpen(true);
  };

  const handleLightboxPrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? lightboxImages.length - 1 : prev - 1));
  };

  const handleLightboxNext = () => {
    setLightboxIndex((prev) => (prev === lightboxImages.length - 1 ? 0 : prev + 1));
  };

  const handleEnquireForItem = (itemTitle: string) => {
    setSelectedCategory(null);
    setSelectedProject(null);
    setContactRequirement(itemTitle);
    setTimeout(() => {
      scrollToSection('contact');
    }, 100);
  };

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;

    if (hash.startsWith('category=')) {
      const slug = hash.replace('category=', '');
      const found = dynamicCategories.find(c => c.slug === slug);
      if (found) setSelectedCategory(found);
    } else if (hash.startsWith('project=')) {
      const slug = hash.replace('project=', '');
      const found = dynamicProjects.find(p => p.slug === slug);
      if (found) setSelectedProject(found);
    } else {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [dynamicCategories, dynamicProjects]);

  return (
    <div className="min-h-screen flex flex-col bg-offwhite text-brandDark selection:bg-burgundy selection:text-beige">
      {/* SECTION 01 — Header & Navigation */}
      <Header onNavigate={scrollToSection} />

      <main className="flex-grow">
        {/* SECTION 02 — Hero */}
        <Hero
          onExploreWork={() => scrollToSection('projects')}
          onContactClick={() => scrollToSection('contact')}
          onDiscoverStudio={() => scrollToSection('our-story')}
        />

        {/* SECTION 03 — Our Story (Directly visible, no Read More buttons) */}
        <OurStory />

        {/* SECTION 04 — Categories / Explore Our Spaces */}
        <Categories onSelectCategory={(cat) => setSelectedCategory(cat)} />

        {/* SECTION 05 — Why Choose Us */}
        <WhyChooseUs />

        {/* SECTION 06 — Projects (Categorized strictly by design style) */}
        <Projects onSelectProject={(proj) => setSelectedProject(proj)} />

        {/* SECTION 07 — Our Work (SEPARATE collective portfolio gallery) */}
        <OurWork onOpenLightbox={handleOpenLightbox} />

        {/* SECTION 08 & 09 — Contact & Google Maps Integration */}
        <Contact initialRequirement={contactRequirement} />
      </main>

      {/* SECTION 10 — Footer & Instagram */}
      <Footer onNavigate={scrollToSection} />

      {/* MODAL 1: Individual Category Space Gallery */}
      <CategoryGalleryModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
        onOpenLightbox={handleOpenLightbox}
        onEnquire={handleEnquireForItem}
      />

      {/* MODAL 2: Individual Project Detail View */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenLightbox={handleOpenLightbox}
        onEnquire={handleEnquireForItem}
      />

      {/* FULLSCREEN LIGHTBOX: High-Resolution Photographic Viewer */}
      <Lightbox
        isOpen={isLightboxOpen}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setIsLightboxOpen(false)}
        onPrev={handleLightboxPrev}
        onNext={handleLightboxNext}
      />
    </div>
  );
};
