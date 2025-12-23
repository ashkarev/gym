// const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// export const generateFitnessPlan = async (userData) => {
//   const response = await fetch(
//     "https://api.openai.com/v1/chat/completions",
//     {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: "gpt-4o-mini",
//         messages: [
//           {
//             role: "system",
//             content:
//               "You are a fitness coach. Respond ONLY with valid JSON.",
//           },
//           {
//             role: "user",
//             content: `
// Generate a workout and diet plan.

// User details:
// ${JSON.stringify(userData, null, 2)}

// Return JSON:
// {
//   "workoutPlan": [],
//   "dietPlan": {}
// }
// `,
//           },
//         ],
//       }),
//     }
//   );

//   const data = await response.json();
//   console.log("RAW OPENAI RESPONSE ", data);

//   if (!data.choices || !data.choices.length) {
//     throw new Error("No choices returned from OpenAI");
//   }

//   return JSON.parse(data.choices[0].message.content);
// };


export const generateFitnessPlan = async (userData) => {
  console.log("Mock AI used with data 👉", userData);

  return {
    workoutPlan: [
      {
        day: "Day 1",
        focus: "Full Body",
        exercises: [
          { name: "Squats", sets: 3, reps: 12, rest: "60 sec" },
          { name: "Push-ups", sets: 3, reps: 10, rest: "60 sec" },
          { name: "Plank", sets: 3, reps: "30 sec", rest: "30 sec" },
        ],
      },
    ],
    dietPlan: {
      breakfast: ["Oats with fruits"],
      lunch: ["Grilled chicken with rice"],
      dinner: ["Vegetable stir fry"],
      snacks: ["Fruits or nuts"],
    },
  };
};

