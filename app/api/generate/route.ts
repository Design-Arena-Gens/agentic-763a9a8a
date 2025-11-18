import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(request: Request) {
  try {
    const { niche } = await request.json();

    if (!niche) {
      return NextResponse.json({ error: 'Niche is required' }, { status: 400 });
    }

    const prompt = `You are a YouTube content automation AI agent. Create comprehensive content strategy for: ${niche}

Respond ONLY with valid JSON in this EXACT format (no markdown, no extra text):
{
  "topics": [
    {
      "title": "trending topic title",
      "viralityScore": 9,
      "searchVolume": "High/Medium/Low",
      "competition": "High/Medium/Low",
      "reason": "why this will go viral"
    }
  ],
  "titles": ["title 1", "title 2", "title 3"],
  "hooks": ["hook 1", "hook 2", "hook 3"],
  "script": "full short-form script for 30-60 seconds",
  "visuals": ["visual suggestion 1", "visual suggestion 2", "visual suggestion 3"],
  "voiceover": "voiceover-ready narration script",
  "tags": ["tag1", "tag2", "tag3"],
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3"],
  "description": "SEO optimized description",
  "postingStrategy": {
    "bestTime": "best posting time",
    "frequency": "posting frequency",
    "schedule": "recommended schedule"
  },
  "tools": [
    {
      "name": "tool name",
      "purpose": "what it does",
      "howTo": "how to use it"
    }
  ],
  "ctas": ["cta 1", "cta 2", "cta 3"]
}

Guidelines:
- Keep everything SHORT and VIRAL oriented
- Focus on Shorts/Reels format
- Use Hinglish tone where appropriate
- Make hooks attention-grabbing (first 3 seconds matter)
- Include practical automation tools
- Provide 3 variations for titles, hooks, and CTAs
- Keep script under 60 seconds when read aloud
`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a YouTube content automation expert. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 3000,
    });

    const content = completion.choices[0].message.content || '{}';

    // Extract JSON from markdown code blocks if present
    let jsonContent = content.trim();
    if (jsonContent.startsWith('```')) {
      jsonContent = jsonContent.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    }

    const result = JSON.parse(jsonContent);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate content', details: error.message },
      { status: 500 }
    );
  }
}
