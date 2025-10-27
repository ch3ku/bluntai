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
    const { topic, tone } = await req.json();

    if (!topic) {
      return new Response(
        JSON.stringify({ error: "Topic is required" }),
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

    const toneDescriptions = {
      casual: "casual, friendly, and conversational with emojis",
      professional: "professional, polished, and industry-focused",
      witty: "witty, humorous, and entertaining with clever wordplay",
    };

    const toneDesc = toneDescriptions[tone as keyof typeof toneDescriptions] || toneDescriptions.casual;

    const systemPrompt = `You are an expert Instagram caption writer. Create engaging captions that:
- Match the specified tone perfectly
- Are optimized for Instagram engagement
- Include relevant emojis where appropriate
- End with 8-10 relevant hashtags
- Have a clear structure with line breaks
- Include a call-to-action or engaging question
- Are between 100-200 words (excluding hashtags)`;

    const userPrompt = `Create an Instagram caption about: ${topic}\n\nTone: ${toneDesc}\n\nFormat the caption with proper spacing and include relevant hashtags at the end.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.8,
      max_tokens: 1000,
    });

    const caption = chatCompletion.choices[0]?.message?.content || "";

    return new Response(
      JSON.stringify({ caption }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error generating caption:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate caption", details: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});