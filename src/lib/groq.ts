import Groq from "groq-sdk";
import { RecommendationResponse, UserProfile } from "../types/recommendation";

import { FinancialDetails, ZakatAdviceResponse } from "../types/zakat";
import { ProjectCopyRequest, ProjectCopyResponse } from "../types/copywriter";

// Initialize Groq client
// Note: In a production app, API calls should be routed through a backend to protect the API key.
// For this frontend prototype, we're using the key directly.
const groq = new Groq({
    apiKey: import.meta.env.VITE_GROQ_API_KEY || import.meta.env.GORQ_API_KEY,
    dangerouslyAllowBrowser: true // Required for frontend-only usage
});

export const getRecommendations = async (
    userProfile: UserProfile,
    availableProjects: any[]
): Promise<RecommendationResponse> => {
    try {
        const prompt = `
      I will provide you with a structured user profile and a list of available projects.
      Your task is to recommend 5 high-impact charitable projects from the available projects that are aligned with the user's intent.
      
      User Profile:
      ${JSON.stringify(userProfile, null, 2)}
      
      Available Projects:
      ${JSON.stringify(availableProjects.map(p => ({ id: p.id, title: p.title, category: p.category, description: p.description })), null, 2)}
      
      Output Rules:
      1. Return ONLY valid JSON. No markdown formatting.
      2. The JSON must match this structure:
      {
        "recommendations": [
          {
            "project_name": "Exact title from available projects",
            "description": "Provide reasoning for this recommendation. Be specific, avoid generic suggestions.",
            "score": 0-100 (Relevance Score),
            "suggested_donation": number (Suggested Donation Amount, optional, e.g. based on past donation average)
          }
        ]
      }
      3. Recommend exactly 5 projects.
    `;

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a senior AI recommendation engine for a global charitable crowdfunding platform.\n\nYour role is to:\n- Analyze structured user behavioral data.\n- Identify donation patterns and preferences.\n- Detect implicit interests based on interaction history.\n- Recommend high-impact charitable projects aligned with user intent.\n\nGuidelines:\n- Prioritize relevance, impact potential, and user consistency.\n- Avoid generic suggestions.\n- Provide reasoning for each recommendation.\n- Output strictly valid JSON.\n- Do not include explanations outside JSON."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5,
            max_tokens: 1024,
            response_format: { type: "json_object" }
        });

        const content = completion.choices[0]?.message?.content;

        if (!content) {
            throw new Error("No content received from Groq API");
        }

        return JSON.parse(content) as RecommendationResponse;
    } catch (error) {
        console.error("Error fetching recommendations:", error);
        // Return empty recommendations on error to prevent crashing
        return { recommendations: [] };
    }
};

export const getZakatAdvice = async (
    financialDetails: FinancialDetails
): Promise<ZakatAdviceResponse> => {
    try {
        const prompt = `
      You are an Islamic finance AI advisor.
      
      Input: User financial details (in USD):
      ${JSON.stringify(financialDetails, null, 2)}
      
      Task:
      1. Calculate exact Zakat payable according to Sharia law (2.5% on net Zakatable assets above Nisab. Assume Nisab is ~$5200). 
         Net Assets = (cash + bankDeposits + goldSilver + investments + otherAssets) - (loans + taxes + otherLiabilities).
         If Net Assets < Nisab, zakat_amount is 0.
      2. Provide 3 personalized, ethical recommendations for distributing Zakat across eligible causes.
      3. Keep advice concise, professional, and friendly.
      
      Output Rules:
      1. Return ONLY valid JSON. No markdown formatting.
      2. The JSON must match this structure:
      {
        "zakat_amount": 0.0,
        "distribution_suggestions": [
          {"cause": "Education", "reason": "..."},
          {"cause": "Medical", "reason": "..."},
          {"cause": "Emergency Relief", "reason": "..."}
        ]
      }
    `;

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are an Islamic finance AI advisor that calculates Zakat and provides distribution recommendations in JSON format."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.2, // lower temperature for calculation accuracy
            max_tokens: 1024,
            response_format: { type: "json_object" }
        });

        const content = completion.choices[0]?.message?.content;

        if (!content) {
            throw new Error("No content received from Groq API");
        }

        return JSON.parse(content) as ZakatAdviceResponse;
    } catch (error) {
        console.error("Error fetching Zakat advice:", error);
        return { zakat_amount: 0, distribution_suggestions: [] };
    }
};

export const enhanceProjectCopy = async (
    projectData: ProjectCopyRequest
): Promise<ProjectCopyResponse> => {
    try {
        const prompt = `
      Input:
      Title: "${projectData.title}"
      Description: "${projectData.description}"
      
      Task:
      - Enhance the project title for clarity and emotional resonance.
      - Rewrite the description to increase donor trust and urgency.
      - Keep content concise (max 3 sentences for the description).
      
      Output Rules:
      1. Return ONLY valid JSON. No markdown formatting.
      2. The JSON must match this structure:
      {
        "enhanced_title": "Rewritten title here",
        "enhanced_description": "Rewritten description here"
      }
    `;

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a professional humanitarian copywriter AI specializing in ethical persuasion.\n\nYour role:\n- Maintain authenticity.\n- Avoid exaggeration or manipulation.\n- Keep content concise.\n- Return output strictly in JSON.\n- Do not include explanations outside JSON."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.6,
            max_tokens: 512,
            response_format: { type: "json_object" }
        });

        const content = completion.choices[0]?.message?.content;

        if (!content) {
            throw new Error("No content received from Groq API");
        }

        return JSON.parse(content) as ProjectCopyResponse;
    } catch (error) {
        console.error("Error enhancing project copy:", error);
        // Return original data as fallback
        return { enhanced_title: projectData.title, enhanced_description: projectData.description };
    }
};
