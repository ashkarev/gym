const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const generateFitnessPlan = async (userData) => {
  const response = await fetch(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a professional fitness coach and nutritionist. Respond ONLY in valid JSON.",
          },
          {
            role: "user",
            content: `
Generate a personalized workout plan and diet plan.

User details:
${JSON.stringify(userData, null, 2)}

Return JSON in this format:
{
  "workoutPlan": [],
  "dietPlan": {}
}
`,
          },
        ],
      }),
    }
  );

  const data = await response.json();
  console.log("RAW OPENAI RESPONSE ", data);

  return JSON.parse(data.choices[0].message.content);
};
