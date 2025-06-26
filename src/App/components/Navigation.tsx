import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, Home, Book, LayoutDashboard, Shield, User, MessageSquare, Menu, X, ChevronDown } from 'lucide-react';
import { useAuth } from '../../components/AuthContext';
import { supabase } from '../../lib/supabase';

interface NavigationProps {
  isSuperAdmin: boolean;
  isAdmin: boolean;
  showDashboard: boolean;
  showProfile: boolean;
  setShowDashboard: (show: boolean) => void;
  setShowProfile: (show: boolean) => void;
  setShowAuth: (show: boolean, isSignUp?: boolean) => void;
}

interface NavItem {
  icon: React.ReactNode;
  text: string;
  path: string;
  onClick: () => void;
  isDropdown?: boolean;
  dropdownName?: string;
  dropdownItems?: {
    text: string;
    description: string;
    path: string;
    onClick: () => void;
  }[];
}

export function Navigation({
  isSuperAdmin,
  isAdmin,
  showDashboard,
  showProfile,
  setShowDashboard,
  setShowProfile,
  setShowAuth
}: NavigationProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRefs = {
    'study-abroad': useRef<HTMLDivElement>(null),
    resources: useRef<HTMLDivElement>(null)
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeDropdown) {
        const activeRef = dropdownRefs[activeDropdown as keyof typeof dropdownRefs];
        if (activeRef?.current && !activeRef.current.contains(event.target as Node)) {
          console.log("Click outside dropdown:", activeDropdown, "Closing dropdown");
          setActiveDropdown(null);
        } else {
          console.log("Click inside dropdown or ref not found:", activeDropdown);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeDropdown]);

  // Add useEffect to log state changes
  useEffect(() => {
    console.log("Active dropdown changed:", activeDropdown);
  }, [activeDropdown]);

  // Add effect to highlight specific dropdown items
  useEffect(() => {
    if (activeDropdown) {
      // Highlight specific items in the dropdown
      setTimeout(() => {
        const highlightItems = ["Course Finder", "Scholarship Finder", "Consultancy Directory", "Knowledge Hub"];
        
        document.querySelectorAll('.nav-dropdown-item').forEach(item => {
          const itemText = item.textContent || '';
          
          highlightItems.some(highlight => {
            if (itemText.includes(highlight)) {
              item.classList.add('highlight-item');
              return true;
            }
            return false;
          });
        });
        
        console.log("Added highlight classes to dropdown items");
      }, 100);
    }
  }, [activeDropdown]);

  const handleNavClick = (action: () => void) => {
    action();
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (dropdownName: string) => {
    console.log("Toggling dropdown:", dropdownName, "Current active:", activeDropdown);
    
    // Always close any other active dropdown first
    if (activeDropdown && activeDropdown !== dropdownName) {
      console.log("Closing previously active dropdown:", activeDropdown);
    }
    
    // Toggle the requested dropdown
    if (activeDropdown === dropdownName) {
      console.log("Closing dropdown:", dropdownName);
      setActiveDropdown(null);
    } else {
      console.log("Opening dropdown:", dropdownName);
      setActiveDropdown(dropdownName);
      
      // Debug visibility
      setTimeout(() => {
        console.log("After setting dropdown state, active dropdown:", dropdownName);
        const dropdownElement = document.querySelector(`.${dropdownName}-dropdown .nav-dropdown-content`);
        console.log("Dropdown element visible:", dropdownElement ? dropdownElement.getBoundingClientRect() : "not found");
      }, 100);
    }
  };

  const navItems: NavItem[] = [
    {
      icon: <Home className="h-5 w-5" />,
      text: "Home",
      path: "/",
      onClick: () => {
        setShowDashboard(false);
        setShowProfile(false);
        navigate('/');
      }
    },
    {
      icon: <GraduationCap className="h-5 w-5" />,
      text: "Study Abroad",
      path: "/study-abroad",
      onClick: () => {
        console.log("Over Seas button clicked");
        toggleDropdown('study-abroad');
      },
      isDropdown: true,
      dropdownName: 'study-abroad',
      dropdownItems: [
        {
          text: "Course Finder",
          description: "Search international programs by country, field,...",
          path: "/course-finder",
          onClick: () => navigate('/course-finder')
        },
        {
          text: "Scholarship Finder",
          description: "Find scholarships based on eligibility and preferences",
          path: "/scholarship-finder",
          onClick: () => navigate('/scholarship-finder')
        },
        {
          text: "Consultancy Directory",
          description: "Connect with verified education consultants",
          path: "/agencies",
          onClick: () => navigate('/agencies')
        },
        {
          text: "Find a Buddy",
          description: "Connect with students heading to the same destination",
          path: "/find-buddy",
          onClick: () => navigate('/find-buddy')
        }
      ]
    },
    {
      icon: <Book className="h-5 w-5" />,
      text: "Blog",
      path: "/resources",
      onClick: () => {
        console.log("Resources button clicked");
        toggleDropdown('resources');
      },
      isDropdown: true,
      dropdownName: 'resources',
      dropdownItems: [
        {
          text: "Knowledge Hub",
          description: "Guides and tips for studying abroad",
          path: "/knowledge-hub",
          onClick: () => navigate('/knowledge-hub')
        },
        {
          text: "Exam Blog",
          description: "Resources for IELTS, Duolingo, and PTE...",
          path: "/knowledge-hub?tab=exam",
          onClick: () => navigate('/knowledge-hub?tab=exam')
        },
        {
          text: "Visa Information",
          description: "Study visa requirements and processes for different countries",
          path: "/visa-info",
          onClick: () => navigate('/visa-info')
        }
      ]
    },
    {
      icon: <User className="h-5 w-5" />,
      text: "About",
      path: "/about",
      onClick: () => {
        setShowDashboard(false);
        setShowProfile(false);
        navigate('/about');
      }
    },
    {
      icon: <MessageSquare className="h-5 w-5" />,
      text: "Contact Us",
      path: "/contact",
      onClick: () => {
        setShowDashboard(false);
        setShowProfile(false);
        navigate('/contact');
      }
    }
  ];

  if (user) {
    if (isSuperAdmin) {
      navItems.push({
        icon: <Shield className="h-5 w-5" />,
        text: "Super Admin",
        path: "/dashboard",
        onClick: () => {
          setShowDashboard(true);
          setShowProfile(false);
        }
      });
    } else if (isAdmin) {
      navItems.push({
        icon: <LayoutDashboard className="h-5 w-5" />,
        text: "Dashboard",
        path: "/dashboard",
        onClick: () => {
          setShowDashboard(true);
          setShowProfile(false);
        }
      });
    } else {
      navItems.push({
        icon: <User className="h-5 w-5" />,
        text: "Profile",
        path: "/profile",
        onClick: () => {
          setShowDashboard(false);
          setShowProfile(true);
        }
      });
    }
  }

  return (
    <nav className="sticky top-0 z-50 py-4" style={{background: 'transparent', boxShadow: 'none'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{background: 'transparent'}}>
        {/* Single row navigation with all elements in a single line */}
        <div className="flex justify-center items-center">
          {/* Mobile menu button - only visible on mobile */}
          <div className="md:hidden absolute left-4">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2.5 rounded-full text-gray-700 hover:text-primary focus:outline-none transition-colors"
              style={{background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(8px)'}}
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          
          {/* Desktop navigation with all elements in the same pill - centered */}
          <div className="hidden md:flex items-center justify-center w-full">
            <div className="navbar-glassmorphic navbar-pill flex items-center gap-4 px-6 py-2 mx-auto">
              {/* Logo */}
              <Link to="/" className="flex-shrink-0">
                <span className="text-xl font-bold text-primary cursor-pointer">
                  Admissions<span className="text-secondary">.app</span>
                </span>
              </Link>
              
              {/* Divider */}
              <div className="h-6 w-px bg-gray-200/30"></div>
              
              {/* Navigation Links */}
              <div className="flex items-center space-x-1">
                {navItems.map((item, index) => (
                  <div key={index} className="relative px-1">
                    {item.isDropdown ? (
                      <div 
                        ref={dropdownRefs[item.dropdownName as keyof typeof dropdownRefs]} 
                        className={`nav-dropdown ${item.dropdownName}-dropdown`}
                      >
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log(`Dropdown button clicked: ${item.dropdownName}`);
                            item.onClick();
                          }}
                          className={`nav-link inline-flex items-center group ${
                            activeDropdown === item.dropdownName ? 'nav-link-active' : ''
                          }`}
                        >
                          <span className="nav-icon mr-1.5 group-hover:text-primary">{item.icon}</span>
                          <span>{item.text}</span>
                          <ChevronDown className={`ml-0.5 h-4 w-4 transform transition-transform group-hover:text-primary ${
                            activeDropdown === item.dropdownName ? 'rotate-180' : ''
                          }`} />
                        </button>
                        {activeDropdown === item.dropdownName && (
                          <div className="nav-dropdown-content animate-fadeIn visible" style={{display: 'block', opacity: 1, visibility: 'visible'}}>
                            {item.dropdownName === 'study-abroad' ? (
                              <div>
                                <div className="dropdown-bar">
                                  <div className="dropdown-bar-title">
                                    <GraduationCap className="h-5 w-5" />
                                    <span>Study Abroad Options</span>
                                  </div>
                                  <div className="dropdown-bar-actions">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveDropdown(null);
                                      }}
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <div className="p-4">
                                  <div className="dropdown-section">
                                    <div className="dropdown-section-title">
                                      <GraduationCap className="h-4 w-4" />
                                      <span>Educational Opportunities</span>
                                    </div>
                                    <div className="study-abroad-grid">
                                      {item.dropdownItems?.map((dropdownItem, idx) => (
                                        <Link
                                          key={idx}
                                          to={dropdownItem.path}
                                          onClick={() => {
                                            setActiveDropdown(null);
                                            dropdownItem.onClick();
                                          }}
                                          className="nav-dropdown-item block cursor-pointer group transition-all"
                                          style={{ '--item-index': idx } as React.CSSProperties}
                                        >
                                          <div className="flex items-center">
                                            <div className="p-1.5 mr-3 rounded-full bg-primary/10 text-primary">
                                              {item.icon}
                                            </div>
                                            <div className="flex-1">
                                              <div className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">{dropdownItem.text}</div>
                                              <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">{dropdownItem.description}</div>
                                            </div>
                                          </div>
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="dropdown-feature-item mt-4">
                                    <div className="dropdown-feature-title">New: Find Your Perfect University Match</div>
                                    <div className="dropdown-feature-description">
                                      Our AI-powered matching system helps you find the best universities based on your profile and preferences.
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ) : item.dropdownName === 'resources' ? (
                              <div>
                                <div className="dropdown-bar">
                                  <div className="dropdown-bar-title">
                                    <Book className="h-5 w-5" />
                                    <span>Knowledge Resources</span>
                                  </div>
                                  <div className="dropdown-bar-actions">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveDropdown(null);
                                      }}
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <div className="p-4">
                                  <div className="dropdown-section">
                                    <div className="dropdown-section-title">
                                      <Book className="h-4 w-4" />
                                      <span>Learning Resources</span>
                                    </div>
                                    <div className="space-y-2">
                                      {item.dropdownItems?.map((dropdownItem, idx) => (
                                        <Link
                                          key={idx}
                                          to={dropdownItem.path}
                                          onClick={() => {
                                            setActiveDropdown(null);
                                            dropdownItem.onClick();
                                          }}
                                          className="nav-dropdown-item block cursor-pointer group transition-all"
                                          style={{ '--item-index': idx } as React.CSSProperties}
                                        >
                                          <div className="flex items-center">
                                            <div className="p-1.5 mr-3 rounded-full bg-primary/10 text-primary">
                                              {item.icon}
                                            </div>
                                            <div className="flex-1">
                                              <div className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">{dropdownItem.text}</div>
                                              <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">{dropdownItem.description}</div>
                                            </div>
                                          </div>
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="dropdown-feature-item mt-4">
                                    <div className="dropdown-feature-title">Latest: June 2025 Visa Updates</div>
                                    <div className="dropdown-feature-description">
                                      Check out the latest visa requirement changes for popular study destinations.
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div>
                                <div className="dropdown-bar">
                                  <div className="dropdown-bar-title">
                                    {item.icon}
                                    <span>{item.text} Options</span>
                                  </div>
                                  <div className="dropdown-bar-actions">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveDropdown(null);
                                      }}
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <div className="py-3 px-4">
                                  {item.dropdownItems?.map((dropdownItem, idx) => (
                                    <Link
                                      key={idx}
                                      to={dropdownItem.path}
                                      onClick={() => {
                                        console.log("Dropdown item clicked:", dropdownItem.text);
                                        setActiveDropdown(null);
                                        dropdownItem.onClick();
                                      }}
                                      className="nav-dropdown-item block cursor-pointer group transition-all"
                                    >
                                      <div className="flex items-center">
                                        <div className="p-1.5 mr-3 rounded-full bg-primary/10 text-primary">
                                          {item.icon}
                                        </div>
                                        <div className="flex-1">
                                          <div className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">{dropdownItem.text}</div>
                                          <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">{dropdownItem.description}</div>
                                        </div>
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        to={item.path}
                        onClick={() => handleNavClick(item.onClick)}
                        className={`nav-link inline-flex items-center group ${
                          location.pathname === item.path ? 'nav-link-active' : ''
                        }`}
                      >
                        <span className="nav-icon mr-1.5 group-hover:text-primary">{item.icon}</span>
                        <span>{item.text}</span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>
              
              {/* Divider */}
              <div className="h-6 w-px bg-gray-200/30"></div>
              
              {/* Auth Buttons */}
              <div className="flex items-center space-x-3">
                {user ? (
                  <button
                    onClick={() => supabase.auth.signOut()}
                    className="button-primary button-hover-effect text-sm px-5 py-2 rounded-full transition-all shadow-sm"
                    style={{backgroundColor: '#2563EB', color: 'white'}}
                  >
                    <span className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Sign Out
                    </span>
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => setShowAuth(true, false)}
                      className="button-primary button-hover-effect text-sm px-5 py-2.5 rounded-full transition-all shadow-sm animate-fadeIn"
                      style={{
                        background: 'linear-gradient(135deg, #2e54c4 0%, #3d5afe 100%)',
                        color: 'white',
                        transform: 'translateZ(0)'
                      }}
                    >
                      <span className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                        </svg>
                        Sign In
                      </span>
                    </button>
                    <button
                      onClick={() => setShowAuth(true, true)}
                      className="button-secondary button-hover-effect sign-up-effect pulse-animation text-sm px-5 py-2.5 rounded-full transition-all shadow-sm relative overflow-hidden"
                      style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#2563EB',
                        border: '1px solid rgba(229, 231, 235, 0.8)',
                        transform: 'translateZ(0)'
                      }}
                    >
                      <div className="sparkle sparkle-1"></div>
                      <div className="sparkle sparkle-2"></div>
                      <div className="sparkle sparkle-3"></div>
                      <span className="flex items-center relative z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                        Sign Up
                      </span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mobile-menu-glassmorphic mt-4 animate-fadeIn">
            <div className="p-4 space-y-2">
              {/* Logo in mobile view */}
              <div className="flex justify-center mb-4">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="inline-block">
                  <span className="text-xl font-bold text-primary cursor-pointer">
                    Admissions<span className="text-secondary">.app</span>
                  </span>
                </Link>
              </div>
              
              <div className="h-px w-full bg-gray-200/30 my-3"></div>
              
              {/* Navigation items */}
              {navItems.map((item, index) => (
                <div key={index}>
                  <button
                    onClick={() => item.isDropdown ? item.onClick() : navigate(item.path)}
                    className={`mobile-nav-item w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-left rounded-lg transition-colors ${
                      location.pathname === item.path
                        ? 'text-primary bg-primary/10'
                        : 'text-gray-700 hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    {item.icon}
                    <span>{item.text}</span>
                    {item.isDropdown && (
                      <ChevronDown className={`ml-auto h-4 w-4 transform transition-transform ${
                        activeDropdown === item.dropdownName ? 'rotate-180' : ''
                      }`} />
                    )}
                  </button>
                  {item.isDropdown && activeDropdown === item.dropdownName && (
                    <div className={`py-3 space-y-3 animate-fadeIn ${item.dropdownName}-dropdown`}>
                      {item.dropdownName === 'study-abroad' ? (
                        <>
                          <div className="mobile-dropdown-bar">
                            <div className="mobile-dropdown-bar-title">
                              <GraduationCap className="h-4 w-4" />
                              <span>Study Abroad Options</span>
                            </div>
                          </div>
                          <div className="px-3">
                            {item.dropdownItems?.map((dropdownItem, idx) => (
                              <Link
                                key={idx}
                                to={dropdownItem.path}
                                onClick={() => {
                                  setActiveDropdown(null);
                                  setIsMobileMenuOpen(false);
                                  dropdownItem.onClick();
                                }}
                                className="nav-dropdown-item block cursor-pointer group rounded-full transition-all my-3"
                                style={{ '--item-index': idx } as React.CSSProperties}
                              >
                                <div className="flex items-center">
                                  <div className="p-1 mr-2 rounded-full bg-primary/10 text-primary">
                                    {item.icon}
                                  </div>
                                  <div className="flex-1">
                                    <div className="text-sm font-medium text-gray-900 mb-1 group-hover:text-primary transition-colors">{dropdownItem.text}</div>
                                    <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">{dropdownItem.description}</div>
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </>
                      ) : item.dropdownName === 'resources' ? (
                        <>
                          <div className="mobile-dropdown-bar">
                            <div className="mobile-dropdown-bar-title">
                              <Book className="h-4 w-4" />
                              <span>Knowledge Resources</span>
                            </div>
                          </div>
                          <div className="px-3">
                            {item.dropdownItems?.map((dropdownItem, idx) => (
                              <Link
                                key={idx}
                                to={dropdownItem.path}
                                onClick={() => {
                                  setActiveDropdown(null);
                                  setIsMobileMenuOpen(false);
                                  dropdownItem.onClick();
                                }}
                                className="nav-dropdown-item block cursor-pointer group rounded-full transition-all my-3"
                                style={{ '--item-index': idx } as React.CSSProperties}
                              >
                                <div className="flex items-center">
                                  <div className="p-1 mr-2 rounded-full bg-primary/10 text-primary">
                                    {item.icon}
                                  </div>
                                  <div className="flex-1">
                                    <div className="text-sm font-medium text-gray-900 mb-1 group-hover:text-primary transition-colors">{dropdownItem.text}</div>
                                    <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">{dropdownItem.description}</div>
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="mobile-dropdown-bar">
                            <div className="mobile-dropdown-bar-title">
                              {item.icon}
                              <span>{item.text} Options</span>
                            </div>
                          </div>
                          <div className="px-3">
                            {item.dropdownItems?.map((dropdownItem, idx) => (
                              <Link
                                key={idx}
                                to={dropdownItem.path}
                                onClick={() => {
                                  console.log("Mobile dropdown item clicked:", dropdownItem.text);
                                  setActiveDropdown(null);
                                  setIsMobileMenuOpen(false);
                                  dropdownItem.onClick();
                                }}
                                className="nav-dropdown-item block cursor-pointer group rounded-full transition-all my-3"
                              >
                                <div className="flex items-center">
                                  <div className="p-1 mr-2 rounded-full bg-primary/10 text-primary">
                                    {item.icon}
                                  </div>
                                  <div className="flex-1">
                                    <div className="text-sm font-medium text-gray-900 mb-1 group-hover:text-primary transition-colors">{dropdownItem.text}</div>
                                    <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">{dropdownItem.description}</div>
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
              
              <div className="h-px w-full bg-gray-200/30 my-2"></div>
              
              {/* Auth buttons */}
              <div className="pt-1">
                {user ? (
                  <button
                    onClick={() => {
                      supabase.auth.signOut();
                      setIsMobileMenuOpen(false);
                    }}
                    className="button-primary button-hover-effect w-full flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-medium text-white rounded-full transition-all shadow-sm"
                    style={{
                      background: 'linear-gradient(135deg, #2e54c4 0%, #3d5afe 100%)',
                      color: 'white',
                      transform: 'translateZ(0)'
                    }}
                  >
                    <span className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Sign Out
                    </span>
                  </button>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <button
                      onClick={() => {
                        setShowAuth(true, false);
                        setIsMobileMenuOpen(false);
                      }}
                      className="button-primary button-hover-effect w-full flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-medium text-white rounded-full transition-all shadow-sm animate-fadeIn"
                      style={{
                        background: 'linear-gradient(135deg, #2e54c4 0%, #3d5afe 100%)',
                        color: 'white',
                        transform: 'translateZ(0)'
                      }}
                    >
                      <span className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                        </svg>
                        Sign In
                      </span>
                    </button>
                    <button
                      onClick={() => {
                        setShowAuth(true, true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="button-secondary button-hover-effect sign-up-effect pulse-animation w-full flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-medium rounded-full transition-all shadow-sm relative overflow-hidden"
                      style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#2563EB',
                        border: '1px solid rgba(229, 231, 235, 0.8)',
                        transform: 'translateZ(0)'
                      }}
                    >
                      <div className="sparkle sparkle-1"></div>
                      <div className="sparkle sparkle-2"></div>
                      <div className="sparkle sparkle-3"></div>
                      <span className="flex items-center relative z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                        Sign Up
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}