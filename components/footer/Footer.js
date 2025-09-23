import React, { useState } from "react";
import Link from "next/link";
import Services from "../../api/Services";

import shape1 from "/public/images/f-shape1.svg";
import shape2 from "/public/images/f-shape-2.svg";
import shape3 from "/public/images/f-shape3.svg";
import shape4 from "/public/images/f-shape4.svg";
import Image from "next/image";

const ClickHandler = () => {
  window.scrollTo(10, 0);
};

const Footer = (props) => {
  const [email, setEmail] = useState("");

  const handleReset = () => {
    setEmail("");
  };
  return (
    <footer className="wpo-site-footer">
      <div className="footer-socialicon">
        <ul>
          <li>
            <a
              href="https://web.facebook.com/irshad.safdarali?_rdc=1&_rdr#"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="flaticon-facebook-app-symbol"></i>{" "}
              <span>Facebook</span>
            </a>
          </li>

          <li>
            <Link href="https://www.instagram.com/irshadsafdar78/">
              <i className="flaticon-camera"></i>
              <span>Instagram</span>
            </Link>
          </li>
          <li>
            <Link href="https://www.linkedin.com/in/irshad-safdar-03963030/?originalSubdomain=pk">
              <i className="flaticon-linkedin"></i>
              <span>LinkedIn</span>
            </Link>
          </li>

          <li>
            <Link href="https://www.youtube.com/@irshadsafdar444">
              <i className="flaticon-youtube"></i>
              <span>YouTube</span>
            </Link>
          </li>
        </ul>
      </div>
      <div className="wpo-upper-footer">
        <div className="container">
          <div className="row">
            <div className="col col-lg-3 col-md-6 col-sm-12 col-12">
              <div className="widget newsletter-s2">
                <div className="widget-title">
                  <h3
                    className="title "
                    style={{
                      color: "#F74F22",
                      marginLeft: "45px",
                      fontSize: "24px",
                    }}
                  >
                    Ittehad Foundation Kasur 
                  </h3>
                </div>
                <p>
                  These agencies specialize leveraging various digital channels,
                  such as social media advertising
                </p>
                <form className="form-fild">
                  <input
                    className="fild"
                    type="text"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button type="button" onClick={handleReset}>
                    <i className="flaticon-right-arrow"></i>
                  </button>
                </form>
              </div>
            </div>
            <div className="col col-lg-3 col-md-6 col-sm-12 col-12">
              <div className="widget link-widget ">
                <div className="widget-title">
                  <h3>Services</h3>
                </div>
                <ul>
                  {Services.slice(0, 5).map((service, Sitem) => (
                    <li key={Sitem}>
                      <Link
                        onClick={ClickHandler}
                        href={"#"}
                        // href={"/service-single/[slug]"}
                        as={`/service-single/${service.slug}`}
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* <div className="col col-lg-3 col-md-6 col-sm-12 col-12">
              <div className="widget link-widget ">
                <div className="widget-title">
                  <h3>Useful links</h3>
                </div>
                <ul>
                  <li>
                    <Link onClick={ClickHandler} href="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} href="/about">
                      about us
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} href="/service">
                      service
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} href="/blog">
                      blog
                    </Link>
                  </li>
                  <li>
                    <Link onClick={ClickHandler} href="/contact">
                      contact us
                    </Link>
                  </li>
                </ul>
              </div>
            </div> */}
            <div className="col col-lg-3 col-md-6 col-sm-12 col-12">
              <div className="widget locations-widget ">
                <div className="widget-title">
                  <h3>Locations</h3>
                </div>
                <p>
                  House No.44/C Umar Farooq Colony, M.A Jinnah Road, City
                  Kasur,Pakistan
                </p>
                <ul>
                  <li>Contact</li>
                  <li>Ittehadpak44@gmail.com</li>
                  <li>+92 49 2720190</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wpo-lower-footer">
        <div className="container">
          <div className="row">
            <div className="col col-xs-12">
              <p className="copyright">
                {" "}
                &copy; 2025{" "}
                <Link onClick={ClickHandler} href="/">
                 IFK
                </Link>{" "}
                - non profit. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="shape">
        <Image src={shape1} alt="" />
      </div>
      <div className="shape1">
        <Image src={shape2} alt="" />
      </div>
      <div className="shape2">
        <Image src={shape3} alt="" />
      </div>
      <div className="shape3">
        <Image src={shape4} alt="" />
      </div>
    </footer>
  );
};

export default Footer;
