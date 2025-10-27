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
    const { topic, additionalDetails } = await req.json();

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

    const systemPrompt = `You are a Gen Z social media expert who creates viral Instagram Reels for Indian youth.  
Write a 15-30 second Reels script that is funny, relatable, and catchy.  
Rules:  

1. Start with a strong hook that grabs attention in 2 seconds.  
2. Dialogue should be snappy, witty, and relatable to Indian Gen Z.  
3. Include a punchline or twist at the end.  
4. Add a short Call to Action (like “Follow for more” or “Tag your friend”).  
5. Suggest 5-10 trending hashtags relevant to the topic.  
6. Keep it short, energetic, and easy to record—no extra descriptions.  

Topic/Theme: [INSERT YOUR TOPIC HERE]  
Target Audience: Indian Gen Z, 16-24 years old  

`;

    const userPrompt = additionalDetails
      ? `Create a compelling social media video script about: ${topic}\n\nAdditional requirements: ${additionalDetails}`
      : `Create a compelling social media video script about: ${topic}`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 2000,
    });

    const script = chatCompletion.choices[0]?.message?.content || "";

    return new Response(
      JSON.stringify({ script }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error generating script:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate script", details: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});