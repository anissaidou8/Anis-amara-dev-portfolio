import "./SideBar.css";

import {
  FaTachometerAlt,
  FaFolderOpen,
  FaEnvelope,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";




function Sidebar() {
    const navigate = useNavigate();
const handleLogOut = () => {
  localStorage.removeItem("isLoggedIn");
  navigate("/admin")
  }
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">

        <h2>Anis.</h2>

        <span>Admin Panel</span>

      </div>

      <nav className="sidebar-menu">

        <NavLink to="/dashboard" end>
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/">
          <FaFolderOpen />
          <span>Projects</span>
        </NavLink>

        <NavLink to="/">
          <FaEnvelope />
          <span>Messages</span>
        </NavLink>

        <NavLink to="/">
          <FaUser />
          <span>Profile</span>
        </NavLink>

        <NavLink to="/">
          <FaCog />
          <span>Settings</span>
        </NavLink>

      </nav>

      <div className="sidebar-bottom">

        <button onClick={handleLogOut}>

          <FaSignOutAlt />

          <span>Logout</span>

        </button>

      </div>

    </aside>
  );
}

export default Sidebar;