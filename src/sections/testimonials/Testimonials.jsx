import React from "react";
import data from "./data.js";
import Card from "../../components/Card.jsx";
import "./testimonials.css";
import { Pagination } from "swiper/modules";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

// Import Swiper styles

import "swiper/css/pagination";

const Testimonials = () => {
  return (
    <section id="testimonials">
      <h2>What my Clients Say</h2>
      <p>These are unbiased testimonies from some of my clients</p>

      <Swiper
        className="testimonial__swiper"
        modules={[Pagination]}
        slidesPerView={3}
        spaceBetween={0}
        pagination={{ clickable: true }}
        breakpoints={{
          0: {
            // mobile phones
            slidesPerView: 1,
            spaceBetween: 10,
          },
          600: {
            // tablets
            slidesPerView: 2,
            spaceBetween: 15,
          },
          1024: {
            // desktops
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <Card className="container testimonial__container">
              <div className=" testimonial__info">
                <p className="testimonial__message">{item.info}</p>
                <div className="testimonial__profile">
                  <img src={item.image} alt="avatar-image" />
                  <div className="testimonial__details">
                    <small>{item.name}</small>
                    <small>{item.profession}</small>
                  </div>
                </div>
              </div>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
