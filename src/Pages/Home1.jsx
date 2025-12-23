import { useState } from "react";
import { generateFitnessPlan } from "../Services/aiServices.js";
import UserForm from "../Components/UserFrom.jsx";
import PlanTabs from "../Components/PlanTabs";
import Loader from "../Components/Loader";
import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";


const Home1 = () => {
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const handleGenerate = async (formData) => {
    setLoading(true);
    try {
      const result = await generateFitnessPlan(formData);
      console.log("AI RESULT ", result); 
      setAiResult(result);
    } catch (err) {
      console.error(err);
      alert("AI error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>

    <Navbar />
      <UserForm onGenerate={handleGenerate} />
      {loading && <Loader />}
      {aiResult && <PlanTabs />}
      {/* TODO: Pass aiResult to PlanTabs */}

       <Footer />
    </>
  );

 
};

export default Home1;
