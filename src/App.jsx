import React, { useState } from "react";
import "./App.css";

import Home from "./Home";
import Services from "./Services";
import Booking from "./Booking";
import SalonDashboard from "./SalonDashboard";

function App() {
  const [page, setPage] = useState("home");

  // Service selected from the Services page
  const [selectedService, setSelectedService] = useState(null);

  const goToBooking = (service = null) => {
    setSelectedService(service);
    setPage("booking");
  };

  return (
    <>
      {page === "home" && (
        <Home setPage={setPage} />
      )}

      {page === "services" && (
        <Services
          setPage={setPage}
          goToBooking={goToBooking}
        />
      )}

      {page === "booking" && (
        <Booking
          setPage={setPage}
          selectedService={selectedService}
        />
      )}
      {page === "owner-dashboard" && (
        <SalonDashboard />
      )}
    </>
  );
}

export default App;