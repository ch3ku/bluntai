import Groq from "npm:groq-sdk@0.34.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { keyword } = await req.json();

    if (!keyword) {
      return new Response(
        JSON.stringify({ error: "Keyword is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const groqApiKey = Deno.env.get("GROQ_API_KEY");
    if (!groqApiKey) {
      return new Response(
        JSON.stringify({ error: "GROQ_API_KEY not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const groq = new Groq({ apiKey: groqApiKey });

    const systemPrompt = `You are a hashtag research expert for Instagram and social media. Generate a diverse set of relevant hashtags with realistic engagement metrics. For each hashtag, provide:
- The hashtag (with # symbol)
- Estimated post count (e.g., "2.4M", "856K", "125K")
- Competition difficulty level (High, Medium, or Low)

Generate 10-15 hashtags with a good mix of:
- High competition (1M+ posts)
- Medium competition (100K-1M posts)
- Low competition (<100K posts)

Return ONLY a valid JSON array in this exact format:
[
  {"tag": "#hashtag", "posts": "2.4M", "difficulty": "High"},
  ...
]

Do not include any other text, explanations, or markdown formatting.`;

    const userPrompt = `Generate relevant Instagram hashtags for the keyword: "${keyword}"`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1500,
    });

    const content = chatCompletion.choices[0]?.message?.content || "";
    
    let hashtags;
    try {
      const jsonMatch = content.match(/\[.*\]/s);
      if (jsonMatch) {
        hashtags = JSON.parse(jsonMatch[0]);
      } else {
        hashtags = JSON.parse(content);
      }
    } catch (parseError) {
      console.error("JSON parsing error:", parseError);
      console.error("Content:", content);
      return new Response(
        JSON.stringify({ error: "Failed to parse hashtag data", details: parseError.message }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({ hashtags }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error generating hashtags:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate hashtags", details: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});