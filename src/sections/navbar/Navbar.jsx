import React from "react";
import { useState } from "react";
import Logo from "../../assets/home.jpg";
import data from "./data";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import "./navbar.css";

const Navbar = () => {
  const [isNavShowing, setIsNavShowing] = useState(false);
  return (
    <nav id="navbar">
      <div className="container nav__container">
        <a href="index.html" className="nav__logo">
          <img src={Logo} alt="Logo" />
        </a>
        <ul className={`nav__menu ${isNavShowing ? "show__nav" : "hide__nav"}`}>
          {data.map((item) => (
            <li key={item.id}>
              <a href={item.link}>{item.title}</a>
            </li>
          ))}
        </ul>
        <button
          className="toggle__button"
          onClick={() => setIsNavShowing(!isNavShowing)}
        >
          {isNavShowing ? (
            <IoMdClose className="toggle__icon" />
          ) : (
            <RxHamburgerMenu className="toggle__icon" />
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
