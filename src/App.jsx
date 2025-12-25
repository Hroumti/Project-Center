import { lazy, Suspense } from 'react';
import Navigation from './components/sections/Navigation';
import Hero from './components/sections/Hero';

// Lazy load non-critical sections for better performance
const Features = lazy(() => import('./components/sections/Features'));
const Privacy = lazy(() => import('./components/sections/Privacy'));
const Platforms = lazy(() => import('./components/sections/Platforms'));
const Download = lazy(() => import('./components/sections/Download'));
const Footer = lazy(() => import('./components/sections/Footer'));

// Loading component for lazy-loaded sections
const SectionLoader = () => (
  <div className="flex items-center justify-center py-16">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
  </div>
);

function App() {
  const handleDownloadClick = () => {
    // Navigate to placeholder download URL as per requirements
    window.location.href = 'https://example.com/download/latest';
  };

  const handleViewAllPlatformsClick = () => {
    // Scroll to platforms section with smooth behavior
    const platformsSection = document.getElementById('platforms');
    if (platformsSection) {
      platformsSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      // Fallback to download section if platforms section doesn't exist
      const downloadSection = document.getElementById('download');
      if (downloadSection) {
        downloadSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  return (
    <div className='min-h-screen bg-white text-gray-800'>
      {/* Skip link for keyboard navigation accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
      >
        Skip to main content
      </a>

      {/* Navigation Header - Critical, load immediately */}
      <Navigation onDownloadClick={handleDownloadClick} />

      {/* Main Content - Proper section order for complete user journey */}
      <main id="main-content">
        {/* Hero Section - Critical, load immediately */}
        <Hero 
          onPrimaryClick={handleDownloadClick}
          onSecondaryClick={handleViewAllPlatformsClick}
        />

        {/* Non-critical sections - Lazy loaded for performance */}
        <Suspense fallback={<SectionLoader />}>
          {/* Features Section - Product capabilities showcase */}
          <Features />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          {/* Privacy Section - Privacy and offline-first benefits */}
          <Privacy />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          {/* Platforms Section - Cross-platform compatibility */}
          <Platforms />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          {/* Download Section - Final conversion point */}
          <Download />
        </Suspense>
      </main>

      {/* Footer - Supporting information */}
      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
