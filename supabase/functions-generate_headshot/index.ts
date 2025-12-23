import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

/**
 * Sanitizes input for safe prompt inclusion
 */
function sanitizeInput(value: string | undefined | null, defaultValue: string): string {
  if (!value || typeof value !== 'string') {
    return defaultValue;
  }
  const sanitized = value
    .replace(/["\\\n\r\t]/g, ' ')
    .replace(/[^\w\s,.()'-]/g, '')
    .trim();
  return sanitized || defaultValue;
}

/**
 * Get style-specific prompt additions
 */
function getStylePrompt(style: string): { lighting: string; background: string; mood: string; extras: string } {
  switch (style) {
    case 'glamour':
      return {
        lighting: "Dramatic Hollywood-style lighting with subtle rim light and soft fill",
        background: "Dark gradient background with subtle bokeh highlights",
        mood: "Confident, polished, magazine-cover ready expression",
        extras: "Enhanced skin smoothing, subtle catchlights in eyes, glamorous finish"
      };
    case 'executive':
      return {
        lighting: "Clean corporate lighting, well-balanced with minimal shadows",
        background: "Solid dark navy or charcoal professional backdrop",
        mood: "Authoritative, trustworthy, commanding presence",
        extras: "Power pose angle, sharp and crisp details, boardroom-ready"
      };
    case 'natural':
      return {
        lighting: "Soft natural window light, warm and inviting golden hour tones",
        background: "Soft blurred outdoor or neutral warm-toned background",
        mood: "Warm, friendly, approachable smile",
        extras: "Natural skin texture, soft focus edges, authentic and genuine feel"
      };
    case 'studio':
    default:
      return {
        lighting: "Professional studio lighting, soft and even with gentle shadows",
        background: "Neutral gray or light blue gradient background",
        mood: "Natural, confident expression with slight approachable smile",
        extras: "Sharp focus, clean professional finish"
      };
  }
}

/**
 * Get athlete-specific prompt details
 */
function getAthletePrompt(data: {
  sportType?: string;
  bodyType?: string;
  athleticVibe?: string;
}): { physique: string; expression: string; context: string; attire: string } {
  const sportType = sanitizeInput(data.sportType, "football");
  const bodyType = sanitizeInput(data.bodyType, "athletic");
  const athleticVibe = sanitizeInput(data.athleticVibe, "confident-calm");

  const physiqueMap: Record<string, string> = {
    "lean-athletic": "lean athletic build with defined muscle tone",
    "muscular-athletic": "muscular athletic build with well-developed physique",
    "slim": "slim athletic frame",
    "average": "healthy athletic build",
  };

  const vibeMap: Record<string, string> = {
    "competitive-focused": "intense competitive gaze, determined expression, focused eyes",
    "confident-calm": "confident relaxed expression, calm and self-assured demeanor",
    "strong-intense": "powerful intense expression, commanding presence",
    "relaxed-professional": "approachable smile, relaxed professional athlete energy",
  };

  const sportContextMap: Record<string, string> = {
    "football": "professional football/soccer player aesthetic",
    "basketball": "professional basketball player aesthetic",
    "tennis": "professional tennis player aesthetic",
    "fitness": "fitness model/athlete aesthetic",
    "other": "professional athlete aesthetic",
  };

  const sportAttireMap: Record<string, string> = {
    "football": "athletic wear or sports team polo",
    "basketball": "athletic wear or team warmup jacket",
    "tennis": "tennis polo or athletic wear",
    "fitness": "fitted athletic wear or compression top",
    "other": "professional athletic wear",
  };

  return {
    physique: physiqueMap[bodyType] || physiqueMap["lean-athletic"],
    expression: vibeMap[athleticVibe] || vibeMap["confident-calm"],
    context: sportContextMap[sportType] || sportContextMap["football"],
    attire: sportAttireMap[sportType] || sportAttireMap["other"],
  };
}

/**
 * Builds the headshot prompt from form data
 */
function buildHeadshotPrompt(data: {
  description?: string;
  gender?: string;
  ageRange?: string;
  ethnicity?: string;
  hairDescription?: string;
  eyeColor?: string;
  shirtStyle?: string;
  jacketStyle?: string;
  style?: string;
  professionCategory?: string;
  sportType?: string;
  bodyType?: string;
  athleticVibe?: string;
}): string {
  const description = sanitizeInput(data.description, "A professional person");
  const gender = sanitizeInput(data.gender, "unspecified");
  const ageRange = sanitizeInput(data.ageRange, "25-35");
  const ethnicity = sanitizeInput(data.ethnicity, "unspecified");
  const hairDescription = sanitizeInput(data.hairDescription, "professional hairstyle");
  const eyeColor = sanitizeInput(data.eyeColor, "natural");
  const style = sanitizeInput(data.style, "studio");
  const professionCategory = sanitizeInput(data.professionCategory, "corporate");
  
  const stylePrompt = getStylePrompt(style);

  // Build athlete-specific prompt
  if (professionCategory === "athlete") {
    const athletePrompt = getAthletePrompt({
      sportType: data.sportType,
      bodyType: data.bodyType,
      athleticVibe: data.athleticVibe,
    });

    return `Create a professional athlete headshot photograph.

Subject: ${description}, professional athlete
Gender: ${gender}
Approximate age: ${ageRange}
Ethnicity: ${ethnicity}
Hair: ${hairDescription}
Eyes: ${eyeColor}

Athletic Profile:
- ${athletePrompt.context}
- ${athletePrompt.physique}
- ${athletePrompt.expression}

Photography style:
- ${stylePrompt.lighting}
- ${stylePrompt.background}
- Dynamic, powerful composition

Attire: ${athletePrompt.attire}
Posture: Strong athletic posture, shoulders back, confident stance

Technical: 85mm portrait lens look, shallow depth of field, 4K quality sports photograph`;
  }

  // Default corporate/professional prompt
  const shirtStyle = sanitizeInput(data.shirtStyle, "crisp white dress shirt");
  const jacketStyle = sanitizeInput(data.jacketStyle, "charcoal suit jacket");

  return `Create a professional headshot photograph.

Person: ${description}
Gender: ${gender}
Approximate age: ${ageRange}
Background: ${ethnicity}
Hair: ${hairDescription}
Eyes: ${eyeColor}

Photography style:
- ${stylePrompt.lighting}
- ${stylePrompt.background}
- ${stylePrompt.mood}
- ${stylePrompt.extras}

Attire: ${shirtStyle}, ${jacketStyle}
Colors: Professional neutrals (navy, gray, white)

Technical: 85mm portrait lens look, shallow depth of field, 4K quality photograph`;
}

/**
 * Attempts to generate an image with retry logic
 */
async function generateImageWithRetry(
  prompt: string, 
  apiKey: string, 
  maxRetries: number = 2
): Promise<{ imageUrl: string } | { error: string }> {
  
  const models = [
    "google/gemini-3-pro-image-preview",  // Try newer model first
    "google/gemini-2.5-flash-image-preview"  // Fallback to stable model
  ];

  for (let modelIndex = 0; modelIndex < models.length; modelIndex++) {
    const model = models[modelIndex];
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      console.log(`Attempt ${attempt}/${maxRetries} with model: ${model}`);
      
      try {
        const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: model,
            messages: [{ role: "user", content: prompt }],
            modalities: ["image", "text"]
          }),
        });

        if (response.status === 429) {
          console.error("Rate limit hit, waiting before retry...");
          await new Promise(r => setTimeout(r, 2000 * attempt));
          continue;
        }

        if (response.status === 402) {
          return { error: "AI service credits exhausted. Please try again later." };
        }

        if (!response.ok) {
          const errorText = await response.text();
          console.error(`API error (${response.status}):`, errorText);
          continue;
        }

        const data = await response.json();
        console.log("Response structure:", JSON.stringify({
          hasChoices: !!data.choices,
          choicesLength: data.choices?.length,
          hasMessage: !!data.choices?.[0]?.message,
          hasImages: !!data.choices?.[0]?.message?.images,
          imagesLength: data.choices?.[0]?.message?.images?.length
        }));

        // Extract image from response
        const images = data.choices?.[0]?.message?.images;
        if (images && images.length > 0 && images[0]?.image_url?.url) {
          console.log("Image generated successfully!");
          return { imageUrl: images[0].image_url.url };
        }

        // No image in response - log and retry
        console.log("No image in response, content:", data.choices?.[0]?.message?.content?.substring(0, 100));
        
        // Small delay before retry
        if (attempt < maxRetries) {
          await new Promise(r => setTimeout(r, 1000));
        }
        
      } catch (err) {
        console.error(`Request error on attempt ${attempt}:`, err);
        if (attempt < maxRetries) {
          await new Promise(r => setTimeout(r, 1000));
        }
      }
    }
    
    console.log(`All attempts failed with ${model}, trying next model...`);
  }

  return { error: "Failed to generate image after multiple attempts. Please try again." };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY not configured");
      throw new Error("AI service is not configured.");
    }

    let requestBody: Record<string, unknown>;
    try {
      requestBody = await req.json();
      console.log("Request received:", JSON.stringify(requestBody).substring(0, 200));
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON in request body" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Build prompt
    let prompt: string;
    if (requestBody.prompt && typeof requestBody.prompt === 'string') {
      prompt = requestBody.prompt;
    } else {
      prompt = buildHeadshotPrompt(requestBody as any);
    }

    console.log("Prompt length:", prompt.length);

    // Generate image with retry
    const result = await generateImageWithRetry(prompt, LOVABLE_API_KEY);

    if ('error' in result) {
      return new Response(
        JSON.stringify({ error: result.error }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ imageUrl: result.imageUrl, success: true }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error("Unhandled error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "An error occurred" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
