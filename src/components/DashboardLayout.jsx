import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FlaskConical,
  ShieldCheck,
  ClipboardList,
  PlusCircle,
  LogOut,
} from "lucide-react";

const navByRole = {
  student: [
    { label: "Dashboard", to: "/student", icon: LayoutDashboard, end: true },
    { label: "Simulations", to: "/student/simulations", icon: FlaskConical },
    { label: "Laboratory Rules", to: "/student/laboratory-rules", icon: ShieldCheck },
  ],
  lecturer: [
    { label: "Dashboard", to: "/lecturer", icon: LayoutDashboard, end: true },
    { label: "Practicals", to: "/lecturer/practicals", icon: ClipboardList, end: true },
    { label: "Create Practical", to: "/lecturer/practicals/create", icon: PlusCircle },
  ],
};

function DashboardLayout({ role }) {
  const navigate = useNavigate();
  const items = navByRole[role];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: 240,
          padding: 16,
          borderRight: "1px solid #e2e8f0",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {items.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 8,
              textDecoration: "none",
              color: isActive ? "#0f172a" : "#475569",
              background: isActive ? "#e2e8f0" : "transparent",
            })}
          >
            <Icon size={20} strokeWidth={1.5} />
            {label}
          </NavLink>
        ))}

        <button
          onClick={() => navigate("/login")}
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            background: "none",
            border: "none",
            color: "#475569",
            cursor: "pointer",
          }}
        >
          <LogOut size={20} strokeWidth={1.5} />
          Log out
        </button>
      </aside>

      <main style={{ flex: 1, padding: 24 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;