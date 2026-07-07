
const GROQ_API_KEY = "";
const BASE_URL = "https://api.groq.com/openai/v1/chat/completions";

const makeGroqRequest = async (systemPrompt, userContent) => {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          ...(userContent ? [{ role: "user", content: userContent }] : [])
        ],
        max_tokens: userContent ? 150 : 50,
        temperature: 0.4
      })
    });

    const json = await response.json();

    // CRASH GUARD: Structure mismatch check
    if (json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) {
      return json.choices[0].message.content.trim();
    } else {
      console.log("⚠️ Groq API Rate Limit or Mismatch. Using fallback.");
      return null;
    }
  } catch (error) {
    console.error("❌ Groq Engine Network Error:", error);
    return null;
  }
};

export const summarize = async (text) => {
  const prompt = "Summarize this tech news in 2 bullet points. Return ONLY plain text.";
  const res = await makeGroqRequest(prompt, text);
  return res ? res.replace(/\*/g, "").trim() : "Brief overview available in the attached original source link.";
};

export const rank_news = async (text) => {
  const prompt = "Rate this AI news from 1 to 10 based on importance and impact. Only return a number.";
  const res = await makeGroqRequest(prompt, text);
  if (!res) return 5;
  const score = parseInt(res, 10);
  return isNaN(score) ? 5 : score;
};

export const generate_thought = async () => {
  const prompt = "Generate a short inspiring tech thought or insight about AI in 1 line.";
  const res = await makeGroqRequest(prompt, null);
  return res || "The true power of AI lies in multiplying human potential and creativity. 🚀";
};