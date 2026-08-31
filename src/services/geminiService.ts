export interface SkillGapAnalysisResponse {
  explanation: string;
  source?: string;
}

export interface ResumeAnalysisResponse {
  score: number;
  categoryScores: {
    skills: number;
    projects: number;
    keywords: number;
    structure: number;
    industryRelevance: number;
  };
  strengths: string[];
  suggestions: string[];
  source?: string;
}

export async function fetchSkillGapExplanation(params: {
  role: string;
  currentSkills: any[];
  industryRequirements: any[];
  missingSkills: any[];
}): Promise<string> {
  try {
    const res = await fetch('/api/ai/skill-gap-explanation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (!res.ok) throw new Error('API request failed');
    const data: SkillGapAnalysisResponse = await res.json();
    return data.explanation;
  } catch (error) {
    console.warn('Using local fallback for Skill Gap Explanation:', error);
    const missing = Array.isArray(params.missingSkills)
      ? params.missingSkills.map((s: any) => typeof s === 'string' ? s : (s?.name || '')).filter(Boolean).join(', ')
      : '';
    const current = Array.isArray(params.currentSkills)
      ? params.currentSkills.slice(0, 2).map((s: any) => s?.name || '').filter(Boolean).join(', ')
      : 'core skills';
    return `You have a strong foundation in core concepts (${current}), but need practical project experience in ${missing || 'industry tools'} to exceed recruiter benchmarks for ${params.role}. Completing the recommended 4-week roadmap will boost your placement readiness.`;
  }
}

export async function fetchResumeAnalysis(
  resumeText: string,
  targetRole: string
): Promise<ResumeAnalysisResponse> {
  try {
    const res = await fetch('/api/ai/resume-analysis', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, targetRole }),
    });
    if (!res.ok) throw new Error('API request failed');
    return await res.json();
  } catch (error) {
    return {
      score: 82,
      categoryScores: {
        skills: 85,
        projects: 80,
        keywords: 78,
        structure: 88,
        industryRelevance: 80,
      },
      strengths: [
        'Clear educational trajectory and high academic standing',
        'Demonstrates practical project implementations on GitHub',
        'Verified technical proficiencies in Python and SQL',
      ],
      suggestions: [
        'Add measurable project outcomes (e.g. "Improved data pipeline throughput by 40%")',
        `Add top industry keywords for ${targetRole} such as Power BI, Advanced DAX, and ETL`,
        'Highlight verified assessment scores from your SkillNexus profile',
        'Include a concise 2-sentence target career objective summary at top',
      ],
      source: 'fallback',
    };
  }
}

export async function sendAIChatMessage(
  message: string,
  context?: any
): Promise<string> {
  try {
    const res = await fetch('/api/ai/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, context }),
    });
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();
    return data.reply;
  } catch (error) {
    return "I'm SkillNexus AI Copilot. To boost your interview shortlisting, focus on closing the high-priority skills in your Skill Gap tab and take our verified assessment!";
  }
}
