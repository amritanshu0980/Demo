import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import CategorySection from "../components/CategorySection";
import TopRatedSection from "../components/TopRatedSection";
import CitiesSection from "../components/CitiesSection";
import OwnLibrarySection from "../components/OwnLibrarySection";
import ReviewsSection from "../components/ReviewsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import Footer from "../components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-white font-kanit">
      {/* Header */}
      <Header />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Categories Section */}
      <CategorySection />
      
      {/* Top Rated Libraries */}
      <TopRatedSection />
      
      {/* Cities Section */}
      <CitiesSection />
      
      {/* Combined Section with Reviews and Own Library */}
      <section className="w-full py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col xl:flex-row justify-between items-start gap-8 xl:gap-16">
          <ReviewsSection />
          <div className="flex-shrink-0 mx-auto xl:mx-0">
            <OwnLibrarySection />
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <TestimonialsSection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
