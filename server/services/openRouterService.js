import axios from "axios";

export const askAI = async (message) => {
  try {
    console.log("API Key Exists:", !!process.env.OPENROUTER_API_KEY);
    console.log("Key Prefix:", process.env.OPENROUTER_API_KEY?.substring(0, 12));

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "deepseek/deepseek-chat-v3-0324",
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY.trim()}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "AI Software Engineer Assistant",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.log("STATUS:", error.response?.status);
    console.log("DATA:", error.response?.data);
    console.log("ERROR:", error.message);
console.log("FULL:", error.response?.data);

    throw error;
  }
};