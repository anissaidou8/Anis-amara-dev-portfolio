import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return isLoggedIn === "true"
    ? children
    : <Navigate to="/admin" replace />;
}

export default ProtectedRoute;