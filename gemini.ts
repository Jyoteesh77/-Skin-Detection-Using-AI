/**
 * Gemini API Integration
 * Handles communication with Google's Gemini API for skin condition analysis
 */

const GEMINI_API_KEY = import.meta.env.VITE_FRONTEND_FORGE_API_KEY;
const GEMINI_API_URL = import.meta.env.VITE_FRONTEND_FORGE_API_URL;

interface AnalysisRequest {
  image: string; // Base64 encoded image
  questionnaire: Record<string, any>;
}

interface AnalysisResponse {
  condition: string;
  confidence: number;
  severity: 'mild' | 'moderate' | 'severe';
  description: string;
  possible_causes: string[];
  symptoms_matched: string[];
  home_remedies: string[];
  medications: string[];
  precautions: string[];
  consult_doctor_if: string[];
  emergency_warning: string;
  disclaimer: string;
}

/**
 * Compress image to reduce file size before sending to API
 */
async function compressImage(base64Image: string, maxWidth: number = 1024, maxHeight: number = 1024, quality: number = 0.8): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      // Calculate new dimensions
      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
      }

      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = base64Image;
  });
}

/**
 * Build the analysis prompt from questionnaire data
 */
function buildAnalysisPrompt(questionnaire: Record<string, any>): string {
  const symptoms = [];
  
  if (questionnaire.itchy === 'yes') symptoms.push('Itching');
  if (questionnaire.burning === 'yes') symptoms.push('Burning sensation');
  if (questionnaire.pain === 'yes') symptoms.push('Pain');
  if (questionnaire.redness === 'yes') symptoms.push('Redness');
  if (questionnaire.swelling === 'yes') symptoms.push('Swelling');
  if (questionnaire.scaling === 'yes') symptoms.push('Scaling/flaking');
  if (questionnaire.pus === 'yes') symptoms.push('Pus');
  if (questionnaire.bleeding === 'yes') symptoms.push('Bleeding');
  if (questionnaire.fever === 'yes') symptoms.push('Fever');
  if (questionnaire.spread === 'yes') symptoms.push('Recent spread');

  const prompt = `You are a highly experienced dermatologist AI assistant. Analyze the provided skin image and the following patient information to provide a preliminary assessment.

PATIENT INFORMATION:
- Age: ${questionnaire.age || 'Not provided'}
- Gender: ${questionnaire.gender || 'Not provided'}
- Duration: ${questionnaire.duration || 'Not provided'} days
- Affected Body Part: ${questionnaire.bodyPart || 'Not provided'}
- Severity (1-10): ${questionnaire.severity || 'Not provided'}

SYMPTOMS REPORTED:
${symptoms.length > 0 ? symptoms.join(', ') : 'No specific symptoms reported'}

MEDICAL HISTORY:
- Used any medicine: ${questionnaire.medicine === 'yes' ? 'Yes' : 'No'}
- Has allergies: ${questionnaire.allergies === 'yes' ? 'Yes' : 'No'}
- Chronic illnesses: ${questionnaire.chronic === 'yes' ? 'Yes' : 'No'}
- Recent insect bite: ${questionnaire.insectBite === 'yes' ? 'Yes' : 'No'}
- Chemical exposure: ${questionnaire.chemicals === 'yes' ? 'Yes' : 'No'}

Based on the skin image and this information, provide a structured JSON response with the following format (ensure valid JSON):
{
  "condition": "Most likely skin condition name",
  "confidence": 75,
  "severity": "mild|moderate|severe",
  "description": "Brief description of the likely condition",
  "possible_causes": ["cause 1", "cause 2", "cause 3"],
  "symptoms_matched": ["symptom 1", "symptom 2"],
  "home_remedies": ["remedy 1", "remedy 2", "remedy 3"],
  "medications": ["OTC medication 1", "OTC medication 2"],
  "precautions": ["precaution 1", "precaution 2"],
  "consult_doctor_if": ["condition 1", "condition 2"],
  "emergency_warning": "Warning if applicable, or empty string",
  "disclaimer": "This analysis is AI-generated and intended for educational purposes only. Consult a qualified dermatologist for an accurate diagnosis."
}

IMPORTANT: Return ONLY valid JSON, no markdown formatting or code fences.`;

  return prompt;
}

/**
 * Parse Gemini API response and extract JSON
 */
function parseGeminiResponse(responseText: string): AnalysisResponse {
  try {
    // Remove markdown code fences if present
    let jsonText = responseText.trim();
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/^```json\n?/, '').replace(/\n?```$/, '');
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/^```\n?/, '').replace(/\n?```$/, '');
    }

    const parsed = JSON.parse(jsonText);
    
    // Validate and normalize the response
    return {
      condition: parsed.condition || 'Unknown Condition',
      confidence: Math.min(Math.max(parseInt(parsed.confidence) || 50, 0), 100),
      severity: (parsed.severity || 'mild').toLowerCase() as 'mild' | 'moderate' | 'severe',
      description: parsed.description || 'Unable to generate description',
      possible_causes: Array.isArray(parsed.possible_causes) ? parsed.possible_causes : [],
      symptoms_matched: Array.isArray(parsed.symptoms_matched) ? parsed.symptoms_matched : [],
      home_remedies: Array.isArray(parsed.home_remedies) ? parsed.home_remedies : [],
      medications: Array.isArray(parsed.medications) ? parsed.medications : [],
      precautions: Array.isArray(parsed.precautions) ? parsed.precautions : [],
      consult_doctor_if: Array.isArray(parsed.consult_doctor_if) ? parsed.consult_doctor_if : [],
      emergency_warning: parsed.emergency_warning || '',
      disclaimer: parsed.disclaimer || 'This analysis is AI-generated and intended for educational purposes only.'
    };
  } catch (error) {
    console.error('Failed to parse Gemini response:', error);
    throw new Error('Failed to parse AI response. Please try again.');
  }
}

/**
 * Main function to analyze skin image using Gemini API
 */
export async function analyzeSkinImage(request: AnalysisRequest): Promise<AnalysisResponse> {
  try {
    // Validate inputs
    if (!request.image) {
      throw new Error('Image is required');
    }
    if (!request.questionnaire || Object.keys(request.questionnaire).length === 0) {
      throw new Error('Questionnaire data is required');
    }

    // Compress image
    const compressedImage = await compressImage(request.image);
    
    // Extract base64 data
    const base64Data = compressedImage.split(',')[1];

    // Build prompt
    const prompt = buildAnalysisPrompt(request.questionnaire);

    // Call Gemini API
    const response = await fetch(`${GEMINI_API_URL}/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              },
              {
                inlineData: {
                  mimeType: 'image/jpeg',
                  data: base64Data
                }
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          }
        ]
      })
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Gemini API error:', error);
      throw new Error(`API Error: ${error.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();

    // Extract text from response
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      throw new Error('Invalid API response format');
    }

    const responseText = data.candidates[0].content.parts[0].text;

    // Parse and return the analysis
    return parseGeminiResponse(responseText);
  } catch (error) {
    console.error('Skin analysis error:', error);
    throw error;
  }
}

/**
 * Fallback mock analysis for testing (when API is not available)
 */
export function getMockAnalysis(questionnaire: Record<string, any>): AnalysisResponse {
  const conditions = [
    {
      name: 'Dermatitis',
      causes: ['Allergic reaction', 'Irritant exposure', 'Dry skin'],
      remedies: ['Keep area clean and dry', 'Use fragrance-free moisturizer', 'Apply cold compress'],
      meds: ['Hydrocortisone cream 1%', 'Cetaphil moisturizer'],
    },
    {
      name: 'Eczema',
      causes: ['Genetic predisposition', 'Immune system dysfunction', 'Environmental triggers'],
      remedies: ['Moisturize regularly', 'Avoid irritants', 'Use mild soaps'],
      meds: ['Triamcinolone cream', 'Eucerin eczema relief cream'],
    },
    {
      name: 'Psoriasis',
      causes: ['Autoimmune condition', 'Genetic factors', 'Stress'],
      remedies: ['Sunlight exposure', 'Moisturize skin', 'Reduce stress'],
      meds: ['Salicylic acid shampoo', 'Coal tar cream'],
    }
  ];

  const selected = conditions[Math.floor(Math.random() * conditions.length)];
  const severity = parseInt(questionnaire.severity || 5) > 7 ? 'severe' : parseInt(questionnaire.severity || 5) > 4 ? 'moderate' : 'mild';

  return {
    condition: selected.name,
    confidence: 60 + Math.random() * 30,
    severity: severity as 'mild' | 'moderate' | 'severe',
    description: `The image and symptoms suggest ${selected.name.toLowerCase()}.`,
    possible_causes: selected.causes,
    symptoms_matched: ['Redness', 'Itching', 'Scaling'],
    home_remedies: selected.remedies,
    medications: selected.meds,
    precautions: ['Avoid known allergens', 'Use gentle soaps', 'Wear protective clothing'],
    consult_doctor_if: ['Symptoms worsen', 'Signs of infection appear', 'Condition spreads'],
    emergency_warning: 'Seek immediate medical attention if experiencing severe swelling or difficulty breathing.',
    disclaimer: 'This analysis is AI-generated and intended for educational purposes only. Consult a qualified dermatologist for an accurate diagnosis.'
  };
}
