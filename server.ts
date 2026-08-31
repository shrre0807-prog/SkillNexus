import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini API client if API key is provided
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// AI API Routes
app.post("/api/ai/skill-gap-explanation", async (req, res) => {
  try {
    const { role, currentSkills, industryRequirements, missingSkills } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Return high-quality rule-based fallback if no Gemini API key
      const gapNames = (missingSkills || []).map((s: any) => typeof s === 'string' ? s : s.name).join(", ");
      return res.json({
        explanation: `Based on current market benchmarks for ${role || "this role"}, you demonstrate strong fundamentals in core concepts. However, high-demand industry projects require proficiency in ${gapNames || "specialized tooling"}. Closing these gaps over a 4-8 week structured roadmap will increase your interview shortlisting probability from 65% to over 88%.`,
        source: "local-fallback"
      });
    }

    const prompt = `You are the Lead Career Intelligence AI at SkillNexus, an Academia-Industry bridge platform.
Generate a concise, professional, encouraging 2-3 sentence Skill Gap Explanation for a student targeting the role of: "${role}".
Current Skills: ${JSON.stringify(currentSkills)}
Industry Requirements: ${JSON.stringify(industryRequirements)}
Top Missing/Low-Proficiency Skills: ${JSON.stringify(missingSkills)}

Highlight their strong points, specifically diagnose what is holding them back from being industry-ready, and state the expected outcome of completing their recommended roadmap.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
    });

    res.json({
      explanation: response.text || "You have a solid foundation but need targeted practice in advanced industry tools to meet top recruiter benchmarks.",
      source: "gemini"
    });
  } catch (error: any) {
    console.error("Gemini Skill Gap Error:", error);
    res.json({
      explanation: "You have a strong base in programming logic and problem solving. Enhancing practical tooling and database optimization will make you highly competitive for top industry openings.",
      source: "fallback-on-error"
    });
  }
});

app.post("/api/ai/career-roadmap", async (req, res) => {
  try {
    const { role, currentSkills, targetSkills } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        status: "success",
        steps: [
          { title: "Core Foundations & Standards", duration: "2 Weeks", desc: "Master syntax and fundamental algorithms", completed: true },
          { title: "Intermediate Tooling & Querying", duration: "3 Weeks", desc: "Hands-on projects with SQL & data pipelines", completed: true },
          { title: "Advanced Frameworks & Modeling", duration: "4 Weeks", desc: "Industry best practices and scalable architecture", completed: false },
          { title: "Capstone Live Industry Project", duration: "3 Weeks", desc: "Deploy an end-to-end verified portfolio project", completed: false },
          { title: "Placement & Mock Interview Prep", duration: "2 Weeks", desc: "Technical rounds and behavioral case studies", completed: false }
        ],
        source: "local-fallback"
      });
    }

    const prompt = `Generate a 5-step personalized career roadmap for a student aiming to become a "${role}".
Current skills: ${JSON.stringify(currentSkills)}
Target skills: ${JSON.stringify(targetSkills)}

Return a JSON array of 5 steps with properties: title (string), duration (string), desc (string), completed (boolean - first 2 true, rest false). Output valid JSON only.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    try {
      const parsed = JSON.parse(response.text || "[]");
      res.json({ steps: parsed, source: "gemini" });
    } catch {
      res.json({ steps: [], source: "fallback" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to generate roadmap" });
  }
});

app.post("/api/ai/resume-analysis", async (req, res) => {
  try {
    const { resumeText, targetRole } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        score: 84,
        categoryScores: {
          skills: 88,
          projects: 82,
          keywords: 79,
          structure: 90,
          industryRelevance: 81
        },
        strengths: [
          "Clear education credentials and academic percentage listed",
          "Includes GitHub repository links for practical verification",
          "Demonstrates core algorithmic problem-solving capabilities"
        ],
        suggestions: [
          "Add measurable metric outcomes to projects (e.g., 'Reduced query latency by 35%')",
          `Integrate high-demand keywords for ${targetRole || 'target role'} like Docker, CI/CD, and REST APIs`,
          "Highlight verified digital credentials and Hackathon participations",
          "Include a concise 2-line industry summary statement at top"
        ],
        source: "local-fallback"
      });
    }

    const prompt = `Analyze this student resume for the target role of "${targetRole || 'Software Engineer'}":
Resume Content/Summary: ${resumeText || 'B.Tech CSE student with Python, SQL, React, Node.js, and basic Machine Learning knowledge. Built a fullstack E-commerce app and a student attendance system.'}

Return JSON with:
- score (number 0-100)
- categoryScores: { skills, projects, keywords, structure, industryRelevance } (numbers 0-100)
- strengths (array of strings, 3 points)
- suggestions (array of strings, 4 actionable points)
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ ...parsed, source: "gemini" });
  } catch (error: any) {
    console.error("Resume analysis error:", error);
    res.json({
      score: 82,
      categoryScores: { skills: 85, projects: 80, keywords: 78, structure: 88, industryRelevance: 80 },
      strengths: ["Strong technical core", "Good project diversity"],
      suggestions: ["Quantify impact with numbers", "Align tech stack with current industry demands"],
      source: "fallback"
    });
  }
});

app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { message, history, context } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Helpful contextual responses
      let reply = "I'm SkillNexus AI Copilot. I can help you identify skill gaps, optimize your internship applications, evaluate your career readiness, or structure a 30-day learning roadmap!";
      const lower = (message || "").toLowerCase();
      if (lower.includes("data analyst") || lower.includes("data science")) {
        reply = "For a competitive Data Analyst role in 2026, prioritize: 1) Advanced SQL (Window functions, CTEs), 2) Power BI or Tableau interactive dashboards, 3) Python (Pandas, NumPy, Seaborn), and 4) Business metric understanding (CAC, LTV, Retention). Check out the Skill Gap tab to see your current match!";
      } else if (lower.includes("match") || lower.includes("internship")) {
        reply = "Your Opportunity Match percentage is calculated from 5 factors: Core Skills (50%), Academic Background (15%), Career Interests (15%), Eligibility criteria (10%), and Location/Work Mode preferences (10%). Improving 1 high-priority missing skill typically increases your match by 12-18%!";
      } else if (lower.includes("resume")) {
        reply = "To boost your SkillNexus Resume Score: 1) Quantify project impacts (e.g. 'Handled 5,000 requests/sec with Redis cache'), 2) Verify skills via our 10-minute Skill Assessment to get a green Verified Badge, and 3) Align keywords with the specific job description.";
      } else if (lower.includes("sql") || lower.includes("learning plan") || lower.includes("30-day")) {
        reply = "Here is a 30-Day SQL Mastery Plan:\n• Days 1-7: SELECT, JOINs (INNER, LEFT, FULL), GROUP BY & Aggregations\n• Days 8-15: Subqueries, Common Table Expressions (WITH clauses), Indexing\n• Days 16-23: Window Functions (ROW_NUMBER, RANK, LEAD, LAG, PARTITION BY)\n• Days 24-30: Real-world analytics case studies and query optimization for large datasets.";
      }

      return res.json({ reply, source: "local-fallback" });
    }

    const systemInstruction = `You are the friendly, intelligent SkillNexus Career Assistant on the SkillNexus platform.
SkillNexus connects Students, Academicians, Institutions, and Industry recruiters.
Provide concise, ultra-practical, structured advice with bullet points where appropriate. Keep answers under 180 words.`;

    const prompt = `Context: ${JSON.stringify(context || {})}
User Query: ${message}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction
      }
    });

    res.json({ reply: response.text, source: "gemini" });
  } catch (error) {
    console.error("AI Assistant error:", error);
    res.json({
      reply: "I'm here to guide your career path! Explore your Skill Gap Analysis or try our verified Skill Assessment to level up your match score.",
      source: "fallback"
    });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "SkillNexus",
    version: "2.0.0",
    geminiEnabled: Boolean(process.env.GEMINI_API_KEY)
  });
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SkillNexus Server running on http://localhost:${PORT}`);
  });
}

startServer();
