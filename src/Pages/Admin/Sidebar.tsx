import { NavLink, useNavigate } from "react-router-dom";
import { logoutAdmin } from "../../utils/api";

export default function Sidebar() {
  const navigate = useNavigate();

  const navItems = [
    { label: "Dashboard", to: "#" },
    { label: "Offers", to: "/admin/offers" },
  ];

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      navigate("/admin/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <aside className="bg-[#FFEB99] w-1/8 min-h-screen p-6 rounded-tr-3xl rounded-br-3xl hidden md:flex flex-col items-start font-sans">
      <img src="/logo.png" alt="Logo" className="w-24 mb-10" />

      <nav className="space-y-4 text-lg flex flex-col text-left w-full">
        {navItems.map((item, i) => (
          <NavLink
            key={i}
            to={item.to}
            className="text-black font-capriola  hover:font-semibold"
          >
            {item.label}
          </NavLink>
        ))}

        <button
          onClick={handleLogout}
          className="text-black font-semibold hover:font-bold text-left cursor-pointer"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
}
