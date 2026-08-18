import React, { useMemo, useState } from "react";

function Booking({ setPage, selectedService }) {
  // =========================
  // SERVICES
  // =========================

  const allServices = [
    // Hair
    {
      category: "Hair",
      name: "Haircut",
      duration: 45,
      price: 500,
    },
    {
      category: "Hair",
      name: "Blow Dry & Style",
      duration: 30,
      price: 300,
    },
    {
      category: "Hair",
      name: "Hair Coloring",
      duration: 120,
      price: 1500,
    },
    {
      category: "Hair",
      name: "Highlights",
      duration: 150,
      price: 2000,
    },
    {
      category: "Hair",
      name: "Balayage",
      duration: 180,
      price: 2500,
    },

    // Nails
    {
      category: "Nails",
      name: "Classic Manicure",
      duration: 45,
      price: 400,
    },
    {
      category: "Nails",
      name: "Classic Pedicure",
      duration: 60,
      price: 500,
    },
    {
      category: "Nails",
      name: "Gel Manicure",
      duration: 90,
      price: 800,
    },
    {
      category: "Nails",
      name: "Acrylic Nails",
      duration: 120,
      price: 1000,
    },
    {
      category: "Nails",
      name: "Nail Art",
      duration: 60,
      price: 600,
    },

    // Spa
    {
      category: "Spa",
      name: "Full-Body Massage",
      duration: 90,
      price: 1200,
    },
    {
      category: "Spa",
      name: "Swedish Massage",
      duration: 60,
      price: 1000,
    },
    {
      category: "Spa",
      name: "Deep Tissue Massage",
      duration: 60,
      price: 1100,
    },
    {
      category: "Spa",
      name: "Hot Stone Massage",
      duration: 90,
      price: 1400,
    },
    {
      category: "Spa",
      name: "Body Scrub",
      duration: 60,
      price: 900,
    },

    // Facial
    {
      category: "Facial",
      name: "Classic Facial",
      duration: 60,
      price: 800,
    },
    {
      category: "Facial",
      name: "Deep Cleansing Facial",
      duration: 90,
      price: 1000,
    },
    {
      category: "Facial",
      name: "Hydrating Facial",
      duration: 60,
      price: 900,
    },
    {
      category: "Facial",
      name: "Acne Facial",
      duration: 60,
      price: 950,
    },
    {
      category: "Facial",
      name: "Anti-Aging Facial",
      duration: 90,
      price: 1200,
    },

    // Makeup
    {
      category: "Makeup",
      name: "Natural Makeup",
      duration: 60,
      price: 700,
    },
    {
      category: "Makeup",
      name: "Party Makeup",
      duration: 90,
      price: 1000,
    },
    {
      category: "Makeup",
      name: "Bridal Makeup",
      duration: 180,
      price: 2500,
    },
    {
      category: "Makeup",
      name: "Photoshoot Makeup",
      duration: 120,
      price: 1500,
    },

    // Brows
    {
      category: "Brows & Lashes",
      name: "Eyebrow Shaping",
      duration: 30,
      price: 250,
    },
    {
      category: "Brows & Lashes",
      name: "Eyebrow Tinting",
      duration: 30,
      price: 300,
    },
    {
      category: "Brows & Lashes",
      name: "Lash Lift",
      duration: 45,
      price: 600,
    },
    {
      category: "Brows & Lashes",
      name: "Lash Tinting",
      duration: 30,
      price: 400,
    },
    {
      category: "Brows & Lashes",
      name: "Classic Lash Extensions",
      duration: 90,
      price: 1200,
    },

    // Waxing
    {
      category: "Waxing",
      name: "Face Wax",
      duration: 30,
      price: 300,
    },
    {
      category: "Waxing",
      name: "Leg Wax",
      duration: 60,
      price: 600,
    },
    {
      category: "Waxing",
      name: "Arm Wax",
      duration: 30,
      price: 400,
    },
    {
      category: "Waxing",
      name: "Full Body Wax",
      duration: 120,
      price: 1500,
    },

    // Bridal
    {
      category: "Bridal",
      name: "Complete Bridal Package",
      duration: 360,
      price: 8000,
    },
    {
      category: "Bridal",
      name: "Hair & Makeup",
      duration: 240,
      price: 5000,
    },
    {
      category: "Bridal",
      name: "Bridal Nails",
      duration: 120,
      price: 1500,
    },
    {
      category: "Bridal",
      name: "Pre-Bridal Facial",
      duration: 120,
      price: 2000,
    },
  ];

  // =========================
  // SELECTED SERVICES
  // =========================

  const initialService = selectedService
    ? {
        ...selectedService,
        duration: convertDuration(selectedService.duration),
      }
    : null;

  const [selectedServices, setSelectedServices] = useState(
    initialService ? [initialService] : []
  );

  // =========================
  // BOOKING STATE
  // =========================

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
const [error, setError] = useState("");

  const [showServices, setShowServices] = useState(false);

  const [step, setStep] = useState(1);

  const [confirmed, setConfirmed] = useState(false);

  // =========================
  // CALCULATIONS
  // =========================

  const totalPrice = useMemo(() => {
    return selectedServices.reduce(
      (total, service) => total + Number(service.price),
      0
    );
  }, [selectedServices]);

  const totalDuration = useMemo(() => {
    return selectedServices.reduce(
      (total, service) => total + Number(service.duration),
      0
    );
  }, [selectedServices]);

  // =========================
  // ADD SERVICE
  // =========================

  function addService(service) {
    const alreadyAdded = selectedServices.some(
      (item) => item.name === service.name
    );

    if (alreadyAdded) {
      return;
    }

    setSelectedServices([
      ...selectedServices,
      service,
    ]);
  }

  // =========================
  // REMOVE SERVICE
  // =========================

  function removeService(serviceName) {
    setSelectedServices(
      selectedServices.filter(
        (service) => service.name !== serviceName
      )
    );
  }

  // =========================
  // FORMAT DURATION
  // =========================

  function formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours === 0) {
      return `${mins} min`;
    }

    if (mins === 0) {
      return `${hours} hr${hours > 1 ? "s" : ""}`;
    }

    return `${hours} hr${hours > 1 ? "s" : ""} ${mins} min`;
  }

  // =========================
  // DATE OPTIONS
  // =========================

  const dates = [];

  for (let i = 0; i < 30; i++) {
    const date = new Date();

    date.setDate(
      date.getDate() + i
    );

    dates.push(date);
  }

  function formatDate(date) {
    return date.toISOString().split("T")[0];
  }

  function displayDate(date) {
    return date.toLocaleDateString(
      "en-US",
      {
        weekday: "short",
        month: "short",
        day: "numeric",
      }
    );
  }

  // =========================
  // TIME OPTIONS
  // =========================

  const times = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  // =========================
  // CONTINUE
  // =========================

  function continueToDetails() {
  setError("");

  if (selectedServices.length === 0) {
    showError("Please select at least one service.");
    return;
  }

  if (!selectedDate) {
    showError("Please select a date.");
    return;
  }

  if (!selectedTime) {
    showError("Please select a time.");
    return;
  }

  setStep(2);

  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 100);
}

function showError(message) {
  setError(message);

  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 100);
}
function continueToConfirmation() {
  setError("");

  if (!name.trim()) {
    showError("Please enter your name.");
    return;
  }

  if (!phone.trim()) {
    showError("Please enter your phone number.");
    return;
  }

  if (!email.trim()) {
    showError("Please enter your email.");
    return;
  }

  setStep(3);

  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 100);
}

  function confirmAppointment() {
    setConfirmed(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // =========================
  // CONFIRMATION PAGE
  // =========================

  if (confirmed) {
    return (
      <>
        <header className="header">
          <p
            className="logo"
            onClick={() => setPage("home")}
          >
            Lumière
          </p>

          <nav className="nav">
            <button
              onClick={() => setPage("home")}
            >
              Home
            </button>

            <button
              onClick={() => setPage("services")}
            >
              Book Services
            </button>
          </nav>
        </header>

        <section className="booking-page">
          
          <div className="confirmation-card">

            <div className="confirmation-icon">
              ✓
            </div>

            <p className="booking-label">
              APPOINTMENT CONFIRMED
            </p>

            <h1>
              Your appointment is booked.
            </h1>

            <p className="confirmation-text">
              Thank you, {name}. We look forward
              to seeing you at Lumière.
            </p>

            <div className="confirmation-details">

              <div>
                <span>Date</span>
                <strong>
                  {new Date(
                    selectedDate
                  ).toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    }
                  )}
                </strong>
              </div>

              <div>
                <span>Time</span>
                <strong>
                  {selectedTime}
                </strong>
              </div>

              <div>
                <span>Services</span>

                {selectedServices.map(
                  (service) => (
                    <strong key={service.name}>
                      {service.name}
                    </strong>
                  )
                )}
              </div>

              <div>
                <span>Total</span>

                <strong>
                  {totalPrice.toLocaleString()} ETB
                </strong>
              </div>

            </div>

            <button
              className="booking-primary-button"
              onClick={() => setPage("home")}
            >
              Back to Home
            </button>

          </div>
        </section>
      </>
    );
  }

  // =========================
  // BOOKING PAGE
  // =========================

  return (
    <>
      {/* HEADER */}

      <header className="header">
        <p
          className="logo"
          onClick={() => setPage("home")}
        >
          Lumière
        </p>

        <nav className="nav">

          <button
            onClick={() => setPage("home")}
          >
            Home
          </button>

          <button
            onClick={() => setPage("services")}
          >
            Book Services
          </button>

        </nav>
      </header>

      {/* BOOKING PAGE */}

      <section className="booking-page">

        {/* TITLE */}
        {error && (
        <div className="booking-error">
          {error}
        </div>
      )}

        <div className="booking-header">

          <p className="booking-label">
            RESERVE YOUR TIME
          </p>

          <h1>
            Book Your Appointment
          </h1>

          <p>
            Choose your services, date and
            preferred time.
          </p>

        </div>

        {/* PROGRESS */}

        <div className="booking-progress">

          <div
            className={
              step >= 1
                ? "progress-step active"
                : "progress-step"
            }
          >
            <span>01</span>
            Services
          </div>

          <div className="progress-line" />

          <div
            className={
              step >= 2
                ? "progress-step active"
                : "progress-step"
            }
          >
            <span>02</span>
            Your Details
          </div>

          <div className="progress-line" />

          <div
            className={
              step >= 3
                ? "progress-step active"
                : "progress-step"
            }
          >
            <span>03</span>
            Confirmation
          </div>

        </div>

        {/* STEP 1 */}

        {step === 1 && (
          <div className="booking-layout">

            {/* LEFT */}

            <div className="booking-main">

              {/* SELECTED SERVICES */}

              <div className="booking-section">

                <div className="section-heading">

                  <div>
                    <p className="section-label">
                      YOUR SERVICES
                    </p>

                    <h2>
                      Selected Services
                    </h2>
                  </div>

                  <button
                    className="add-service-button"
                    onClick={() =>
                      setShowServices(
                        !showServices
                      )
                    }
                  >
                    + Add Service
                  </button>

                </div>

                {selectedServices.length === 0 ? (
                  <div className="empty-services">
                    <p>
                      You haven't selected a
                      service yet.
                    </p>

                    <button
                      onClick={() =>
                        setPage("services")
                      }
                    >
                      Browse Services
                    </button>
                  </div>
                ) : (
                  <div className="selected-services">

                    {selectedServices.map(
                      (service) => (
                        <div
                          className="selected-service"
                          key={service.name}
                        >

                          <div>
                            <h3>
                              {service.name}
                            </h3>

                            <p>
                              {formatDuration(
                                service.duration
                              )}
                            </p>
                          </div>

                          <div className="selected-service-right">

                            <strong>
                              {service.price.toLocaleString()}{" "}
                              ETB
                            </strong>

                            <button
                              onClick={() =>
                                removeService(
                                  service.name
                                )
                              }
                            >
                              Remove
                            </button>

                          </div>

                        </div>
                      )
                    )}

                  </div>
                )}

                {/* ADD SERVICES */}

                {showServices && (
                  <div className="add-services-panel">

                    <h3>
                      Add another service
                    </h3>

                    <div className="add-service-grid">

                      {allServices
                        .filter(
                          (service) =>
                            !selectedServices.some(
                              (selected) =>
                                selected.name ===
                                service.name
                            )
                        )
                        .map((service) => (
                          <button
                            key={service.name}
                            className="add-service-option"
                            onClick={() => {
                              addService(service);
                              setShowServices(false);
                            }}
                          >
                            <span>
                              {service.name}
                            </span>

                            <small>
                              {service.price.toLocaleString()}{" "}
                              ETB
                            </small>
                          </button>
                        ))}

                    </div>

                  </div>
                )}

              </div>

              {/* DATE */}

              <div className="booking-section">

                <p className="section-label">
                  CHOOSE DATE
                </p>

                <h2>
                  Select a Date
                </h2>

                <div className="date-grid">

                  {dates.map((date) => {

                    const value =
                      formatDate(date);

                    return (
                      <button
                        key={value}
                        className={
                          selectedDate === value
                            ? "date-button selected"
                            : "date-button"
                        }
                        onClick={() =>
                          setSelectedDate(value)
                        }
                      >
                        <span>
                          {date.toLocaleDateString(
                            "en-US",
                            {
                              weekday: "short",
                            }
                          )}
                        </span>

                        <strong>
                          {date.getDate()}
                        </strong>

                        <small>
                          {date.toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                            }
                          )}
                        </small>
                      </button>
                    );
                  })}

                </div>

              </div>

              {/* TIME */}

              <div className="booking-section">

                <p className="section-label">
                  CHOOSE TIME
                </p>

                <h2>
                  Available Times
                </h2>

                <div className="time-grid">

                  {times.map((time) => (
                    <button
                      key={time}
                      className={
                        selectedTime === time
                          ? "time-button selected"
                          : "time-button"
                      }
                      onClick={() =>
                        setSelectedTime(time)
                      }
                    >
                      {time}
                    </button>
                  ))}

                </div>

              </div>

            </div>

            {/* RIGHT SUMMARY */}

            <aside className="booking-summary">

              <p className="section-label">
                APPOINTMENT SUMMARY
              </p>

              <h2>
                Your Appointment
              </h2>

              <div className="summary-list">

                {selectedServices.map(
                  (service) => (
                    <div
                      className="summary-item"
                      key={service.name}
                    >
                      <span>
                        {service.name}
                      </span>

                      <strong>
                        {service.price.toLocaleString()}{" "}
                        ETB
                      </strong>
                    </div>
                  )
                )}

              </div>

              <div className="summary-total">

                <div>
                  <span>
                    Duration
                  </span>

                  <strong>
                    {formatDuration(
                      totalDuration
                    )}
                  </strong>
                </div>

                <div>
                  <span>
                    Total
                  </span>

                  <strong>
                    {totalPrice.toLocaleString()} ETB
                  </strong>
                </div>

              </div>

              <button
                className="booking-primary-button"
                onClick={continueToDetails}
              >
                Continue
              </button>

            </aside>

          </div>
        )}

        {/* STEP 2 */}

        {step === 2 && (
          <div className="details-layout">

            <div className="booking-section">

              <p className="section-label">
                YOUR INFORMATION
              </p>

              <h2>
                Tell Us About You
              </h2>

              <p className="section-description">
                We'll use these details to confirm
                your appointment.
              </p>

              <div className="form-grid">

                <div className="form-group">

                  <label>
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                  />

                </div>

                <div className="form-group">

                  <label>
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    placeholder="+251 9XX XXX XXX"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                  />

                </div>

                <div className="form-group full">

                  <label>
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                  />

                </div>

                <div className="form-group full">

                  <label>
                    Special Request
                  </label>

                  <textarea
                    placeholder="Anything you'd like us to know?"
                    value={notes}
                    onChange={(e) =>
                      setNotes(e.target.value)
                    }
                    rows="5"
                  />

                </div>

              </div>

              <div className="form-actions">

                <button
                  className="booking-secondary-button"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>

                <button
                  className="booking-primary-button"
                  onClick={continueToConfirmation}
                >
                  Review Appointment
                </button>

              </div>

            </div>

            {/* SUMMARY */}

            <aside className="booking-summary">

              <p className="section-label">
                YOUR BOOKING
              </p>

              <h2>
                Appointment Summary
              </h2>

              <div className="summary-date">

                <span>
                  Date
                </span>

                <strong>
                  {new Date(
                    selectedDate
                  ).toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    }
                  )}
                </strong>

              </div>

              <div className="summary-date">

                <span>
                  Time
                </span>

                <strong>
                  {selectedTime}
                </strong>

              </div>

              <div className="summary-total">

                <div>
                  <span>
                    Duration
                  </span>

                  <strong>
                    {formatDuration(
                      totalDuration
                    )}
                  </strong>
                </div>

                <div>
                  <span>
                    Total
                  </span>

                  <strong>
                    {totalPrice.toLocaleString()} ETB
                  </strong>
                </div>

              </div>

            </aside>

          </div>
        )}

        {/* STEP 3 */}

        {step === 3 && (
          <div className="review-layout">

            <div className="booking-section">

              <p className="section-label">
                REVIEW
              </p>

              <h2>
                Confirm Your Appointment
              </h2>

              <p className="section-description">
                Please check everything before
                confirming your appointment.
              </p>

              {/* SERVICES */}

              <div className="review-block">

                <h3>
                  Services
                </h3>

                {selectedServices.map(
                  (service) => (
                    <div
                      className="review-row"
                      key={service.name}
                    >
                      <span>
                        {service.name}
                      </span>

                      <strong>
                        {service.price.toLocaleString()}{" "}
                        ETB
                      </strong>
                    </div>
                  )
                )}

              </div>

              {/* APPOINTMENT */}

              <div className="review-block">

                <h3>
                  Appointment
                </h3>

                <div className="review-row">
                  <span>
                    Date
                  </span>

                  <strong>
                    {new Date(
                      selectedDate
                    ).toLocaleDateString(
                      "en-US",
                      {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      }
                    )}
                  </strong>
                </div>

                <div className="review-row">
                  <span>
                    Time
                  </span>

                  <strong>
                    {selectedTime}
                  </strong>
                </div>

                <div className="review-row">
                  <span>
                    Duration
                  </span>

                  <strong>
                    {formatDuration(
                      totalDuration
                    )}
                  </strong>
                </div>

              </div>

              {/* CUSTOMER */}

              <div className="review-block">

                <h3>
                  Your Details
                </h3>

                <div className="review-row">
                  <span>
                    Name
                  </span>

                  <strong>
                    {name}
                  </strong>
                </div>

                <div className="review-row">
                  <span>
                    Phone
                  </span>

                  <strong>
                    {phone}
                  </strong>
                </div>

                <div className="review-row">
                  <span>
                    Email
                  </span>

                  <strong>
                    {email}
                  </strong>
                </div>

                {notes && (
                  <div className="review-row">
                    <span>
                      Request
                    </span>

                    <strong>
                      {notes}
                    </strong>
                  </div>
                )}

              </div>

              <div className="form-actions">

                <button
                  className="booking-secondary-button"
                  onClick={() => setStep(2)}
                >
                  Back
                </button>

                <button
                  className="booking-primary-button"
                  onClick={confirmAppointment}
                >
                  Confirm Appointment
                </button>

              </div>

            </div>

            {/* TOTAL */}

            <aside className="booking-summary">

              <p className="section-label">
                TOTAL
              </p>

              <div className="big-total">
                {totalPrice.toLocaleString()} ETB
              </div>

              <p>
                {selectedServices.length} service
                {selectedServices.length !== 1
                  ? "s"
                  : ""}{" "}
                · {formatDuration(totalDuration)}
              </p>

            </aside>

          </div>
        )}

      </section>
    </>
  );
}

// Converts "45 min", "1 hr", "1.5 hrs", etc.
// into minutes.
function convertDuration(duration) {
  if (typeof duration === "number") {
    return duration;
  }

  if (duration.includes("min")) {
    return parseInt(duration);
  }

  if (duration.includes("hr")) {
    const value = parseFloat(duration);

    return Math.round(value * 60);
  }

  return 0;
}

export default Booking;