import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Index from "./Components/Index";
import Auth from "./Components/Auth";
import Dashboard from "./Components/Dashboard";
import CreateTrip from "./Components/CreateTrip";
import TripDetails from "./Components/TripDetails";

import "./App.css";

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";

    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/trip/:id" element={<TripDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
