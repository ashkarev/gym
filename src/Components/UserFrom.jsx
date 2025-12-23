import { useState } from "react";



const UserForm = ({ onGenerate }) => {
  return (
    <div className="max-w-xl my-10 mx-auto bg-zinc-900/90 p-6 rounded-2xl border border-white/10 shadow-lg space-y-4">
      <h2 className="text-2xl font-bold text-red-600 text-center">
        Enter Your Details
      </h2>

      <input
        placeholder="Name"
        className="input"
      />
      <input
        placeholder="Age"
        className="input"
      />
      <input
        placeholder="Height (cm)"
        className="input"
      />
      <input
        placeholder="Weight (kg)"
        className="input"
      />

      <select className="input">
        <option>Fitness Goal</option>
        <option>Muscle Gain</option>
        <option>Weight Loss</option>
      </select>

      <select className="input">
        <option>Fitness Level</option>
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <select className="input">
        <option>Workout Location</option>
        <option>Home</option>
        <option>Gym</option>
      </select>

      <select className="input">
        <option>Diet Preference</option>
        <option>Veg</option>
        <option>Non-Veg</option>
      </select>

      <button
        onClick={onGenerate}
        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
      >
        Generate Plan
      </button>
    </div>
  );
};

export default UserForm;
