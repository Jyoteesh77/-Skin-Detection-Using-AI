import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Moon, Sun, Upload, Camera, History, Info, AlertCircle, Download, Printer, Copy, Trash2, Search, Filter } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import UploadSection from '@/components/UploadSection';
import QuestionnaireSection from '@/components/QuestionnaireSection';
import ResultsSection from '@/components/ResultsSection';
import HistorySection from '@/components/HistorySection';
import DisclaimerModal from '@/components/DisclaimerModal';
import LoadingScreen from '@/components/LoadingScreen';
import { analyzeSkinImage, getMockAnalysis } from '@/lib/gemini';
import { downloadPDFReport, printPDFReport } from '@/lib/pdf';

/**
 * Home Page - Main Skin Disease Detector Application
 * 
 * Design Philosophy: Medical Minimalism
 * - Clean white interface with strategic cyan/teal accents
 * - Generous whitespace for breathing room
 * - Professional healthcare aesthetic
 * - Progressive disclosure for complex forms
 */
export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [currentStep, setCurrentStep] = useState<'home' | 'analyze' | 'results' | 'history'>('home');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [questionnaire, setQuestionnaire] = useState<Record<string, any>>({});
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [analysisHistory, setAnalysisHistory] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  // Initialize from localStorage
  useEffect(() => {
    const accepted = localStorage.getItem('disclaimerAccepted');
    const history = localStorage.getItem('analysisHistory');
    const draftSymptoms = localStorage.getItem('draftSymptoms');

    if (!accepted) {
      setShowDisclaimerModal(true);
    } else {
      setDisclaimerAccepted(true);
    }

    if (history) {
      setAnalysisHistory(JSON.parse(history));
    }

    if (draftSymptoms) {
      setQuestionnaire(JSON.parse(draftSymptoms));
    }
  }, []);

  // Auto-save questionnaire to localStorage
  useEffect(() => {
    localStorage.setItem('draftSymptoms', JSON.stringify(questionnaire));
  }, [questionnaire]);

  const handleDisclaimerAccept = () => {
    localStorage.setItem('disclaimerAccepted', 'true');
    setDisclaimerAccepted(true);
    setShowDisclaimerModal(false);
  };

  const handleImageUpload = (imageData: string) => {
    setUploadedImage(imageData);
    setCurrentStep('analyze');
  };

  const handleQuestionnaireChange = (data: Record<string, any>) => {
    setQuestionnaire(data);
  };

  const handleNavigate = (step: 'home' | 'analyze' | 'results' | 'history') => {
    setCurrentStep(step);
  };

  const handleAnalyze = async (): Promise<void> => {
    if (!uploadedImage) {
      toast.error('Please upload or capture an image');
      return;
    }

    if (Object.keys(questionnaire).length === 0) {
      toast.error('Please answer the symptom questions');
      return;
    }

    setIsLoading(true);
    try {
      // Call Gemini API for analysis
      let results;
      try {
        results = await analyzeSkinImage({
          image: uploadedImage,
          questionnaire
        });
      } catch (apiError) {
        // Fallback to mock analysis if API fails
        console.warn('API analysis failed, using mock analysis:', apiError);
        toast.warning('Using demo analysis (API unavailable)');
        results = getMockAnalysis(questionnaire);
      }

      const historyEntry = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        image: uploadedImage,
        questionnaire,
        results
      };

      setAnalysisResults(results);
      setAnalysisHistory([historyEntry, ...analysisHistory]);
      localStorage.setItem('analysisHistory', JSON.stringify([historyEntry, ...analysisHistory]));
      setCurrentStep('results');
    } catch (error) {
      toast.error('Analysis failed. Please try again.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadReport = (): void => {
    if (analysisResults) {
      try {
        downloadPDFReport({
          ...analysisResults,
          image: uploadedImage || undefined,
          questionnaire,
          timestamp: new Date().toISOString()
        }, `skin-analysis-${Date.now()}.pdf`);
        toast.success('Report download started');
      } catch (error) {
        toast.error('Failed to download report');
      }
    }
  };

  const handlePrintReport = (): void => {
    if (analysisResults) {
      try {
        printPDFReport({
          ...analysisResults,
          image: uploadedImage || undefined,
          questionnaire,
          timestamp: new Date().toISOString()
        });
        toast.success('Print dialog opened');
      } catch (error) {
        toast.error('Failed to print report');
      }
    }
  };

  const handleCopySummary = (): void => {
    const summary = `Condition: ${analysisResults.condition}\nConfidence: ${analysisResults.confidence}%\nSeverity: ${analysisResults.severity}`;
    navigator.clipboard.writeText(summary);
    toast.success('Summary copied to clipboard');
  };

  const handleDeleteHistoryItem = (id: number) => {
    const updated = analysisHistory.filter(item => item.id !== id);
    setAnalysisHistory(updated);
    localStorage.setItem('analysisHistory', JSON.stringify(updated));
    toast.success('History item deleted');
  };

  const filteredHistory = analysisHistory.filter(item => {
    const matchesSearch = item.results.condition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = filterSeverity === 'all' || item.results.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation 
        currentStep={currentStep} 
        onNavigate={handleNavigate}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main className="pt-20">
        {/* Home/Hero Section */}
        {currentStep === 'home' && (
          <HeroSection onStartAnalysis={() => handleNavigate('analyze')} />
        )}

        {/* Analysis Section */}
        {currentStep === 'analyze' && (
          <section className="container py-12 max-w-4xl">
            <div className="space-y-8">
              {/* Upload Section */}
              <UploadSection 
                onImageUpload={handleImageUpload}
                uploadedImage={uploadedImage}
              />

              {/* Questionnaire Section */}
              {uploadedImage && (
                <QuestionnaireSection 
                  onQuestionnaireChange={handleQuestionnaireChange}
                  initialData={questionnaire}
                />
              )}

              {/* Analyze Button */}
              {uploadedImage && (
                <div className="flex gap-4 justify-center pt-6">
                  <Button
                    onClick={() => handleNavigate('home')}
                    variant="outline"
                    size="lg"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAnalyze}
                    disabled={isLoading}
                    size="lg"
                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-8"
                  >
                    {isLoading ? 'Analyzing...' : 'Analyze Skin Condition'}
                  </Button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Loading Screen */}
        {isLoading && <LoadingScreen />}

        {/* Results Section */}
        {currentStep === 'results' && analysisResults && (
          <section className="container py-12 max-w-4xl">
            <ResultsSection 
              results={analysisResults}
              onDownload={handleDownloadReport}
              onPrint={handlePrintReport}
              onCopySummary={handleCopySummary}
              onNewAnalysis={() => {
                handleNavigate('home');
                setUploadedImage(null);
                setQuestionnaire({});
                setAnalysisResults(null);
              }}
            />
          </section>
        )}

        {/* History Section */}
        {currentStep === 'history' && (
          <section className="container py-12 max-w-6xl">
            <HistorySection 
              history={filteredHistory}
              onDelete={handleDeleteHistoryItem}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterSeverity={filterSeverity}
              onFilterChange={setFilterSeverity}
            />
          </section>
        )}
      </main>

      {/* Disclaimer Modal */}
      <DisclaimerModal 
        open={showDisclaimerModal && !disclaimerAccepted}
        onAccept={handleDisclaimerAccept}
      />

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12">
        <div className="container py-8 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-foreground mb-4">Skin Disease Detector</h4>
              <p className="text-sm text-muted-foreground">AI-powered preliminary skin condition analysis</p>
            </div>
            <div>
              <h5 className="font-semibold text-foreground mb-3">Product</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Analyze</a></li>
                <li><a href="#" className="hover:text-primary">History</a></li>
                <li><a href="#" className="hover:text-primary">About</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-foreground mb-3">Legal</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary">Disclaimer</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-foreground mb-3">Support</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="mailto:support@example.com" className="hover:text-primary">support@example.com</a></li>
                <li><a href="#" className="hover:text-primary">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Skin Disease Detector. All rights reserved. This tool is for educational purposes only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
