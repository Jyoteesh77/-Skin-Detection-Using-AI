/**
 * PDF Report Generation
 * Creates professional medical reports from analysis results
 */

interface ReportData {
  condition: string;
  confidence: number;
  severity: string;
  description: string;
  possible_causes: string[];
  symptoms_matched: string[];
  home_remedies: string[];
  medications: string[];
  precautions: string[];
  consult_doctor_if: string[];
  emergency_warning: string;
  disclaimer: string;
  image?: string;
  questionnaire?: Record<string, any>;
  timestamp?: string;
}

/**
 * Generate a simple HTML-based PDF report
 * This creates an HTML document that can be printed to PDF
 */
export function generatePDFReport(data: ReportData): string {
  const timestamp = data.timestamp ? new Date(data.timestamp).toLocaleString() : new Date().toLocaleString();
  
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Skin Analysis Report - ${data.condition}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.6;
          color: #0F172A;
          background: white;
        }
        
        .container {
          max-width: 800px;
          margin: 0 auto;
          padding: 40px;
        }
        
        .header {
          border-bottom: 3px solid #0EA5E9;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        
        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #0EA5E9;
          margin-bottom: 10px;
        }
        
        .subtitle {
          color: #64748B;
          font-size: 14px;
        }
        
        .timestamp {
          color: #64748B;
          font-size: 12px;
          margin-top: 10px;
        }
        
        .section {
          margin-bottom: 30px;
          page-break-inside: avoid;
        }
        
        .section-title {
          font-size: 18px;
          font-weight: 700;
          color: #0F172A;
          margin-bottom: 15px;
          border-left: 4px solid #0EA5E9;
          padding-left: 12px;
        }
        
        .result-card {
          background: #F8FAFC;
          border: 2px solid #E2E8F0;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 15px;
        }
        
        .condition-title {
          font-size: 28px;
          font-weight: 700;
          color: #0EA5E9;
          margin-bottom: 10px;
        }
        
        .confidence-badge {
          display: inline-block;
          background: #0EA5E9;
          color: white;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: 600;
          margin-right: 10px;
        }
        
        .severity-badge {
          display: inline-block;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: 600;
          margin-right: 10px;
        }
        
        .severity-mild {
          background: #DCFCE7;
          color: #166534;
        }
        
        .severity-moderate {
          background: #FEF3C7;
          color: #92400E;
        }
        
        .severity-severe {
          background: #FEE2E2;
          color: #991B1B;
        }
        
        .description {
          font-size: 16px;
          line-height: 1.8;
          color: #475569;
          margin: 15px 0;
        }
        
        .list-item {
          margin-bottom: 10px;
          padding-left: 20px;
          position: relative;
        }
        
        .list-item:before {
          content: "•";
          position: absolute;
          left: 0;
          color: #0EA5E9;
          font-weight: bold;
        }
        
        .image-container {
          margin: 20px 0;
          text-align: center;
        }
        
        .image-container img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          border: 2px solid #E2E8F0;
        }
        
        .warning-box {
          background: #FEF3C7;
          border-left: 4px solid #F59E0B;
          padding: 15px;
          margin: 20px 0;
          border-radius: 4px;
        }
        
        .emergency-box {
          background: #FEE2E2;
          border-left: 4px solid #EF4444;
          padding: 15px;
          margin: 20px 0;
          border-radius: 4px;
          font-weight: 600;
          color: #991B1B;
        }
        
        .disclaimer-box {
          background: #F0F9FF;
          border: 2px solid #0EA5E9;
          padding: 15px;
          margin: 30px 0;
          border-radius: 4px;
          font-size: 12px;
          color: #0C4A6E;
        }
        
        .footer {
          border-top: 2px solid #E2E8F0;
          padding-top: 20px;
          margin-top: 40px;
          text-align: center;
          color: #64748B;
          font-size: 12px;
        }
        
        @media print {
          body {
            background: white;
          }
          .container {
            padding: 20px;
          }
          .section {
            page-break-inside: avoid;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <!-- Header -->
        <div class="header">
          <div class="logo">🏥 Skin Disease Detector</div>
          <div class="subtitle">AI-Powered Preliminary Skin Condition Analysis Report</div>
          <div class="timestamp">Generated: ${timestamp}</div>
        </div>
        
        <!-- Main Result -->
        <div class="section">
          <div class="result-card">
            <div class="condition-title">${data.condition}</div>
            <div style="margin: 15px 0;">
              <span class="confidence-badge">Confidence: ${Math.round(data.confidence)}%</span>
              <span class="severity-badge severity-${data.severity}">${data.severity.charAt(0).toUpperCase() + data.severity.slice(1)}</span>
            </div>
            <div class="description">${data.description}</div>
          </div>
        </div>
        
        <!-- Image -->
        ${data.image ? `
          <div class="section">
            <div class="section-title">Analyzed Image</div>
            <div class="image-container">
              <img src="${data.image}" alt="Skin image for analysis" />
            </div>
          </div>
        ` : ''}
        
        <!-- Possible Causes -->
        <div class="section">
          <div class="section-title">Possible Causes</div>
          ${data.possible_causes.map(cause => `<div class="list-item">${cause}</div>`).join('')}
        </div>
        
        <!-- Symptoms Matched -->
        ${data.symptoms_matched.length > 0 ? `
          <div class="section">
            <div class="section-title">Symptoms Matched</div>
            ${data.symptoms_matched.map(symptom => `<div class="list-item">${symptom}</div>`).join('')}
          </div>
        ` : ''}
        
        <!-- Home Remedies -->
        <div class="section">
          <div class="section-title">Home Care Suggestions</div>
          ${data.home_remedies.map(remedy => `<div class="list-item">${remedy}</div>`).join('')}
        </div>
        
        <!-- Medications -->
        <div class="section">
          <div class="section-title">Over-the-Counter Options</div>
          ${data.medications.map(med => `<div class="list-item">${med}</div>`).join('')}
          <div class="warning-box">
            <strong>Note:</strong> Only common non-prescription options are suggested. Always consult a healthcare professional before using any medication.
          </div>
        </div>
        
        <!-- Precautions -->
        <div class="section">
          <div class="section-title">Precautions & Prevention</div>
          ${data.precautions.map(precaution => `<div class="list-item">${precaution}</div>`).join('')}
        </div>
        
        <!-- Doctor Consultation -->
        ${data.consult_doctor_if.length > 0 ? `
          <div class="section">
            <div class="section-title">When to Consult a Dermatologist</div>
            ${data.consult_doctor_if.map(item => `<div class="list-item">${item}</div>`).join('')}
          </div>
        ` : ''}
        
        <!-- Emergency Warning -->
        ${data.emergency_warning ? `
          <div class="emergency-box">
            ⚠️ Emergency Warning: ${data.emergency_warning}
          </div>
        ` : ''}
        
        <!-- Disclaimer -->
        <div class="disclaimer-box">
          <strong>Important Disclaimer:</strong> ${data.disclaimer}
        </div>
        
        <!-- Footer -->
        <div class="footer">
          <p>This report is for informational purposes only and should not be used as a substitute for professional medical advice.</p>
          <p>&copy; 2026 Skin Disease Detector. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return html;
}

/**
 * Download PDF report
 */
export function downloadPDFReport(data: ReportData, filename: string = 'skin-analysis-report.pdf'): void {
  const html = generatePDFReport(data);
  
  // Create a blob from the HTML
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  // Create an iframe for printing
  const iframe = document.createElement('iframe');
  iframe.style.display = 'none';
  iframe.src = url;
  
  document.body.appendChild(iframe);
  
  // Wait for iframe to load, then print
  iframe.onload = () => {
    iframe.contentWindow?.print();
    
    // Clean up after a delay
    setTimeout(() => {
      document.body.removeChild(iframe);
      URL.revokeObjectURL(url);
    }, 1000);
  };
}

/**
 * Print PDF report
 */
export function printPDFReport(data: ReportData): void {
  const html = generatePDFReport(data);
  
  const printWindow = window.open('', '', 'width=800,height=600');
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  }
}
