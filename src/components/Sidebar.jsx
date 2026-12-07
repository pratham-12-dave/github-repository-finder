
import {
  Search,
  Users,
  Heart,
  History,
  Code2
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const links = [
    { to: "/", label: "Repositories", icon: Search },
    { to: "/users", label: "Search Users", icon: Users },
    { to: "/favorites", label: "Favorites", icon: Heart },
    { to: "/history", label: "Search History", icon: History },
  ];

  return (
    <aside className="sidebar">
      <h3>MENU</h3>

      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          to={to}
          key={to}
          end={to === "/"}
          className={({ isActive }) =>
            isActive ? "side-link active" : "side-link"
          }
        >
          <Icon size={19} />
          <span>{label}</span>
        </NavLink>
      ))}

      <div className="sidebar-bottom">
        <Code2 size={18} />
        <span>Powered by GitHub API</span>
      </div>
    </aside>
  );
}

export default Sidebar;
