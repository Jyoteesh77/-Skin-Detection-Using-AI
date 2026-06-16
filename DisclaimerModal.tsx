import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface DisclaimerModalProps {
  open: boolean;
  onAccept: () => void;
}

/**
 * Disclaimer Modal Component
 * Medical Minimalism: Clear, prominent disclaimer before first use
 */
export default function DisclaimerModal({ open, onAccept }: DisclaimerModalProps) {
  return (
    <Dialog open={open}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-8 h-8 text-yellow-600 flex-shrink-0" />
            <DialogTitle className="text-2xl">Important Medical Disclaimer</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 text-sm">
          {/* Main Warning */}
          <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <p className="font-semibold text-yellow-900 dark:text-yellow-200 mb-2">
              Please read carefully before using this application
            </p>
            <p className="text-yellow-800 dark:text-yellow-300 leading-relaxed">
              This tool provides <strong>AI-generated preliminary information only</strong> and is <strong>NOT a substitute for professional medical diagnosis</strong>.
            </p>
          </div>

          {/* What this tool does */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">What this tool does:</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Analyzes uploaded skin images using AI technology</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Provides educational information about potential skin conditions</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Suggests general home care and over-the-counter options</span>
              </div>
            </div>
          </div>

          {/* What this tool does NOT do */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">What this tool does NOT do:</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Provide a confirmed medical diagnosis</span>
              </div>
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Replace consultation with a qualified dermatologist</span>
              </div>
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Prescribe medications or treatments</span>
              </div>
            </div>
          </div>

          {/* When to seek professional help */}
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-200 mb-3">When to seek professional help:</h4>
            <div className="space-y-2 text-blue-800 dark:text-blue-300">
              <p>• Symptoms persist or worsen despite home treatment</p>
              <p>• Signs of infection appear (increased redness, warmth, pus)</p>
              <p>• Condition spreads to new areas</p>
              <p>• You experience severe pain or discomfort</p>
              <p>• You have difficulty breathing or severe swelling</p>
            </div>
          </div>

          {/* Privacy & Data */}
          <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4">
            <h4 className="font-semibold text-foreground mb-2">Privacy & Data:</h4>
            <p className="text-muted-foreground">
              Your images and responses are stored locally on your device. We do not upload or store your data on external servers without your explicit consent.
            </p>
          </div>

          {/* Acknowledgment */}
          <p className="text-muted-foreground italic">
            By clicking "I Understand and Accept", you acknowledge that you have read and understood this disclaimer and agree to use this tool for educational purposes only.
          </p>
        </div>

        <div className="flex gap-3 justify-end pt-4 border-t border-border mt-6">
          <Button
            onClick={onAccept}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-6"
          >
            I Understand and Accept
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
