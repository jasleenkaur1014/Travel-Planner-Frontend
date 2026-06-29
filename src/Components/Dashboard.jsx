import styles from "./Dashboard.module.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTrips } from "../api/tripApi";

export default function Dashboard() {
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const data = await getTrips();
        setTrips(data.trips);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  const username = localStorage.getItem("username") || "Traveler";

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Welcome back, {username} 👋</h1>
          <p>Ready for your next adventure?</p>
        </div>

        <button
          className={styles.newTripBtn}
          onClick={() => navigate("/create-trip")}
        >
          + New Trip
        </button>
      </div>

      <h2 className={styles.sectiontitle}>Your Trips</h2>

      {loading ? (
        <h3>Loading Trips...</h3>
      ) : trips.length === 0 ? (
        <div className={styles.emptyState}>
          <h3>No trips yet ✈️</h3>
          <p>Create your first AI-powered travel plan.</p>

          <button
            className={styles.newTripBtn}
            onClick={() => navigate("/create-trip")}
          >
            Create Trip
          </button>
        </div>
      ) : (
        <div className={styles.tripGrid}>
          {trips.map((trip) => (
            <div key={trip._id} className={styles.card}>
              <div className={styles.tripEmoji}>🌍</div>

              <h3>{trip.destination}</h3>

              <p>{new Date(trip.createdAt).toLocaleDateString()}</p>

              <p>
                {trip.days} Days • {trip.budget}
              </p>

              <span className={styles.badge}>AI Generated</span>

              <button
                className={styles.viewBtn}
                onClick={() => navigate(`/trip/${trip._id}`)}
              >
                View Trip
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
