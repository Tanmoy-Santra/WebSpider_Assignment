import React, { useState } from "react";
import { FaBars, FaTimes, FaUser, FaEnvelope } from "react-icons/fa";
import { IoEnterOutline } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import logo from "../../assets/logo.png"
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
 const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const openLogin = () => {
    navigate("/login")
    setOpen(false);
  };

  return (
    <header className="header">
      <nav className="nav">
        <img src={logo} className="logo"/>        
        <ul className="menu  header-desktop">
          <li>
            <FaEnvelope /> contact@dalycollege.org
          </li>
          <li>
            <FaPhoneAlt /> 91 (0731) 2719000
          </li>
          <li>
            <button className="login-btn" onClick={openLogin}>
              <IoEnterOutline size={18} /> ERP Login
            </button>
          </li>
        </ul>

        
        <button className="hamburger" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <ul>
          <li>
            <FaUser /> Admission
          </li>
          <li>
            <FaEnvelope /> Academics
          </li>
          <li>
            <button className="login-btn full" onClick={openLogin}>
              <IoEnterOutline size={18} /> ERP Login
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
