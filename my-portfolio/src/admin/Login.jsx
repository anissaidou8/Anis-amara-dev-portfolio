import "./Login.css";

import { useState } from "react";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Login() {

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "anis#nissou16@mail.com" && password === "anis%saidou20002") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard")
    }
    else {
      setError("Invalid email and password")
    }
     }
  return (

    <section className="login">

      <div className="login-container">

        {/* Left */}

        <div
          className="login-left"
          data-aos="fade-right"
        >

          <span>ADMIN PANEL</span>

          <h1>
            Welcome <br />
            Back 👋
          </h1>

          <p>
            Login to access your dashboard and manage
            your portfolio.
          </p>

        </div>

        {/* Right */}

        <div
          className="login-card"
          data-aos="fade-left"
        >

          <h2>Login</h2>

          <form onSubmit={handleLogin}>

            <div className="input-box">

              <FaEnvelope className="icon"/>

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
              />

            </div>

            <div className="input-box">

              <FaLock className="icon"/>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}

              />

              <span
                className="eye"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >

                {
                  showPassword
                    ? <FaEyeSlash/>
                    : <FaEye/>
                }

              </span>

            </div>

            <div className="remember">

              <label>

                <input type="checkbox"/>

                Remember me

              </label>
              {error && <p className="error">{error}</p>}
            </div>

            <button>

              Login

            </button>

          </form>

        </div>

      </div>

    </section>

  );

}

export default Login;