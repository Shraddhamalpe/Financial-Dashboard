import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import RoleSwitcher from "./components/RoleSwitcher";

export default function App() {
  const [role, setRole] = useState("viewer");

  return (
    <div>
      <Navbar />

      <div className="topbar">
        <RoleSwitcher role={role} setRole={setRole} />
      </div>

      <Dashboard role={role} />
    </div>
  );
}