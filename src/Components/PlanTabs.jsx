import { useState } from "react";
import WorkoutSection from "./WorkoutSection";
import DietSection from "./DietSection";

const PlanTabs = () => {
  const [activeTab, setActiveTab] = useState("workout");

  return (
    <div className="bg-black p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">
        Your Personalized Plan
      </h2>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("workout")}
          className={`px-4 py-2 rounded ${
            activeTab === "workout"
              ? "bg-red-600 text-black"
              : "bg-red-200"
          }`}
        >
          Workout Plan
        </button>

        <button
          onClick={() => setActiveTab("diet")}
          className={`px-4 py-2 rounded ${
            activeTab === "diet"
              ? "bg-red-600 text-black"
              : "bg-red-200"
          }`}
        >
          Diet Plan
        </button>
      </div>

      {/* Content */}
      {activeTab === "workout" && <WorkoutSection />}
      {activeTab === "diet" && <DietSection />}
    </div>
  );
};

export default PlanTabs;
