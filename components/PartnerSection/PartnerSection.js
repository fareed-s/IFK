'use client';

import React from "react";
import Slider from "react-slick";
import Image from "next/image";

// ⚠️ Global CSS imports for react-slick:
// Next.js App Router me inko app/layout.js me rakho (neeche snippet diya hua hai).
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// --- Tumhare diye hue exact image paths (public/) ---
import pimg1 from "/public/images/partners/1.png";
import pimg2 from "/public/images/partners/2.png";
import pimg3 from "/public/images/partners/3.png";
import pimg4 from "/public/images/partners/4.png";
import pimg5 from "/public/images/partners/5.png";
import pimg6 from "/public/images/partners/6.png";
import pimg7 from "/public/images/partners/7.png";
import pimg8 from "/public/images/partners/2.png"; // tum ne yahi diya tha; same rakha

const partners = [
  { id: "01", pimg: pimg1 },
  { id: "02", pimg: pimg2 },
  { id: "03", pimg: pimg3 },
  { id: "04", pimg: pimg4 },
  { id: "05", pimg: pimg5 },
  { id: "06", pimg: pimg6 },
  { id: "07", pimg: pimg7 },
  { id: "08", pimg: pimg8 },
];

const PartnerSection = (props) => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,      // ✅ react-slick: lowercase
    speed: 1000,
    autoplay: true,      // ✅ react-slick: lowercase
    autoplaySpeed: 2000,
    slidesToShow: 7,
    slidesToScroll: 1,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 1399, settings: { slidesToShow: 6, slidesToScroll: 1 } },
      { breakpoint: 1199, settings: { slidesToShow: 5, slidesToScroll: 1 } },
      { breakpoint: 991,  settings: { slidesToShow: 4, slidesToScroll: 1 } },
      { breakpoint: 757,  settings: { slidesToShow: 3, slidesToScroll: 1 } },
      { breakpoint: 575,  settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <section className={"" + (props.hclass || "")}>
      <h2 className="d-none">Partners</h2>

      {/* Tumhari marquee-style layout classes ke sath wrapper */}
      <div className="  " style={{height: "8Become a Volunteer0px"}}>
        {/* Left fixed label as requested */}
        <div className="slide-logo fixed-slide">
          {/* <p>Our Partners</p> */}
        </div>

        {/* react-slick ke sath conflict na ho, is liye inline animation disable */}
        <div className="slide-track-logo" style={{ animation: "none" }}>
          <ul className=" m-0 p-0">
            <Slider {...settings}>
              {partners.map((partner, idx) => (
                <li className="slide-logo grid px-2  w-50 ml-10" key={partner.id || idx}>
                  <Image
                    src={partner.pimg}
                    alt={`partner-${idx + 1}`}
                    width={170}
                    height={82}
                    style={{ objectFit: "contain" }}
                    priority={idx < 4}
                  />
                </li>
              ))}
            </Slider>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
