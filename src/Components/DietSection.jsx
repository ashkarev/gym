import VoiceButton from "./VoiceButton";

const DietSection = () => {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-red-500">
         Diet Plan
      </h3>

      <div className="bg-zinc-800/80 p-5 rounded-xl border border-white/10 space-y-3">
        <div>
          <h4 className="font-semibold">Breakfast</h4>
          <p className="text-gray-300">Oats with fruits</p>
        </div>

        <div>
          <h4 className="font-semibold">Lunch</h4>
          <p className="text-gray-300">Grilled chicken & rice</p>
        </div>

        <div>
          <h4 className="font-semibold">Dinner</h4>
          <p className="text-gray-300">Vegetable stir fry</p>
        </div>

        <div>
          <h4 className="font-semibold">Snacks</h4>
          <p className="text-gray-300">Fruits / nuts</p>
        </div>

        <div className="pt-2">
          <VoiceButton text="Breakfast oats, lunch grilled chicken, dinner vegetables." />
        </div>
      </div>
    </div>
  );
};

export default DietSection;
