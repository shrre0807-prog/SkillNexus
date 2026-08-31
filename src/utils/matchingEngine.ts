import { Opportunity, StudentProfile, ExplainableMatch } from '../types';

/**
 * SkillNexus Explainable AI Matching Engine
 * Weight distribution:
 * - Skills Match: 50%
 * - Education / Branch Alignment: 15%
 * - Career Target Interest: 15%
 * - Academic Eligibility (CGPA & Year): 10%
 * - Location & Work Mode Fit: 10%
 */
export function calculateExplainableMatch(
  student: StudentProfile,
  opportunity: Opportunity
): ExplainableMatch {
  // 1. Skill analysis (50%)
  const studentSkillMap = new Map(
    student.skills.map((s) => [s.name.toLowerCase().trim(), s.proficiency])
  );

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];
  let totalSkillScore = 0;
  const reqSkills = Array.isArray(opportunity?.requiredSkills) ? opportunity.requiredSkills : [];

  if (reqSkills.length > 0) {
    reqSkills.forEach((reqSkill) => {
      const studentProficiency = studentSkillMap.get(reqSkill.toLowerCase().trim());
      if (studentProficiency !== undefined && studentProficiency >= 60) {
        matchedSkills.push(reqSkill);
        // Scale 60-100 to 0.7-1.0
        const factor = Math.min(1, studentProficiency / 85);
        totalSkillScore += factor;
      } else {
        missingSkills.push(reqSkill);
      }
    });

    const skillRatio = totalSkillScore / reqSkills.length;
    var skillsWeight = Math.round(skillRatio * 50);
  } else {
    var skillsWeight = 45;
  }

  // 2. Education match (15%)
  let educationWeight = 15;
  if (student.degree.includes('B.Tech') || student.degree.includes('B.E')) {
    educationWeight = 15;
  } else {
    educationWeight = 12;
  }

  // 3. Career Interest (15%)
  let interestWeight = 12;
  const oppCategoryLower = (opportunity.category + ' ' + opportunity.title).toLowerCase();
  const targetLower = student.targetRole.toLowerCase();

  if (oppCategoryLower.includes(targetLower) || targetLower.includes('data') && oppCategoryLower.includes('data')) {
    interestWeight = 15;
  } else if (oppCategoryLower.includes('software') || oppCategoryLower.includes('developer') || oppCategoryLower.includes('analytics')) {
    interestWeight = 13;
  } else {
    interestWeight = 10;
  }

  // 4. Eligibility (10%)
  let eligibilityWeight = 10;
  if (student.cgpa >= 7.5) {
    eligibilityWeight = 10;
  } else if (student.cgpa >= 6.5) {
    eligibilityWeight = 8;
  } else {
    eligibilityWeight = 5;
  }

  // 5. Location / Work Mode (10%)
  let locationWeight = 8;
  if (opportunity.workMode === 'Remote') {
    locationWeight = 10;
  } else if (opportunity.location.toLowerCase().includes('bengaluru') || student.institution.toLowerCase().includes('bengaluru')) {
    locationWeight = 9;
  } else if (opportunity.workMode === 'Hybrid') {
    locationWeight = 7;
  } else {
    locationWeight = 5;
  }

  const overallScore = Math.min(99, Math.max(35, skillsWeight + educationWeight + interestWeight + eligibilityWeight + locationWeight));

  let eligibilityStatus: 'Eligible' | 'Partially Eligible' | 'Ineligible' = 'Eligible';
  if (student.cgpa < 6.0 || missingSkills.length > 3) {
    eligibilityStatus = 'Partially Eligible';
  }

  const matchedSnippet = matchedSkills.length > 0 ? ` (${matchedSkills.slice(0, 3).join(', ')})` : '';
  const reasoning = `Matched ${matchedSkills.length} of ${reqSkills.length} core technical requirements${matchedSnippet}. Your academic background in ${student.branch || 'Engineering'} strongly aligns with the ${opportunity.category || 'target'} domain.`;

  return {
    overallScore,
    skillsWeight,
    educationWeight,
    interestWeight,
    eligibilityWeight,
    locationWeight,
    matchedSkills,
    missingSkills,
    eligibilityStatus,
    reasoning
  };
}
