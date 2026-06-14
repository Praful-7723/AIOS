import type { Assessment, Submission } from "../context/DatabaseContext";

export interface ReportData {
  assessments: Assessment[];
  submissions: Submission[];
  profiles?: any;
}

// ---------------------------------------------------------------------------
// CORE ENGINE: Opens the window, sets up the document, injects Chart.js
// ---------------------------------------------------------------------------
function renderPDFWindow(title: string, roleClass: string, contentHtml: string) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    window.dispatchEvent(
      new CustomEvent("aios-toast", { detail: { message: "Popup blocked!", type: "error" } })
    );
    return;
  }

  const dateStr = new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' });

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        * { box-sizing: border-box; }
        body { 
          font-family: 'Plus Jakarta Sans', sans-serif; 
          margin: 0; padding: 0; 
          background: #f8fafc; 
          color: #0f172a; 
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        @page { size: A4 portrait; margin: 0; }
        
        .a4-page {
          width: 210mm;
          min-height: 297mm; 
          margin: 10mm auto;
          background: white;
          page-break-after: always;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1);
        }
        
        @media print {
          body { background: white; }
          .a4-page { margin: 0; box-shadow: none; }
        }

        /* --- THEME VARIANTS --- */
        .theme-student .accent { color: #0ea5e9; }
        .theme-student .bg-accent { background: #0ea5e9; }
        .theme-student .gradient-bar { background: linear-gradient(90deg, #0ea5e9, #8b5cf6); }
        .theme-student .kpi-box { border-radius: 16px; border: 2px solid #e0f2fe; }

        .theme-teacher .accent { color: #4f46e5; }
        .theme-teacher .bg-accent { background: #4f46e5; }
        .theme-teacher .gradient-bar { background: linear-gradient(90deg, #4f46e5, #10b981); }
        .theme-teacher .kpi-box { border-radius: 4px; border-left: 4px solid #4f46e5; background: #f8fafc; }

        .theme-principal .accent { color: #0f172a; }
        .theme-principal .bg-accent { background: #0f172a; }
        .theme-principal .gradient-bar { background: #0f172a; }
        .theme-principal .kpi-box { border-radius: 0px; border-top: 3px solid #0f172a; background: #ffffff; border-bottom: 1px solid #e2e8f0; }

        .theme-management .accent { color: #be123c; }
        .theme-management .bg-accent { background: #be123c; }
        .theme-management .gradient-bar { background: linear-gradient(90deg, #be123c, #fbbf24); height: 8px; }
        .theme-management .kpi-box { border-radius: 0px; border-left: 1px solid #e2e8f0; padding-left: 4mm; }

        /* --- BASE COMPONENTS --- */
        .gradient-bar { height: 6px; width: 100%; }
        .page-content { padding: 12mm 15mm; }
        
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8mm; padding-bottom: 4mm; border-bottom: 2px solid #e2e8f0; }
        .header-title { font-family: 'Outfit', sans-serif; font-size: 16pt; font-weight: 900; text-transform: uppercase; letter-spacing: -0.5px; margin-bottom: 1mm; }
        .header-sub { font-size: 8pt; font-weight: 600; color: #64748b; }
        
        .meta-pill { background: #0f172a; color: white; padding: 1.5mm 3mm; border-radius: 4px; font-size: 7pt; font-weight: 800; text-transform: uppercase; display: inline-block; margin-bottom: 2mm; }
        .meta-date { font-size: 7pt; font-weight: 700; color: #64748b; text-align: right; }

        .grid-kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin-bottom: 8mm; }
        .kpi-box { padding: 4mm; }
        .kpi-label { font-size: 6.5pt; font-weight: 800; text-transform: uppercase; color: #64748b; margin-bottom: 1.5mm; letter-spacing: 0.5px; }
        .kpi-value { font-family: 'Outfit', sans-serif; font-size: 14pt; font-weight: 900; color: #0f172a; }
        .kpi-sub { font-size: 6.5pt; font-weight: 600; color: #94a3b8; margin-top: 1mm; }

        .grid-charts { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; margin-bottom: 8mm; }
        .chart-card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 4mm; background: white; }
        .chart-title { font-family: 'Outfit', sans-serif; font-size: 9pt; font-weight: 800; text-transform: uppercase; margin-bottom: 3mm; color: #0f172a; }
        .canvas-container { position: relative; height: 55mm; width: 100%; }
        
        .section-title { font-family: 'Outfit', sans-serif; font-size: 11pt; font-weight: 900; color: #0f172a; margin-bottom: 4mm; border-bottom: 1px solid #e2e8f0; padding-bottom: 1mm; }

        table { width: 100%; border-collapse: collapse; font-size: 8pt; margin-bottom: 6mm; }
        th { text-align: left; padding: 2mm; border-bottom: 2px solid #e2e8f0; font-weight: 800; color: #64748b; text-transform: uppercase; font-size: 6.5pt; }
        td { padding: 2.5mm 2mm; border-bottom: 1px solid #f1f5f9; font-weight: 500; }
        
        .badge { padding: 1mm 2.5mm; border-radius: 12px; font-size: 6.5pt; font-weight: 800; text-transform: uppercase; }
        .bg-green { background: #d1fae5; color: #065f46; }
        .bg-red { background: #fee2e2; color: #991b1b; }
        .bg-amber { background: #fef3c7; color: #92400e; }
        .bg-blue { background: #dbeafe; color: #1e40af; }

        .footer { position: absolute; bottom: 8mm; left: 15mm; right: 15mm; display: flex; justify-content: space-between; font-size: 6.5pt; font-weight: 700; color: #94a3b8; text-transform: uppercase; border-top: 1px solid #e2e8f0; padding-top: 2mm; }
      </style>
    </head>
    <body class="${roleClass}">
      <div class="a4-page">
        <div class="gradient-bar"></div>
        <div class="page-content">
          <div class="header">
            <div>
              <div class="header-title accent">${title}</div>
              <div class="header-sub">Generated by AIOS Diagnostic Engine</div>
            </div>
            <div style="text-align: right;">
              <div class="meta-pill">${roleClass.replace('theme-', '').toUpperCase()} PORTAL</div>
              <div class="meta-date">Date: ${dateStr}</div>
            </div>
          </div>
          ${contentHtml}
        </div>
        <div class="footer">
          <span>AIOS Immutable Ledger</span>
          <span>Confidential Data</span>
        </div>
      </div>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();

  // Wait a beat to let DOM construct, then call triggerPrint if needed, though usually handled inside the generated HTML via scripts
  setTimeout(() => {
    // printWindow.print();
  }, 1000);
}

// ---------------------------------------------------------------------------
// 1. STUDENT REPORTS
// ---------------------------------------------------------------------------
export function generateStudentOverallPDF(_data: ReportData) {
  const html = `
    <div class="grid-kpis">
      <div class="kpi-box"><div class="kpi-label">Overall Standing</div><div class="kpi-value text-green-600">Optimal</div><div class="kpi-sub">Top 12% of Cohort</div></div>
      <div class="kpi-box"><div class="kpi-label">Average Score</div><div class="kpi-value">84%</div><div class="kpi-sub">+4% this month</div></div>
      <div class="kpi-box"><div class="kpi-label">Topics Mastered</div><div class="kpi-value">14</div><div class="kpi-sub">Out of 18 total</div></div>
      <div class="kpi-box"><div class="kpi-label">XP Rank</div><div class="kpi-value accent">Gold</div><div class="kpi-sub">2,450 points</div></div>
    </div>
    
    <div class="grid-charts">
      <div class="chart-card">
        <div class="chart-title">Growth Trajectory</div>
        <div class="canvas-container"><canvas id="chart1"></canvas></div>
      </div>
      <div class="chart-card">
        <div class="chart-title">Subject Mastery Radar</div>
        <div class="canvas-container"><canvas id="chart2"></canvas></div>
      </div>
    </div>

    <div class="section-title">AI Remedial Action Plan</div>
    <table>
      <tr><th>Subject</th><th>Deficit Area</th><th>Action Required</th><th>Status</th></tr>
      <tr><td>Physics</td><td>Optics & Lenses</td><td>Complete 15-question AI practice module</td><td><span class="badge bg-red">Required</span></td></tr>
      <tr><td>Math</td><td>Calculus Integration</td><td>Review Week 4 recorded lecture</td><td><span class="badge bg-amber">Suggested</span></td></tr>
      <tr><td>Chemistry</td><td>Organic Bonds</td><td>No action needed. Maintaining 92% avg.</td><td><span class="badge bg-green">Optimal</span></td></tr>
    </table>

    <script>
      new Chart(document.getElementById('chart1').getContext('2d'), {
        type: 'line',
        data: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'], datasets: [{ label: 'Score', data: [72, 75, 78, 81, 84], borderColor: '#0ea5e9', tension: 0.4, fill: true, backgroundColor: 'rgba(14,165,233,0.1)' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 50, max: 100 } } }
      });
      new Chart(document.getElementById('chart2').getContext('2d'), {
        type: 'radar',
        data: { labels: ['Math', 'Physics', 'Chemistry', 'Biology', 'English'], datasets: [{ label: 'Mastery', data: [85, 75, 92, 88, 70], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.2)' }] },
        options: { responsive: true, maintainAspectRatio: false, scales: { r: { min: 0, max: 100 } } }
      });
      setTimeout(() => window.print(), 800);
    </script>
  `;
  renderPDFWindow("Student Overall Portfolio", "theme-student", html);
}

export function generateStudentSubjectPDF(_data: ReportData) {
  const html = `
    <div style="background: #e0f2fe; padding: 4mm; border-radius: 8px; margin-bottom: 6mm; display: flex; justify-content: space-between; align-items: center;">
      <div><div style="font-size: 14pt; font-weight: 900; color: #0369a1;">PHYSICS</div><div style="font-size: 8pt; font-weight: 600; color: #0284c7;">Grade 8 Advanced</div></div>
      <div style="text-align: right;"><div style="font-size: 20pt; font-weight: 900; color: #0c4a6e;">78%</div><div style="font-size: 7pt; font-weight: 800; text-transform: uppercase; color: #0284c7;">Subject Average</div></div>
    </div>
    
    <div class="grid-charts">
      <div class="chart-card">
        <div class="chart-title">Topic Breakdown Analysis</div>
        <div class="canvas-container"><canvas id="chart1"></canvas></div>
      </div>
      <div class="chart-card" style="display: flex; flex-direction: column; justify-content: center; gap: 4mm;">
        <div style="border-left: 4px solid #10b981; padding-left: 3mm;"><div style="font-size: 7pt; font-weight: 800; color:#64748b; text-transform:uppercase;">Strongest Concept</div><div style="font-size: 11pt; font-weight: 900;">Thermodynamics (94%)</div></div>
        <div style="border-left: 4px solid #ef4444; padding-left: 3mm;"><div style="font-size: 7pt; font-weight: 800; color:#64748b; text-transform:uppercase;">Critical Weakness</div><div style="font-size: 11pt; font-weight: 900;">Optics (55%)</div></div>
      </div>
    </div>

    <script>
      new Chart(document.getElementById('chart1').getContext('2d'), {
        type: 'bar',
        data: { labels: ['Kinematics', 'Dynamics', 'Optics', 'Thermo', 'Electro'], datasets: [{ label: 'Score', data: [82, 75, 55, 94, 70], backgroundColor: ['#0ea5e9', '#0ea5e9', '#ef4444', '#10b981', '#0ea5e9'] }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100 } } }
      });
      setTimeout(() => window.print(), 800);
    </script>
  `;
  renderPDFWindow("Subject Diagnostic Report", "theme-student", html);
}

export function generateStudentMockPDF(_data: ReportData) {
  const html = `
    <div style="text-align: center; margin-bottom: 6mm;">
      <h2 style="font-family: 'Outfit'; font-size: 18pt; margin: 0; color: #0f172a;">Mock Exam #4 Analysis</h2>
      <p style="font-size: 8pt; color: #64748b; margin-top: 1mm;">Completed on June 8th, 2026</p>
    </div>
    
    <div class="grid-kpis">
      <div class="kpi-box"><div class="kpi-label">Final Score</div><div class="kpi-value">72/100</div></div>
      <div class="kpi-box"><div class="kpi-label">Percentile</div><div class="kpi-value">68th</div></div>
      <div class="kpi-box"><div class="kpi-label">Time Taken</div><div class="kpi-value">42m 15s</div></div>
      <div class="kpi-box"><div class="kpi-label">AI Difficulty Rating</div><div class="kpi-value">Hard</div></div>
    </div>

    <div class="section-title">Question Breakdown (Top Errors)</div>
    <table>
      <tr><th>Q#</th><th>Topic</th><th>Your Answer</th><th>Correct Answer</th><th>Time Spent</th><th>Result</th></tr>
      <tr><td>Q4</td><td>Kinematics</td><td>A (Velocity)</td><td>C (Acceleration)</td><td>2m 40s</td><td><span class="badge bg-red">Incorrect</span></td></tr>
      <tr><td>Q12</td><td>Optics</td><td>B (Refraction)</td><td>D (Diffraction)</td><td>3m 15s</td><td><span class="badge bg-red">Incorrect</span></td></tr>
      <tr><td>Q18</td><td>Thermodynamics</td><td>C (Entropy)</td><td>C (Entropy)</td><td>0m 45s</td><td><span class="badge bg-green">Correct</span></td></tr>
    </table>
    <script>setTimeout(() => window.print(), 800);</script>
  `;
  renderPDFWindow("Mock Exam Result", "theme-student", html);
}

// ---------------------------------------------------------------------------
// 2. TEACHER REPORTS
// ---------------------------------------------------------------------------
export function generateTeacherCohortPDF(_data: ReportData) {
  const html = `
    <div class="grid-kpis">
      <div class="kpi-box"><div class="kpi-label">Class Average</div><div class="kpi-value">76.4%</div></div>
      <div class="kpi-box"><div class="kpi-label">Attendance Rate</div><div class="kpi-value">94.2%</div></div>
      <div class="kpi-box"><div class="kpi-label">Top Quartile Mean</div><div class="kpi-value text-green-600">92.1%</div></div>
      <div class="kpi-box"><div class="kpi-label">Bottom Quartile Mean</div><div class="kpi-value text-red-600">58.4%</div></div>
    </div>
    
    <div class="grid-charts">
      <div class="chart-card">
        <div class="chart-title">Cohort Distribution Bell Curve</div>
        <div class="canvas-container"><canvas id="chart1"></canvas></div>
      </div>
      <div class="chart-card">
        <div class="chart-title">Subject Standard Deviation</div>
        <div class="canvas-container"><canvas id="chart2"></canvas></div>
      </div>
    </div>

    <script>
      new Chart(document.getElementById('chart1').getContext('2d'), {
        type: 'bar',
        data: { labels: ['<50', '50-60', '60-70', '70-80', '80-90', '>90'], datasets: [{ label: 'Students', data: [2, 5, 8, 15, 12, 6], backgroundColor: '#4f46e5' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
      new Chart(document.getElementById('chart2').getContext('2d'), {
        type: 'line',
        data: { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], datasets: [{ label: 'Variance', data: [15, 12, 14, 10], borderColor: '#10b981', tension: 0.1 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
      setTimeout(() => window.print(), 800);
    </script>
  `;
  renderPDFWindow("Cohort Health Report", "theme-teacher", html);
}

export function generateTeacherInterventionPDF(_data: ReportData) {
  const html = `
    <div style="background: #fef2f2; border: 1px solid #fecaca; padding: 4mm; border-radius: 4px; margin-bottom: 6mm;">
      <h3 style="margin:0 0 1mm 0; color: #991b1b; font-family:'Outfit'; font-size:12pt;">CRITICAL INTERVENTION ROSTER</h3>
      <p style="margin:0; font-size: 8pt; color: #7f1d1d;">The following students have fallen below the 60% proficiency threshold in the last 2 assessments.</p>
    </div>

    <table>
      <tr><th>Student Name</th><th>Current Avg</th><th>Trend</th><th>Primary Deficit</th><th>AI Action Plan</th></tr>
      <tr><td>Rohan Patel</td><td><span class="badge bg-red">42%</span></td><td>Down 5%</td><td>Optics Equations</td><td>Assign 15m remedial module</td></tr>
      <tr><td>Sneha Reddy</td><td><span class="badge bg-red">50%</span></td><td>Flat</td><td>Engagement Drop</td><td>Schedule 1-on-1 meeting</td></tr>
      <tr><td>Amit Patel</td><td><span class="badge bg-amber">57%</span></td><td>Up 2%</td><td>Kinematics</td><td>Peer tutoring with Aarav S.</td></tr>
    </table>
    <script>setTimeout(() => window.print(), 800);</script>
  `;
  renderPDFWindow("At-Risk Intervention Profile", "theme-teacher", html);
}

export function generateTeacherAssessmentPDF(_data: ReportData) {
  const html = `
    <div class="grid-kpis">
      <div class="kpi-box"><div class="kpi-label">Assessment Name</div><div class="kpi-value" style="font-size:11pt;">Midterm Physics</div></div>
      <div class="kpi-box"><div class="kpi-label">Completion Rate</div><div class="kpi-value">100%</div></div>
      <div class="kpi-box"><div class="kpi-label">Median Score</div><div class="kpi-value">74%</div></div>
      <div class="kpi-box"><div class="kpi-label">Hardest Question</div><div class="kpi-value accent">Q14</div></div>
    </div>

    <div class="section-title">Question Difficulty Matrix (AI Analyzed)</div>
    <table>
      <tr><th>Question ID</th><th>Topic Tag</th><th>Correct %</th><th>Avg Time</th><th>Flag</th></tr>
      <tr><td>Q14</td><td>Thermodynamics</td><td><span class="badge bg-red">12%</span></td><td>4m 10s</td><td>Too Difficult / Misaligned</td></tr>
      <tr><td>Q08</td><td>Optics</td><td><span class="badge bg-amber">45%</span></td><td>2m 50s</td><td>Review Concept in Class</td></tr>
      <tr><td>Q02</td><td>Kinematics</td><td><span class="badge bg-green">98%</span></td><td>0m 30s</td><td>Too Easy</td></tr>
    </table>
    <script>setTimeout(() => window.print(), 800);</script>
  `;
  renderPDFWindow("Assessment Analysis Report", "theme-teacher", html);
}

// ---------------------------------------------------------------------------
// 3. PRINCIPAL REPORTS
// ---------------------------------------------------------------------------
export function generatePrincipalCampusPDF(_data: ReportData) {
  const html = `
    <div class="grid-kpis">
      <div class="kpi-box"><div class="kpi-label">Campus Index</div><div class="kpi-value">81.4</div></div>
      <div class="kpi-box"><div class="kpi-label">Top Department</div><div class="kpi-value">Science</div></div>
      <div class="kpi-box"><div class="kpi-label">Bottom Department</div><div class="kpi-value">History</div></div>
      <div class="kpi-box"><div class="kpi-label">At-Risk Classes</div><div class="kpi-value text-red-600">2 Units</div></div>
    </div>

    <div class="grid-charts">
      <div class="chart-card">
        <div class="chart-title">Departmental Health Comparison</div>
        <div class="canvas-container"><canvas id="chart1"></canvas></div>
      </div>
      <div class="chart-card">
        <div class="chart-title">Strategic Administrative Alerts</div>
        <div style="font-size: 8pt; line-height: 1.5; margin-top: 2mm;">
          <div style="background: #fef2f2; border-left: 3px solid #ef4444; padding: 2mm; margin-bottom: 2mm;">
            <strong>INTERVENTION:</strong> Grade 8 Mathematics is underperforming. Schedule review with Rajiv Verma.
          </div>
          <div style="background: #f8fafc; border-left: 3px solid #64748b; padding: 2mm;">
            <strong>RESOURCE ALLOC:</strong> Redirect Q3 textbook surplus budget to the History department.
          </div>
        </div>
      </div>
    </div>

    <script>
      new Chart(document.getElementById('chart1').getContext('2d'), {
        type: 'bar',
        data: { labels: ['Science', 'Math', 'English', 'History'], datasets: [{ label: 'Score', data: [88, 72, 85, 65], backgroundColor: ['#0f172a', '#cbd5e1', '#0f172a', '#ef4444'] }] },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
      setTimeout(() => window.print(), 800);
    </script>
  `;
  renderPDFWindow("Campus Strategic Brief", "theme-principal", html);
}

export function generatePrincipalEducatorPDF(_data: ReportData) {
  const html = `
    <div class="section-title">Educator Performance Ledger</div>
    <table>
      <tr><th>Educator Name</th><th>Department</th><th>Class Growth (YoY)</th><th>Avg Student Rating</th><th>Status</th></tr>
      <tr><td>Dr. Sunita Rao</td><td>Chemistry</td><td>+8.4%</td><td>4.8 / 5.0</td><td><span class="badge bg-green">Excellent</span></td></tr>
      <tr><td>Ms. Anjali Sen</td><td>Physics</td><td>+4.2%</td><td>4.5 / 5.0</td><td><span class="badge bg-blue">Strong</span></td></tr>
      <tr><td>Mr. Rajiv Verma</td><td>Mathematics</td><td>-2.1%</td><td>3.9 / 5.0</td><td><span class="badge bg-amber">Needs Support</span></td></tr>
      <tr><td>Mr. David Chen</td><td>History</td><td>-5.5%</td><td>3.5 / 5.0</td><td><span class="badge bg-red">Critical Review</span></td></tr>
    </table>
    <script>setTimeout(() => window.print(), 800);</script>
  `;
  renderPDFWindow("Educator Performance Ledger", "theme-principal", html);
}

// ---------------------------------------------------------------------------
// 4. MANAGEMENT REPORTS
// ---------------------------------------------------------------------------
export function generateManagementPortfolioPDF(_data: ReportData) {
  const html = `
    <div class="grid-kpis">
      <div class="kpi-box"><div class="kpi-label">Global Academic Index</div><div class="kpi-value">84.2</div></div>
      <div class="kpi-box"><div class="kpi-label">Active Campuses</div><div class="kpi-value">4 Nodes</div></div>
      <div class="kpi-box"><div class="kpi-label">Top Performing</div><div class="kpi-value">Apex South</div></div>
      <div class="kpi-box"><div class="kpi-label">Compliance Risk</div><div class="kpi-value">Low</div></div>
    </div>

    <div class="grid-charts">
      <div class="chart-card">
        <div class="chart-title">Multi-Campus Performance Array</div>
        <div class="canvas-container"><canvas id="chart1"></canvas></div>
      </div>
      <div class="chart-card" style="display:flex; flex-direction:column; justify-content:center;">
        <h4 style="font-family:'Outfit'; font-size:10pt; color:#be123c; margin:0 0 2mm 0;">Executive Board Directives</h4>
        <ul style="font-size: 8pt; margin: 0; padding-left: 4mm; color: #334155; line-height: 1.6;">
          <li>Mandate AI grading modules in Apex East to standardize efficiency.</li>
          <li>Initiate cross-campus principal exchange between South and East.</li>
          <li>Freeze physical textbook procurement; redirect 100% to digital licenses.</li>
        </ul>
      </div>
    </div>

    <script>
      new Chart(document.getElementById('chart1').getContext('2d'), {
        type: 'bar',
        data: { labels: ['North', 'South', 'East', 'West'], datasets: [{ label: 'Index', data: [88, 92, 76, 81], backgroundColor: '#be123c' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
      setTimeout(() => window.print(), 800);
    </script>
  `;
  renderPDFWindow("Global Portfolio Overview", "theme-management", html);
}

export function generateManagementROIPDF(_data: ReportData) {
  const html = `
    <div style="background: #be123c; color: white; padding: 6mm; margin-bottom: 6mm;">
      <div style="font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 1mm;">Q2 Financial Efficiency Audit</div>
      <div style="font-family: 'Outfit'; font-size: 24pt; font-weight: 900; line-height: 1;">BUDGET VS ACADEMIC ROI</div>
    </div>

    <table>
      <tr><th>Capital Expenditure Category</th><th>Budget Allocation</th><th>Utilization Rate</th><th>Academic Impact ROI</th><th>Directive</th></tr>
      <tr><td>Digital Curriculum Licenses</td><td>$140,000</td><td><span class="badge bg-green">94%</span></td><td>High (+12% scores)</td><td>Expand</td></tr>
      <tr><td>Smart Classroom Hardware</td><td>$350,000</td><td><span class="badge bg-blue">88%</span></td><td>Medium (+4% scores)</td><td>Maintain</td></tr>
      <tr><td>Teacher Professional Dev</td><td>$85,000</td><td><span class="badge bg-red">45%</span></td><td>Low (+0.5% scores)</td><td>Audit Program</td></tr>
    </table>
    <script>setTimeout(() => window.print(), 800);</script>
  `;
  renderPDFWindow("Budget vs Performance ROI Matrix", "theme-management", html);
}

export function generateComprehensiveReport(
  _title: string,
  assessments: Assessment[],
  submissions: Submission[],
  options: { userRole: string; [key: string]: any }
) {
  const data: ReportData = {
    assessments,
    submissions,
    profiles: null
  };

  const role = options.userRole;
  if (role === "student") {
    generateStudentOverallPDF(data);
  } else if (role === "teacher") {
    generateTeacherCohortPDF(data);
  } else if (role === "principal") {
    generatePrincipalCampusPDF(data);
  } else if (role === "management") {
    generateManagementPortfolioPDF(data);
  } else {
    window.print();
  }
}

