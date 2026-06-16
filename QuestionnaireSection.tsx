import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface QuestionnaireSectionProps {
  onQuestionnaireChange: (data: Record<string, any>) => void;
  initialData: Record<string, any>;
}

/**
 * Questionnaire Section Component
 * Medical Minimalism: Progressive disclosure with multi-step wizard
 */
export default function QuestionnaireSection({
  onQuestionnaireChange,
  initialData
}: QuestionnaireSectionProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(initialData);

  const steps = [
    {
      title: 'Personal Information',
      questions: [
        { id: 'age', label: 'Age', type: 'number', required: true },
        { 
          id: 'gender', 
          label: 'Gender', 
          type: 'select',
          options: ['Male', 'Female', 'Other', 'Prefer not to say'],
          required: true
        }
      ]
    },
    {
      title: 'Condition Details',
      questions: [
        { id: 'duration', label: 'How many days have you had this condition?', type: 'number', required: true },
        {
          id: 'bodyPart',
          label: 'Which body part is affected?',
          type: 'select',
          options: ['Face', 'Arms', 'Legs', 'Torso', 'Hands', 'Feet', 'Scalp', 'Other'],
          required: true
        }
      ]
    },
    {
      title: 'Symptoms - Part 1',
      questions: [
        { id: 'itchy', label: 'Is it itchy?', type: 'radio', required: false },
        { id: 'burning', label: 'Is there burning sensation?', type: 'radio', required: false },
        { id: 'pain', label: 'Is there pain?', type: 'radio', required: false },
        { id: 'redness', label: 'Is there redness?', type: 'radio', required: false }
      ]
    },
    {
      title: 'Symptoms - Part 2',
      questions: [
        { id: 'swelling', label: 'Is there swelling?', type: 'radio', required: false },
        { id: 'scaling', label: 'Is there scaling or flaking?', type: 'radio', required: false },
        { id: 'pus', label: 'Is there pus?', type: 'radio', required: false },
        { id: 'bleeding', label: 'Is there bleeding?', type: 'radio', required: false }
      ]
    },
    {
      title: 'Medical History',
      questions: [
        { id: 'fever', label: 'Is there fever?', type: 'radio', required: false },
        { id: 'spread', label: 'Has it spread recently?', type: 'radio', required: false },
        { id: 'medicine', label: 'Have you used any medicine?', type: 'radio', required: false },
        { id: 'allergies', label: 'Do you have allergies?', type: 'radio', required: false }
      ]
    },
    {
      title: 'Risk Factors',
      questions: [
        { id: 'chronic', label: 'Any chronic illnesses?', type: 'radio', required: false },
        { id: 'insectBite', label: 'Recent insect bite?', type: 'radio', required: false },
        { id: 'chemicals', label: 'Recent exposure to chemicals?', type: 'radio', required: false }
      ]
    },
    {
      title: 'Severity Assessment',
      questions: [
        { 
          id: 'severity', 
          label: 'Severity level (1-10)',
          type: 'slider',
          required: true,
          min: 1,
          max: 10
        }
      ]
    }
  ];

  const currentStepData = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleInputChange = (questionId: string, value: any) => {
    const updated = { ...formData, [questionId]: value };
    setFormData(updated);
    onQuestionnaireChange(updated);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderQuestion = (question: any) => {
    switch (question.type) {
      case 'number':
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id} className="font-medium text-foreground">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Input
              id={question.id}
              type="number"
              min="0"
              value={formData[question.id] || ''}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              className="border-border"
              placeholder="Enter value"
            />
          </div>
        );

      case 'select':
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id} className="font-medium text-foreground">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Select value={formData[question.id] || ''} onValueChange={(value) => handleInputChange(question.id, value)}>
              <SelectTrigger className="border-border">
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                {question.options.map((option: string) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );

      case 'radio':
        return (
          <div key={question.id} className="space-y-3">
            <Label className="font-medium text-foreground">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <RadioGroup value={formData[question.id] || ''} onValueChange={(value) => handleInputChange(question.id, value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id={`${question.id}-yes`} />
                <Label htmlFor={`${question.id}-yes`} className="font-normal cursor-pointer">Yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id={`${question.id}-no`} />
                <Label htmlFor={`${question.id}-no`} className="font-normal cursor-pointer">No</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="unsure" id={`${question.id}-unsure`} />
                <Label htmlFor={`${question.id}-unsure`} className="font-normal cursor-pointer">Unsure</Label>
              </div>
            </RadioGroup>
          </div>
        );

      case 'slider':
        return (
          <div key={question.id} className="space-y-4">
            <Label className="font-medium text-foreground">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <div className="flex items-center gap-4">
              <Slider
                value={[formData[question.id] || 5]}
                onValueChange={(value) => handleInputChange(question.id, value[0])}
                min={question.min || 1}
                max={question.max || 10}
                step={1}
                className="flex-1"
              />
              <span className="text-2xl font-bold text-cyan-600 w-12 text-center">
                {formData[question.id] || 5}
              </span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="p-8 bg-card border-2 border-border">
      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-foreground">{currentStepData.title}</h3>
            <span className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {currentStepData.questions.map(renderQuestion)}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3 pt-6 border-t border-border">
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            variant="outline"
            className="flex-1"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={currentStep === steps.length - 1}
            className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Step Indicators */}
        <div className="flex gap-2 justify-center flex-wrap">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentStep
                  ? 'bg-cyan-600 w-8'
                  : index < currentStep
                  ? 'bg-cyan-300'
                  : 'bg-border'
              }`}
              aria-label={`Go to step ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}
