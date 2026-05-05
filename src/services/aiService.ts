import OpenAI from 'openai';

let openai: OpenAI | null = null;

const getOpenAIClient = () => {
  if (openai) return openai;
  
  const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
  if (!apiKey) {
    console.warn("OpenAI API key is missing. AI features will be disabled.");
    return null;
  }

  openai = new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true
  });
  
  return openai;
};

export const aiService = {
  async getRestaurantRecommendations(prompt: string, restaurants: any[]) {
    try {
      const client = getOpenAIClient();
      if (!client) {
        return "I'm sorry, but my AI features are currently unavailable. Please check the API configuration.";
      }

      const response = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a helpful restaurant discovery assistant for TableBook AI. Based on the available restaurants and the user's prompt, suggest the top 3 restaurants with a short explanation for each."
          },
          {
            role: "user",
            content: `User prompt: "${prompt}". Available restaurants: ${JSON.stringify(restaurants)}`
          }
        ],
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error("AI Recommendation error:", error);
      return "Sorry, I couldn't get recommendations at the moment. Please try searching manually!";
    }
  }
};
