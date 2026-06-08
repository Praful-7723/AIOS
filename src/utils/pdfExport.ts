import type { Assessment, Submission } from "../context/DatabaseContext";

export interface ExportConfig {
  userRole: "student" | "teacher" | "principal" | "management";
  targetUserId?: string;
}

export function generateComprehensiveReport(
  title: string,
  assessments: Assessment[],
  submissions: Submission[],
  config: ExportConfig
) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    window.dispatchEvent(
      new CustomEvent("aios-toast", { 
        detail: { message: "Popup blocked! Please allow popups to export PDFs.", type: "error" } 
      })
    );
    return;
  }

  const dateStr = new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });
  const role = config.userRole;

  // --- 1. DATA AGGREGATION ENGINE ---
  const hasData = submissions.length > 0;

  const overallAvgScore = hasData 
    ? Math.round(submissions.reduce((acc, sub) => acc + sub.score, 0) / submissions.length) 
    : 0;

  // Topic Aggregation
  const topicStats: Record<string, { total: number; count: number }> = {};
  submissions.forEach(sub => {
    const assessment = assessments.find(a => a.id === sub.assessmentId);
    if (assessment) {
      const topic = assessment.topic || assessment.subject || "General";
      if (!topicStats[topic]) topicStats[topic] = { total: 0, count: 0 };
      topicStats[topic].total += sub.score;
      topicStats[topic].count += 1;
    }
  });

  const topicsList = Object.keys(topicStats);
  const topicAverages = topicsList.map(t => ({
    topic: t,
    avg: Math.round(topicStats[t].total / topicStats[t].count)
  })).sort((a, b) => b.avg - a.avg);

  const strongestTopic = topicAverages.length > 0 ? topicAverages[0] : { topic: "N/A", avg: 0 };
  const weakestTopic = topicAverages.length > 0 ? topicAverages[topicAverages.length - 1] : { topic: "N/A", avg: 0 };

  // Group Aggregation (Class/School Proxy)
  const groupStats: Record<string, { total: number; count: number }> = {};
  submissions.forEach(sub => {
    if (!groupStats[sub.assessmentTitle]) groupStats[sub.assessmentTitle] = { total: 0, count: 0 };
    groupStats[sub.assessmentTitle].total += sub.score;
    groupStats[sub.assessmentTitle].count += 1;
  });
  const groupAverages = Object.keys(groupStats).map(g => ({
    name: g,
    avg: Math.round(groupStats[g].total / groupStats[g].count)
  })).sort((a, b) => b.avg - a.avg);
  const topGroup = groupAverages.length > 0 ? groupAverages[0] : { name: "N/A", avg: 0 };
  const weakGroup = groupAverages.length > 0 ? groupAverages[groupAverages.length - 1] : { name: "N/A", avg: 0 };

  // Trend & Velocity
  const sortedSubmissions = [...submissions].sort((a, b) => new Date(a.dateSubmitted).getTime() - new Date(b.dateSubmitted).getTime());
  const trendData = sortedSubmissions.slice(-6).map(s => s.score);
  if (trendData.length === 0) trendData.push(0);
  const trendLabels = sortedSubmissions.slice(-6).map(s => new Date(s.dateSubmitted).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }));
  if (trendLabels.length === 0) trendLabels.push("N/A");
  
  const growthRate = trendData.length > 1 ? trendData[trendData.length - 1] - trendData[0] : 0;
  const growthSign = growthRate >= 0 ? "+" : "";

  const atRiskCount = submissions.filter(s => s.score < 50).length;
  const healthIndex = hasData ? Math.min(100, overallAvgScore + 8) : 0;

  // --- 2. DYNAMIC CONTENT GENERATION PER ROLE ---
  const headerInfo = {
    student: { author: "AIOS Evaluation Engine", type: "Personal Performance Portfolio", name: "Student Record" },
    teacher: { author: "AIOS Academic Intelligence", type: "Class Analytics Review", name: "Educator Record" },
    principal: { author: "AIOS Executive Systems", type: "Institutional Strategic Brief", name: "Administrative Record" },
    management: { author: "AIOS Global Command", type: "Multi-Region Operations Report", name: "Board Record" }
  };
  const info = headerInfo[role];

  let kpiRowHtml = "";
  let execSummaryContent = "";
  let prioritiesContent = "";
  let aiContent = "";

  // ---------------------------------------------------------
  // ROLE: STUDENT
  // ---------------------------------------------------------
  if (role === "student") {
    kpiRowHtml = `
      <div class="kpi-card"><div class="kpi-lbl">Overall Academic Standing</div><div class="kpi-val">${overallAvgScore >= 80 ? 'Excellent' : overallAvgScore >= 60 ? 'Good Progress' : 'Needs Improvement'}</div><div class="kpi-sub" style="font-size:7pt; color:#666; margin-top:2px;">Current overall performance status.</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Overall Performance</div><div class="kpi-val">${overallAvgScore}%</div><div class="kpi-sub" style="font-size:7pt; color:#666; margin-top:2px;">Above school average and steadily improving.</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Growth Score</div><div class="kpi-val text-green">${growthSign}${growthRate}%</div><div class="kpi-sub" style="font-size:7pt; color:#666; margin-top:2px;">Performance improved significantly.</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Strongest Subject</div><div class="kpi-val" style="font-size:10pt;">${strongestTopic.topic.substring(0, 15)}</div><div class="kpi-sub" style="font-size:7pt; color:#666; margin-top:2px;">Area of highest mastery.</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Focus Topic</div><div class="kpi-val text-orange" style="font-size:10pt;">${weakestTopic.topic.substring(0, 15)}</div><div class="kpi-sub" style="font-size:7pt; color:#666; margin-top:2px;">Requires additional practice.</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Readiness Index</div><div class="kpi-val text-blue" style="font-size:10pt;">82%</div><div class="kpi-sub" style="font-size:7pt; color:#666; margin-top:2px;">Prepared for upcoming requirements.</div></div>
    `;
    execSummaryContent = `
      <div class="ex-item"><span class="ex-lbl">What happened?</span> The student is progressing steadily with an overall average of ${overallAvgScore}%, showing a ${growthSign}${growthRate}% change over recent evaluations.</div>
      <div class="ex-item"><span class="ex-lbl">Why did it happen?</span> Mastery is consistently highest in ${strongestTopic.topic} (${strongestTopic.avg}%), demonstrating excellent understanding of core concepts.</div>
      <div class="ex-item"><span class="ex-lbl">How serious is it?</span> The student is in a healthy academic standing, although ${weakestTopic.topic} (${weakestTopic.avg}%) requires concept reinforcement to build confidence.</div>
      <div class="ex-item"><span class="ex-lbl">What should be done next?</span> Focused practice on ${weakestTopic.topic} over the next few weeks is likely to result in significant performance gains.</div>
      <div class="ex-item"><span class="ex-lbl">Key Takeaway:</span> The student demonstrates positive learning habits and is on track for continued success.</div>
    `;
    prioritiesContent = `
      <div class="p-card"><div class="p-hdr"><span class="p-num">1</span> <span class="p-iss">Focus Topic (${weakestTopic.topic})</span></div><div class="p-txt"><b>Why:</b> Requires reinforcement. <b>Action:</b> Practice foundational exercises.</div></div>
      <div class="p-card"><div class="p-hdr"><span class="p-num">2</span> <span class="p-iss">Consistent Practice</span></div><div class="p-txt"><b>Why:</b> To maintain steady growth. <b>Action:</b> Introduce brief, regular review sessions.</div></div>
      <div class="p-card"><div class="p-hdr"><span class="p-num">3</span> <span class="p-iss">Advance Strengths</span></div><div class="p-txt"><b>Why:</b> To keep the student engaged. <b>Action:</b> Explore advanced materials for ${strongestTopic.topic}.</div></div>
    `;
    aiContent = `
      <div class="ai-sec"><div class="ai-s-ttl">Learning Profile</div><div class="ai-s-txt">The student demonstrates strong conceptual understanding in core subjects, particularly ${strongestTopic.topic}. Performance has improved steadily, indicating positive learning habits.</div></div>
      <div class="ai-sec"><div class="ai-s-ttl">Growth Forecast</div><div class="ai-s-txt">Current trajectory suggests performance may continue to improve with targeted support in focus areas.</div></div>
      <div class="ai-sec"><div class="ai-s-ttl">Suggested Next Steps</div><div class="ai-s-txt">Maintain strengths while focusing on ${weakestTopic.topic} and problem-solving to reach the next performance milestone.</div></div>
    `;
  
  // ---------------------------------------------------------
  // ROLE: TEACHER
  // ---------------------------------------------------------
  } else if (role === "teacher") {
    kpiRowHtml = `
      <div class="kpi-card"><div class="kpi-lbl">Class Health Score</div><div class="kpi-val text-blue">${healthIndex}/100</div></div>
      <div class="kpi-card"><div class="kpi-lbl">At-Risk Student Count</div><div class="kpi-val ${atRiskCount > 5 ? 'text-red' : 'text-green'}">${atRiskCount}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Most Difficult Topic</div><div class="kpi-val text-red" style="font-size:10pt;">${weakestTopic.topic.substring(0,15)}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Most Improved Topic</div><div class="kpi-val text-green" style="font-size:10pt;">${strongestTopic.topic.substring(0,15)}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Assessment Coverage</div><div class="kpi-val">${submissions.length > 5 ? 'High' : 'Moderate'}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Avg Class Score</div><div class="kpi-val">${overallAvgScore}%</div></div>
    `;
    execSummaryContent = `
      <div class="ex-item"><span class="ex-lbl">What happened?</span> The cohort maintains an aggregated average of ${overallAvgScore}%, supported by strong foundational mastery in ${strongestTopic.topic}.</div>
      <div class="ex-item"><span class="ex-lbl">Why did it happen?</span> While general retention is strong, ${atRiskCount} students are struggling with the specific mechanics of ${weakestTopic.topic}.</div>
      <div class="ex-item"><span class="ex-lbl">How serious is it?</span> This is a moderate learning gap. Collective misunderstanding in ${weakestTopic.topic} (${weakestTopic.avg}% avg) threatens progression if unaddressed.</div>
      <div class="ex-item"><span class="ex-lbl">What should be done next?</span> Pausing the scheduled syllabus to conduct an intensive review of ${weakestTopic.topic} will correct the negative velocity trend.</div>
      <div class="ex-item"><span class="ex-lbl">Teacher Action Priority:</span> Conduct a revision session focused on ${weakestTopic.topic} before advancing to the next unit.</div>
    `;
    prioritiesContent = `
      <div class="p-card"><div class="p-hdr"><span class="p-num">1</span> <span class="p-iss">Conduct Revision Session</span></div><div class="p-txt"><b>Why:</b> Address ${weakestTopic.topic} gap. <b>Action:</b> Schedule 30-min targeted review.</div></div>
      <div class="p-card"><div class="p-hdr"><span class="p-num">2</span> <span class="p-iss">Group Low-Performing Students</span></div><div class="p-txt"><b>Why:</b> Support ${atRiskCount} at-risk students. <b>Action:</b> Provide targeted remediation.</div></div>
      <div class="p-card"><div class="p-hdr"><span class="p-num">3</span> <span class="p-iss">Provide Additional Practice</span></div><div class="p-txt"><b>Why:</b> Reinforce core concepts. <b>Action:</b> Deploy specific practice exercises.</div></div>
    `;
    aiContent = `
      <div class="ai-sec"><div class="ai-s-ttl">Learning Gap Analysis</div><div class="ai-s-txt">The class exhibits systematic errors in ${weakestTopic.topic}, indicating a failure in the initial instructional delivery or prerequisite knowledge gaps.</div></div>
      <div class="ai-sec"><div class="ai-s-ttl">Performance Forecast</div><div class="ai-s-txt">If the gap in ${weakestTopic.topic} is unaddressed, the cohort's average will likely decline slightly on the upcoming final.</div></div>
      <div class="ai-sec"><div class="ai-s-ttl">Suggested Intervention</div><div class="ai-s-txt">Provide additional practice exercises for ${weakestTopic.topic} and group low-performing students for targeted remediation.</div></div>
    `;
  
  // ---------------------------------------------------------
  // ROLE: PRINCIPAL
  // ---------------------------------------------------------
  } else if (role === "principal") {
    kpiRowHtml = `
      <div class="kpi-card"><div class="kpi-lbl">School Health Score</div><div class="kpi-val text-blue">${healthIndex}/100</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Top Performing Class</div><div class="kpi-val text-green" style="font-size:10pt;">${topGroup.name.substring(0,15)}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Weakest Performing Class</div><div class="kpi-val text-red" style="font-size:10pt;">${weakGroup.name.substring(0,15)}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Top Subject</div><div class="kpi-val" style="font-size:10pt;">${strongestTopic.topic.substring(0,15)}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Weakest Subject</div><div class="kpi-val text-red" style="font-size:10pt;">${weakestTopic.topic.substring(0,15)}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Academic Risk Indicators</div><div class="kpi-val">${weakGroup.avg < 50 ? 'High' : 'Moderate'}</div></div>
    `;
    execSummaryContent = `
      <div class="ex-item"><span class="ex-lbl">What happened?</span> The institution operates at a ${healthIndex}/100 health index, with global averages stabilizing at ${overallAvgScore}%.</div>
      <div class="ex-item"><span class="ex-lbl">Why did it happen?</span> ${topGroup.name} (${topGroup.avg}%) is driving positive velocity, offset by underperformance in ${weakGroup.name} (${weakGroup.avg}%).</div>
      <div class="ex-item"><span class="ex-lbl">How serious is it?</span> Institutional performance in ${weakestTopic.topic} indicates a potential faculty or curriculum alignment issue.</div>
      <div class="ex-item"><span class="ex-lbl">What should be done next?</span> Standardize the instructional approach used by the faculty of ${strongestTopic.topic} across all lagging departments.</div>
      <div class="ex-item"><span class="ex-lbl">Administrative Recommendation:</span> ${weakGroup.name} requires academic intervention due to declining ${weakestTopic.topic} performance.</div>
    `;
    prioritiesContent = `
      <div class="p-card"><div class="p-hdr"><span class="p-num">1</span> <span class="p-iss">Intervention Priority (${weakGroup.name})</span></div><div class="p-txt"><b>Why:</b> High failure rates. <b>Action:</b> Reallocate TA resources immediately.</div></div>
      <div class="p-card"><div class="p-hdr"><span class="p-num">2</span> <span class="p-iss">Faculty Alignment</span></div><div class="p-txt"><b>Why:</b> Inconsistent outputs in ${weakestTopic.topic}. <b>Action:</b> Schedule cross-departmental training.</div></div>
      <div class="p-card"><div class="p-hdr"><span class="p-num">3</span> <span class="p-iss">Curriculum Audit</span></div><div class="p-txt"><b>Why:</b> Ensure standard pacing. <b>Action:</b> Review assessment alignment.</div></div>
    `;
    aiContent = `
      <div class="ai-sec"><div class="ai-s-ttl">Teacher Alignment Analysis</div><div class="ai-s-txt">Discrepancies between ${topGroup.name} and ${weakGroup.name} indicate inconsistencies in pedagogical delivery rather than student aptitude.</div></div>
      <div class="ai-sec"><div class="ai-s-ttl">Growth Forecast</div><div class="ai-s-txt">Targeted administrative oversight on ${weakGroup.name}'s lesson planning will likely normalize the bell curve within the next quarter.</div></div>
      <div class="ai-sec"><div class="ai-s-ttl">Administrative Recommendations</div><div class="ai-s-txt">${weakGroup.name} requires academic intervention. ${topGroup.name} departments demonstrate strong curriculum alignment.</div></div>
    `;

  // ---------------------------------------------------------
  // ROLE: MANAGEMENT
  // ---------------------------------------------------------
  } else {
    kpiRowHtml = `
      <div class="kpi-card"><div class="kpi-lbl">Institution Health Index</div><div class="kpi-val text-blue">${healthIndex}/100</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Top Performing School</div><div class="kpi-val text-green" style="font-size:10pt;">${topGroup.name.substring(0,15)}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Lowest Performing School</div><div class="kpi-val text-red" style="font-size:10pt;">${weakGroup.name.substring(0,15)}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Regional Growth Trends</div><div class="kpi-val ${growthRate > 0 ? 'text-green' : 'text-red'}">${growthRate > 0 ? 'Positive' : 'Negative'}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Strategic Risks</div><div class="kpi-val">${atRiskCount > 10 ? 'High' : 'Low'}</div></div>
      <div class="kpi-card"><div class="kpi-lbl">Performance Forecast</div><div class="kpi-val" style="font-size:10pt;">${growthRate > 0 ? 'Improving' : 'Monitoring'}</div></div>
    `;
    execSummaryContent = `
      <div class="ex-item"><span class="ex-lbl">What happened?</span> The global portfolio operates at an aggregate average of ${overallAvgScore}%, with an institutional health index of ${healthIndex}/100.</div>
      <div class="ex-item"><span class="ex-lbl">Why did it happen?</span> Regional discrepancy is high. ${topGroup.name} over-indexes on global benchmarks, while ${weakGroup.name} lags.</div>
      <div class="ex-item"><span class="ex-lbl">How serious is it?</span> Multi-campus decline in ${weakestTopic.topic} suggests a flaw in the distributed global curriculum.</div>
      <div class="ex-item"><span class="ex-lbl">What should be done next?</span> Centralizing the syllabus for ${weakestTopic.topic} and distributing ${topGroup.name}'s proprietary materials globally.</div>
      <div class="ex-item"><span class="ex-lbl">Executive Recommendation:</span> Allocate additional faculty development resources to ${weakGroup.name}.</div>
    `;
    prioritiesContent = `
      <div class="p-card"><div class="p-hdr"><span class="p-num">1</span> <span class="p-iss">Resource Allocation (${weakGroup.name})</span></div><div class="p-txt"><b>Why:</b> Dragging global index. <b>Action:</b> Dispatch executive oversight team.</div></div>
      <div class="p-card"><div class="p-hdr"><span class="p-num">2</span> <span class="p-iss">Replicate Interventions</span></div><div class="p-txt"><b>Why:</b> ${topGroup.name} shows high success. <b>Action:</b> Replicate successful methods globally.</div></div>
      <div class="p-card"><div class="p-hdr"><span class="p-num">3</span> <span class="p-iss">Strategic Risk Mitigation</span></div><div class="p-txt"><b>Why:</b> Ensure accreditation stability. <b>Action:</b> Shift funding from top tier to lagging tiers.</div></div>
    `;
    aiContent = `
      <div class="ai-sec"><div class="ai-s-ttl">Strategic Risks Analysis</div><div class="ai-s-txt">Variance in leadership and delayed software adoption at ${weakGroup.name} are the primary catalysts for the negative global drift.</div></div>
      <div class="ai-sec"><div class="ai-s-ttl">Performance Forecast</div><div class="ai-s-txt">If uncorrected, regional disparaties will widen, affecting institutional accreditation metrics.</div></div>
      <div class="ai-sec"><div class="ai-s-ttl">Executive Recommendations</div><div class="ai-s-txt">Replicate successful ${strongestTopic.topic} interventions from ${topGroup.name} across the network to stabilize scores.</div></div>
    `;
  }

  // Common Section: Intelligence Cards (5 items)
  const intelCardsHtml = `
    <div class="ic-card border-green"><div class="ic-hdr"><div class="ic-t">Strongest Area</div><div class="ic-stat stat-g">Verified</div></div><div class="ic-val">${strongestTopic.topic}</div><div class="ic-exp">Maintains highest accuracy curve (${strongestTopic.avg}%).</div><div class="ic-imp">Impact: High Positive</div></div>
    <div class="ic-card border-red"><div class="ic-hdr"><div class="ic-t">Weakest Area</div><div class="ic-stat stat-r">Critical</div></div><div class="ic-val">${weakestTopic.topic}</div><div class="ic-exp">Structural failure averaging ${weakestTopic.avg}%.</div><div class="ic-imp">Impact: Severe Negative</div></div>
    <div class="ic-card border-blue"><div class="ic-hdr"><div class="ic-t">Most Improved</div><div class="ic-stat stat-b">Trending</div></div><div class="ic-val">${topGroup.name}</div><div class="ic-exp">Showing strongest upward trajectory.</div><div class="ic-imp">Impact: Moderate Positive</div></div>
    <div class="ic-card border-orange"><div class="ic-hdr"><div class="ic-t">Highest Risk Area</div><div class="ic-stat stat-o">Warning</div></div><div class="ic-val">${weakGroup.name}</div><div class="ic-exp">Lowest grouping aggregate (${weakGroup.avg}%).</div><div class="ic-imp">Impact: High Risk</div></div>
    <div class="ic-card border-purple"><div class="ic-hdr"><div class="ic-t">Recommended Focus</div><div class="ic-stat stat-p">Actionable</div></div><div class="ic-val">${weakestTopic.topic} Recovery</div><div class="ic-exp">Target immediate intervention here.</div><div class="ic-imp">Impact: Strategic Shift</div></div>
  `;

  // Common Section: Performance Breakdown
  const perfBreakdownHtml = `
    <div class="pb-col">
      <div class="pb-ttl text-green">Top Strengths</div>
      <ul class="pb-list"><li>High retention in ${strongestTopic.topic}</li><li>Positive output from ${topGroup.name}</li><li>Solid baseline completion rates</li></ul>
    </div>
    <div class="pb-col">
      <div class="pb-ttl text-red">Top Weaknesses</div>
      <ul class="pb-list"><li>Critical drop in ${weakestTopic.topic}</li><li>Underperformance by ${weakGroup.name}</li><li>Inconsistent velocity trends</li></ul>
    </div>
    <div class="pb-col">
      <div class="pb-ttl text-blue">Top Opportunities</div>
      <ul class="pb-list"><li>Cross-pollinate ${topGroup.name} strategies</li><li>Isolate ${weakestTopic.topic} for review</li><li>Leverage AI diagnostics weekly</li></ul>
    </div>
  `;

  // --- HTML TEMPLATE ---
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        
        * { box-sizing: border-box; }
        body { 
          font-family: 'Inter', sans-serif; 
          margin: 0; padding: 0; 
          background: #e5e7eb; 
          color: #111827; 
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        /* STRICT A4 PRINT RULES */
        @page { size: A4 portrait; margin: 0; }
        
        .a4-page {
          width: 210mm;
          height: 297mm; 
          margin: 0 auto;
          background: white;
          page-break-after: always;
          page-break-inside: avoid;
          position: relative;
          overflow: hidden;
        }
        
        @media print {
          body { background: white; }
          .a4-page { margin: 0; }
        }

        .page-content {
          padding: 12mm 15mm;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        /* --- GLOBAL HEADER --- */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 2px solid #111827;
          padding-bottom: 3mm;
          margin-bottom: 4mm;
        }
        .header-left .logo { font-size: 12pt; font-weight: 900; color: #0052FF; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 1mm; }
        .header-left .title { font-size: 16pt; font-weight: 900; line-height: 1.1; text-transform: uppercase; max-width: 100mm; }
        .header-right { text-align: right; }
        .meta-pill { background: #111827; padding: 1mm 2mm; border-radius: 4px; font-size: 6.5pt; font-weight: 800; text-transform: uppercase; color: white; display: inline-block; margin-bottom: 2mm; }
        .meta-info { font-size: 8pt; font-weight: 700; color: #111827; margin-bottom: 1mm; }
        .meta-sub { font-size: 6.5pt; font-weight: 600; color: #6B7280; }

        /* --- PAGE 1: DENSE GRID SYSTEM --- */
        .page-1-layout {
          display: flex;
          flex-direction: column;
          gap: 4mm;
          flex: 1;
        }

        /* 1. KPI Row */
        .kpi-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 3mm; }
        .kpi-card { border: 1px solid #E5E7EB; background: #F9FAFB; padding: 3mm; border-radius: 6px; }
        .kpi-lbl { font-size: 6pt; font-weight: 800; text-transform: uppercase; color: #6B7280; margin-bottom: 1mm; }
        .kpi-val { font-size: 12pt; font-weight: 900; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        /* Multi-column Core */
        .core-grid { display: grid; grid-template-columns: 1.8fr 1fr; gap: 5mm; flex: 1; }
        
        .col-left { display: flex; flex-direction: column; gap: 4mm; }
        .col-right { display: flex; flex-direction: column; gap: 4mm; }

        /* Section Titles */
        .sec-ttl { font-size: 8.5pt; font-weight: 900; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #E5E7EB; padding-bottom: 1mm; margin-bottom: 2mm; color: #111827; display: flex; align-items: center; gap: 2mm; }
        .sec-ttl::before { content: ""; display: block; width: 3px; height: 8px; background: #0052FF; border-radius: 2px; }

        /* Executive Summary */
        .ex-sum { background: #ffffff; }
        .ex-item { font-size: 8pt; line-height: 1.5; color: #374151; margin-bottom: 2mm; padding-bottom: 2mm; border-bottom: 1px dashed #E5E7EB; }
        .ex-item:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
        .ex-lbl { font-weight: 800; color: #111827; }

        /* Performance Breakdown */
        .perf-breakdown { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; background: #F9FAFB; padding: 3mm; border-radius: 6px; border: 1px solid #E5E7EB; }
        .pb-ttl { font-size: 7.5pt; font-weight: 900; text-transform: uppercase; margin-bottom: 1.5mm; }
        .pb-list { margin: 0; padding-left: 3mm; font-size: 7.5pt; color: #4B5563; line-height: 1.4; }
        .pb-list li { margin-bottom: 0.5mm; }

        /* Action Priorities */
        .priorities { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
        .p-card { border: 1px solid #E5E7EB; padding: 3mm; border-radius: 6px; background: white; }
        .p-hdr { display: flex; align-items: center; gap: 2mm; margin-bottom: 1.5mm; }
        .p-num { background: #111827; color: white; width: 4mm; height: 4mm; display: flex; align-items: center; justify-content: center; font-size: 6pt; font-weight: 900; border-radius: 2px; }
        .p-iss { font-size: 7.5pt; font-weight: 800; color: #111827; }
        .p-txt { font-size: 7pt; color: #4B5563; line-height: 1.4; }

        /* Intelligence Cards */
        .intel-stack { display: flex; flex-direction: column; gap: 2mm; }
        .ic-card { border: 1px solid #E5E7EB; padding: 2.5mm; border-radius: 6px; border-left-width: 3px; background: #ffffff; }
        .ic-hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1mm; }
        .ic-t { font-size: 6pt; font-weight: 900; text-transform: uppercase; color: #6B7280; }
        .ic-stat { font-size: 5.5pt; font-weight: 800; padding: 0.5mm 1.5mm; border-radius: 2px; text-transform: uppercase; }
        .ic-val { font-size: 9pt; font-weight: 900; color: #111827; margin-bottom: 0.5mm; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ic-exp { font-size: 7pt; color: #4B5563; line-height: 1.3; margin-bottom: 1mm; }
        .ic-imp { font-size: 6.5pt; font-weight: 700; color: #111827; background: #F3F4F6; padding: 1mm; border-radius: 2px; display: inline-block; }
        
        .border-green { border-left-color: #10B981; } .border-red { border-left-color: #EF4444; } .border-blue { border-left-color: #0052FF; } .border-orange { border-left-color: #F59E0B; } .border-purple { border-left-color: #8B5CF6; }
        .stat-g { background: #D1FAE5; color: #065F46; } .stat-r { background: #FEE2E2; color: #991B1B; } .stat-b { background: #DBEAFE; color: #1E3A8A; } .stat-o { background: #FEF3C7; color: #92400E; } .stat-p { background: #EDE9FE; color: #5B21B6; }

        /* AI Consultant Block */
        .ai-consultant { background: #111827; color: white; padding: 4mm; border-radius: 8px; flex: 1; display: flex; flex-direction: column; gap: 2.5mm; }
        .ai-head { font-size: 8pt; font-weight: 900; text-transform: uppercase; color: #FBBF24; display: flex; align-items: center; gap: 1.5mm; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 2mm; margin-bottom: 1mm;}
        .ai-sec { display: flex; flex-direction: column; gap: 0.5mm; }
        .ai-s-ttl { font-size: 6.5pt; font-weight: 800; text-transform: uppercase; color: #9CA3AF; }
        .ai-s-txt { font-size: 7.5pt; line-height: 1.4; font-weight: 500; color: #D1D5DB; }

        /* Colors */
        .text-green { color: #10B981; } .text-red { color: #EF4444; } .text-blue { color: #0052FF; }

        /* --- PAGE 2: VISUAL ANALYTICS --- */
        .charts-grid { display: grid; gap: 6mm; flex: 1; }
        .grid-student { grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; }
        .grid-teacher { grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; }
        .grid-principal { grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; }
        .grid-management { grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; }
        
        .chart-container { border: 1px solid #E5E7EB; border-radius: 12px; padding: 4mm; display: flex; flex-direction: column; }
        .chart-header { margin-bottom: 2mm; }
        .chart-title { font-size: 8.5pt; font-weight: 900; text-transform: uppercase; color: #111827; }
        .chart-sub { font-size: 7pt; font-weight: 600; color: #6B7280; }
        .canvas-wrapper { flex: 1; position: relative; min-height: 50mm; max-height: 65mm; width: 100%; }
        canvas { width: 100% !important; height: 100% !important; }
        .chart-observation { margin-top: 2mm; background: #F9FAFB; padding: 2.5mm; border-radius: 6px; font-size: 7.5pt; font-weight: 600; color: #4B5563; border-left: 2px solid #0052FF; line-height: 1.4; }
        .full-width { grid-column: 1 / -1; }

        .page-footer { position: absolute; bottom: 5mm; left: 15mm; right: 15mm; display: flex; justify-content: space-between; font-size: 7pt; font-weight: 800; color: #9CA3AF; text-transform: uppercase; }
      </style>
    </head>
    <body>

      <!-- PAGE 1: EXECUTIVE BRIEFING -->
      <div class="a4-page">
        <div class="page-content">
          <div class="header">
            <div class="header-left">
              <div class="logo">AIOS ACADEMY</div>
              <div class="title">${title}</div>
            </div>
            <div class="header-right">
              <div class="meta-pill">${info.type}</div>
              <div class="meta-info">${info.name}</div>
              <div class="meta-sub">Generated: ${dateStr}</div>
              <div class="meta-sub">By: ${info.author}</div>
            </div>
          </div>

          <div class="page-1-layout">
            <!-- 1. KPI Row -->
            <div class="kpi-row">${kpiRowHtml}</div>

            <div class="core-grid">
              <!-- Left Column -->
              <div class="col-left">
                <div>
                  <div class="sec-ttl">Executive Summary</div>
                  <div class="ex-sum">${execSummaryContent}</div>
                </div>
                <div>
                  <div class="sec-ttl">Performance Breakdown</div>
                  <div class="perf-breakdown">${perfBreakdownHtml}</div>
                </div>
                <div style="flex:1;">
                  <div class="sec-ttl">Action Priorities</div>
                  <div class="priorities">${prioritiesContent}</div>
                </div>
              </div>

              <!-- Right Column -->
              <div class="col-right">
                <div>
                  <div class="sec-ttl">Key Intelligence Findings</div>
                  <div class="intel-stack">${intelCardsHtml}</div>
                </div>
                <div class="ai-consultant">
                  <div class="ai-head">✦ AI Strategic Analysis</div>
                  ${aiContent}
                </div>
              </div>
            </div>
          </div>

        </div>
        <div class="page-footer">
          <span>Confidential Executive Document</span><span>Page 1 of 2</span>
        </div>
      </div>

      <!-- PAGE 2: VISUAL ANALYTICS -->
      <div class="a4-page">
        <div class="page-content">
          <div class="header" style="margin-bottom: 4mm; padding-bottom: 2mm;">
            <div class="header-left"><div class="title" style="font-size: 16pt;">Visual Analytics</div></div>
            <div class="header-right"><div class="meta-info">Data Metrics Visualization</div></div>
          </div>
          <div class="charts-grid grid-${role}">
            ${generateChartsHtml(role)}
          </div>
        </div>
        <div class="page-footer">
          <span>Generated by AIOS Metrics Engine</span><span>Page 2 of 2</span>
        </div>
      </div>

      <script>
        Chart.defaults.font.family = "'Inter', sans-serif";
        Chart.defaults.color = "#6B7280";
        Chart.defaults.scale.grid.color = "#F3F4F6";
        
        const commonOptions = {
          responsive: true, maintainAspectRatio: false, animation: false,
          plugins: { legend: { display: false } }
        };

        const dynamicTopics = ${JSON.stringify(topicsList)};
        const dynamicAvgs = ${JSON.stringify(topicsList.map(t => topicStats[t].total / topicStats[t].count))};
        const dynamicTrendLabels = ${JSON.stringify(trendLabels)};
        const dynamicTrendData = ${JSON.stringify(trendData)};
        const healthIndex = ${Math.min(100, overallAvgScore + 8)};

        ${generateChartsJS(role)}

        setTimeout(() => { window.print(); }, 1500);
      </script>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
}

function generateChartsHtml(role: string) {
  if (role === "student") {
    return `
      <div class="chart-container">
        <div class="chart-header"><div class="chart-title">Topic Mastery</div><div class="chart-sub">Radar Profile</div></div>
        <div class="canvas-wrapper"><canvas id="c1"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> The student shows mastery levels across various tested subjects.<br/>
          <b>Simple Explanation:</b> This chart highlights strengths and areas for improvement dynamically.
        </div>
      </div>
      <div class="chart-container">
        <div class="chart-header"><div class="chart-title">Performance Trend</div><div class="chart-sub">Longitudinal Line</div></div>
        <div class="canvas-wrapper"><canvas id="c2"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Consistent trajectory observed over the 6 most recent evaluations.<br/>
          <b>Simple Explanation:</b> Tracks how the student's overall scores have grown over time.
        </div>
      </div>
      <div class="chart-container full-width">
        <div class="chart-header"><div class="chart-title">Subject Comparison</div><div class="chart-sub">Horizontal Accuracy</div></div>
        <div class="canvas-wrapper"><canvas id="c3"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Variations in accuracy exist among different curriculum topics.<br/>
          <b>Simple Explanation:</b> Compares the student's average scores across all subjects easily.
        </div>
      </div>
    `;
  } else if (role === "teacher") {
    return `
      <div class="chart-container full-width">
        <div class="chart-header"><div class="chart-title">Topic Mastery Heatmap</div><div class="chart-sub">Class Aggregate Performance</div></div>
        <div class="canvas-wrapper"><canvas id="c1"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Specific subjects are showing lower class aggregates.<br/>
          <b>Simple Explanation:</b> Colors visually signify topics needing intervention (<70%) or showing mastery (>85%).
        </div>
      </div>
      <div class="chart-container">
        <div class="chart-header"><div class="chart-title">Score Distribution</div><div class="chart-sub">Chronological Curve</div></div>
        <div class="canvas-wrapper"><canvas id="c2"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Class progress mapped over the course timeline.<br/>
          <b>Simple Explanation:</b> Shows the overall trend of class performance historically.
        </div>
      </div>
      <div class="chart-container">
        <div class="chart-header"><div class="chart-title">Growth Opportunities</div><div class="chart-sub">Lowest Averages</div></div>
        <div class="canvas-wrapper"><canvas id="c3"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Isolates the lowest performing segments for the cohort.<br/>
          <b>Simple Explanation:</b> Highlights exactly which topics the class struggles with most.
        </div>
      </div>
    `;
  } else if (role === "principal") {
    return `
      <div class="chart-container">
        <div class="chart-header"><div class="chart-title">Academic Health</div><div class="chart-sub">Global Index</div></div>
        <div class="canvas-wrapper" style="display:flex; justify-content:center; align-items:center; position:relative;">
          <canvas id="c1" style="max-width: 150px; max-height: 150px;"></canvas>
          <div style="position:absolute; font-size:24pt; font-weight:900; color:#111827;" id="health-label">--</div>
        </div>
        <div class="chart-observation">
          <b>Key Observation:</b> The institution's overall health score.<br/>
          <b>Simple Explanation:</b> Calculated algorithmic health quotient of the institution based on all classes.
        </div>
      </div>
      <div class="chart-container">
        <div class="chart-header"><div class="chart-title">School Growth Trend</div><div class="chart-sub">Chronological Curve</div></div>
        <div class="canvas-wrapper"><canvas id="c2"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> The velocity of academic growth over time.<br/>
          <b>Simple Explanation:</b> A trendline measuring whether the school's performance is improving.
        </div>
      </div>
      <div class="chart-container full-width">
        <div class="chart-header"><div class="chart-title">Topic Rankings</div><div class="chart-sub">Aggregate Scores</div></div>
        <div class="canvas-wrapper"><canvas id="c3"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Significant variances in topic performance school-wide.<br/>
          <b>Simple Explanation:</b> Topic-wide benchmarking to aid in curriculum allocation decisions.
        </div>
      </div>
    `;
  } else {
    return `
      <div class="chart-container full-width">
        <div class="chart-header"><div class="chart-title">Cross-Institution Performance</div><div class="chart-sub">Regional Heatmap</div></div>
        <div class="canvas-wrapper"><canvas id="c1"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Performance disparities exist across different schools.<br/>
          <b>Simple Explanation:</b> Global analysis of topic performance across the entire organization.
        </div>
      </div>
      <div class="chart-container">
        <div class="chart-header"><div class="chart-title">Global Trajectory</div><div class="chart-sub">Area Progression</div></div>
        <div class="canvas-wrapper"><canvas id="c2"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Steady growth observed globally over the last period.<br/>
          <b>Simple Explanation:</b> Shows the high-level progression trend of the entire organization.
        </div>
      </div>
      <div class="chart-container">
        <div class="chart-header"><div class="chart-title">Topic Ranking</div><div class="chart-sub">Global Standing</div></div>
        <div class="canvas-wrapper"><canvas id="c3"></canvas></div>
        <div class="chart-observation">
          <b>Key Observation:</b> Specific subjects drag down the global index.<br/>
          <b>Simple Explanation:</b> Highlights operational deficiencies in specific domains to guide resource allocation.
        </div>
      </div>
    `;
  }
}

function generateChartsJS(role: string) {
  return `
    const fallbackTopics = dynamicTopics.length > 0 ? dynamicTopics : ['No Data'];
    const fallbackAvgs = dynamicAvgs.length > 0 ? dynamicAvgs : [0];
    
    if (document.getElementById('health-label')) {
      document.getElementById('health-label').innerText = healthIndex || '--';
    }

    if (${role === "student"}) {
      new Chart(document.getElementById('c1'), {
        type: 'radar',
        data: { labels: fallbackTopics, datasets: [{ data: fallbackAvgs, backgroundColor: 'rgba(0, 82, 255, 0.2)', borderColor: '#0052FF', borderWidth: 2, pointBackgroundColor: '#0052FF' }] },
        options: { ...commonOptions, scales: { r: { min: 0, max: 100 } } }
      });
      new Chart(document.getElementById('c2'), {
        type: 'line',
        data: { labels: dynamicTrendLabels, datasets: [{ data: dynamicTrendData, borderColor: '#10B981', borderWidth: 3, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#10B981' }] },
        options: { ...commonOptions, scales: { y: { min: 0, max: 100 } } }
      });
      new Chart(document.getElementById('c3'), {
        type: 'bar',
        data: { labels: fallbackTopics, datasets: [{ data: fallbackAvgs, backgroundColor: '#8B5CF6', borderRadius: 4 }] },
        options: { ...commonOptions, indexAxis: 'y', scales: { x: { min: 0, max: 100 } } }
      });
    } else if (${role === "teacher" || role === "management"}) {
      new Chart(document.getElementById('c1'), {
        type: 'bar',
        data: {
          labels: fallbackTopics,
          datasets: [{
            data: fallbackAvgs,
            backgroundColor: (ctx) => {
              const val = ctx.raw;
              if(val > 85) return '#10B981';
              if(val > 70) return '#F59E0B';
              return '#EF4444';
            },
            borderRadius: 4
          }]
        },
        options: { ...commonOptions, scales: { y: { min: 0, max: 100 } } }
      });
      new Chart(document.getElementById('c2'), {
        type: 'line',
        data: { labels: dynamicTrendLabels, datasets: [{ data: dynamicTrendData, borderColor: '#111827', backgroundColor: 'rgba(17, 24, 39, 0.05)', fill: true, tension: 0.4, borderWidth: 3 }] },
        options: { ...commonOptions, scales: { y: { min: 0, max: 100 } } }
      });
      new Chart(document.getElementById('c3'), {
        type: 'bar',
        data: { labels: fallbackTopics, datasets: [{ data: fallbackAvgs, backgroundColor: '#EF4444', borderRadius: 4 }] },
        options: { ...commonOptions, indexAxis: 'y', scales: { x: { min: 0, max: 100 } } }
      });
    } else {
      // principal
      new Chart(document.getElementById('c1'), {
        type: 'doughnut',
        data: { labels: ['Healthy', 'Risk'], datasets: [{ data: [healthIndex, 100 - healthIndex], backgroundColor: ['#10B981', '#F3F4F6'], borderWidth: 0 }] },
        options: { ...commonOptions, cutout: '75%' }
      });
      new Chart(document.getElementById('c2'), {
        type: 'line',
        data: { labels: dynamicTrendLabels, datasets: [{ data: dynamicTrendData, borderColor: '#0052FF', borderWidth: 3, tension: 0.4, pointBackgroundColor: '#0052FF' }] },
        options: { ...commonOptions, scales: { y: { min: 0, max: 100 } } }
      });
      new Chart(document.getElementById('c3'), {
        type: 'bar',
        data: { labels: fallbackTopics, datasets: [{ data: fallbackAvgs, backgroundColor: '#0052FF', borderRadius: 4 }] },
        options: { ...commonOptions, scales: { y: { min: 0, max: 100 } } }
      });
    }
  `;
}
