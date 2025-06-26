import React, { createContext, useContext, useState, useEffect } from 'react';

interface LoadingContextType {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

const LoadingContext = createContext<LoadingContextType>({
  isLoading: true,
  setLoading: () => {},
});

export const useLoading = () => useContext(LoadingContext);

// Enhanced Loading Page Component
const LoadingPage: React.FC<{ message?: string }> = ({ message = "Loading your experience" }) => {
  const [dots, setDots] = useState('');
  const [progress, setProgress] = useState(0);
  const [glowOpacity, setGlowOpacity] = useState(0.2);

  useEffect(() => {
    // Dots animation
    const dotsInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 400);

    // Progress animation - more natural progression
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        
        // Slower at the beginning and end, faster in the middle
        const increment = prev < 30 ? 
          Math.random() * 5 + 2 : 
          (prev > 70 ? Math.random() * 3 + 1 : Math.random() * 10 + 5);
        
        return Math.min(prev + increment, 100);
      });
    }, 180);

    // Pulsating glow effect
    const glowInterval = setInterval(() => {
      setGlowOpacity(prev => 
        prev <= 0.2 ? 0.5 : 0.2
      );
    }, 1500);

    return () => {
      clearInterval(dotsInterval);
      clearInterval(progressInterval);
      clearInterval(glowInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center overflow-hidden">      {/* Animated background particles with improved movement */}
      <div className="absolute inset-0">
        {[...Array(25)].map((_, i) => {
          // Pre-calculate random values for CSS variables
          const moveX = Math.random() * 200 - 100;
          const moveY = Math.random() * 200 - 100;
          const moveX2 = Math.random() * 200 - 100;
          const moveY2 = Math.random() * 200 - 100;
          const moveX3 = Math.random() * 200 - 100;
          const moveY3 = Math.random() * 200 - 100;
          
          return (
            <div
              key={i}
              className="absolute bg-purple-400 rounded-full opacity-20"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                boxShadow: '0 0 8px 2px rgba(168, 85, 247, 0.3)',
                animation: `float-particle ${Math.random() * 10 + 15}s linear infinite`,
                animationDirection: i % 2 === 0 ? 'alternate' : 'alternate-reverse',
                transform: `translateX(${Math.random() * 50 - 25}px) translateY(${Math.random() * 50 - 25}px)`,
                '--move-x': `${moveX}px`,
                '--move-y': `${moveY}px`,
                '--move-x2': `${moveX2}px`,
                '--move-y2': `${moveY2}px`,
                '--move-x3': `${moveX3}px`,
                '--move-y3': `${moveY3}px`,
              } as React.CSSProperties}
            />
          );
        })}
      </div>

      {/* Main loading content */}
      <div className="relative z-10 text-center max-w-md mx-auto px-6">
        {/* Graduation Cap Animation */}
        <div className="mb-12 relative">
          <div 
            className="w-32 h-32 mx-auto mb-6 relative"
            style={{
              filter: `drop-shadow(0 0 20px rgba(168, 85, 247, ${glowOpacity}))`
            }}
          >
            {/* Outer spinning orbit */}
            <div className="absolute inset-0 rounded-full" style={{
              background: 'conic-gradient(from 0deg, #a855f7, #ec4899, #a855f7)',
              animation: 'orbit-spin 4s linear infinite',
              clipPath: 'circle(50% at center)',
              opacity: 0.7
            }}></div>
            
            {/* Inner glowing circle */}
            <div className="absolute inset-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full" style={{
              animation: 'pulse-glow 2s ease-in-out infinite',
              boxShadow: '0 0 20px 5px rgba(168, 85, 247, 0.3) inset, 0 0 30px 5px rgba(236, 72, 153, 0.2)'
            }}>
              {/* Graduation Cap */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
                  filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))',
                  animation: 'float-cap 3s ease-in-out infinite'
                }}>
                  <path d="M12 4L3 9L12 14L21 9L12 4Z" fill="currentColor" />
                  <path d="M19 13V17.5C19 18.163 18.7366 18.7989 18.2678 19.2678C17.7989 19.7366 17.163 20 16.5 20C15.837 20 15.2011 19.7366 14.7322 19.2678C14.2634 18.7989 14 18.163 14 17.5V13M3 9L12 14L21 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
          
          {/* Ambient glow effect */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, rgba(168, 85, 247, 0.1) 40%, transparent 70%)',
            animation: 'ambient-glow 4s ease-in-out infinite alternate'
          }}></div>
        </div>

        {/* Loading title with animated gradient */}
        <h1 className="text-4xl font-bold mb-4 relative" style={{
          background: 'linear-gradient(-45deg, #a855f7, #ec4899, #3b82f6, #a855f7)',
          backgroundSize: '300% 300%',
          animation: 'gradient-shift 5s ease infinite',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 2px 15px rgba(168, 85, 247, 0.3)'
        }}>
          Admissions.app
        </h1>

        {/* Dynamic message with improved styling */}
        <p className="text-slate-200 text-lg mb-8 min-h-[28px] font-light tracking-wide" style={{
          textShadow: '0 2px 10px rgba(168, 85, 247, 0.5)'
        }}>
          {message}{dots}
        </p>

        {/* Progress bar with enhanced animation */}
        <div className="relative mb-8">
          <div className="w-full h-3 bg-slate-800/50 rounded-full overflow-hidden backdrop-blur-sm" style={{
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.3), 0 1px 1px rgba(255,255,255,0.05)'
          }}>
            <div 
              className="h-full rounded-full relative"
              style={{ 
                width: `${Math.min(progress, 100)}%`,
                background: 'linear-gradient(90deg, #a855f7, #ec4899)',
                boxShadow: '0 0 10px rgba(168, 85, 247, 0.5)',
                transition: 'width 0.3s ease-out'
              }}
            >
              {/* Shimmering effect */}
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                animation: 'shimmer 2s linear infinite',
                transform: 'skewX(-20deg)',
                backgroundSize: '200% 100%'
              }}></div>
            </div>
          </div>
          <div className="text-xs text-slate-300 mt-2 text-center font-medium" style={{
            textShadow: '0 1px 3px rgba(0,0,0,0.3)'
          }}>
            {Math.round(Math.min(progress, 100))}%
          </div>
        </div>

        {/* Animated icons showing what's loading */}
        <div className="flex justify-center space-x-6 mb-4">
          {[
            { icon: '🎓', label: 'Courses' },
            { icon: '🏆', label: 'Scholarships' },
            { icon: '🌍', label: 'Universities' }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center" style={{
              animation: 'fade-in-up 0.5s ease-out both',
              animationDelay: `${i * 0.2 + 0.5}s`
            }}>
              <div className="text-2xl mb-1" style={{
                animation: 'float-icon 3s ease-in-out infinite',
                animationDelay: `${i * 0.3}s`
              }}>{item.icon}</div>
              <div className="text-xs text-slate-300">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Subtle moving dots */}
        <div className="flex justify-center space-x-3 mt-8">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #a855f7, #ec4899)',
                animation: 'dot-bounce 1s infinite',
                animationDelay: `${i * 0.15}s`,
                boxShadow: '0 0 10px rgba(168, 85, 247, 0.5)'
              }}
            />
          ))}
        </div>
      </div>

      {/* Corner decorations with animation */}
      <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-purple-400/30 rounded-tl-lg" style={{
        animation: 'corner-pulse 3s ease-in-out infinite alternate'
      }}></div>
      <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-purple-400/30 rounded-tr-lg" style={{
        animation: 'corner-pulse 3s ease-in-out infinite alternate',
        animationDelay: '0.5s'
      }}></div>
      <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-purple-400/30 rounded-bl-lg" style={{
        animation: 'corner-pulse 3s ease-in-out infinite alternate',
        animationDelay: '1s'
      }}></div>
      <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-purple-400/30 rounded-br-lg" style={{
        animation: 'corner-pulse 3s ease-in-out infinite alternate',
        animationDelay: '1.5s'
      }}></div>

      {/* Subtle grid overlay with animation */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(168, 85, 247, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          animation: 'grid-move 30s linear infinite'
        }}
      />
    </div>
  );
};

interface LoadingProviderProps {
  children: React.ReactNode;
}

export const LoadingProvider: React.FC<LoadingProviderProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentMessage, setCurrentMessage] = useState("Initializing your experience");

  // Loading messages rotation - more engaging and educational messages
  const messages = [
    "Initializing your global education journey",
    "Loading 15,000+ international courses", 
    "Preparing 1,200+ scholarship opportunities",
    "Connecting to universities worldwide",
    "Setting up your personalized dashboard"
  ];

  // Only show loading screen on first app load using sessionStorage
  useEffect(() => {
    // Check if this is the first load in this session
    const hasLoaded = sessionStorage.getItem('hasLoadedBefore');
    
    if (hasLoaded) {
      // If already loaded once in this session, skip the loading screen
      setIsLoading(false);
      return;
    }

    // First load in this session - show loading screen with rotating messages
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
      messageIndex = (messageIndex + 1) % messages.length;
      setCurrentMessage(messages[messageIndex]);
    }, 800);

    // Deterministic loading animation with natural progression
    // Starts quickly, slows down in the middle for excitement, then finishes quickly
    const loadingSteps = [
      { duration: 300, target: 20 },  // Quick initial progress
      { duration: 1000, target: 60 }, // Slower middle progress (builds anticipation)
      { duration: 800, target: 90 },  // Picks up again
      { duration: 500, target: 100 }  // Quick finish
    ];
    
    let currentStep = 0;
    let startTime = Date.now();
    let startProgress = 0;
    
    const smoothProgress = () => {
      const step = loadingSteps[currentStep];
      const elapsed = Date.now() - startTime;
      const progress = elapsed / step.duration;
      
      if (progress >= 1) {
        startProgress = step.target;
        currentStep++;
        
        if (currentStep >= loadingSteps.length) {
          // Loading complete
          clearInterval(progressInterval);
          setTimeout(() => {
            // Mark as loaded in this session
            sessionStorage.setItem('hasLoadedBefore', 'true');
            setIsLoading(false);
          }, 500); // Short pause at 100% for satisfaction
          return;
        }
        
        startTime = Date.now();
        return;
      }
        // Calculate the next target based on current step's progress
      const prevTarget = currentStep > 0 ? loadingSteps[currentStep - 1].target : 0;
      const range = step.target - prevTarget;
      
      // Apply easing function for smoother animation
      const eased = easeInOutCubic(progress);
      const easedCurrent = prevTarget + range * eased;
      
      // Update loading message at key milestones
      if (Math.floor(easedCurrent / 20) > Math.floor(startProgress / 20)) {
        messageIndex = (messageIndex + 1) % messages.length;
        setCurrentMessage(messages[messageIndex]);
      }
      
      startProgress = easedCurrent;
    };
    
    const progressInterval = setInterval(smoothProgress, 30);

    return () => {
      clearTimeout(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  // Easing function for smooth progress animation
  const easeInOutCubic = (t: number): number => {
    return t < 0.5 
      ? 4 * t * t * t 
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const setLoading = (loading: boolean) => {
    if (loading) {
      setCurrentMessage("Loading...");
    }
    setIsLoading(loading);
  };

  return (
    <LoadingContext.Provider value={{ isLoading, setLoading }}>
      <div className="relative">
        {/* Main content */}
        <div className={`transition-opacity duration-700 ${isLoading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          {children}
        </div>
        
        {/* Loading overlay with smooth transition */}
        {isLoading && (
          <div className="fixed inset-0 z-50 transition-opacity duration-300">
            <LoadingPage message={currentMessage} />
          </div>
        )}
      </div>
    </LoadingContext.Provider>
  );
};