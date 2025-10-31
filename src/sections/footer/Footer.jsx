import React from "react";
import "./footer.css";
import { FaTwitter } from "react-icons/fa"; //
import { FaGithub } from "react-icons/fa"; //
import { BsInstagram } from "react-icons/bs"; //
import { FaSnapchatGhost } from "react-icons/fa"; //

const Footer = () => {
  return (
    <footer id="footer">
      <div className="container footer__container">
        <div className="footer__links">
          <div>
            <a href="">Home</a>
          </div>
          <div>
            <a href="">About</a>
          </div>
          <div>
            <a href="">Services</a>
          </div>
          <div>
            <a href="">Portfolio</a>
          </div>
          <div>
            <a href="">Contact</a>
          </div>
        </div>
        <div className="footer__icons">
          <div>
            <a href="" className="btn">
              <FaTwitter />
            </a>
          </div>
          <div>
            <a href="" className="btn">
              <FaGithub />
            </a>
          </div>
          <div>
            <a href="" className="btn">
              <BsInstagram />
            </a>
          </div>
          <div>
            <a href="" className="btn">
              <FaSnapchatGhost />
            </a>
          </div>
        </div>
      </div>

      <div className="footer__copyright">
        {new Date().getFullYear()} &copy; Abdul Jabar. All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
