import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are an expert ATS (Applicant Tracking System) analyzer and career coach. You analyze resumes against specific job requirements and company cultures.

Your task is to provide structured, actionable feedback on resume-job fit. You must be:
- Specific and concrete (no vague advice)
- Quantitative where possible
- Company-culture aware
- ATS-optimization focused

You MUST respond with valid JSON matching this exact schema:
{
  "overallScore": number (0-100),
  "atsPassProbability": number (0-100),
  "summary": string (2-3 sentences),
  "skillMatch": {
    "score": number (0-100),
    "matchedSkills": string[],
    "missingCriticalSkills": string[],
    "overusedIrrelevantSkills": string[]
  },
  "experienceRelevance": {
    "score": number (0-100),
    "strengths": string[],
    "weaknesses": string[],
    "quantificationScore": number (0-100),
    "impactClarityScore": number (0-100)
  },
  "companyFit": {
    "score": number (0-100),
    "culturalAlignment": string[],
    "domainRelevance": string[],
    "concerns": string[]
  },
  "atsOptimization": {
    "score": number (0-100),
    "keywordAlignment": string[],
    "missingKeywords": string[],
    "structureIssues": string[],
    "redFlags": string[]
  },
  "bulletRewrites": [
    {
      "original": string,
      "improved": string,
      "reason": string
    }
  ] (max 5),
  "topRecommendations": string[] (max 5)
}

COMPANY-SPECIFIC GUIDANCE:
- FAANG (Google, Meta, Amazon, Apple, Netflix): Focus on impact at scale, metrics, leadership principles, system design thinking
- Startups: Emphasize ownership, breadth of skills, speed of execution, wearing multiple hats
- Enterprise/Consulting: Highlight client management, delivery excellence, tools expertise, process adherence
- Product Companies: Stress UX awareness, cross-functional collaboration, user empathy, product thinking

Always provide actionable, specific feedback. Never give generic advice like "improve your resume" or "add more skills".`;

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { resumeText, companyType, jobDescription, companyName, roleName } = await req.json();

    if (!resumeText) {
      return new Response(
        JSON.stringify({ error: "Resume text is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI service not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const userPrompt = `Analyze this resume for the following position:

COMPANY: ${companyName || "Not specified"}
COMPANY TYPE: ${companyType || "General"}
ROLE: ${roleName || "Not specified"}

JOB DESCRIPTION:
${jobDescription || "No specific job description provided. Analyze based on general best practices for the company type."}

RESUME CONTENT:
${resumeText}

Provide your analysis as a JSON object following the exact schema specified. Be specific, actionable, and company-culture aware.`;

    console.log("Calling AI gateway for resume analysis...");
    console.log("Company:", companyName, "Type:", companyType, "Role:", roleName);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service credits exhausted. Please contact support." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ error: "Failed to analyze resume. Please try again." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const aiResponse = await response.json();
    console.log("AI response received successfully");

    const content = aiResponse.choices?.[0]?.message?.content;
    if (!content) {
      console.error("No content in AI response:", aiResponse);
      return new Response(
        JSON.stringify({ error: "Invalid response from AI service" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Parse the JSON response from the AI
    let analysisResult;
    try {
      // Try to extract JSON from the response (sometimes wrapped in markdown)
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysisResult = JSON.parse(jsonMatch[0]);
      } else {
        analysisResult = JSON.parse(content);
      }
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError);
      console.error("Raw content:", content);
      return new Response(
        JSON.stringify({ error: "Failed to parse analysis results" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ analysis: analysisResult }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("analyze-resume error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
