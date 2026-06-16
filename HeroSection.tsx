import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Lock, Zap, Clock } from 'lucide-react';

interface HeroSectionProps {
  onStartAnalysis: () => void;
}

/**
 * Hero Section Component
 * Medical Minimalism: Large title, clear value proposition, trust badges
 */
export default function HeroSection({ onStartAnalysis }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-b from-cyan-50 to-background dark:from-slate-900 dark:to-background pt-20 pb-16">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Skin Disease <span className="text-cyan-600">Detector</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                AI-powered preliminary skin condition analysis. Upload a photo or use your camera to get instant insights about potential skin conditions.
              </p>
            </div>

            {/* CTA Button */}
            <Button
              onClick={onStartAnalysis}
              size="lg"
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              Start Analysis
            </Button>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-cyan-600" />
                <span className="text-sm font-medium text-foreground">Secure & Private</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-cyan-600" />
                <span className="text-sm font-medium text-foreground">AI Powered</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-cyan-600" />
                <span className="text-sm font-medium text-foreground">Instant Results</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-600" />
                <span className="text-sm font-medium text-foreground">Accurate Analysis</span>
              </div>
            </div>
          </div>

          {/* Right - Medical Illustration */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full h-96">
              {/* Decorative medical elements */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 to-teal-100 dark:from-cyan-900 dark:to-teal-900 rounded-2xl opacity-20"></div>
              
              {/* SVG Medical Icon */}
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full text-cyan-600 dark:text-cyan-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                {/* Skin layer representation */}
                <circle cx="100" cy="100" r="80" opacity="0.2" />
                <circle cx="100" cy="100" r="70" opacity="0.3" />
                <circle cx="100" cy="100" r="60" opacity="0.4" />
                
                {/* Microscopic view */}
                <g opacity="0.6">
                  <circle cx="70" cy="70" r="8" />
                  <circle cx="130" cy="80" r="6" />
                  <circle cx="90" cy="120" r="7" />
                  <circle cx="140" cy="110" r="5" />
                </g>
                
                {/* Crosshair */}
                <line x1="100" y1="30" x2="100" y2="170" opacity="0.2" />
                <line x1="30" y1="100" x2="170" y2="100" opacity="0.2" />
              </svg>

              {/* Floating elements */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400 font-bold text-sm">
                ✓
              </div>
              <div className="absolute bottom-8 left-4 w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center text-cyan-600 dark:text-cyan-400 font-bold text-sm">
                AI
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-border">
          <Card className="p-6 bg-card hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-bold text-foreground mb-2">Easy Upload</h3>
            <p className="text-sm text-muted-foreground">Upload from gallery or capture with your camera in seconds</p>
          </Card>

          <Card className="p-6 bg-card hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-foreground mb-2">Quick Analysis</h3>
            <p className="text-sm text-muted-foreground">Answer simple questions about your symptoms for accurate results</p>
          </Card>

          <Card className="p-6 bg-card hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-foreground mb-2">Detailed Report</h3>
            <p className="text-sm text-muted-foreground">Get comprehensive analysis with remedies and doctor consultation advice</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
