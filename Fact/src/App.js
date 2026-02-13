import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const passwords = {
    nurse: "nurse123",
    doctor: "doctor123",
    admin: "admin123",
  };

  const initialPatients = [
    {
      id: 1,
      name: "Patient 1",
      room: 101,
      temp: null,
      noFeverDays: 0,
      approved: false,
      discharged: false,
    },
    {
      id: 2,
      name: "Patient 2",
      room: 102,
      temp: null,
      noFeverDays: 0,
      approved: false,
      discharged: false,
    },
    {
      id: 3,
      name: "Patient 3",
      room: 103,
      temp: null,
      noFeverDays: 0,
      approved: false,
      discharged: false,
    },
  ];

  const [role, setRole] = useState(null);
  const [inputRole, setInputRole] = useState("nurse");
  const [password, setPassword] = useState("");
  const [patients, setPatients] = useState(initialPatients);

  const login = () => {
    if (password !== passwords[inputRole]) {
      alert("Invalid Password");
      return;
    }
    setRole(inputRole);
  };

  const logout = () => {
    setRole(null);
    setPassword("");
  };

  const recordTemp = (id, value) => {
    if (!value) return;

    setPatients((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          if (p.temp !== null) {
            alert("Temperature already recorded today!");
            return p;
          }
          const newNoFever = value <= 100 ? p.noFeverDays + 1 : 0;
          return { ...p, temp: value, noFeverDays: newNoFever };
        }
        return p;
      })
    );
  };

  const approveDischarge = (id) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, approved: true } : p))
    );
  };

  const discharge = (id) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, discharged: true } : p))
    );
  };

  const occupiedRooms = 74 - patients.filter((p) => p.discharged).length;

  if (!role) {
    return (
      <div className="login-container">
        <div className="glass-card">
          <h2>Virus Quarantine Management</h2>
          <select onChange={(e) => setInputRole(e.target.value)}>
            <option value="nurse">Nurse</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>
          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="primary-btn" onClick={login}>
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="top-bar">
        <h2>{role.toUpperCase()} DASHBOARD</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {role === "admin" && (
        <div className="stats-card">Rooms Occupied: {occupiedRooms} / 74</div>
      )}

      <div className="cards-wrapper">
        {patients
          .filter((p) => !p.discharged)
          .map((p) => (
            <div key={p.id} className="patient-card">
              <h4>{p.name}</h4>
              <p>Room {p.room}</p>

              {role === "nurse" && (
                <input
                  type="number"
                  placeholder="Enter Temperature"
                  onBlur={(e) => recordTemp(p.id, parseFloat(e.target.value))}
                />
              )}

              {role === "doctor" && (
                <>
                  <p>Temperature: {p.temp ?? "Not Recorded"}</p>
                  {p.noFeverDays >= 3 && !p.approved && (
                    <button
                      className="primary-btn"
                      onClick={() => approveDischarge(p.id)}
                    >
                      Approve Discharge
                    </button>
                  )}
                </>
              )}

              {role === "admin" && p.approved && (
                <button className="primary-btn" onClick={() => discharge(p.id)}>
                  Confirm Discharge
                </button>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
