import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const loginUser = (e) => {
    e.preventDefault();
    alert("Login Successfully..");
    navigate("/");
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        {/* Close Button */}
        <button className="close-btn" onClick={() => navigate(-1)}>
          ✕
        </button>

        <h2 className="login-title">Login</h2>

        <form className="login-form" onSubmit={loginUser}>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="register-text">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/register")}>Register</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
