import styles from "./CreateTrip.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateTrip } from "../api/tripApi";

export default function CreateTrip() {
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("Medium");
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleInterest = (interest) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter((item) => item !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleGenerate = async () => {
    if (!destination || !days || interests.length === 0) {
      alert("Please complete all fields.");
      return;
    }

    try {
      setLoading(true);

      const data = await generateTrip({
        destination,
        duration: Number(days),
        budget,
        interests,
      });

      navigate(`/trip/${data.trip._id}`);
    } catch (err) {
      console.error(err);
      alert("Failed to generate trip.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1>Create Your Next Adventure ✈️</h1>

        <label>Destination</label>

        <input
          className={styles.input}
          placeholder="Where are you going?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <label>Number of Days</label>

        <input
          className={styles.input}
          type="number"
          min="1"
          placeholder="How many days?"
          value={days}
          onChange={(e) => setDays(e.target.value)}
        />

        <label>Budget</label>

        <div className={styles.budgetGroup}>
          {["Low", "Medium", "High"].map((item) => (
            <button
              key={item}
              type="button"
              className={budget === item ? styles.active : ""}
              onClick={() => setBudget(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <label>Interests</label>

        <div className={styles.interests}>
          {[
            "Food",
            "Culture",
            "Adventure",
            "Shopping",
            "Nightlife",
            "Photography",
          ].map((item) => (
            <button
              key={item}
              type="button"
              className={interests.includes(item) ? styles.active : ""}
              onClick={() => handleInterest(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          className={styles.generateBtn}
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generating Your AI Trip..." : "Create Trip"}
        </button>

        <div className={styles.features}>
          <p>✨ Personalized recommendations</p>
          <p>✨ Smart budget allocation</p>
          <p>✨ Hidden gems & local experiences</p>
        </div>
      </div>
    </div>
  );
}
