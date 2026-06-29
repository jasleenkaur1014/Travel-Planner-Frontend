import styles from "./TripDetails.module.css";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTrip } from "../api/tripApi";
import { act } from "react";

export default function TripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const data = await getTrip(id);
        setTrip(data.trip);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  if (loading) {
    return (
      <div className={styles.page}>
        <p className={styles.stateMsg}>Loading trip...</p>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className={styles.page}>
        <p className={styles.stateMsg}>Trip not found.</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* HEADER */}
      <div className={styles.header}>
        <button
          className={styles.backBtn}
          onClick={() => navigate("/dashboard")}
        >
          ← Back
        </button>
        <div className={styles.headerMeta}>
          <h1>{trip.destination}</h1>
          <p>
            {trip.days} Days • {trip.budget} Budget
          </p>
        </div>
        <div className={styles.actions}>
          <button className={styles.btnOutline}>Edit</button>
          <button className={styles.btnOutline}>Regenerate</button>
        </div>
      </div>

      <div className={styles.body}>
        {/* ITINERARY */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Itinerary</h2>

          {trip.itinerary.map((day) => (
            <div key={day.day} className={styles.card}>
              <div className={styles.dayHeader}>
                <span className={styles.dayBadge}>Day {day.day}</span>
                <h3 className={styles.dayTheme}>{day.theme}</h3>
              </div>

              <div className={styles.activities}>
                {day.activities.map((activity, index) => (
                  <div key={index} className={styles.activity}>
                    <div className={styles.activityTime}>{activity.time}</div>
                    <div className={styles.activityContent}>
                      <h4 className={styles.activityTitle}>{activity.title}</h4>
                      <p className={styles.activityDesc}>
                        {activity.description}
                      </p>
                      {activity.image && (
                        <img
                          src={activity.image}
                          alt={activity.title}
                          className={styles.activityImg}
                          onError={(e) => (e.target.style.display = "none")}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* BUDGET */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Estimated Budget</h2>

          <div className={styles.card}>
            <div className={styles.budgetGrid}>
              <div className={styles.budgetRow}>
                <span className={styles.budgetLabel}>Flights</span>
                <span className={styles.budgetVal}>
                  ${trip.estimatedBudget.flights}
                </span>
              </div>
              <div className={styles.budgetRow}>
                <span className={styles.budgetLabel}>Hotel</span>
                <span className={styles.budgetVal}>
                  ${trip.estimatedBudget.hotel}
                </span>
              </div>
              <div className={styles.budgetRow}>
                <span className={styles.budgetLabel}>Food</span>
                <span className={styles.budgetVal}>
                  ${trip.estimatedBudget.food}
                </span>
              </div>
              <div className={styles.budgetRow}>
                <span className={styles.budgetLabel}>Activities</span>
                <span className={styles.budgetVal}>
                  ${trip.estimatedBudget.activities}
                </span>
              </div>
            </div>
            <div className={styles.budgetTotal}>
              <span>Total</span>
              <span>${trip.estimatedBudget.total}</span>
            </div>
          </div>
        </section>

        {/* HOTELS */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recommended Hotels</h2>

          <div className={styles.hotelGrid}>
            {trip.hotels.map((hotel, index) => (
              <div key={index} className={styles.hotelCard}>
                {hotel.image && (
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className={styles.hotelImg}
                    onError={(e) => (e.target.style.display = "none")}
                  />
                )}
                <div className={styles.hotelInfo}>
                  <h3 className={styles.hotelName}>{hotel.name}</h3>
                  <p className={styles.hotelArea}>{hotel.area}</p>
                  <span className={styles.hotelPrice}>{hotel.priceRange}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
