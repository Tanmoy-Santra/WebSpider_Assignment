import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const registerUser = (e) => {
    e.preventDefault();
    alert("Register Successfully..");
    navigate("/login");
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        
        <button className="close-btn" onClick={() => navigate(-1)}>
          ✕
        </button>

        <h2 className="register-title">Register</h2>

        <form className="register-form" onSubmit={registerUser}>
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />

          <button type="submit" className="register-btn">
            Create Account
          </button>
        </form>

        <p className="login-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
};

export default Register;
