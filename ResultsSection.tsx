import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, Download, Printer, Copy, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ResultsSectionProps {
  results: any;
  onDownload: () => void;
  onPrint: () => void;
  onCopySummary: () => void;
  onNewAnalysis: () => void;
}

/**
 * Results Section Component
 * Medical Minimalism: Professional medical report with confidence visualization
 */
export default function ResultsSection({
  results,
  onDownload,
  onPrint,
  onCopySummary,
  onNewAnalysis
}: ResultsSectionProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild':
        return 'severity-mild';
      case 'moderate':
        return 'severity-moderate';
      case 'severe':
        return 'severity-severe';
      default:
        return 'severity-mild';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'mild':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'moderate':
        return <AlertTriangle className="w-5 h-5" />;
      case 'severe':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <CheckCircle2 className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Main Result Card */}
      <Card className="p-8 bg-card border-2 border-border">
        <div className="space-y-8">
          {/* Condition & Confidence */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Condition Info */}
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">
                {results.condition}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {results.description}
              </p>
              <div className="flex items-center gap-3 pt-4">
                <div className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${getSeverityColor(results.severity)}`}>
                  {getSeverityIcon(results.severity)}
                  <span className="capitalize">{results.severity}</span>
                </div>
              </div>
            </div>

            {/* Confidence Ring */}
            <div className="flex items-center justify-center">
              <div className="relative w-48 h-48">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full transform -rotate-90"
                >
                  {/* Background circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-muted"
                  />

                  {/* Confidence circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray={`${(results.confidence / 100) * 565} 565`}
                    className="text-cyan-600 confidence-ring"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-4xl font-bold text-cyan-600">
                    {results.confidence}%
                  </div>
                  <div className="text-sm text-muted-foreground">Confidence</div>
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-yellow-900 dark:text-yellow-200 text-sm">Medical Disclaimer</p>
              <p className="text-xs text-yellow-800 dark:text-yellow-300 mt-1">
                {results.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Detailed Information Tabs */}
      <Card className="p-8 bg-card border-2 border-border">
        <Tabs defaultValue="causes" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="causes">Causes</TabsTrigger>
            <TabsTrigger value="remedies">Remedies</TabsTrigger>
            <TabsTrigger value="medications">Medications</TabsTrigger>
            <TabsTrigger value="precautions">Precautions</TabsTrigger>
          </TabsList>

          {/* Causes Tab */}
          <TabsContent value="causes" className="space-y-4">
            <h3 className="font-bold text-foreground">Possible Causes</h3>
            <div className="space-y-2">
              {results.possible_causes.map((cause: string, index: number) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-cyan-200 dark:bg-cyan-800 flex items-center justify-center flex-shrink-0 text-xs font-bold text-cyan-700 dark:text-cyan-200">
                    {index + 1}
                  </div>
                  <p className="text-foreground">{cause}</p>
                </div>
              ))}
            </div>

            {results.symptoms_matched && results.symptoms_matched.length > 0 && (
              <div className="pt-4 border-t border-border">
                <h4 className="font-semibold text-foreground mb-3">Symptoms Matched</h4>
                <div className="flex flex-wrap gap-2">
                  {results.symptoms_matched.map((symptom: string, index: number) => (
                    <Badge key={index} className="bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-200">
                      {symptom}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Remedies Tab */}
          <TabsContent value="remedies" className="space-y-4">
            <h3 className="font-bold text-foreground">Home Care Suggestions</h3>
            <div className="space-y-2">
              {results.home_remedies.map((remedy: string, index: number) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{remedy}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Medications Tab */}
          <TabsContent value="medications" className="space-y-4">
            <h3 className="font-bold text-foreground">Over-the-Counter Options</h3>
            <div className="space-y-2">
              {results.medications.map((med: string, index: number) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="w-5 h-5 rounded-full bg-blue-600 dark:bg-blue-400 flex items-center justify-center flex-shrink-0 text-xs font-bold text-white">
                    💊
                  </div>
                  <p className="text-foreground">{med}</p>
                </div>
              ))}
            </div>
            <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-4 mt-4">
              <p className="text-sm text-amber-900 dark:text-amber-200">
                <strong>Note:</strong> Only common non-prescription options are suggested. Always consult a healthcare professional before using any medication.
              </p>
            </div>
          </TabsContent>

          {/* Precautions Tab */}
          <TabsContent value="precautions" className="space-y-4">
            <h3 className="font-bold text-foreground">Precautions & Prevention</h3>
            <div className="space-y-2">
              {results.precautions.map((precaution: string, index: number) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-orange-50 dark:bg-orange-950 rounded-lg border border-orange-200 dark:border-orange-800">
                  <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{precaution}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Doctor Consultation */}
      {results.consult_doctor_if && results.consult_doctor_if.length > 0 && (
        <Card className="p-8 bg-red-50 dark:bg-red-950 border-2 border-red-200 dark:border-red-800">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              <h3 className="font-bold text-red-900 dark:text-red-200 text-lg">When to Consult a Dermatologist</h3>
            </div>
            <ul className="space-y-2">
              {results.consult_doctor_if.map((item: string, index: number) => (
                <li key={index} className="flex items-start gap-3 text-red-800 dark:text-red-200">
                  <span className="font-bold mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      )}

      {/* Emergency Warning */}
      {results.emergency_warning && (
        <Card className="p-8 bg-red-100 dark:bg-red-950 border-2 border-red-500 dark:border-red-700">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-red-900 dark:text-red-200 text-lg mb-2">⚠️ Emergency Warning</h3>
              <p className="text-red-800 dark:text-red-200">{results.emergency_warning}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Button
          onClick={onDownload}
          variant="outline"
          className="flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Download</span>
        </Button>
        <Button
          onClick={onPrint}
          variant="outline"
          className="flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" />
          <span className="hidden sm:inline">Print</span>
        </Button>
        <Button
          onClick={onCopySummary}
          variant="outline"
          className="flex items-center justify-center gap-2"
        >
          <Copy className="w-4 h-4" />
          <span className="hidden sm:inline">Copy</span>
        </Button>
        <Button
          onClick={onNewAnalysis}
          className="bg-cyan-600 hover:bg-cyan-700 text-white flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="hidden sm:inline">New</span>
        </Button>
      </div>
    </div>
  );
}
