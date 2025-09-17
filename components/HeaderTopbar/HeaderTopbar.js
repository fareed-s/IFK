import React from "react";
import Link from "next/link";
import LanguageSelector from "../LanguageSelector/LanguageSelector";

const HeaderTopbar = (props) => {
  return (
    <div className="topbar">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-6 col-12">
            <ul className="contact-info">
              <li>
                <i className="ti-email"></i>
                <span>Ittehadpak44@gmail.com</span>
              </li>
              <li>
                <Link href="tel:+92492720190">
                  {" "}
                  <i className="flaticon-phone"></i>
                  <span> +92 49 2720190</span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-6 col-12">
            <div className="contact-into">
              <LanguageSelector />
              <div className="pryment-selector">
                <select>
                  <option value="usd">USD</option>
                  <option value="aud">AUD</option>
                </select>
              </div>
              <ul className="social-media">
                <li>
                  <Link href="https://web.facebook.com/irshad.safdarali?_rdc=1&_rdr#">
                    <i className="flaticon-facebook-app-symbol"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.linkedin.com/in/irshad-safdar-03963030/?originalSubdomain=pk">
                    <i className="flaticon-linkedin"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.instagram.com/irshadsafdar78/">
                    <i className="flaticon-camera"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.youtube.com/@irshadsafdar444">
                    <i className="flaticon-youtube"></i>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTopbar;
