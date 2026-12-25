import "./NotFound.css";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function NotFound() {
  return (
    <section className="not-found">

      <div className="not-found-content" data-aos="zoom-in">

        <h1>404</h1>

        <h2>Oops! Page Not Found</h2>

        <p>
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link to="/">
          <FaArrowLeft />
          <span style={{ marginLeft: "10px" }}>
            Back to Home
          </span>
        </Link>

      </div>

    </section>
  );
}

export default NotFound;