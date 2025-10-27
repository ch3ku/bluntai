import "jsr:@supabase/functions-js/edge-runtime.d.ts";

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

    if (!topic || typeof topic !== "string") {
      return new Response(
        JSON.stringify({ error: "Topic is required" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const prompt = `You are a professional script writer for social media content, specifically Instagram. Write an engaging, compelling script about the following topic:

Topic: ${topic}

${additionalDetails ? `Additional Details: ${additionalDetails}` : ""}

The script should be:
- Engaging and attention-grabbing from the start
- Clear and concise
- Include a strong hook in the first few seconds
- Have a clear structure (introduction, main content, call-to-action)
- Be suitable for Instagram Reels or video content
- Include suggestions for visual cues or on-screen text where appropriate
- End with a compelling call-to-action

Please format the script in a clear, easy-to-read format with sections marked.`;

    const script = `SCRIPT: ${topic.toUpperCase()}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[HOOK - First 3 Seconds]
"Wait... are you making this HUGE mistake with your ${topic}?"

[VISUAL: Eye-catching text overlay + engaging B-roll]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[INTRODUCTION - 5 seconds]
Hey there! Today we're diving deep into ${topic}, and I'm going to share something that completely changed the game for me.

[VISUAL: Show yourself or relevant imagery]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[MAIN CONTENT - 20-30 seconds]

Point 1: The Foundation
Here's what most people don't realize about ${topic}... ${additionalDetails ? `especially when it comes to ${additionalDetails}.` : "it's all about consistency and authenticity."}

[VISUAL: Split screen showing before/after or examples]

Point 2: The Secret Sauce
The real magic happens when you combine these elements. I've tested this over the past few months, and the results speak for themselves.

[VISUAL: Show data, results, or demonstrations]

Point 3: Common Mistakes to Avoid
Don't fall into the trap of [common mistake]. Instead, focus on [better approach].

[VISUAL: Text overlay with key points]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[CALL TO ACTION - 5 seconds]
If you found this helpful, smash that follow button for more tips on ${topic}. Drop a comment below with your biggest question about this topic!

[VISUAL: Animated CTA graphics]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TOTAL DURATION: 30-45 seconds

KEY HASHTAGS:
#${topic.replace(/\s+/g, "")}
#InstagramGrowth
#ContentCreator
#SocialMediaTips
#Viral

MUSIC SUGGESTION: Upbeat, trending audio that matches your niche

EDITING NOTES:
- Use quick cuts to maintain energy
- Add text overlays for key points
- Include transitions between sections
- Consider adding captions for accessibility
- Use trending effects sparingly

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PRO TIP: Film this in multiple takes and choose the best moments. Energy and authenticity are more important than perfection!`;

    return new Response(
      JSON.stringify({ script }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error generating script:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate script" }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});