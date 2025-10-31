import React from "react";
import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { PiMessengerLogoBold } from "react-icons/pi";
import { IoLogoWhatsapp } from "react-icons/io5";

const Contact = () => {
  return (
    <section id="contact">
      <h2>Get In Touch</h2>
      <p>Shoot me a message via any of the links below</p>
      <div className="container contact__container">
        <div className="contact__icons">
          <div>
            <a href="" className="btn primary">
              <MdOutlineEmail />
            </a>
          </div>
          <div>
            <a href="" className="btn primary">
              <PiMessengerLogoBold />
            </a>
          </div>
          <div>
            <a href="" className="btn primary">
              <IoLogoWhatsapp />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
