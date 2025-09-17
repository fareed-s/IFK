import React from "react";
import ContactForm from "../ContactFrom/ContactForm";

const Contactpage = () => {
  return (
    <section className="contact-page section-padding">
      <div className="container">
        <div className="office-info">
          <div className="row">
            <div className="col col-lg-4 col-md-6 col-12">
              <div className="office-info-item">
                <div className="office-info-icon">
                  <div className="icon">
                    <i className="fi flaticon-home-address"></i>
                  </div>
                </div>
                <div className="office-info-text">
                  <h2>address line</h2>
                  <p>
                    House No.44/C Umar Farooq Colony  M.A Jinnah Road,
                    City Kasur
                  </p>
                </div>
              </div>
            </div>
            <div className="col col-lg-4 col-md-6 col-12">
              <div className="office-info-item active">
                <div className="office-info-icon">
                  <div className="icon">
                    <i className="fi flaticon-phone-call"></i>
                  </div>
                </div>
                <div className="office-info-text">
                  <h2>Phone Number</h2>
                  <p> +92 49 2720190 </p>
                </div>
              </div>
            </div>
            <div className="col col-lg-4 col-md-6 col-12">
              <div className="office-info-item">
                <div className="office-info-icon">
                  <div className="icon">
                    <i className="fi flaticon-mail-1"></i>
                  </div>
                </div>
                <div className="office-info-text">
                  <h2>Address</h2>
                  <p>Ittehadpak44@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-wrap">
          <div className="row">
            <div className="col-lg-6 col-12">
              <div className="contact-left">
                <h2>Get in touch</h2>
                <p>
                  We are a registered NGO committed to serving our community.
                  Reach out to us for donations, volunteering, or any inquiries.
                  Your support helps us make a real difference.
                </p>
                <div className="map">
                  <iframe
                    src="https://www.google.com/maps?q=31.1290427,74.4468369&hl=en&z=17&output=embed"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div className="contact-right">
                <div className="title">
                  <h2>Fill Up The Form</h2>
                  <p>
                    Your email address will not be published. Required fields
                    are marked *
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactpage;
