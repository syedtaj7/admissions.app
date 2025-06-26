import React, { createContext, useContext, useState, useEffect } from 'react';
import { FaGraduationCap } from 'react-icons/fa';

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
  const [taglineComplete, setTaglineComplete] = useState(false);
  const tagline = "if it's not here, it's not there.";

  // Dots animation
  useEffect(() => {
    const dotsInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    
    return () => clearInterval(dotsInterval);
  }, []);

  // Deterministic progress bar (goes from 0 to 100 over 4.5 seconds)
  useEffect(() => {
    const startTime = Date.now();
    const duration = 4500; // 4.5 seconds
    
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(100, (elapsed / duration) * 100);
      setProgress(newProgress);
      
      if (newProgress >= 100) {
        clearInterval(progressInterval);
      }
    }, 50);
    
    return () => clearInterval(progressInterval);
  }, []);
  // Tagline completion tracking
  useEffect(() => {
    // Mark as complete immediately
    const completeTimer = setTimeout(() => {
      setTaglineComplete(true);
      // Add a class we can check for in the LoadingProvider
      const taglineElement = document.querySelector('.tagline-wrapper');
      if (taglineElement) {
        taglineElement.classList.add('tagline-complete');
      }
    }, 500);
    
    return () => clearTimeout(completeTimer);
  }, []);

  return (    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20 animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Main loading content */}        <div className="relative z-10 text-center max-w-md mx-auto px-6 flex flex-col items-center justify-center min-h-screen py-12">        
        {/* Logo/Icon area */}
        <div className="mb-10 relative">
          <div className="w-28 h-28 mx-auto mb-8 relative">            
            {/* Outer spinning ring */}            
            <div className="absolute inset-0 border-4 border-blue-500/30 rounded-full animate-spin" style={{ borderTopColor: '#2e54c4', borderRightColor: 'rgba(94, 53, 177, 0.6)' }}></div>
            {/* Inner pulsing circle */}
            <div className="absolute inset-4 bg-gradient-to-r from-blue-500 to-accent rounded-full animate-pulse flex items-center justify-center overflow-visible">
              <div className="animate-float z-10">
                <FaGraduationCap className="text-white text-4xl" style={{ filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.7))' }} />
              </div>
            </div>
          </div>
          {/* Glowing effect */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-36 h-36 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
          {/* Additional cap glow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/10 rounded-full blur-md"></div>
        </div>        
          {/* Hero Tagline - Moved up for prominence */}
        <div className={`relative py-6 mb-10 tagline-wrapper ${taglineComplete ? 'tagline-complete' : ''}`}>
          <div className="flex items-center justify-center">
            <div className="h-[2px] w-20 bg-gradient-to-r from-blue-400 to-transparent"></div>
            <div className="px-8 py-3 relative max-w-4xl mx-auto"> {/* Increased padding */}              
              <span className="inline-block relative whitespace-nowrap overflow-x-auto pb-3" style={{ maxWidth: '90vw' }}>
                <span 
                  className="font-serif italic text-2xl md:text-3xl text-blue-300 tracking-widest"
                  style={{
                    textShadow: '0px 0px 15px rgba(61, 90, 254, 0.5)',
                    letterSpacing: '0.25em',
                    wordSpacing: '0.5em'
                  }}
                >
                  {tagline}
                </span>
              </span>
              <div className="absolute -bottom-1 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
            </div>
            <div className="h-[2px] w-20 bg-gradient-to-l from-blue-400 to-transparent"></div>
          </div>
        </div>        {/* Loading text with gradient */}
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-accent-light to-blue-400 bg-clip-text text-transparent mb-6 animate-pulse">
          Loading
        </h1>

        {/* Dynamic message */}
        <p className="text-slate-300 text-lg mb-10 min-h-[28px]">
          {message}{dots}
        </p>

        {/* Progress bar */}
        <div className="relative mb-12 w-full max-w-xs mx-auto">
          <div className="w-full h-3 bg-slate-700/50 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-accent rounded-full transition-all duration-300 ease-out relative"
              style={{ width: `${Math.min(progress, 100)}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>          
          </div>
          <div className="text-sm text-slate-400 mt-3 text-center">
            {Math.round(Math.min(progress, 100))}%
          </div>
        </div>        {/* Floating elements */}
        <div className="flex justify-center space-x-3 mb-6">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 bg-gradient-to-r from-blue-400 to-accent rounded-full animate-bounce"
              style={{
                animationDelay: `${i * 0.15}s`,
                animationDuration: '1s',
              }}
            />
          ))}
        </div>
      </div>

      {/* Corner decorations - made larger and more spaced from edges */}
      <div className="absolute top-16 left-16 w-28 h-28 border-l-2 border-t-2 border-blue-400/30 rounded-tl-lg"></div>
      <div className="absolute top-16 right-16 w-28 h-28 border-r-2 border-t-2 border-blue-400/30 rounded-tr-lg"></div>
      <div className="absolute bottom-16 left-16 w-28 h-28 border-l-2 border-b-2 border-blue-400/30 rounded-bl-lg"></div>
      <div className="absolute bottom-16 right-16 w-28 h-28 border-r-2 border-b-2 border-blue-400/30 rounded-br-lg"></div>

      {/* Subtle grid overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(61, 90, 254, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(61, 90, 254, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
    </div>);
};

// Export the LoadingPage component for direct use
export default LoadingPage;

interface LoadingProviderProps {
  children: React.ReactNode;
}

export const LoadingProvider: React.FC<LoadingProviderProps> = ({ children }) => {
  // Check if this is the first visit in this session
  const [isFirstVisit] = useState(() => {
    return sessionStorage.getItem('hasVisitedBefore') !== 'true';
  });
  
  const [isLoading, setIsLoading] = useState(isFirstVisit);
  const [currentMessage, setCurrentMessage] = useState("Initializing your experience");
  
  // Loading messages rotation
  const messages = [
    "Initializing your experience",
    "Loading your content", 
    "Preparing the interface",
    "Almost ready",
    "Finalizing setup"
  ];
    // Initial loading with message rotation and minimum display time - only on first visit
  useEffect(() => {
    // If it's not the first visit, don't show the loading screen
    if (!isFirstVisit) {
      setIsLoading(false);
      return;
    }
    
    // Mark as visited for future page navigations
    sessionStorage.setItem('hasVisitedBefore', 'true');
    
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
      messageIndex = (messageIndex + 1) % messages.length;
      setCurrentMessage(messages[messageIndex]);
    }, 1000); // Slightly longer message rotation

    // Make sure loading shows for at least 4.5 seconds to allow full animation
    const timer = setTimeout(() => {
      // Check if tagline is complete before finishing loading
      const taglineElement = document.querySelector('.tagline-complete');
      if (taglineElement) {
        // Add an extra delay after the tagline completes to let users read it
        setTimeout(() => {
          clearInterval(messageInterval);
          setIsLoading(false);
        }, 1200); // Give user 1.2 seconds to read the tagline after it's complete
      } else {
        // If tagline isn't complete, wait and check again
        const checkTaglineInterval = setInterval(() => {
          const taglineElement = document.querySelector('.tagline-complete');
          if (taglineElement) {
            clearInterval(checkTaglineInterval);
            // Still give users time to read after completion
            setTimeout(() => {
              clearInterval(messageInterval);
              setIsLoading(false);
            }, 1200);
          }
        }, 500); // Check every half second
        
        // Safety timeout - don't wait forever
        setTimeout(() => {
          clearInterval(checkTaglineInterval);
          clearInterval(messageInterval);
          setIsLoading(false);
        }, 7500); // Max 7.5 seconds total loading time
      }
    }, 4500); // Initial minimum loading time of 4.5 seconds

    return () => {
      clearTimeout(timer);
      clearInterval(messageInterval);
    };
  }, [isFirstVisit, messages]);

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
        <div className={`transition-opacity duration-700 ease-in-out ${isLoading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          {children}
        </div>
        
        {/* Loading overlay */}
        {isLoading && (
          <div className="fixed inset-0 z-50 transition-opacity duration-500 ease-in-out">
            <LoadingPage message={currentMessage} />
          </div>
        )}
      </div>
    </LoadingContext.Provider>
  );
};