const BASE_URL = import.meta.env.VITE_API_URL;

export const generateTrip = async (tripData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/trips/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(tripData),
  });

  if (!response.ok) {
    throw new Error("Failed to generate trip");
  }

  return await response.json();
};

export const getTrips = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/trips`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch trips");
  }

  return await response.json();
};

export const getTrip = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/trips/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch trip");
  }

  return await response.json();
};

export const deleteTrip = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/trips/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete trip");
  }

  return await response.json();
};

export const updateTrip = async (id, body) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/trips/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to update trip");
  }

  return await response.json();
};
