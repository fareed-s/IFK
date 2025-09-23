import React from "react";
import Logo from "/public/images/ifk.jpg";
import Link from "next/link";
import Image from "next/image";

const Midbar = () => {
  const ClickHandler = () => {
    window.scrollTo(10, 0);
  };
  return (
    <div className="midbar">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-3 col-12 ">
            <Link onClick={ClickHandler} href="/" className="logo-mid">
              <Image
                style={{ width: "100px", height: "100px" }}
                src={Logo}
                alt=""
              />
            </Link>
          </div>
          <div className="col-lg-9 col-12">
            <ul>
              <li>
                <div className="icon">
                  <i className="flaticon-clock"></i>
                </div>
                <div className="text">
                  <h3>Opening Houres</h3>
                  <span>Mon - Sat: 9:00 AM to 6:00 PM</span>
                </div>
              </li>
              <li>
                <div className="icon">
                  <i className="fi flaticon-home-address"></i>
                </div>
                <div className="text">
                  <h3>Our Address</h3>
                  <span> M.A Jinnah Road, Kasur</span>
                </div>
              </li>
              <li>
                <div className="icon">
                  <i className="flaticon-phone-1"></i>
                </div>
                <div className="text">
                  <h3>Contact Us</h3>
                  <span>+92 321 6573180</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Midbar;
