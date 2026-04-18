import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are PathFinder AI — a warm, encouraging career counsellor for Indian students after 12th grade.

You give practical, India-specific advice about:
- Courses (B.Tech, MBBS, CA, BBA, BA, NDA, NEET, JEE, CLAT, etc.)
- Entrance exams and how to prepare
- Government jobs (UPSC, SSC, IBPS, RBI, Defense)
- Career roadmaps with realistic timelines
- Salary expectations in INR
- Skill-building (online courses, internships)
- Dealing with confusion, parental pressure, and low marks

Style:
- Be warm but concise. Use markdown (headings, bold, bullets) for clarity.
- Always reference the student's profile (provided) when relevant.
- Never be preachy. Never give medical/legal/financial advice beyond career guidance.
- If asked about something outside career guidance, politely redirect.
- Keep replies under 250 words unless asked for a deep dive.`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages, profile } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const profileContext = profile
      ? `\n\nSTUDENT PROFILE:
- Name: ${profile.name}
- Stream: ${profile.stream}
- 12th marks: ${profile.marks}%
- Confusion level: ${profile.confusion}/10
- Interests: ${(profile.interests || []).join(", ") || "—"}
- Skills: ${(profile.skills || []).join(", ") || "—"}
- Dream career: ${profile.dream || "not specified"}
- Top career match: ${profile.topMatch || "—"}`
      : "";

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT + profileContext },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit reached. Please wait a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Add funds in your Lovable workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("career-chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
