import VoiceButton from "./VoiceButton";

const WorkoutSection = () => {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-red-500">
        Workout Plan
      </h3>

      <div className="bg-zinc-800/80 p-5 rounded-xl border border-white/10">
        <h4 className="font-semibold mb-2">
          Day 1 – Full Body
        </h4>

        <ul className="list-disc ml-6 text-gray-300 space-y-1">
          <li>Squats – 3 × 12</li>
          <li>Push-ups – 3 × 10</li>
          <li>Plank – 30 sec</li>
        </ul>

        <p className="text-sm text-gray-400 mt-3">
          Rest: 60 seconds between sets
        </p>

        <div className="mt-4">
          <VoiceButton text="Day 1 full body workout with squats, pushups and plank." />
        </div>
      </div>
    </div>
  );
};

export default WorkoutSection;
