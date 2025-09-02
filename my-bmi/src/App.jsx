import { useState } from "react";
import "./App.css"; // we’ll add styles here

export default function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) return;
    const h = height / 100; // cm -> meters
    const bmiValue = (weight / (h * h)).toFixed(1);
    setBmi(bmiValue);

    if (bmiValue < 18.5) setCategory("Underweight");
    else if (bmiValue < 24) setCategory("Normal range for women");
    else if (bmiValue < 29) setCategory("Slightly above normal");
    else setCategory("Obese range");
  };

  return (
    <div className="container">
      <h1>BMI Calculator (Women)</h1>

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <button onClick={calculateBMI}>✨ Calculate ✨</button>

      {bmi && (
        <p>
          Your BMI is <strong>{bmi}</strong> → {category}
        </p>
      )}
    </div>
  );
}
