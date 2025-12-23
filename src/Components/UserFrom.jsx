import { useState } from "react";

const UserForm = ({ onGenerate }) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    height: "",
    weight: "",
    goal: "",
    level: "",
    location: "",
    diet: "",
  });

  return (
    <div className="max-w-xl mx-auto bg-zinc-900/90 p-6 rounded-2xl border border-white/10 shadow-lg space-y-4">
      <h2 className="text-2xl font-bold text-red-600 text-center">
        Enter Your Details
      </h2>

      {/* Name */}
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) =>
          setFormData({ ...formData, name: e.target.value })
        }
        className="input"
      />

      {/* Age */}
      <input
        type="number"
        placeholder="Age"
        value={formData.age}
        onChange={(e) =>
          setFormData({ ...formData, age: e.target.value })
        }
        className="input"
      />

      {/* Height */}
      <input
        type="number"
        placeholder="Height (cm)"
        value={formData.height}
        onChange={(e) =>
          setFormData({ ...formData, height: e.target.value })
        }
        className="input"
      />

      {/* Weight */}
      <input
        type="number"
        placeholder="Weight (kg)"
        value={formData.weight}
        onChange={(e) =>
          setFormData({ ...formData, weight: e.target.value })
        }
        className="input"
      />

      {/* Fitness Goal */}
      <select
        value={formData.goal}
        onChange={(e) =>
          setFormData({ ...formData, goal: e.target.value })
        }
        className="input"
      >
        <option value="">Fitness Goal</option>
        <option value="Muscle Gain">Muscle Gain</option>
        <option value="Weight Loss">Weight Loss</option>
        <option value="General Fitness">General Fitness</option>
      </select>

      {/* Fitness Level */}
      <select
        value={formData.level}
        onChange={(e) =>
          setFormData({ ...formData, level: e.target.value })
        }
        className="input"
      >
        <option value="">Fitness Level</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

      {/* Workout Location */}
      <select
        value={formData.location}
        onChange={(e) =>
          setFormData({ ...formData, location: e.target.value })
        }
        className="input"
      >
        <option value="">Workout Location</option>
        <option value="Home">Home</option>
        <option value="Gym">Gym</option>
      </select>

      {/* Diet Preference */}
      <select
        value={formData.diet}
        onChange={(e) =>
          setFormData({ ...formData, diet: e.target.value })
        }
        className="input"
      >
        <option value="">Diet Preference</option>
        <option value="Veg">Veg</option>
        <option value="Non-Veg">Non-Veg</option>
        <option value="Vegan">Vegan</option>
      </select>

      {/* Submit */}
      <button
        onClick={() => onGenerate(formData)}
        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
      >
        Generate Plan
      </button>
    </div>
  );
};

export default UserForm;
