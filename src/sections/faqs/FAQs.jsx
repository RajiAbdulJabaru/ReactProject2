import React from "react";
import "./faqs.css";
import data from "./data.js";
import Card from "../../components/Card.jsx";
import { MdOutlineAdd } from "react-icons/md"; //<MdOutlineAdd />
import { RiSubtractLine } from "react-icons/ri"; //<RiSubtractLine />
import { useState } from "react";

const FAQs = () => {
  const [openCards, setOpenCards] = useState({});

  const toggleCard = (id) => {
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="faqs">
      <h2>FAQs</h2>
      <p>
        Here are some questions I usually get. Click to toggle to the answer, if
        you still have some more questions, shoot me a message from the contact
        section
      </p>
      <div className="container faqs__container">
        {data.map((item) => (
          <Card key={item.id} className="faq__card">
            <article
              className={`${openCards[item.id] ? "open" : ""}`}
              onClick={() => toggleCard(item.id)}
            >
              <div className="faq__question">
                <h5>{item.question}</h5>
                {openCards[item.id] ? <RiSubtractLine /> : <MdOutlineAdd />}
              </div>

              {openCards[item.id] && (
                <div className="faq__answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </article>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default FAQs;
