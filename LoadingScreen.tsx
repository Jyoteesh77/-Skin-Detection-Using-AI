import { useEffect, useState } from 'react';

/**
 * Loading Screen Component
 * Medical Minimalism: Animated scanning effect with status messages
 */
export default function LoadingScreen() {
  const [statusIndex, setStatusIndex] = useState(0);

  const statuses = [
    'Uploading image...',
    'Processing symptoms...',
    'Consulting AI...',
    'Generating report...'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statuses.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-card rounded-2xl shadow-2xl p-12 max-w-md w-full mx-4 space-y-8">
        {/* Animated Scanning Effect */}
        <div className="flex justify-center">
          <div className="relative w-32 h-32">
            {/* Outer circle */}
            <svg className="w-full h-full" viewBox="0 0 120 120">
              {/* Background circle */}
              <circle
                cx="60"
                cy="60"
                r="55"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="text-border"
              />

              {/* Animated scanning circle */}
              <circle
                cx="60"
                cy="60"
                r="55"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-cyan-600 animate-spin"
                style={{ animationDuration: '3s' }}
              />

              {/* Center circle */}
              <circle cx="60" cy="60" r="8" fill="currentColor" className="text-cyan-600" />

              {/* Scanning line */}
              <line
                x1="60"
                y1="10"
                x2="60"
                y2="110"
                stroke="currentColor"
                strokeWidth="2"
                className="text-cyan-600 opacity-50"
                style={{
                  animation: 'scanLine 2s ease-in-out infinite'
                }}
              />
            </svg>

            {/* Percentage in center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-600">
                  {Math.round((statusIndex + 1) / statuses.length * 100)}%
                </div>
              </div>
            </div>

            <style>{`
              @keyframes scanLine {
                0%, 100% {
                  transform: translateY(-50px);
                  opacity: 0;
                }
                50% {
                  opacity: 1;
                }
              }
            `}</style>
          </div>
        </div>

        {/* Status Messages */}
        <div className="text-center space-y-2">
          <h3 className="text-lg font-bold text-foreground">Analyzing Your Skin</h3>
          <p className="text-muted-foreground min-h-6">
            <span className="inline-block transition-all duration-300">
              {statuses[statusIndex]}
            </span>
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-cyan-500 to-teal-500 h-full transition-all duration-500"
            style={{
              width: `${((statusIndex + 1) / statuses.length) * 100}%`
            }}
          />
        </div>

        {/* Rotating Medical Icon */}
        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-full bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center animate-spin" style={{ animationDuration: '2s' }}>
            <svg
              className="w-6 h-6 text-cyan-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
