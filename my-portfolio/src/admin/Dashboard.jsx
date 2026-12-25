import "./Dashboard.css";
import Sidebar from "./Sidebar/SideBar";

import {
  FaFolderOpen,
  FaEnvelope,
  FaEye,
  FaUsers,
} from "react-icons/fa";

function Dashboard() {
  return (
    <section className="dashboard">

      <Sidebar />

      <div className="dashboard-content">

        {/* Header */}

        <div className="dashboard-header">

          <div>
            <span>Dashboard</span>

            <h1>Welcome Back, Anis 👋</h1>
          </div>

        </div>

        {/* Statistics */}

        <div className="dashboard-cards">

          <div className="card">

            <FaFolderOpen className="card-icon" />

            <h3>Projects</h3>

            <h2>06</h2>

          </div>

          <div className="card">

            <FaEnvelope className="card-icon" />

            <h3>Messages</h3>

            <h2>00</h2>

          </div>

          <div className="card">

            <FaUsers className="card-icon" />

            <h3>Visitors</h3>

            <h2>0000</h2>

          </div>

          <div className="card">

            <FaEye className="card-icon" />

            <h3>Views</h3>

            <h2>0000</h2>

          </div>

        </div>

        {/* Recent Messages */}

        <div className="dashboard-table">

          <h2>Recent Messages</h2>

          <table>

            <thead>

              <tr>

                <th>Name</th>

                <th>Email</th>

                <th>Subject</th>

                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <td></td>

                <td></td>

                <td></td>

                <td>
                  <span className="status">
                    New
                  </span>
                </td>

              </tr>

              <tr>

                <td></td>

                <td></td>

                <td> </td>

                <td>
                  <span className="status">
                    New
                  </span>
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default Dashboard;