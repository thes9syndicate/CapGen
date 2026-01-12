// For OpenAI GPT integration
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const generateAICaption = async (formData) => {
  const prompt = `You are a professional social media caption writer. Generate a ${formData.tone.toLowerCase()} ${formData.type.toLowerCase()} for ${formData.name}, who is my ${formData.relationship}.

${formData.age ? `Age: ${formData.age}` : ''}
Personality traits: ${formData.traits}
${formData.notes ? `Special context: ${formData.notes}` : ''}

Requirements:
- Write 2-5 short paragraphs or 3-6 impactful lines
- Use modern, natural, human-like language
- Include emotional depth and warmth
- Avoid clichés and generic phrases
- Make it personal and heartfelt
- ${formData.tone === 'Funny' ? 'Include tasteful humor' : 'Be sincere'}
- Format for social media (Instagram/Facebook)
- No hashtags unless requested
- Use emojis tastefully where appropriate

Generate a polished, ready-to-use caption:`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a creative social media caption writer who creates personalized, emotional captions.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 300
      })
    });

    const data = await response.json();
    return data.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('AI Generation Error:', error);
    throw error;
  }
};

// Alternative: Use Hugging Face (free tier)
export const generateCaptionHuggingFace = async (formData) => {
  const prompt = `Generate a ${formData.tone} ${formData.type} for ${formData.name}: ${formData.traits}`;
  
  const response = await fetch(
    "https://api-inference.huggingface.co/models/gpt2",
    {
      headers: { Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}` },
      method: "POST",
      body: JSON.stringify({ inputs: prompt }),
    }
  );
  
  const result = await response.json();
  return result[0]?.generated_text || '';
};