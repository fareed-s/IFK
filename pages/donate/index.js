import React, { Fragment, useState, useRef } from "react";
import SimpleReactValidator from "simple-react-validator";
import Navbar from "../../components/Navbar/Navbar";
import PageTitle from "../../components/pagetitle/PageTitle";
import Footer from "../../components/footer/Footer";
import Scrollbar from "../../components/scrollbar/scrollbar";
import Logo from "/public/images/logo-2.svg";
import peyimg1 from "/public/images/checkout/img-1.png";
import peyimg2 from "/public/images/checkout/img-2.png";
import peyimg3 from "/public/images/checkout/img-3.png";
import peyimg4 from "/public/images/checkout/img-4.png";
import Image from "next/image";

const DonatePage = () => {
  const [formData, setFormData] = useState({
    donationAmount: "",
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    note: "",
    cardHolderName: "",
    cardNumber: "",
    cvv: "",
    expiryDate: "",
    jazzcashName: "",
    jazzcashNumber: "",
    jazzcashCNIC: "",
    paymentMethod: "card",
  });

  const validator = useRef(new SimpleReactValidator());
  const [, forceUpdate] = useState();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validator.current.showMessages();
    forceUpdate({});
  };

  const handlePaymentMethodChange = (e) => {
    const value = e.target.value;
    setFormData({ ...formData, paymentMethod: value });
    validator.current.showMessages();
    forceUpdate({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validator.current.allValid()) {
      console.log(formData);
      validator.current.hideMessages();
      alert(`Donation submitted via ${formData.paymentMethod}`);
      setFormData({
        donationAmount: "",
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        note: "",
        cardHolderName: "",
        cardNumber: "",
        cvv: "",
        expiryDate: "",
        jazzcashName: "",
        jazzcashNumber: "",
        jazzcashCNIC: "",
        paymentMethod: "card",
      });
    } else {
      validator.current.showMessages();
      forceUpdate({});
    }
  };

  return (
    <Fragment>
      <Navbar hclass={"wpo-site-header"} Logo={Logo} />
      <PageTitle pageTitle={"Donate Now"} />
      <div className="donation-page-area section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="donate-header">
                <h2>Make a Donation</h2>
              </div>
              <form onSubmit={handleSubmit}>
                {/* Donation Amount */}
                <div className="donations-amount">
                  <h2>Your Donation :</h2>
                  <input
                    type="text"
                    className="form-control"
                    name="donationAmount"
                    value={formData.donationAmount}
                    onChange={handleInputChange}
                    placeholder="Enter Donation Amount"
                  />
                  {validator.current.message(
                    "donationAmount",
                    formData.donationAmount,
                    "required|numeric"
                  )}
                </div>

                {/* Donor Details */}
                <div className="donations-details">
                  <h2>Details</h2>
                  <div className="row">
                    <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
                      <input
                        type="text"
                        className="form-control"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="First Name"
                      />
                      {validator.current.message(
                        "firstName",
                        formData.firstName,
                        "required|alpha"
                      )}
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
                      <input
                        type="text"
                        className="form-control"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Last Name"
                      />
                      {validator.current.message(
                        "lastName",
                        formData.lastName,
                        "required|alpha"
                      )}
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email"
                      />
                      {validator.current.message(
                        "email",
                        formData.email,
                        "required|email"
                      )}
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
                      <input
                        type="text"
                        className="form-control"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Address"
                      />
                      {validator.current.message(
                        "address",
                        formData.address,
                        "required"
                      )}
                    </div>
                    <div className="col-lg-12 col-12 form-group">
                      <textarea
                        className="form-control"
                        name="note"
                        value={formData.note}
                        onChange={handleInputChange}
                        placeholder="Message"
                      ></textarea>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="donations-details donation-payment">
                  <h2>Choose Your Payment Method</h2>
                  <div className="payment-area">
                    <div className="row">
                      <div className="col-12">
                        <div className="payment-option">
                          {/* Payment Selection */}
                          <div className="payment-select">
                            <ul>
                              <li>
                                <input
                                  id="card"
                                  type="radio"
                                  checked={formData.paymentMethod === "card"}
                                  name="payment"
                                  value="card"
                                  onChange={handlePaymentMethodChange}
                                />
                                <label htmlFor="card">Payment By Card</label>
                              </li>
                              <li>
                                <input
                                  id="jazzcash"
                                  type="radio"
                                  checked={
                                    formData.paymentMethod === "jazzcash"
                                  }
                                  name="payment"
                                  value="jazzcash"
                                  onChange={handlePaymentMethodChange}
                                />
                                <label htmlFor="jazzcash">
                                  JazzCash / Easypaisa
                                </label>
                              </li>
                              <li>
                                <input
                                  id="offline"
                                  type="radio"
                                  checked={formData.paymentMethod === "offline"}
                                  name="payment"
                                  value="offline"
                                  onChange={handlePaymentMethodChange}
                                />
                                <label htmlFor="offline">
                                  Offline Donation
                                </label>
                              </li>
                            </ul>
                          </div>

                          {/* === Card Payment Section === */}
                          {formData.paymentMethod === "card" && (
                            <div className="payment-name">
                              <ul>
                                <li className="visa">
                                  <Image src={peyimg1} alt="Visa" />
                                </li>
                                <li className="mas">
                                  <Image src={peyimg2} alt="MasterCard" />
                                </li>
                                <li className="ski">
                                  <Image src={peyimg3} alt="Discover" />
                                </li>
                                <li className="pay">
                                  <Image src={peyimg4} alt="PayPal" />
                                </li>
                              </ul>
                              <div className="contact-form form-style">
                                <div className="row">
                                  <div className="col-lg-6">
                                    <label>Card Holder Name</label>
                                    <input
                                      type="text"
                                      name="cardHolderName"
                                      value={formData.cardHolderName}
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                  <div className="col-lg-6">
                                    <label>Card Number</label>
                                    <input
                                      type="text"
                                      name="cardNumber"
                                      value={formData.cardNumber}
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                  <div className="col-lg-6">
                                    <label>CVV</label>
                                    <input
                                      type="text"
                                      name="cvv"
                                      value={formData.cvv}
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                  <div className="col-lg-6">
                                    <label>Expire Date</label>
                                    <input
                                      type="text"
                                      name="expiryDate"
                                      value={formData.expiryDate}
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* === JazzCash / Easypaisa Section === */}
                          {formData.paymentMethod === "jazzcash" && (
                            <div className="jazzcash-form mt-4">
                              <h4>Pay via JazzCash / Easypaisa</h4>
                              <div className="row">
                                <div className="col-lg-6">
                                  <label>Full Name</label>
                                  <input
                                    type="text"
                                    name="jazzcashName"
                                    value={formData.jazzcashName}
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="col-lg-6">
                                  <label>Mobile Number</label>
                                  <input
                                    type="text"
                                    name="jazzcashNumber"
                                    value={formData.jazzcashNumber}
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="col-lg-12">
                                  <label>CNIC (Last 6 digits)</label>
                                  <input
                                    type="text"
                                    name="jazzcashCNIC"
                                    value={formData.jazzcashCNIC}
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {/* === Offline Donation Section === */}
                          {formData.paymentMethod === "offline" && (
                            <div className="offline-donation mt-4">
                              <h4>Offline Donation (Bank / Mobile Account)</h4>
                              <div className="bg-white p-3 rounded border">
                                <p>
                                  <b>Bank:</b > Meezan Bank <br />
                                  <b>Account Title:</b> Ittehad Foundation{" "}
                                  <br />
                                  <b>Account No:</b> 10010106316255
                                  <br />
                                  <b>IBAN No:</b> PK31MEZN0010010106316255
                                </p>
                                <p>
                                  Or send via JazzCash/Easypaisa:{" "}
                                  <b>0308 0720190</b>
                                </p>
                                {/* <small className="text-muted">
                                  After payment, please WhatsApp slip to
                                  0309-1958615
                                </small> */}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="submit-area">
                  <button type="submit" className="theme-btn submit-btn">
                    Donate Now
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <Scrollbar />
    </Fragment>
  );
};

export default DonatePage;
