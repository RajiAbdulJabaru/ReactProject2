import React from "react";
import "./portfolio.css";
import data from "./data.js";
import { useState } from "react";
import Card from "../../components/Card.jsx";

const Portfolio = () => {
  const [selected, setSelected] = useState("All");

  const filteredProjects =
    selected === "All"
      ? data
      : data.filter((project) => project.category === selected);

  return (
    <section id="portfolio">
      <h2>Portfolio</h2>
      <p>
        Check out some of the projects i recently worked on for my clients. Use
        the buttons to toggle different the different categories
      </p>
      <div className="container portfolio__container">
        <div className="portfolio__buttons">
          {["All", "Frontend", "Backend", "UI/UX"].map((cat) => (
            <a
              key={cat}
              onClick={() => setSelected(cat)}
              className={`btn white ${selected === cat ? "active" : ""}`}
            >
              {cat}
            </a>
          ))}
        </div>

        <div className="portfolio__projects">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="portfolio__project">
              <img src={project.image} alt={project.category} />
              <h4>{project.title}</h4>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quibusdam, dicta!
              </p>
              <div className="project__links">
                <a className="btn liht">Demo</a>
                <a className="btn primary">Github</a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
