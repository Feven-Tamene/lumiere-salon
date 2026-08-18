import React, { useState } from "react";
import "./SalonDashboard.css";

function SalonDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const [hours, setHours] = useState([
    { day: "Monday", isOpen: true, open: "09:00", close: "18:00" },
    { day: "Tuesday", isOpen: true, open: "09:00", close: "18:00" },
    { day: "Wednesday", isOpen: true, open: "09:00", close: "18:00" },
    { day: "Thursday", isOpen: true, open: "09:00", close: "18:00" },
    { day: "Friday", isOpen: true, open: "09:00", close: "18:00" },
    { day: "Saturday", isOpen: true, open: "10:00", close: "16:00" },
    { day: "Sunday", isOpen: false, open: "09:00", close: "18:00" },
  ]);

  const [daysOff, setDaysOff] = useState([
    {
      id: 1,
      date: "2026-08-25",
      reason: "Salon Holiday",
    },
  ]);

  const [services, setServices] = useState([
    {
      id: 1,
      name: "Haircut",
      category: "Hair",
      duration: 45,
      price: 500,
    },
    {
      id: 2,
      name: "Classic Facial",
      category: "Facial",
      duration: 60,
      price: 800,
    },
    {
      id: 3,
      name: "Classic Manicure",
      category: "Nails",
      duration: 45,
      price: 400,
    },
  ]);

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      customer: "Feven Tamene",
      service: "Haircut",
      date: "2026-08-20",
      time: "10:00",
      price: 500,
      status: "Pending",
    },
    {
      id: 2,
      customer: "Sara Bekele",
      service: "Classic Facial",
      date: "2026-08-20",
      time: "11:00",
      price: 800,
      status: "Confirmed",
    },
    {
      id: 3,
      customer: "Hana Alemu",
      service: "Classic Manicure",
      date: "2026-08-20",
      time: "13:00",
      price: 400,
      status: "Confirmed",
    },
  ]);

  function updateHour(index, field, value) {
    const updated = [...hours];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setHours(updated);
  }

  function saveSchedule() {
    console.log("Schedule:", hours);

    // Later:
    // API request to Node/Express backend
  }

  function addDayOff() {
    const date = prompt("Enter date (YYYY-MM-DD):");

    if (!date) return;

    setDaysOff([
      ...daysOff,
      {
        id: Date.now(),
        date,
        reason: "Salon Closed",
      },
    ]);
  }

  function removeDayOff(id) {
    setDaysOff(daysOff.filter((day) => day.id !== id));
  }

  function updateAppointmentStatus(id, status) {
    setAppointments(
      appointments.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status }
          : appointment
      )
    );
  }

  return (
    <div className="dashboard">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="dashboard-logo">
          Lumière
        </div>

        <p className="owner-label">
          Salon Owner
        </p>

        <button
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={activeTab === "appointments" ? "active" : ""}
          onClick={() => setActiveTab("appointments")}
        >
          Appointments
        </button>

        <button
          className={activeTab === "services" ? "active" : ""}
          onClick={() => setActiveTab("services")}
        >
          Services
        </button>

        <button
          className={activeTab === "schedule" ? "active" : ""}
          onClick={() => setActiveTab("schedule")}
        >
          Schedule
        </button>

        <button
          className={activeTab === "days-off" ? "active" : ""}
          onClick={() => setActiveTab("days-off")}
        >
          Days Off
        </button>

      </aside>


      {/* MAIN */}

      <main className="dashboard-main">

        <header className="dashboard-header">

          <div>
            <p className="small-title">
              SALON DASHBOARD
            </p>

            <h1>
              Welcome, Lumière
            </h1>
          </div>

          <div className="owner-profile">
            <div className="profile-circle">
              L
            </div>

            <span>
              Salon Owner
            </span>
          </div>

        </header>


        {/* DASHBOARD */}

        {activeTab === "dashboard" && (
          <DashboardHome
            appointments={appointments}
            setActiveTab={setActiveTab}
          />
        )}


        {/* APPOINTMENTS */}

        {activeTab === "appointments" && (
          <Appointments
            appointments={appointments}
            updateAppointmentStatus={updateAppointmentStatus}
          />
        )}


        {/* SERVICES */}

        {activeTab === "services" && (
          <ServicesManager
            services={services}
            setServices={setServices}
          />
        )}


        {/* SCHEDULE */}

        {activeTab === "schedule" && (
          <Schedule
            hours={hours}
            updateHour={updateHour}
            saveSchedule={saveSchedule}
          />
        )}


        {/* DAYS OFF */}

        {activeTab === "days-off" && (
          <DaysOff
            daysOff={daysOff}
            addDayOff={addDayOff}
            removeDayOff={removeDayOff}
          />
        )}

      </main>

    </div>
  );
}


/* =========================
   DASHBOARD HOME
========================= */

function DashboardHome({
  appointments,
  setActiveTab,
}) {
  const pending = appointments.filter(
    (a) => a.status === "Pending"
  ).length;

  const confirmed = appointments.filter(
    (a) => a.status === "Confirmed"
  ).length;

  return (
    <>
      <section className="stats">

        <div className="stat-card">
          <span>Today's Appointments</span>
          <strong>{appointments.length}</strong>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <strong>{pending}</strong>
        </div>

        <div className="stat-card">
          <span>Confirmed</span>
          <strong>{confirmed}</strong>
        </div>



      </section>


      <section className="dashboard-section">

        <div className="section-heading">

          <div>
            <p className="small-title">
              TODAY
            </p>

            <h2>
              Appointments
            </h2>
          </div>

          <button
            className="text-button"
            onClick={() => setActiveTab("appointments")}
          >
            View all
          </button>

        </div>


        <AppointmentTable
          appointments={appointments}
        />

      </section>
    </>
  );
}


/* =========================
   APPOINTMENTS
========================= */

function Appointments({
  appointments,
  updateAppointmentStatus,
}) {
  return (
    <section className="dashboard-section">

      <div className="section-heading">

        <div>
          <p className="small-title">
            BOOKINGS
          </p>

          <h2>
            Appointments
          </h2>
        </div>

      </div>

      <AppointmentTable
        appointments={appointments}
        updateAppointmentStatus={updateAppointmentStatus}
      />

    </section>
  );
}


function AppointmentTable({
  appointments,
  updateAppointmentStatus,
}) {
  return (
    <div className="table-wrapper">

      <table>

        <thead>
          <tr>
            <th>Customer</th>
            <th>Service</th>
            <th>Date</th>
            <th>Time</th>
            <th>Price</th>
            <th>Status</th>
            {updateAppointmentStatus && (
              <th>Action</th>
            )}
          </tr>
        </thead>

        <tbody>

          {appointments.map((appointment) => (

            <tr key={appointment.id}>

              <td>
                {appointment.customer}
              </td>

              <td>
                {appointment.service}
              </td>

              <td>
                {appointment.date}
              </td>

              <td>
                {appointment.time}
              </td>

              <td>
                {appointment.price} ETB
              </td>

              <td>
                <span
                  className={`status ${appointment.status.toLowerCase()}`}
                >
                  {appointment.status}
                </span>
              </td>

              {updateAppointmentStatus && (
                <td>

                  {appointment.status === "Pending" && (
                    <button
                      className="confirm-button"
                      onClick={() =>
                        updateAppointmentStatus(
                          appointment.id,
                          "Confirmed"
                        )
                      }
                    >
                      Confirm
                    </button>
                  )}

                  {appointment.status === "Confirmed" && (
                    <button
                      className="complete-button"
                      onClick={() =>
                        updateAppointmentStatus(
                          appointment.id,
                          "Completed"
                        )
                      }
                    >
                      Complete
                    </button>
                  )}

                </td>
              )}

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}


/* =========================
   SERVICES
========================= */

function ServicesManager({
  services,
  setServices,
}) {

  const [showForm, setShowForm] = useState(false);

  const [newService, setNewService] = useState({
    name: "",
    category: "",
    duration: "",
    price: "",
  });

  function addService(e) {
    e.preventDefault();

    if (
      !newService.name ||
      !newService.category ||
      !newService.duration ||
      !newService.price
    ) {
      return;
    }

    setServices([
      ...services,
      {
        id: Date.now(),
        name: newService.name,
        category: newService.category,
        duration: Number(newService.duration),
        price: Number(newService.price),
      },
    ]);

    setNewService({
      name: "",
      category: "",
      duration: "",
      price: "",
    });

    setShowForm(false);
  }

  function deleteService(id) {
    setServices(
      services.filter(
        (service) => service.id !== id
      )
    );
  }

  return (
    <section className="dashboard-section">

      <div className="section-heading">

        <div>
          <p className="small-title">
            SALON SERVICES
          </p>

          <h2>
            Manage Services
          </h2>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          + Add Service
        </button>

      </div>


      {showForm && (
        <form
          className="service-form"
          onSubmit={addService}
        >

          <input
            placeholder="Service name"
            value={newService.name}
            onChange={(e) =>
              setNewService({
                ...newService,
                name: e.target.value,
              })
            }
          />

          <input
            placeholder="Category"
            value={newService.category}
            onChange={(e) =>
              setNewService({
                ...newService,
                category: e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Duration (minutes)"
            value={newService.duration}
            onChange={(e) =>
              setNewService({
                ...newService,
                duration: e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Price (ETB)"
            value={newService.price}
            onChange={(e) =>
              setNewService({
                ...newService,
                price: e.target.value,
              })
            }
          />

          <button className="primary-button">
            Save Service
          </button>

        </form>
      )}


      <div className="service-manager-grid">

        {services.map((service) => (

          <div
            className="owner-service-card"
            key={service.id}
          >

            <div>

              <span className="service-category">
                {service.category}
              </span>

              <h3>
                {service.name}
              </h3>

              <p>
                {service.duration} minutes
              </p>

            </div>

            <div className="service-price">
              {service.price} ETB
            </div>

            <button
              className="delete-button"
              onClick={() =>
                deleteService(service.id)
              }
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}


/* =========================
   SCHEDULE
========================= */

function Schedule({
  hours,
  updateHour,
  saveSchedule,
}) {
  return (
    <section className="dashboard-section">

      <div className="section-heading">

        <div>
          <p className="small-title">
            AVAILABILITY
          </p>

          <h2>
            Working Hours
          </h2>
        </div>

        <button
          className="primary-button"
          onClick={saveSchedule}
        >
          Save Schedule
        </button>

      </div>


      <div className="schedule-list">

        {hours.map((item, index) => (

          <div
            className="schedule-row"
            key={item.day}
          >

            <div className="day-name">
              {item.day}
            </div>

            <label className="switch">

              <input
                type="checkbox"
                checked={item.isOpen}
                onChange={(e) =>
                  updateHour(
                    index,
                    "isOpen",
                    e.target.checked
                  )
                }
              />

              <span></span>

            </label>

            {item.isOpen ? (
              <>

                <input
                  type="time"
                  value={item.open}
                  onChange={(e) =>
                    updateHour(
                      index,
                      "open",
                      e.target.value
                    )
                  }
                />

                <span>to</span>

                <input
                  type="time"
                  value={item.close}
                  onChange={(e) =>
                    updateHour(
                      index,
                      "close",
                      e.target.value
                    )
                  }
                />

              </>
            ) : (
              <span className="closed">
                Closed
              </span>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}


/* =========================
   DAYS OFF
========================= */

function DaysOff({
  daysOff,
  addDayOff,
  removeDayOff,
}) {
  return (
    <section className="dashboard-section">

      <div className="section-heading">

        <div>
          <p className="small-title">
            AVAILABILITY
          </p>

          <h2>
            Days Off
          </h2>
        </div>

        <button
          className="primary-button"
          onClick={addDayOff}
        >
          + Add Day Off
        </button>

      </div>


      <div className="days-off-list">

        {daysOff.map((day) => (

          <div
            className="day-off-card"
            key={day.id}
          >

            <div>

              <strong>
                {day.date}
              </strong>

              <p>
                {day.reason}
              </p>

            </div>

            <button
              className="delete-button"
              onClick={() =>
                removeDayOff(day.id)
              }
            >
              Remove
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default SalonDashboard;