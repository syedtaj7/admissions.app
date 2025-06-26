import React from 'react';
import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { Search, Award, FileText, Users, Map, Book, GraduationCap } from 'lucide-react';
import { SectionHeading, Button, Card, Container } from '../../components/common';

interface HomePageProps {
  setShowAuth?: (show: boolean, isSignUp?: boolean) => void;
}

export function HomePage({ setShowAuth }: HomePageProps = {}) {
  const stats = [
    { number: '2,500+', label: 'Universities' },
    { number: '15,000+', label: 'Courses' },
    { number: '1,200+', label: 'Scholarships' },
    { number: '50,000+', label: 'Students Helped' },
  ];

  const features = [
    {
      icon: <Search className="w-8 h-8 text-primary" aria-hidden="true" />,
      title: 'Course Finder',
      description: 'Search through thousands of courses worldwide with intuitive filters for program type, location, and tuition fees.',
      link: '/course-finder',
    },
    {
      icon: <Award className="w-8 h-8 text-orange-500" aria-hidden="true" />,
      title: 'Scholarship Finder',
      description: 'Discover international scholarships with detailed eligibility indicators and comprehensive application guidance.',
      link: '/scholarship-finder',
    },
    {
      icon: <FileText className="w-8 h-8 text-emerald-500" aria-hidden="true" />,
      title: 'Application Tracker',
      description: 'Track all your university applications with visual timelines, deadline reminders, and document management.',
      link: '/application-tracker',
    },
    {
      icon: <Users className="w-8 h-8 text-primary" aria-hidden="true" />,
      title: 'Find a Buddy',
      description: 'Connect with international students already studying at your dream university for insights and guidance.',
      link: '/find-buddy',
    },
    {
      icon: <Map className="w-8 h-8 text-orange-500" aria-hidden="true" />,
      title: 'Consultancy Directory',
      description: 'Find verified education consultants with trust scores, reviews, and expertise in your target country and field.',
      link: '/agencies',
    },
    {
      icon: <Book className="w-8 h-8 text-emerald-500" aria-hidden="true" />,
      title: 'Knowledge Hub',
      description: 'Access expert guides, visa information, and application resources to help with your study abroad journey.',
      link: '/knowledge-hub',
    },
  ];

  const testimonials = [
    {
      initials: 'SA',
      name: 'Sarah A.',
      university: 'Now at University of Toronto',
      quote: "Admissions.app helped me find the perfect program and track all my applications in one place. I wouldn't have gotten into my dream university without it!",
      bgColor: 'bg-primary',
    },
    {
      initials: 'MK',
      name: 'Michael K.',
      university: 'Now at LSE',
      quote: "The scholarship finder feature saved me thousands of dollars! I found funding opportunities I never would have discovered otherwise.",
      bgColor: 'bg-emerald-500',
    },
    {
      initials: 'JL',
      name: 'Jessica L.',
      university: 'Now at TU Munich',
      quote: "Finding a buddy who was already studying at my university made the transition so much easier. We're still friends to this day!",
      bgColor: 'bg-orange-500',
    },
  ];

  // Structured data for SEO
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Admissions.app",
    "url": "https://admissions.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://admissions.app/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Admissions.app",
    "url": "https://admissions.app",
    "logo": "https://admissions.app/logo.png",
    "description": "A comprehensive platform for international students to find courses, scholarships, and connect with study abroad experts.",
    "sameAs": [
      "https://twitter.com/admissionsapp",
      "https://facebook.com/admissionsapp",
      "https://linkedin.com/company/admissionsapp"
    ]
  };

  return (
    <>
      <SEO 
        title="Admissions.app | Your Complete Study Abroad Platform"
        description="Find courses, scholarships, and connect with students worldwide. The #1 platform for international students planning to study abroad with 15,000+ courses and 1,200+ scholarships."
        keywords={[
          "study abroad", 
          "international education", 
          "course finder", 
          "scholarship finder", 
          "university applications", 
          "international students", 
          "education consultants", 
          "study buddy"
        ]}
        ogType="website"
        ogImage="/images/home-page-banner.jpg"
        schema={[websiteSchema, organizationSchema]}
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <header className="relative bg-gradient-to-b from-blue-50 to-white py-28 px-4 sm:px-6 lg:px-8 diagonal-pattern overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-64 bg-gradient-radial from-accent/5 to-transparent opacity-70"></div>
          <div className="absolute bottom-0 left-0 w-3/4 h-64 bg-gradient-radial from-primary/5 to-transparent opacity-70"></div>
          
          <Container size="default" className="relative z-10">
            <div className="text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight text-3d animate-fadeIn">
                India's First <span className="relative inline-block">
                  <span className="relative z-10 text-primary">Overseas Education</span>
                  <span className="absolute -bottom-1 left-0 w-full h-1.5 bg-primary/20 rounded-full"></span>
                  <span className="absolute -bottom-1 left-0 w-2/3 h-1.5 bg-primary/40 rounded-full animate-pulse"></span>
                </span> aggregator
              </h1>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto mb-10 leading-relaxed animate-slideUp">
                Discover 15,000+ courses worldwide, track applications to top universities, and connect with international students on our comprehensive platform.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                <Button 
                  as="link" 
                  to="/agencies" 
                  size="lg" 
                  variant="primary"
                  className="shadow-blue-lg hover:shadow-blue transform hover:-translate-y-1 glossy"
                  aria-label="Start your study abroad journey"
                >
                  Get Started
                </Button>
                <Button 
                  as="link" 
                  to="/about" 
                  size="lg" 
                  variant="secondary"
                  aria-label="Learn more about our study abroad platform"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </Container>

          {/* Floating elements */}
          <div className="absolute top-1/4 left-10 w-20 h-20 opacity-20 animate-float" style={{ animationDelay: "0.5s" }}>
            <GraduationCap className="w-full h-full text-primary" />
          </div>
          <div className="absolute bottom-1/4 right-10 w-16 h-16 opacity-20 animate-float" style={{ animationDelay: "1.2s" }}>
            <Award className="w-full h-full text-accent" />
          </div>

          {/* Stats */}
          <section aria-labelledby="stats-heading" className="max-w-6xl mx-auto mt-20">
            <h2 id="stats-heading" className="sr-only">Key statistics about our platform</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="stats-card text-center p-6 transform transition-all hover:shadow-md hover:-translate-y-1"
                >
                  <div className="stat-number mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>
        </header>

        <main>
          {/* Features Section */}
          <section aria-labelledby="features-heading" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 gradient-mesh">
            <Container>
              <SectionHeading
                title="Everything You Need for Your Education Journey"
                subtitle="All the tools and resources to make your international education journey smooth and successful, from course selection to visa preparation."
                className="text-3d"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-16">
                {features.map((feature, index) => (
                  <Link 
                    key={index} 
                    to={feature.link || '#'} 
                    className="border-gradient group"
                  >
                    <div className="border-gradient-content p-8 flex flex-col h-full feature-card">
                      <div className="mb-5 transform transition-transform group-hover:scale-110 text-primary">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                      <p className="text-gray-600 flex-grow">{feature.description}</p>
                      <div className="mt-4 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore {feature.title} →
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Container>
          </section>

          {/* CTA Section */}
          <section aria-labelledby="cta-heading" className="cta-gradient py-24 px-4 sm:px-6 lg:px-8">
            <Container size="small">
              <div className="text-center relative overflow-hidden">
                {/* Decorative dots */}
                <div className="absolute top-0 left-0 w-20 h-20 opacity-10">
                  <div className="w-2 h-2 bg-white rounded-full absolute top-0 left-0"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute top-0 left-8"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute top-0 left-16"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute top-8 left-0"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute top-8 left-8"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute top-8 left-16"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute top-16 left-0"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute top-16 left-8"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute top-16 left-16"></div>
                </div>
                <div className="absolute bottom-0 right-0 w-20 h-20 opacity-10">
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-0 right-0"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-0 right-8"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-0 right-16"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-8 right-0"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-8 right-8"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-8 right-16"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-16 right-0"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-16 right-8"></div>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-16 right-16"></div>
                </div>

                {/* Floating graduation caps */}
                <div className="absolute -top-4 -left-4 opacity-10 animate-float" style={{ animationDelay: "0.3s" }}>
                  <GraduationCap className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -bottom-4 -right-4 opacity-10 animate-float" style={{ animationDelay: "0.7s" }}>
                  <GraduationCap className="w-12 h-12 text-white" />
                </div>
                
                <div className="relative mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white" style={{ 
                    textShadow: '0 2px 15px rgba(255, 255, 255, 0.3)',
                    letterSpacing: '0.025em',
                    background: 'linear-gradient(135deg, #ffffff 10%, #c9e0ff 50%, #ffffff 90%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'pulse 3s infinite ease-in-out'
                  }}>
                    Ready to Begin Your Global Education Journey?
                  </h2>
                  <p className="text-blue-100 font-medium text-lg max-w-3xl mx-auto leading-relaxed" style={{
                    textShadow: '0 1px 8px rgba(0, 0, 0, 0.2)',
                    letterSpacing: '0.015em',
                  }}>
                    Join <span className="font-bold text-white animate-pulse" style={{ 
                      textShadow: '0 0 10px rgba(255, 255, 255, 0.5)' 
                    }}>50,000+</span> students who have successfully found their path to top universities worldwide
                  </p>
                </div>
                
                <Button
                  onClick={() => {
                    if (setShowAuth) {
                      setShowAuth(true, true);
                    }
                  }}
                  variant="secondary"
                  size="lg"
                  className="shadow-lg hover:shadow-xl transform hover:-translate-y-1 mt-6 relative overflow-hidden glossy"
                  aria-label="Create your free account to start your study abroad journey"
                >
                  <span className="relative z-10">Create Free Account</span>
                </Button>
              </div>
            </Container>
          </section>

          {/* Testimonials Section */}
          <section aria-labelledby="testimonials-heading" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50 diagonal-pattern">
            <Container>
              <SectionHeading
                title="What Students Say"
                subtitle="Hear from international students who have successfully navigated their education journey with our platform."
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="testimonial-card p-8 relative bg-white animate-rotateIn" style={{ animationDelay: `${index * 0.2}s` }}>
                    {/* Quote mark decoration */}
                    <div className="absolute -top-3 -left-3 text-5xl text-gray-100 font-serif">"</div>
                    
                    <p className="text-gray-600 italic mb-6 relative z-10">"{testimonial.quote}"</p>
                    
                    <div className="flex items-center mt-6">
                      <div className={`w-12 h-12 ${testimonial.bgColor} text-white rounded-full flex items-center justify-center font-semibold shadow-md`} aria-hidden="true">
                        {testimonial.initials}
                      </div>
                      <div className="ml-4">
                        <div className="font-semibold text-gray-800">{testimonial.name}</div>
                        <div className="text-gray-600 text-sm">{testimonial.university}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 overlay-dots">
          <Container>
            <div className="flex flex-col md:flex-row justify-between items-center mb-12">
              <div className="mb-8 md:mb-0">
                <Link to="/" className="font-bold text-2xl text-primary flex items-center">
                  <div className="bg-primary/10 rounded-full p-2 mr-3">
                    <GraduationCap className="h-7 w-7 text-primary" />
                  </div>
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Admissions.app
                  </span>
                </Link>
                <p className="text-gray-600 mt-3 max-w-md text-sm">
                  Your comprehensive platform for international students to find courses, scholarships, and connect with study abroad experts.
                </p>
              </div>
              <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                <Link to="/terms" className="text-gray-600 hover:text-primary transition-colors text-sm">Terms of Service</Link>
                <Link to="/privacy" className="text-gray-600 hover:text-primary transition-colors text-sm">Privacy Policy</Link>
                <Link to="/about" className="text-gray-600 hover:text-primary transition-colors text-sm">About Us</Link>
                <Link to="/contact" className="text-gray-600 hover:text-primary transition-colors text-sm">Contact Us</Link>
              </nav>
            </div>
            <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-600 mb-4 md:mb-0 text-sm">© {new Date().getFullYear()} Admissions.app. All rights reserved.</p>
              <div className="flex space-x-4">
                <a href="https://twitter.com/admissionsapp" className="text-gray-400 hover:text-primary transition-colors bg-white p-2 rounded-full shadow-sm" aria-label="Twitter">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="https://facebook.com/admissionsapp" className="text-gray-400 hover:text-primary transition-colors bg-white p-2 rounded-full shadow-sm" aria-label="Facebook">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://linkedin.com/company/admissionsapp" className="text-gray-400 hover:text-primary transition-colors bg-white p-2 rounded-full shadow-sm" aria-label="LinkedIn">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </Container>
        </footer>
      </div>
    </>
  );
}
